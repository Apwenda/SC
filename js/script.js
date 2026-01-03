// FILTER MENU
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    document.querySelectorAll(".menu-item").forEach(item => {
      item.style.display =
        filter === "all" || item.dataset.category === filter
          ? "block"
          : "none";
    });
  });
});

// BEST SELLER OTOMATIS
let items = document.querySelectorAll(".menu-item");
let maxSold = Math.max(...[...items].map(i => i.dataset.sold));

items.forEach(item => {
  if (item.dataset.sold == maxSold) {
    item.querySelector(".star").classList.remove("d-none");
  }
});

// ORDER WHATSAPP
function orderWA(nama, harga) {
  let phone = "6281274973062";
  let text = `Halo Secret Cafe,%0ASaya mau pesan:%0A${nama}%0AHarga: Rp ${harga}`;
  window.open(`https://wa.me/${phone}?text=${text}`, "_blank");
}

//typing-text
const texts = [
  "Kopi Lokal, Berkualitas!",
  "Suasana Nyaman, Bersih!"
];

let lineIndex = 0;
let charIndex = 0;

function typeLine() {
  if (lineIndex >= texts.length) return;

  const currentLine = document.getElementById(`line${lineIndex + 1}`);

  if (charIndex < texts[lineIndex].length) {
    currentLine.textContent += texts[lineIndex].charAt(charIndex);
    charIndex++;
    setTimeout(typeLine, 90); // kecepatan mengetik
  } else {
    charIndex = 0;
    lineIndex++;
    setTimeout(typeLine, 600); // jeda antar baris
  }
}

// mulai saat halaman dibuka
document.addEventListener("DOMContentLoaded", typeLine);

//loop typing-text
setInterval(() => {
  document.getElementById("line1").textContent = "";
  document.getElementById("line2").textContent = "";
  lineIndex = 0;
  charIndex = 0;
  typeLine();
}, 10000);

const filterButtons = document.querySelectorAll('.filter-btn');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {

    // hapus active dari semua tombol
    filterButtons.forEach(b => b.classList.remove('active'));

    // tambahkan active ke tombol yang diklik
    btn.classList.add('active');

  });
});
