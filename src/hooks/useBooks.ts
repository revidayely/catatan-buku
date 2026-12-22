import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { getBooks } from "../services/book.service";
import type { IBookQuery } from "../types/api";

export function useBooks( params: IBookQuery) {
    return useQuery({
        queryKey: ['books', params],
        queryFn: () => getBooks(params),
        placeholderData: keepPreviousData,
    });
}