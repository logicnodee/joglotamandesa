// components/Receipt.js
import React, { forwardRef } from "react";

const Receipt = forwardRef(({ payment, formatRupiah }, ref) => {
  return (
    <div ref={ref} style={{ fontFamily: "monospace", fontSize: "12px", width: "240px", padding: "10px" }}>
      <div style={{ textAlign: "center", fontWeight: "bold" }}>Joglo Taman Desa</div>
      <div style={{ textAlign: "center" }}>
        {new Date(payment.created_at).toLocaleString()}
      </div>
      <div style={{ borderTop: "1px dashed #000", margin: "4px 0" }} />

      <div>
        <div style={{ textTransform: "uppercase" }}>Kode: {payment.transaction.kode_transaksi}</div>
        <div>Pelanggan: {payment.transaction.nama_pelanggan}</div>
        <div>Metode: {payment.payment_method}</div>
        <div>
          Jenis:{" "}
          {payment.transaction.jenis_pesanan === "dinein" ? "Dine in" : "Take away"}
        </div>
      </div>

      <div style={{ borderTop: "1px dashed #000", margin: "4px 0" }} />

      {payment.transaction.items.map((item, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "6px",
          }}
        >
          <div>
            <div>
              <strong>{item.name}</strong> {item.note ? `- ${item.note}` : ""}
            </div>
            <div>{item.extra || ""}</div>
            <div style={{ fontSize: "11px", color: "#555" }}>
              {item.quantity} x {formatRupiah(item.price)}{" "}
              {item.discount ? `- ${item.discount}%` : ""}
            </div>
          </div>
          <div>{formatRupiah(item.total_price)}</div>
        </div>
      ))}

      <div style={{ borderTop: "1px dashed #000", margin: "4px 0" }} />

      <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "bold" }}>
        <span>Total:</span>
        <span>{formatRupiah(payment.transaction.subtotal)}</span>
      </div>

      <div style={{ textAlign: "center", marginTop: "8px" }}>Terima kasih!</div>
    </div>
  );
});

export default Receipt;
