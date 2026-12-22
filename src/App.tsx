
import { useState } from "react";
import { useBooks } from "./hooks/useBooks";
import { LoginForm } from "./components/forms/LoginForm";
import { BookDashboard } from "./components/ui/BookDashboard";
import { useAuthStore } from "./stores/auth.store";

function App() {
  const [page, setPage] = useState<number>(1);
  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated
  )

  const limit = 5;

  const { data, isPending, isError, error, isFetching } =
    useBooks({
      page,
      limit,
    });

  const totalPages = data?.meta?.totalPages ?? 1;
  const totalData = data?.meta?.totalData ?? 0;

  if (isPending) {
    return <p className="p-6">Memuat daftar buku...</p>;
  }

  if (isError) {
    return (
      <p className="p-6 text-red-500">
        Gagal mengambil data: {error.message}
      </p>
    );
  }

  return isAuthenticated? <BookDashboard /> : <LoginForm />;(
    <main className="min-h-screen bg-slate-100 px-4 py-8 text-slate-900">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-6 text-3xl font-bold">
          Catatan Buku
        </h1>

        <div className="space-y-3">
          {data?.data?.map((book) => (
            <article
              key={book.id}
              className="rounded-lg border bg-white p-4 shadow-sm"
            >
              <h2 className="font-bold">{book.title}</h2>
              <p className="text-sm text-slate-600">
                {book.author}
              </p>
              <p className="text-sm text-slate-500">
                Tahun: {book.year}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-center gap-4">
          <p className="text-sm text-slate-600">
            Halaman {page} dari {totalPages}
          </p>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setPage((prev) => prev - 1)}
              disabled={page === 1 || isFetching}
              className="rounded-lg bg-slate-800 px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              Sebelumnya
            </button>

            <button
              onClick={() => setPage((prev) => prev + 1)}
              disabled={page >= totalPages || isFetching}
              className="rounded-lg bg-blue-600 px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              Berikutnya
            </button>
          </div>

          <p className="text-sm text-slate-500">
            Total {totalData} buku
          </p>

          {isFetching && (
            <p className="text-sm text-blue-600">
              Memuat halaman...
            </p>
          )}
        </div>
      </div>
    </main>
  );
}

export default App;
