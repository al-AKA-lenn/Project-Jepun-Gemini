// =============================================
//  NIHONGO YOMI — AUTHENTICATION SYSTEM
// =============================================

document.addEventListener("DOMContentLoaded", () => {
  const loginSection = document.getElementById("section-login");
  const homeSection  = document.getElementById("section-home");
  const loginForm    = document.getElementById("loginForm");
  const usernameInput = document.getElementById("usernameInput");
  const userGreeting = document.getElementById("userGreeting");
  const logoutBtn    = document.getElementById("logoutBtn");

  // Cek apakah user sudah login sebelumnya
  const savedName = localStorage.getItem("nihongo_user");

  if (savedName) {
    // Jika sudah ada nama, langsung ke halaman utama dan set ucapan selamat datang
    showMainPage(savedName);
  } else {
    // Jika belum login, paksa tampilkan halaman login
    showLoginPage();
  }

  // Proses saat tombol login ditekan
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const inputName = usernameInput.value.trim();

      if (inputName !== "") {
        // Simpan nama ke localStorage browser
        localStorage.setItem("nihongo_user", inputName);
        showMainPage(inputName);
      } else {
        alert("Silakan masukkan nama Anda terlebih dahulu!");
      }
    });
  }

  // Proses saat tombol logout ditekan
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("nihongo_user");
      if (usernameInput) usernameInput.value = "";
      showLoginPage();
    });
  }

  function showMainPage(name) {
    // Sembunyikan form login, tampilkan konten utama
    if (loginSection) loginSection.style.display = "none";
    if (homeSection) homeSection.classList.add("active");
    
    // Tampilkan navbar dan elemen pendukung lainnya
    document.querySelector("nav")?.classList.remove("hidden-auth");
    document.getElementById("bgBubbles")?.classList.remove("hidden-auth");

    // Ubah teks menjadi "Halo lenn!" atau sesuai nama yang diinput
    if (userGreeting) {
      userGreeting.innerHTML = `Halo <span style="color: var(--color-primary); font-weight: bold;">${name}</span>!`;
    }
  }

  function showLoginPage() {
    // Tampilkan form login, sembunyikan halaman utama & navbar
    if (loginSection) loginSection.style.display = "flex";
    if (homeSection) homeSection.classList.remove("active");
    
    document.querySelector("nav")?.classList.add("hidden-auth");
    document.getElementById("bgBubbles")?.classList.add("hidden-auth");
    
    // Sembunyikan semua section aplikasi lainnya agar tidak tembus
    document.querySelectorAll(".section").forEach(s => {
      if(s.id !== "section-login") s.classList.remove("active");
    });
  }
});