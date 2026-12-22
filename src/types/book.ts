export interface IBook {
    id: number;
    title: string;
    author: string;
    year: number;
}

export interface ICreateBookRequest {
    title: string;
    author: string;
    year: number;
}

export interface IUpdateBookRequest {
    title: string;
    author: string;
    year: number;
}

export interface IBookQuery {
    page: number;
    limit: number;
}