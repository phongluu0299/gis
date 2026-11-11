// Kept out of the API compilation; only Scaffold.csproj defines this symbol.
#if SCAFFOLD_GENERATOR
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;

try
{
    if (args.Length == 0 || args.Contains("--help"))
    {
        Console.WriteLine("dotnet run --project Scripts/Scaffold.csproj -- Product [--dry-run] [--root PATH]");
        return 0;
    }

    var entity = args[0];
    if (!Regex.IsMatch(entity, @"^[A-Z][A-Za-z0-9]*$"))
        throw new Exception("Tên đối tượng phải bắt đầu bằng chữ hoa, chỉ gồm chữ và số (ví dụ Product).");
    var variable = char.ToLowerInvariant(entity[0]) + entity[1..];
    var dryRun = false;
    string? rootOption = null;
    for (var i = 1; i < args.Length; i++)
    {
        if (args[i] == "--dry-run") dryRun = true;
        else if (args[i] == "--root" && i + 1 < args.Length) rootOption = args[++i];
        else throw new Exception("Tham số không hợp lệ: " + args[i]);
    }
    var root = rootOption == null ? FindRoot() : Path.GetFullPath(rootOption);
    if (!File.Exists(Path.Combine(root, "gis.csproj"))) throw new Exception("Không tìm thấy gis.csproj trong --root.");
    var templateRoot = Path.Combine(AppContext.BaseDirectory, "Templates");
    var files = JsonSerializer.Deserialize<List<TemplateFile>>(File.ReadAllText(Path.Combine(templateRoot, "files.json")),
        new JsonSerializerOptions { PropertyNameCaseInsensitive = true }) ?? throw new Exception("files.json không hợp lệ.");
    var changes = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
    var originals = new Dictionary<string, byte[]?>(StringComparer.OrdinalIgnoreCase);
    string Render(string text) => text.Replace("{{Entity}}", entity).Replace("{{entity}}", variable);

    // Build the entire plan first. Any collision or missing insertion point aborts without writing.
    foreach (var file in files)
    {
        var target = Inside(root, Render(file.Output));
        if (File.Exists(target)) throw new Exception("File đã tồn tại, không ghi đè: " + target);
        var content = Render(File.ReadAllText(Inside(templateRoot, file.Template)));
        if (Regex.IsMatch(content, @"\{\{\w+\}\}")) throw new Exception("Template còn placeholder không được hỗ trợ: " + file.Template);
        changes.Add(target, content);
        originals.Add(target, null);
    }

    void Edit(string relative, Func<string, string> transform)
    {
        var target = Inside(root, relative);
        var bytes = File.ReadAllBytes(target);
        var text = File.ReadAllText(target);
        var newline = text.Contains("\r\n") ? "\r\n" : "\n";
        var updated = transform(text.Replace("\r\n", "\n")).Replace("\n", newline);
        changes.Add(target, updated);
        originals.Add(target, bytes);
    }

    Edit("Extensions/ServiceRegistration.cs", text =>
    {
        RejectExisting(text, entity + "Service");
        return ReplaceOne(text, @"(?m)^(\s*)return services;", m =>
            $"{m.Groups[1].Value}services.AddScoped<{entity}Service>();\n{m.Value}");
    });
    Edit("Extensions/RepositoryRegistration.cs", text =>
    {
        RejectExisting(text, entity + "Repository");
        return ReplaceOne(text, @"(?m)^(\s*)return services;", m =>
            $"{m.Groups[1].Value}services.AddScoped<{entity}Repository>();\n{m.Value}");
    });
    Edit("UnitOfWork.cs", text =>
    {
        RejectExisting(text, entity + "Repository");
        text = ReplaceOne(text, @"(?m)^([ \t]*)public UnitOfWork\(", m =>
            $"{m.Groups[1].Value}public {entity}Repository {entity}Repository {{ get; }}\n{m.Value}");
        return ReplaceOne(text, @"public UnitOfWork\((?<params>[^)]*)\)(?<gap>\s*)\{", m =>
        {
            var parameters = m.Groups["params"].Value.TrimEnd();
            var separator = parameters.Trim().Length == 0 || parameters.EndsWith(',') ? "" : ",";
            return $"public UnitOfWork({parameters}{separator}\n        {entity}Repository {variable}Repository\n        ){m.Groups["gap"].Value}{{\n        {entity}Repository = {variable}Repository;";
        });
    });
    Edit("Data/AppDbContext.cs", text =>
    {
        RejectExisting(text, $"DbSet<{entity}>");
        text = ReplaceOne(text, @"(?m)^([ \t]*)protected override void OnModelCreating\(", m =>
            $"{m.Groups[1].Value}public DbSet<{entity}> {entity}s {{ get; set; }}\n\n{m.Value}");
        return ReplaceOne(text, @"protected override void OnModelCreating\(ModelBuilder modelBuilder\)(\s*)\{", m =>
            $"{m.Value}\n            modelBuilder.ApplyConfiguration(new {entity}Config());");
    });

    foreach (var change in changes) Console.WriteLine($"{(originals[change.Key] == null ? "CREATE" : "UPDATE")} {Path.GetRelativePath(root, change.Key)}");
    if (dryRun) { Console.WriteLine("Dry run: không ghi file."); return 0; }

    // Check for concurrent edits before applying and restore files if a write fails.
    foreach (var original in originals)
    {
        if (original.Value == null ? File.Exists(original.Key) :
            !File.Exists(original.Key) || !File.ReadAllBytes(original.Key).SequenceEqual(original.Value))
            throw new Exception("File đã thay đổi trong lúc chạy: " + original.Key);
    }
    var written = new List<string>();
    try
    {
        foreach (var change in changes)
        {
            Directory.CreateDirectory(Path.GetDirectoryName(change.Key)!);
            written.Add(change.Key);
            var bom = originals[change.Key]?.Take(3).SequenceEqual(new byte[] { 239, 187, 191 }) == true;
            File.WriteAllText(change.Key, change.Value, new UTF8Encoding(bom));
        }
    }
    catch
    {
        foreach (var target in written.AsEnumerable().Reverse())
        {
            if (originals[target] is byte[] bytes) File.WriteAllBytes(target, bytes);
            else File.Delete(target);
        }
        throw;
    }
    Console.WriteLine($"Đã tạo {entity}. Chỉnh model/DTO/template theo nghiệp vụ; chưa tạo migration hay thay đổi database.");
    return 0;
}
catch (Exception error)
{
    Console.Error.WriteLine("Không tạo feature: " + error.Message);
    return 1;
}

static string FindRoot()
{
    foreach (var start in new[] { Directory.GetCurrentDirectory(), AppContext.BaseDirectory })
        for (var folder = new DirectoryInfo(start); folder != null; folder = folder.Parent)
            if (File.Exists(Path.Combine(folder.FullName, "gis.csproj"))) return folder.FullName;
    throw new Exception("Chạy từ thư mục API hoặc truyền --root đường-dẫn-api.");
}

static string Inside(string root, string relative)
{
    var prefix = Path.GetFullPath(root).TrimEnd(Path.DirectorySeparatorChar) + Path.DirectorySeparatorChar;
    var target = Path.GetFullPath(Path.Combine(prefix, relative));
    if (!target.StartsWith(prefix, StringComparison.OrdinalIgnoreCase)) throw new Exception("Đường dẫn ngoài thư mục cho phép: " + relative);
    return target;
}

static string ReplaceOne(string text, string pattern, MatchEvaluator replacement)
{
    var matches = Regex.Matches(text, pattern);
    if (matches.Count != 1) throw new Exception("Không tìm thấy đúng một vị trí chèn: " + pattern);
    return Regex.Replace(text, pattern, replacement);
}

static void RejectExisting(string text, string marker)
{
    if (text.Contains(marker, StringComparison.Ordinal)) throw new Exception("Đã có đăng ký " + marker + ". Dừng để tránh đăng ký trùng.");
}

sealed record TemplateFile(string Template, string Output);
#endif
