/**
 * =========================================================================
 * 1. PUSAT PENGATURAN GAMBAR WEBSITE
 * Ubah path file lokal (img/...) di bawah ini apabila sewaktu-waktu
 * ingin mengganti gambar tanpa mengedit file HTML maupun CSS.
 * =========================================================================
 */
const SITE_IMAGES = {
  heroBg: "img/hero-tugu.jpg",
  sejarahArsip: "img/sejarah-arsip.jpg",
  museumDiorama: "img/museum-diorama.jpg",
  museumAudio: "img/museum-audio.jpg",
  museumArtefak: "img/museum-artefak.jpg",
  tokohBungTomo: "img/tokoh-bung-tomo.jpg",
  tokohGubernurSuryo: "img/tokoh-gubernur-suryo.jpg",
  tokohHasyimAsyari: "img/tokoh-hasyim-asyari.jpg",
  tokohMangoendiprodjo: "img/tokoh-mangoendiprodjo.jpg"
};

/**
 * =========================================================================
 * 2. PUSAT PENGATURAN EMAIL KONTAK & FEEDBACK WEBSITE
 * Ganti alamat email admin, subjek default, dan jam respon di bawah ini.
 * =========================================================================
 */
const SITE_CONTACT = {
  email: "firdaus.makarim21@gmail.com",
  emailSubjectDefault: "Pertanyaan / Masukan Website Museum Tugu Pahlawan",
  serviceHours: "Senin - Jumat, 08.00 - 16.00 WIB"
};

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

document.addEventListener("DOMContentLoaded", () => {
  // Terapkan gambar dari konfigurasi SITE_IMAGES
  document.querySelectorAll("[data-img-key]").forEach((imgEl) => {
    const key = imgEl.getAttribute("data-img-key");
    if (SITE_IMAGES[key]) {
      imgEl.src = SITE_IMAGES[key];
    }
  });

  document.querySelectorAll("[data-bg-key]").forEach((bgEl) => {
    const key = bgEl.getAttribute("data-bg-key");
    if (SITE_IMAGES[key]) {
      bgEl.style.backgroundImage = `url('${SITE_IMAGES[key]}')`;
    }
  });

  // Terapkan informasi Email Kontak dari SITE_CONTACT
  const defaultMailUrl = `mailto:${SITE_CONTACT.email}?subject=${encodeURIComponent(SITE_CONTACT.emailSubjectDefault)}`;
  const csEmailLink = document.getElementById("csEmailLink");
  const csHoursText = document.getElementById("csHoursText");
  const csDirectBtn = document.getElementById("csDirectBtn");

  if (csEmailLink) {
    csEmailLink.textContent = SITE_CONTACT.email;
    csEmailLink.href = defaultMailUrl;
  }
  if (csDirectBtn) {
    csDirectBtn.href = defaultMailUrl;
  }
  if (csHoursText) {
    csHoursText.textContent = SITE_CONTACT.serviceHours;
  }

  // Menu Navigasi Mobile
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  // Modal Detail Zona Museum
  const modal = document.getElementById("infoModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalClose = document.getElementById("modalClose");

  document.querySelectorAll(".feature-card").forEach((card) => {
    card.addEventListener("click", () => {
      modalTitle.textContent = card.getAttribute("data-modal-title");
      modalDesc.textContent = card.getAttribute("data-modal-desc");
      modal.classList.add("active");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  const closeModal = () => {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
  };

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  // Formulir Feedback Pengunjung (Khusus Email)
  const feedbackForm = document.getElementById("feedbackForm");
  const feedbackStatus = document.getElementById("feedbackStatus");

  if (feedbackForm && feedbackStatus) {
    feedbackForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const category = document.getElementById("feedbackCategory").value;
      const message = document.getElementById("feedbackMessage").value.trim();

      const emailBody =
        `Halo Admin Website Museum Tugu Pahlawan,

` +
        `Nama: ${name}
` +
        `Email Pengirim: ${email}
` +
        `Kategori: ${category}

` +
        `Pesan / Feedback:
${message}`;

      const mailForwardUrl = `mailto:${SITE_CONTACT.email}?subject=${encodeURIComponent("[Feedback Website] " + category)}&body=${encodeURIComponent(emailBody)}`;

      feedbackStatus.innerHTML =
        `Terima kasih, <strong>${escapeHtml(name)}</strong>! Format pesan feedback Anda sudah siap. ` +
        `Klik <a href="${mailForwardUrl}">Kirim via Aplikasi Email</a> untuk meneruskannya langsung ke admin.`;
      feedbackStatus.classList.add("show");
      feedbackForm.reset();
    });
  }
});
