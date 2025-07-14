const ReceiptView = ({ transaction }) => {
  if (!transaction) return null;

  return (
    <div id="receipt-print-content" style={{ width: '58mm', fontFamily: 'monospace', fontSize: 10 }}>
      <div style={{ textAlign: "center", fontWeight: "bold" }}>RAJA PENTOL</div>
      <div style={{ textAlign: "center" }}>{new Date(transaction.updated_at).toLocaleString()}</div>
      <hr />
      <div>Kode: {transaction.kode_transaksi}</div>
      <div>Meja: {transaction.nomor_meja}</div>
      <div>Pelanggan: {transaction.nama_pelanggan}</div>
      <div>Metode: {transaction.metode_pembayaran}</div>
      <div>Jenis: {transaction.jenis_pesanan}</div>
      <div>Status: {transaction.status}</div>
      <hr />
      {transaction.items.map((item, index) => (
        <div key={index}>
          <div>{item.name}</div>
          <div>{item.quantity} x {item.price}{item.discount ? ` - ${item.discount}%` : ""} = {item.total_price}</div>
        </div>
      ))}
      <hr />
      <div style={{ fontWeight: "bold", display: "flex", justifyContent: "space-between" }}>
        <span>Subtotal:</span>
        <span>{transaction.subtotal}</span>
      </div>
      <div style={{ textAlign: "center", marginTop: 8 }}>Terima kasih!</div>
    </div>
  );
};

export default ReceiptView;
