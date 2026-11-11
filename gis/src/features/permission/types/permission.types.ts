export type ParamListPermission = {
    permissionName?: string;
    description?: string;
};

export type CreatePermission = {
    permissionName: string;
    description?: string;
};

export type Permission = {
    permissionID: number;
    permissionName: string;
    description?: string;
};

export type DeletePermission = {
    permissionID: number;
    permissionName: string;
};