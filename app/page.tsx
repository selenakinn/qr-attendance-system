"use client";

import { useState } from "react";
import QRCode from "qrcode";

export default function Home() {
  const [name, setName] = useState("");
  const [qr, setQr] = useState("");

  const createEvent = async () => {
    try {
      const res = await fetch("/api/events", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name }),
      });

      const data = await res.json();
      console.log("DATA:", data);

      alert("Event oluşturuldu!");

      const qrData = await QRCode.toDataURL(data.id);
      setQr(qrData);
    } catch (err) {
      console.error("HATA:", err);
      alert("Bir hata oluştu");
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Event Oluştur</h1>

      <input
        type="text"
        placeholder="Event adı gir"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={createEvent}>Oluştur</button>

      {qr && (
        <div style={{ marginTop: 20 }}>
          <h3>QR Kod:</h3>
          <img src={qr} />
        </div>
      )}
    </div>
  );
}
