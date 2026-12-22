
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { bookSchema } from "../../schemas/book.schema";
import type { BookFromData } from "../../schemas/book.schema";
import type { IBook } from "../../types/book";
import { createBook, updateBook } from "../../services/book.service";
import { getApiErrorMessage } from "../../utils/api-error";

interface BookFormProps {
    selectedBook?: IBook | null;
    onCancel?: () => void;
}

export function BookForm({
    selectedBook = null,
    onCancel,
}: BookFormProps) {
    const queryClient = useQueryClient();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<BookFromData>({
        resolver: zodResolver(bookSchema),
        defaultValues: {
            title: "",
            author: "",
            year: new Date().getFullYear(),
        },
    });

    useEffect(() => {
        if (selectedBook) {
            reset({
                title: selectedBook.title,
                author: selectedBook.author,
                year: selectedBook.year,
            });
        } else {
            reset({
                title: "",
                author: "",
                year: new Date().getFullYear(),
            });
        }
    }, [selectedBook, reset]);

    const bookMutation = useMutation({
        mutationFn: (values: BookFromData) => {
            if (selectedBook) {
                return updateBook(selectedBook.id, values);
            }

            return createBook(values);
        },

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["books"],
            });

            reset();
            onCancel?.();
        },
    });

    const onSubmit = (values: BookFromData) => {
        bookMutation.mutate(values);
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4 border border-[#E5E1D8] bg-white p-5 sm:p-6"
        >
            <h2 className="font-serif text-xl font-normal text-[#292820]">
                {selectedBook ? "Edit Buku" : "Tambah Buku"}
            </h2>

            <div>
                <label className="mb-1.5 block text-sm font-medium text-[#292820]">
                    Judul Buku
                </label>

                <input
                    {...register("title")}
                    placeholder="Masukkan judul buku"
                    className="min-h-11 w-full rounded-sm border border-[#E5E1D8] bg-white px-3 py-2 text-sm text-[#292820] placeholder:text-[#A49F93] focus:border-[#59634A] focus:outline-none focus:ring-2 focus:ring-[#59634A]/15"
                />

                {errors.title && (
                    <p className="mt-1 text-sm text-red-700">
                        {errors.title.message}
                    </p>
                )}
            </div>

            <div>
                <label className="mb-1.5 block text-sm font-medium text-[#292820]">
                    Penulis
                </label>

                <input
                    {...register("author")}
                    placeholder="Masukkan nama penulis"
                    className="min-h-11 w-full rounded-sm border border-[#E5E1D8] bg-white px-3 py-2 text-sm text-[#292820] placeholder:text-[#A49F93] focus:border-[#59634A] focus:outline-none focus:ring-2 focus:ring-[#59634A]/15"
                />

                {errors.author && (
                    <p className="mt-1 text-sm text-red-700">
                        {errors.author.message}
                    </p>
                )}
            </div>

            <div>
                <label className="mb-1.5 block text-sm font-medium text-[#292820]">
                    Tahun Terbit
                </label>

                <input
                    type="number"
                    {...register("year", { valueAsNumber: true })}
                    className="min-h-11 w-full rounded-sm border border-[#E5E1D8] bg-white px-3 py-2 text-sm text-[#292820] focus:border-[#59634A] focus:outline-none focus:ring-2 focus:ring-[#59634A]/15"
                />

                {errors.year && (
                    <p className="mt-1 text-sm text-red-700">
                        {errors.year.message}
                    </p>
                )}
            </div>

            {bookMutation.isError && (
                <p className="border-l-2 border-red-700 pl-3 text-sm text-red-700">
                    {getApiErrorMessage(bookMutation.error)}
                </p>
            )}

            {bookMutation.isSuccess && (
                <p className="border-l-2 border-[#59634A] pl-3 text-sm text-[#59634A]">
                    Buku berhasil {selectedBook ? "diperbarui" : "ditambahkan"}!
                </p>
            )}

            <div className="flex flex-wrap gap-2 pt-1">
                <button
                    type="submit"
                    disabled={bookMutation.isPending}
                    className="min-h-11 rounded-sm bg-[#59634A] px-5 text-sm font-medium text-white transition-colors hover:bg-[#48523B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#59634A] disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {bookMutation.isPending
                        ? "Menyimpan..."
                        : selectedBook
                            ? "Simpan Perubahan"
                            : "Simpan Buku"}
                </button>

                {selectedBook && (
                    <button
                        type="button"
                        onClick={onCancel}
                        className="min-h-11 rounded-sm border border-[#E5E1D8] bg-white px-5 text-sm font-medium text-[#59634A] transition-colors hover:border-[#59634A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#59634A]"
                    >
                        Batal
                    </button>
                )}
            </div>
        </form>
    );
}
