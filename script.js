const toggleTema = document.getElementById("toggle-tema");
const salinLink = document.getElementById("salin-link");
const toast = document.getElementById("toast");

const temaTersimpan = localStorage.getItem("tema");
if (temaTersimpan === "dark") {
  document.body.classList.add("dark");
  if (toggleTema) {
    toggleTema.textContent = "Mode Terang";
  }
}

function tampilkanToast(pesan) {
  if (!toast) return;
  toast.textContent = pesan;
  toast.classList.add("tampil");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.remove("tampil");
  }, 2200);
}

if (toggleTema) {
  toggleTema.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("tema", isDark ? "dark" : "light");
    toggleTema.textContent = isDark ? "Mode Terang" : "Mode Gelap";
    tampilkanToast(isDark ? "Mode gelap aktif" : "Mode terang aktif");
  });
}

if (salinLink) {
  salinLink.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      tampilkanToast("Link berhasil disalin");
    } catch {
      tampilkanToast("Gagal menyalin link");
    }
  });
}
