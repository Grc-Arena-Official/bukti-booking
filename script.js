const files = [
  "Booking INV-20250731-8476.pdf",
  "Booking INV-20250801-1547.pdf",
  "Booking INV-20250801-2022.pdf",
  "Booking INV-20250801-2369.pdf",
  "Booking INV-20250801-3112.pdf",
  "Booking INV-20250801-3630.pdf",
  "Booking INV-20250801-4547.pdf",
  "Booking INV-20250801-5443.pdf",
  "Booking INV-20250801-9500.pdf",
  "Booking INV-20250801-9514.pdf",
  "Booking INV-20250801-9523.pdf",
  "Booking INV-20250802-3520.pdf",
  "Booking INV-20250802-4595.pdf",
  "Booking INV-20250802-6668.pdf",
  "Booking INV-20250802-8336.pdf",
  "Booking INV-20250802-9145.pdf",
  "Booking INV-20250802-9616.pdf",
  "Booking INV-20250802-9802.pdf"
];

function searchPDF() {
  const input = document.getElementById("searchInput").value.trim();
  const resultDiv = document.getElementById("result");

  if (!/^\d{4}$/.test(input)) {
    resultDiv.innerHTML = "<p style='color:red;'>Masukkan 4 digit angka terakhir invoice.</p>";
    return;
  }

  const found = files.find(filename => filename.endsWith(`-${input}.pdf`));

  if (found) {
    const filepath = `pdf/${found}`;
    resultDiv.innerHTML = `
      <p><strong>Menampilkan:</strong> ${found}</p>
      <iframe src="${filepath}" width="100%" height="600px"></iframe>
    `;
  } else {
    resultDiv.innerHTML = "<p style='color:red;'>File tidak ditemukan. Pastikan nomor benar.</p>";
  }
}
