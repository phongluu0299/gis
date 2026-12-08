export type ParamGetUsers = {
    emplID? : string | null,
    fullName?: string | null,
    userName?: string | null,
    email?: string | null,
    phone?: string | null,
    active?: string | null,
}
export type GetUsers = {
    userID : number,
    emplID : string,
    fullName: string,
    sex? : number | null,
    birthDay? : Date | null, 
    address?: string | null,
    email?: string | null,
    phone?: string | null,
    active?: boolean | null,
    userName: string,
}

export type User = {
    userID : number,
    emplID : string,
    fullName: string,
    sex? : number | null,
    birthDay? : Date | null, 
    address?: string | null,
    email?: string | null,
    phone?: string | null,
    active?: boolean | null,
    userName: string,
    isAdmin?: boolean | null,
    avatar?: string | null,
}

export type DeleteUser= {
    userID: number,
    userName: string
}
export type UpdateActiveUser = {
    userID: number,
    active: boolean | null | undefined
}
export type UpdatePasswordUser = {
    userID: number,
    password: string
}