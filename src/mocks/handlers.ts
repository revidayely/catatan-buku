import { authHandler } from "./handlers/auth.handler";
import { booksHandler } from "./handlers/book.handler";

export const handlers = [
  ...authHandler,
  ...booksHandler,
];