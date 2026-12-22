import { z } from "zod";

export const bookSchema = z.object({
    title: z.string().min(1, "Judul buku wajib diisi"),
    author: z.string().min(1, "Nama penulis wajib diisi"),
    year: z
        .number()
        .int("tahun harus berupa bilangan bulat")
        .min(1000, "Tahun tidak valid")
        .max(9999,"Tahun tidak valid"),
})

export type BookFromData = z.infer<typeof bookSchema>;