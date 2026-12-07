Student Management REST API
===========================

REST API sederhana untuk pengelolaan data siswa menggunakan Node.js dan Express.js.

Cara Menjalankan
----------------
1. Install dependency dengan perintah `npm install`
2. Jalankan server dengan perintah `npm run dev`
3. Buka `http://localhost:3000` di browser atau Thunder Client

Daftar Endpoint
---------------
- `GET /` : Cek status server
- `GET /api/students` : Menampilkan semua data siswa
- `GET /api/students/:id` : Menampilkan detail siswa berdasarkan ID
- `POST /api/students` : Menambahkan data siswa baru
- `PUT /api/students/:id` : Mengubah data siswa berdasarkan ID
- `DELETE /api/students/:id` : Menghapus data siswa berdasarkan ID