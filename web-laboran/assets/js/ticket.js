ibiInitPage(function () {
  const form = document.getElementById("ticket-form");
  const formArea = document.getElementById("form-area");
  const successPanel = document.getElementById("success-panel");
  const quotaBanner = document.getElementById("quota-banner");
  const asideQuota = document.getElementById("aside-quota");
  const submitBtn = document.getElementById("submit-btn");
  const resetBtn = document.getElementById("reset-form");
  const actionNote = document.getElementById("form-action-note");

  let lastCreatedCode = null;

  const chips = document.getElementById("category-chips");
  chips.innerHTML = IBI_CATEGORIES.map(
    (cat) => `<label class="chip">
      <input type="radio" name="category" value="${cat.id}">
      <span>${icon(cat.icon)}${ibiEscape(cat.label)}</span>
    </label>`
  ).join("");

  const initialCategory = new URLSearchParams(window.location.search).get("kategori");
  if (initialCategory) {
    const match = Array.from(chips.querySelectorAll('input[name="category"]')).find(
      (radio) => radio.value === initialCategory
    );
    if (match) match.checked = true;
  }

  const desc = document.getElementById("description");
  const descCount = document.getElementById("desc-count");
  const updateCount = () => {
    descCount.textContent = String(desc.value.length);
  };
  desc.addEventListener("input", updateCount);
  updateCount();

  function renderQuotaState() {
    const q = ibiQuotaStatus();

    if (asideQuota) {
      asideQuota.innerHTML = `
        <div class="quota-meter__row">
          <span class="quota-meter__count"><strong>${q.used}</strong> / ${q.max} tiket hari ini</span>
          ${q.isFull ? ibiStatusBadge("full") : ibiStatusBadge("masuk", { label: `Sisa ${q.remaining}` })}
        </div>
        <div class="quota-meter__track" role="progressbar" aria-valuenow="${q.used}" aria-valuemin="0" aria-valuemax="${q.max}" aria-label="Kuota tiket harian">
          <span class="quota-meter__fill${q.isFull ? " is-full" : ""}" style="--progress:${q.percent / 100}"></span>
        </div>`;
    }

    if (quotaBanner) {
      if (q.isFull) {
        quotaBanner.className = "quota-banner quota-banner--full";
        quotaBanner.innerHTML = `
          <div class="quota-banner__head">
            ${icon("lock", "", 18)}
            <strong>Kuota tiket harian penuh (${q.used}/${q.max})</strong>
            ${ibiStatusBadge("full")}
          </div>
          <p>
            Batas penerimaan maksimal <strong>${q.max} tiket per hari</strong> telah tercapai.
            Status sistem otomatis menjadi <strong>Full tiket</strong> dan pengiriman tiket baru
            ditutup sementara hingga besok. Anda tetap dapat memantau tiket yang sudah ada atau
            membuka panduan mandiri.
          </p>
          <div class="btn-row mt-2">
            <a class="btn btn--dark btn--sm" href="lacak.html">Lacak tiket Anda</a>
            <a class="btn btn--outline btn--sm" href="pengetahuan.html">Buka basis pengetahuan</a>
          </div>`;
      } else {
        quotaBanner.className = "quota-banner";
        quotaBanner.innerHTML = `
          <div class="quota-banner__head">
            ${icon("calendar", "", 16)}
            <span>Kuota hari ini: <strong>${q.used} / ${q.max} tiket</strong> · tersisa <strong>${q.remaining}</strong> slot</span>
          </div>`;
      }
    }

    const fieldsets = form.querySelectorAll("fieldset");
    fieldsets.forEach((fs) => {
      fs.disabled = q.isFull;
    });
    submitBtn.disabled = q.isFull;
    resetBtn.disabled = q.isFull;
    form.classList.toggle("is-locked", q.isFull);
    if (actionNote) {
      actionNote.textContent = q.isFull
        ? "Status: Full tiket — pengiriman tiket baru ditutup sampai besok."
        : "Kode tiket muncul setelah laporan terkirim.";
    }
  }

  const fields = ["name", "ident", "role", "email", "phone", "title", "category", "location", "description"];

  function fieldBox(name) {
    return form.querySelector(`[data-field="${name}"]`);
  }

  function setError(name, message) {
    const box = fieldBox(name);
    if (!box) return;
    box.classList.toggle("has-error", Boolean(message));
    const errEl = box.querySelector(".field__error");
    const errId = errEl && errEl.id ? errEl.id : `err-${name}`;
    if (errEl) {
      errEl.id = errId;
      errEl.textContent = message || "";
    }
    box.querySelectorAll("input, select, textarea").forEach((el) => {
      if (message) {
        el.setAttribute("aria-invalid", "true");
        el.setAttribute("aria-describedby", errId);
      } else {
        el.removeAttribute("aria-invalid");
        if (el.getAttribute("aria-describedby") === errId) {
          el.removeAttribute("aria-describedby");
        }
      }
    });
  }

  function clearError(name) {
    const box = fieldBox(name);
    if (box && box.classList.contains("has-error")) setError(name, "");
  }

  const validators = {
    name: () => (form.name.value.trim().length >= 3 ? "" : "Nama minimal 3 karakter."),
    ident: () => {
      const v = form.ident.value.trim();
      if (!v) return "NIM atau NIP wajib diisi.";
      return v.length >= 4 ? "" : "NIM/NIP minimal 4 karakter.";
    },
    role: () => (form.role.value ? "" : "Pilih peran Anda."),
    email: () => {
      const v = form.email.value.trim();
      if (!v) return "Email wajib diisi.";
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
        ? ""
        : "Gunakan format email seperti nama@ibi-k57.ac.id.";
    },
    phone: () => {
      const v = form.phone.value.trim();
      if (!v) return "";
      const digits = v.replace(/\D/g, "");
      return digits.length >= 8 && digits.length <= 15 ? "" : "Nomor WhatsApp tidak valid.";
    },
    title: () => {
      const v = form.title.value.trim();
      if (!v) return "Judul kendala wajib diisi.";
      return v.length >= 8 ? "" : "Judul minimal 8 karakter.";
    },
    category: () =>
      form.querySelector('input[name="category"]:checked') ? "" : "Pilih satu kategori kendala.",
    location: () => {
      const v = form.location.value.trim();
      if (!v) return "Lokasi atau ruangan wajib diisi.";
      return v.length >= 3 ? "" : "Lokasi minimal 3 karakter.";
    },
    description: () => {
      const v = form.description.value.trim();
      if (!v) return "Deskripsi kendala wajib diisi.";
      return v.length >= 20 ? "" : `Deskripsi minimal 20 karakter (saat ini ${v.length}).`;
    },
  };

  function validateField(name) {
    const message = validators[name] ? validators[name]() : "";
    setError(name, message);
    return !message;
  }

  fields.forEach((name) => {
    const box = fieldBox(name);
    if (!box) return;
    box.addEventListener("input", () => clearError(name));
    box.addEventListener("change", () => clearError(name));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (ibiQuotaStatus().isFull) {
      renderQuotaState();
      ibiToast("Kuota harian penuh (15/15). Status: Full tiket.");
      return;
    }

    const invalid = fields.filter((name) => !validateField(name));

    if (invalid.length) {
      const first = fieldBox(invalid[0]);
      const target = first.querySelector("input, select, textarea");
      if (target) target.focus();
      if (first) first.scrollIntoView({ behavior: ibiScrollBehavior(), block: "center" });
      ibiToast(`Periksa ${invalid.length} kolom yang belum lengkap.`);
      return;
    }

    const selectedCategory = form.querySelector('input[name="category"]:checked').value;
    const priority = form.querySelector('input[name="priority"]:checked');

    const result = ibiCreateTicket({
      name: form.name.value,
      ident: form.ident.value,
      role: form.role.value,
      email: form.email.value,
      phone: form.phone.value,
      title: form.title.value,
      category: selectedCategory,
      location: form.location.value,
      device: form.device.value,
      priority: priority ? priority.value : "sedang",
      description: form.description.value,
    });

    if (!result.ok) {
      renderQuotaState();
      ibiToast("Kuota harian penuh (15/15). Status: Full tiket.");
      return;
    }

    showSuccess(result.ticket, result.quota);
  });

  function showSuccess(ticket, quota) {
    lastCreatedCode = ticket.code;
    document.getElementById("success-code").textContent = ticket.code;
    document.getElementById("success-track").href = `lacak.html?tiket=${encodeURIComponent(ticket.code)}`;

    const quotaNote = document.getElementById("success-quota-note");
    const newTicketBtn = document.getElementById("new-ticket");
    const q = quota || ibiQuotaStatus();
    if (quotaNote) {
      if (q.isFull) {
        quotaNote.innerHTML = `${ibiStatusBadge("full")} Tiket ini adalah tiket ke-${q.max} hari ini. Kuota harian kini penuh hingga besok.`;
        quotaNote.classList.remove("hide");
      } else {
        quotaNote.textContent = "";
        quotaNote.classList.add("hide");
      }
    }
    if (newTicketBtn) {
      newTicketBtn.textContent = q.isFull ? "Lihat status kuota" : "Buat tiket lain";
    }

    const urgency = IBI_PRIORITY[ticket.priority] || IBI_PRIORITY.sedang;
    document.getElementById("success-summary").innerHTML = `
      <div class="summary-box__title">${ibiEscape(ticket.title)}</div>
      <div><dt>Status</dt><dd>${ibiStatusBadge(ticket.status)}</dd></div>
      <div><dt>Kategori</dt><dd>${ibiEscape(ibiCategory(ticket.category).label)}</dd></div>
      <div><dt>Lokasi / Ruangan</dt><dd>${ibiEscape(ticket.location)}</dd></div>
      <div><dt>Nama perangkat</dt><dd>${ibiEscape(ticket.device || "—")}</dd></div>
      <div><dt>Prioritas</dt><dd>${ibiEscape(urgency.label)}</dd></div>
      <div><dt>Pelapor</dt><dd>${ibiEscape(ticket.requester.name)} (${ibiEscape(ticket.requester.ident)})</dd></div>
      <div><dt>Dibuat</dt><dd>${ibiDateTime(ticket.createdAt)}</dd></div>
    `;

    formArea.classList.add("hide");
    quotaBanner.classList.add("hide");
    const pageHead = document.querySelector(".page-head");
    if (pageHead) pageHead.classList.add("hide");
    successPanel.classList.remove("hide");
    window.scrollTo({ top: 0, behavior: ibiScrollBehavior() });
    successPanel.focus({ preventScroll: true });
    ibiToast(`Tiket ${ticket.code} terkirim.`);
  }

  let copyResetTimer = null;
  const copyBtn = document.getElementById("copy-code");
  const copyLabel = document.getElementById("copy-code-label");
  copyBtn.addEventListener("click", async () => {
    const code = document.getElementById("success-code").textContent;
    const ok = await ibiCopy(code);
    if (ok) {
      copyBtn.classList.add("is-swapped");
      if (copyLabel) copyLabel.textContent = "Tersalin";
      clearTimeout(copyResetTimer);
      copyResetTimer = setTimeout(() => {
        copyBtn.classList.remove("is-swapped");
        if (copyLabel) copyLabel.textContent = "Salin kode";
      }, 2000);
    }
    ibiToast(ok ? "Kode tiket disalin." : "Gagal menyalin — salin manual kode tiket.");
  });

  document.getElementById("success-dl-xlsx").addEventListener("click", () => {
    if (lastCreatedCode) ibiDownloadTicketExcel(lastCreatedCode);
  });

  document.getElementById("success-dl-docx").addEventListener("click", () => {
    if (lastCreatedCode) ibiDownloadTicketWord(lastCreatedCode);
  });

  document.getElementById("new-ticket").addEventListener("click", () => {
    form.reset();
    fields.forEach((name) => setError(name, ""));
    updateCount();
    successPanel.classList.add("hide");
    const pageHead = document.querySelector(".page-head");
    if (pageHead) pageHead.classList.remove("hide");
    quotaBanner.classList.remove("hide");
    formArea.classList.remove("hide");
    renderQuotaState();
    window.scrollTo({ top: 0, behavior: ibiScrollBehavior() });
    if (!ibiQuotaStatus().isFull) {
      setTimeout(() => form.name.focus(), 250);
    }
  });

  form.addEventListener("reset", () => {
    setTimeout(() => {
      fields.forEach((name) => setError(name, ""));
      updateCount();
    }, 0);
  });

  renderQuotaState();

  window.addEventListener("storage", (e) => {
    if (e.key !== IBI_STORE_KEY) return;
    IBI.state = ibiLoadState();
    renderQuotaState();
  });
});
