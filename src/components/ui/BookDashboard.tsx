import { useState } from "react";
import { useBooks } from "../../hooks/useBooks";
import { useAuthStore } from "../../stores/auth.store";
import { getApiErrorMessage } from "../../utils/api-error";
import { BookForm } from "../forms/BooksForm";
import type { IBook } from "../../types/book";
import { useBookDetail } from "../../hooks/useBookDetail";

export function BookDashboard() {
    const [page, setPage] = useState(1);
    const limit = 5;

    const [ selectedBook, setSelectedBook] = useState<IBook | null>(null);

    const { data, isLoading, isError, error, isFetching } = useBooks({
        page,
        limit,
    });

    const [selectedDetailId, setSelectedDetailId] = useState<number | null>(null);

    const {
    data: detailData,
    isLoading: isDetailLoading,
    isError: isDetailError,
    error: detailError,
} = useBookDetail(selectedDetailId);

    const logout = useAuthStore((state) => state.logout);

    const books = data?.data ?? [];
    const meta = data?.meta;

    const totalPages = meta?.totalPages ?? 1;

    if (isLoading) {
        return (
            <main className="min-h-screen bg-[#F7F5F0] px-5 py-16 text-center text-sm text-[#777469]">
                Memuat daftar buku...
            </main>
        );
    }

    if (isError) {
        return (
            <main className="min-h-screen bg-[#F7F5F0] px-5 py-16 text-center text-sm text-red-700">
                {getApiErrorMessage(error)}
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-[#F7F5F0] px-4 text-[#292820] sm:px-6">
            <div className="mx-auto max-w-7xl">
                <header className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-b border-[#E5E1D8] py-5">
                    <a href="#top" className="font-serif text-xl font-bold tracking-[0.18em] text-[#292820] no-underline">
                        Catatan Buku
                    </a>

                    <nav aria-label="Navigasi utama" className="flex flex-wrap items-center gap-3 text-sm sm:gap-6">
                        <a href="#collection" className="text-[#777469] no-underline transition-colors hover:text-[#59634A]">
                            Koleksi
                        </a>
                        <a href="#book-form" className="rounded-sm bg-[#59634A] px-4 py-2.5 font-medium text-white no-underline transition-colors hover:bg-[#48523B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#59634A]">
                            Add Book
                        </a>
                        <button
                            onClick={logout}
                            className="min-h-10 rounded-sm border border-[#E5E1D8] bg-transparent px-3 text-sm font-medium text-[#777469] transition-colors hover:border-[#A66A50] hover:text-[#A66A50] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#59634A]"
                        >
                            Logout
                        </button>
                    </nav>
                </header>

                <section id="top" className="grid gap-8 border-b border-[#E5E1D8] py-12 sm:py-16 md:grid-cols-[minmax(0,1.5fr)_minmax(14rem,0.7fr)] md:items-end md:gap-12">
                    <div>
                        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#A66A50]">
                            Arsip bacaan personal
                        </p>
                        <h1 className="max-w-3xl font-serif text-4xl font-normal leading-[1.12] tracking-tight text-[#292820] sm:text-5xl">
                            A curated collection of stories, ideas, and knowledge.
                        </h1>
                    </div>
                    <div className="max-w-md pb-1">
                        <p className="text-base leading-7 text-[#777469]">
                            Sebuah ruang tenang untuk menyimpan, menelusuri, dan kembali pada buku-buku pilihan.
                        </p>
                        {meta?.totalData !== undefined && (
                            <p className="mt-5 border-t border-[#E5E1D8] pt-4 text-sm text-[#777469]">
                                <span className="font-serif text-2xl text-[#59634A]">{meta.totalData}</span>{" "}
                                <span>buku dalam koleksi</span>
                            </p>
                        )}
                    </div>
                </section>

                <section id="book-form" className="scroll-mt-6 border-b border-[#E5E1D8] py-10">
                    <div className="grid gap-6 md:grid-cols-[minmax(12rem,0.7fr)_minmax(0,1.3fr)] md:gap-12">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A66A50]">
                                {selectedBook ? "Perbarui arsip" : "Perluas koleksi"}
                            </p>
                            <p className="mt-3 max-w-xs font-serif text-2xl leading-snug text-[#292820]">
                                Catat buku yang ingin selalu Anda ingat.
                            </p>
                        </div>
                        <BookForm
                            selectedBook={selectedBook}
                            onCancel={() => setSelectedBook(null)}
                        />
                    </div>
                </section>

                {selectedDetailId !== null && (
                    <section className="my-10 border-y border-[#E5E1D8] bg-white px-5 py-6 sm:px-8">
                        <div className="mb-6 flex items-center justify-between gap-4">
                            <div>
                                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#A66A50]">
                                    Dari koleksi
                                </p>
                                <h2 className="font-serif text-2xl font-normal text-[#292820]">
                                    Detail buku
                                </h2>
                            </div>

                            <button
                                onClick={() => setSelectedDetailId(null)}
                                className="min-h-10 rounded-sm border border-[#E5E1D8] px-3 text-sm text-[#777469] transition-colors hover:border-[#59634A] hover:text-[#59634A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#59634A]"
                            >
                                Tutup
                            </button>
                        </div>

                        {isDetailLoading && (
                            <p className="text-sm text-[#777469]">Memuat detail buku...</p>
                        )}

                        {isDetailError && (
                            <p className="text-sm text-red-700">
                                {getApiErrorMessage(detailError)}
                            </p>
                        )}

                        {detailData?.data && (
                            <div className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(12rem,0.6fr)] sm:items-end">
                                <h3 className="font-serif text-3xl font-normal leading-tight text-[#292820]">
                                    {detailData.data.title}
                                </h3>
                                <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[#E5E1D8] pt-4 text-sm sm:grid-cols-1">
                                    <div>
                                        <dt className="text-xs uppercase tracking-wide text-[#777469]">Penulis</dt>
                                        <dd className="mt-1 text-[#292820]">{detailData.data.author}</dd>
                                    </div>
                                    <div>
                                        <dt className="text-xs uppercase tracking-wide text-[#777469]">Tahun terbit</dt>
                                        <dd className="mt-1 text-[#292820]">{detailData.data.year}</dd>
                                    </div>
                                    <div>
                                        <dt className="text-xs uppercase tracking-wide text-[#777469]">ID</dt>
                                        <dd className="mt-1 text-[#292820]">{detailData.data.id}</dd>
                                    </div>
                                </dl>
                            </div>
                        )}
                    </section>
                )}

                <section id="collection" className="py-10 sm:py-12">
                    <div className="mb-7 flex flex-wrap items-end justify-between gap-3 border-b border-[#E5E1D8] pb-4">
                        <div>
                            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#A66A50]">
                                Jelajahi arsip
                            </p>
                            <h2 className="font-serif text-2xl font-normal text-[#292820] sm:text-3xl">
                                Koleksi buku
                            </h2>
                        </div>

                        {isFetching && (
                            <span className="text-sm text-[#777469]">Memperbarui koleksi...</span>
                        )}
                    </div>

                    {books.length === 0 ? (
                        <p className="border-y border-[#E5E1D8] py-12 text-center font-serif text-xl text-[#777469]">
                            Belum ada buku dalam koleksi.
                        </p>
                    ) : (
                        <div className="grid grid-cols-1 gap-x-5 gap-y-9 min-[480px]:grid-cols-2 sm:gap-x-6 sm:gap-y-10 md:grid-cols-3 xl:grid-cols-4">
                            {books.map((book) => (
                                <article key={book.id} className="group min-w-0">
                                    <div
                                        aria-hidden="true"
                                        className="relative mb-4 aspect-[3/4] overflow-hidden border border-[#E5E1D8] bg-[#ECEAE2] p-4 transition-colors group-hover:bg-[#E8E6DD]"
                                    >
                                        <div className="flex h-full items-center justify-center border border-[#D8D4C9]">
                                            <span className="h-16 w-16 rounded-full border border-[#C9C5B9] before:block before:h-px before:w-8 before:translate-x-3 before:translate-y-8 before:bg-[#A66A50]" />
                                        </div>
                                        <span className="absolute inset-y-0 left-0 w-1 bg-[#59634A]" />
                                    </div>

                                    <p className="mb-2 text-xs font-medium uppercase tracking-wide text-[#A66A50]">
                                        {book.year}
                                    </p>
                                    <h3 className="line-clamp-2 min-h-[3.5rem] font-serif text-xl leading-snug text-[#292820]">
                                        {book.title}
                                    </h3>
                                    <p className="mt-1 min-h-6 truncate text-sm text-[#777469]">
                                        {book.author}
                                    </p>

                                    <div className="mt-4 flex flex-wrap gap-2 border-t border-[#E5E1D8] pt-3">
                                        <button
                                            onClick={() => setSelectedDetailId(book.id)}
                                            className="min-h-10 flex-1 rounded-sm bg-[#59634A] px-3 text-xs font-medium text-white transition-colors hover:bg-[#48523B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#59634A]"
                                        >
                                            Lihat detail
                                        </button>
                                        <button
                                            onClick={() => setSelectedBook(book)}
                                            className="min-h-10 rounded-sm border border-[#E5E1D8] px-3 text-xs font-medium text-[#59634A] transition-colors hover:border-[#59634A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#59634A]"
                                        >
                                            Edit
                                        </button>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}

                    <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E1D8] pt-5">
                        <button
                            disabled={page <= 1}
                            onClick={() => setPage((prev) => prev - 1)}
                            className="min-h-10 rounded-sm border border-[#E5E1D8] px-4 text-sm font-medium text-[#59634A] transition-colors hover:border-[#59634A] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#59634A]"
                        >
                            Sebelumnya
                        </button>

                        <span className="text-sm text-[#777469]">
                            Halaman {page} dari {totalPages}
                        </span>

                        <button
                            disabled={page >= totalPages}
                            onClick={() => setPage((prev) => prev + 1)}
                            className="min-h-10 rounded-sm border border-[#E5E1D8] px-4 text-sm font-medium text-[#59634A] transition-colors hover:border-[#59634A] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#59634A]"
                        >
                            Berikutnya
                        </button>
                    </div>
                </section>
            </div>
        </main>
    );
}
