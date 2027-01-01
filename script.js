const tombolSalin = document.getElementById("salin-link");
const tombolTema = document.getElementById("toggle-tema");
const toast = document.getElementById("toast");
const KEY_TEMA = "tema-profil-wirya";
let timerToast;

function tampilkanToast(pesan) {
  toast.textContent = pesan;
  toast.classList.add("tampil");

  clearTimeout(timerToast);
  timerToast = setTimeout(() => {
    toast.classList.remove("tampil");
  }, 2200);
}

function terapkanTema(mode) {
  const isGelap = mode === "dark";
  document.body.classList.toggle("dark", isGelap);

  if (tombolTema) {
    tombolTema.textContent = isGelap ? "Mode Terang" : "Mode Gelap";
    tombolTema.setAttribute("aria-pressed", String(isGelap));
  }
}

// Muat tema yang tersimpan saat halaman dibuka
const temaTersimpan = localStorage.getItem(KEY_TEMA) || "light";
terapkanTema(temaTersimpan);

if (tombolTema) {
  tombolTema.addEventListener("click", () => {
    const sedangGelap = document.body.classList.contains("dark");
    const modeBaru = sedangGelap ? "light" : "dark";
    localStorage.setItem(KEY_TEMA, modeBaru);
    terapkanTema(modeBaru);
    tampilkanToast(modeBaru === "dark" ? "Mode gelap aktif" : "Mode terang aktif");
  });
}

if (tombolSalin) {
  tombolSalin.addEventListener("click", async () => {
    const url = window.location.href;

    try {
      await navigator.clipboard.writeText(url);
      tampilkanToast("Link website berhasil disalin!");
    } catch {
      tampilkanToast("Gagal menyalin otomatis, coba salin manual.");
    }
  });
}
