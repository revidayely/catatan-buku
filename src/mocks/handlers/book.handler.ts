import { http, HttpResponse } from "msw";

import type { IBook } from "../../types/book";
import type { IResponseEntity, IPaginationMeta } from "../../types/api";

import { books } from "../data/books";

export const booksHandler = [
  // GET: Daftar buku
  http.get("http://localhost:5173/books", ({ request }) => {
    const url = new URL(request.url);

    if (url.searchParams.get("simulate")=== "500"){
      return HttpResponse.json<IResponseEntity<never>>(
        {
          code:500,
          status: false,
          message: "Terjadi kesalahan pada server"
        },
        {status: 500}
      )
    }

    if(url.searchParams.get("simulate") === "401") {
      return HttpResponse.json<IResponseEntity<never>>(
        {
          code:401,
          status: false,
          message: "Sesi Berakhir, silahkan login kembalu"
        },
        {status: 401}
      )
    }

    const page = Number(url.searchParams.get("page") ?? 1);
    const limit = Number(url.searchParams.get("limit") ?? 10);

    const startIndex = (page - 1) * limit;

    const paginatedBooks = books.slice(
      startIndex,
      startIndex + limit
    );

    const meta: IPaginationMeta = {
      totalPages: Math.ceil(books.length / limit),
      totalData: books.length,
      totalDataPerPage: limit,
      page,
      limit,
    };

    return HttpResponse.json<IResponseEntity<IBook[]>>({
      code: 200,
      status: true,
      message: "Berhasil",
      data: paginatedBooks,
      meta,
    });
  }),

  // GET: Detail buku
  http.get<{ id: string }>(
    "http://localhost:5173/books/:id",
    ({ params }) => {
      const id = Number(params.id);

      const book = books.find((item) => item.id === id);

      if (!book) {
        return HttpResponse.json<IResponseEntity<never>>(
          {
            code: 404,
            status: false,
            message: "Buku tidak ditemukan",
          },
          { status: 404 }
        );
      }

      return HttpResponse.json<IResponseEntity<IBook>>({
        code: 200,
        status: true,
        message: "Berhasil",
        data: book,
      });
    }
  ),

  // POST: Tambah buku
  http.post<never, Omit<IBook, "id">>(
    "http://localhost:5173/books",
    async ({ request }) => {
      const body = await request.json();

      const errors: string[] = [];

      if (!body.title?.trim()) {
        errors.push("title tidak boleh kosong");
      }

      if (!body.author?.trim()) {
        errors.push("author tidak boleh kosong");
      }

      if (
        typeof body.year !== "number" ||
        !Number.isInteger(body.year)
      ) {
        errors.push("year harus berupa angka");
      }

      if (errors.length > 0) {
        return HttpResponse.json<IResponseEntity<never>>(
          {
            code: 400,
            status: false,
            message: errors,
          },
          { status: 400 }
        );
      }

      const newBook: IBook = {
        id: Math.max(0, ...books.map((book) => book.id)) + 1,
        ...body,
      };

      books.push(newBook);

      return HttpResponse.json<IResponseEntity<IBook>>(
        {
          code: 201,
          status: true,
          message: "Buku berhasil ditambahkan",
          data: newBook,
        },
        { status: 201 }
      );
    }
  ),

  // PUT: Edit buku
  http.put<{ id: string }, Omit<IBook, "id">>(
    "http://localhost:5173/books/:id",
    async ({ params, request }) => {
      const id = Number(params.id);

      const index = books.findIndex((book) => book.id === id);

      if (index === -1) {
        return HttpResponse.json<IResponseEntity<never>>(
          {
            code: 404,
            status: false,
            message: "Buku tidak ditemukan",
          },
          { status: 404 }
        );
      }

      const body = await request.json();

      const updatedBook: IBook = {
        id,
        ...body,
      };

      books[index] = updatedBook;

      return HttpResponse.json<IResponseEntity<IBook>>({
        code: 200,
        status: true,
        message: "Buku berhasil diperbarui",
        data: updatedBook,
      });
    }
  ),
];