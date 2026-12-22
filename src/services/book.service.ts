import { api } from "./api";
import type { IBook, ICreateBookRequest,IUpdateBookRequest } from "../types/book";
import type { IResponseEntity, IBookQuery } from "../types/api";


//Parameter Pagination
export async function getBooks(
    params: IBookQuery
): Promise<IResponseEntity<IBook[]>> {
  const response = await api.get<IResponseEntity<IBook[]>>(
    "/books",
    { params }
  );

  return response.data;
}

//mengambil detail buku
export async  function getBookById(
  id:number
): Promise<IResponseEntity<IBook>> {
  const response = await api.get<IResponseEntity<IBook>>(
    `/books/${id}`
  )

  return response.data;
};

export async function createBook(
  payload:ICreateBookRequest
):Promise<IResponseEntity<IBook>> {
  const response = await api.post<IResponseEntity<IBook>>(
    "/books",
    payload
  );

  return response.data;
}

export async function updateBook(
  id: number,
  payload: IUpdateBookRequest
): Promise<IResponseEntity<IBook>> {
  const response = await api.put<IResponseEntity<IBook>>(
    `/books/${id}`,
    payload
  );

  return response.data;
}

