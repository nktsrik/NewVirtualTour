"use client";

import { useState } from "react";

export default function TambahVirtualTour() {
  const [nama, setNama] = useState("");
  const [file, setFile] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();

    const formData = new FormData();
    formData.append("nama", nama);
    formData.append("file", file);

    fetch("/api/virtual", {
      method: "POST",
      body: formData,
    }).then(() => {
      alert("Virtual Tour berhasil ditambahkan");
      window.location.href = "/pengelola/virtual";
    });
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4 text-[#16341B]">Tambah Virtual Tour</h1>

      <form onSubmit={handleSubmit} className="space-y-4">

        <div>
          <label>Nama Virtual Tour</label>
          <input
            type="text"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            className="border p-2 w-full"
            required
          />
        </div>

        <div>
          <label>Upload File 360° (JPG/PNG)</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files[0])}
            required
          />
        </div>

        <button className="bg-[#16341B] text-white px-4 py-2 rounded-lg">Simpan</button>
      </form>
    </div>
  );
}
