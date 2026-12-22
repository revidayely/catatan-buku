import { useQuery } from "@tanstack/react-query";
import { getBookById } from "../services/book.service";

export function useBookDetail(id:number | null) {
    return useQuery({
        queryKey: ["book",id],
        queryFn: () =>getBookById(id!),
        enabled: id !==null,
    })
}