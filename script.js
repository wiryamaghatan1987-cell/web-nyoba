const tombolSalin = document.getElementById("salin-link");
const toast = document.getElementById("toast");
let timerToast;

function tampilkanToast(pesan) {
  toast.textContent = pesan;
  toast.classList.add("tampil");

  clearTimeout(timerToast);
  timerToast = setTimeout(() => {
    toast.classList.remove("tampil");
  }, 2200);
}

tombolSalin.addEventListener("click", async () => {
  const url = window.location.href;

  try {
    await navigator.clipboard.writeText(url);
    tampilkanToast("Link website berhasil disalin!");
  } catch {
    tampilkanToast("Gagal menyalin otomatis, coba salin manual.");
  }
});