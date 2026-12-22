export interface IResponseEntity<T> {
    code: number;
    status: boolean;
    message: string | string[];
    data?: T
    meta?: IPaginationMeta;
}

export interface IPaginationMeta {
    totalPages: number;
    totalData: number;
    totalDataPerPage: number;
    page: number;
    limit: number
}

export interface IBookQuery {
    page: number;
    limit: number
}