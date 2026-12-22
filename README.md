# Catatan Buku — Digital Editorial Library

Aplikasi web untuk mengelola koleksi buku secara digital dengan antarmuka minimalis bergaya **Editorial Admin**. Dibangun menggunakan **React** dan **TypeScript** dengan dukungan pengelolaan *state*, validasi form, autentikasi, serta simulasi REST API menggunakan Mock Service Worker (MSW).



## Project Identity

- **Project Name:** Catatan Buku
- **Track:** Frontend Web
- **Core Stack:** React, TypeScript, Vite, Tailwind CSS
- **Repository:** `https://github.com/revidayely/catatan-buku`

## Key Features

| Fitur | Deskripsi |
| :--- | :--- |
| Authentication | Login dan logout pengguna (simulasi MSW) |
| Book Collection | Menampilkan daftar koleksi buku |
| Pagination | Membagi daftar buku berdasarkan halaman |
| Book Detail | Melihat informasi detail buku |
| Create Book | Menambahkan data buku baru |
| Update Book | Memperbarui informasi buku |
| Form Validation | Validasi input menggunakan Zod |
| Error Handling | Menangani respons error dari API |
| API Mocking | Simulasi backend REST API menggunakan MSW |
| Responsive UI | Tampilan menyesuaikan berbagai ukuran perangkat |

## Tech Stack & Dependencies

| Teknologi | Kegunaan |
| :--- | :--- |
| React | Membangun antarmuka pengguna |
| TypeScript | Menambahkan *static typing* |
| Vite | *Development server* dan *build tool* |
| Tailwind CSS | Mengatur tampilan dan *styling* |
| Axios | Melakukan HTTP *request* |
| TanStack Query | Mengelola *server state* dan *caching* |
| Zustand | Mengelola *authentication state* |
| React Hook Form | Mengelola input dan form |
| Zod | Melakukan validasi skema data |
| MSW | Melakukan simulasi REST API |

## Project Structure

```text
src/
├── components/
│   ├── book/
│   ├── forms/
│   │   ├── BooksForm.tsx
│   │   └── LoginForm.tsx
│   └── ui/
│       └── BookDashboard.tsx
├── hooks/
│   ├── useBookDetail.ts
│   ├── useBooks.ts
│   ├── useLogin.ts
│   ├── data/
│   │   └── books.ts
│   └── handlers/
│       ├── auth.handlers.ts
│       └── books.handler.ts
├── lib/
│   └── query-client.ts
├── mocks/
│   ├── browser.ts
│   ├── handlers.ts
│   ├── data/
│   │   └── books.ts
│   └── handlers/
│       ├── auth.handler.ts
│       └── book.handler.ts
├── providers/
│   └── query-provider.tsx
├── schemas/
│   ├── auth.schema.ts
│   └── book.schema.ts
├── services/
│   ├── api.ts
│   ├── auth.service.ts
│   └── book.service.ts
├── stores/
│   └── auth.store.ts
├── types/
│   ├── api.ts
│   ├── auth.ts
│   └── book.ts
├── utils/
│   └── api-error.ts
├── App.css
├── App.tsx
├── index.css
└── main.tsx
```

## Getting Started

### 1. Clone Repository

```bash
git clone [https://github.com/revidayely/catatan-buku.git](https://github.com/revidayely/catatan-buku.git)
cd catatan-buku
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Development Server

```bash
npm run dev
```

Akses aplikasi melalui browser di `http://localhost:5173`.

### 4. Additional Verification Commands

```bash
npm run build
npm run lint
```

## Demo Account

Aplikasi menggunakan *mock authentication* untuk keperluan pengembangan dan pengujian lokal.

| Informasi | Nilai |
| :--- | :--- |
| Email | `tester@example.com` |
| Password | `password123` |

> **Catatan:** Kredensial di atas hanya berlaku untuk simulasi autentikasi menggunakan MSW.

## API Documentation

Backend disimulasikan menggunakan **Mock Service Worker (MSW)**.

### Available Endpoints

| Method | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| `POST` | `/auth/login` | Autentikasi pengguna |
| `GET` | `/books` | Mengambil daftar buku |
| `GET` | `/books/:id` | Mengambil detail buku |
| `POST` | `/books` | Menambahkan buku baru |
| `PUT` | `/books/:id` | Memperbarui data buku |

### Book Data Structure

```ts
interface IBook {
  id: number;
  title: string;
  author: string;
  year: number;
}
```

### API Response Wrapper

```ts
interface IResponseEntity<T> {
  code: number;
  status: boolean;
  message: string;
  data?: T;
  meta?: IPaginationMeta;
}
```

### HTTP Status Handling

| Status | Keterangan |
| :--- | :--- |
| `200` | Request berhasil |
| `201` | Data berhasil dibuat |
| `400` | Validasi atau request tidak valid |
| `401` | Sesi tidak valid atau berakhir |
| `404` | Data tidak ditemukan |
| `500` | Kesalahan server |

## Runtime Verification Screenshots

### 1. Login Page
![Login Page](docs/login.png)

### 2. Book Collection Dashboard
![Book Collection Dashboard](docs/dashboard.png)

### 3. Add Book Form
![Add Book Form](docs/book-form.png)

### 4. Inline Book Editing
![Inline Book Editing](docs/edit.png)

### 5. Book Detail
![Book Detail](docs/detail.png)


## Development Notes

- Aplikasi menggunakan MSW sebagai *mock backend*; data buku disimpan sementara di memori handler selama pengembangan.
- Autentikasi belum terhubung ke backend *production*.
- Dokumentasi fitur dan kontrak API mengikuti implementasi saat ini (`DELETE /books/:id` belum tersedia).