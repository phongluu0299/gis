
import type { ExportFileResponse } from "@/types/basetype";


export function downloadBase64File(file: ExportFileResponse): void {
  const binary = atob(file.base64);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  const blob = new Blob([bytes], { type: file.contentType });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = file.fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();


  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function randomString(length : number) {
  // const regex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{4,}$/;
  if (!Number.isInteger(length) || length < 4) {
    throw new Error("Độ dài phải là số nguyên >= 4");
  }

  const groups = [
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    "abcdefghijklmnopqrstuvwxyz",
    "0123456789",
    "!@#$%^&*",
  ];

  const randomIndex = (max: number) => {
    const buffer = new Uint32Array(1);
    const limit = 2 ** 32 - (2 ** 32 % max);
    do {
      crypto.getRandomValues(buffer);
    } while (buffer[0] >= limit);
    return buffer[0] % max;
  };

  const pick = (chars:string) => chars[randomIndex(chars.length)];
  const result = groups.map(pick);
  const all = groups.join("");

  while (result.length < length) result.push(pick(all));

  // Xáo trộn vị trí các ký tự
  for (let i = result.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result.join("");
}
