const BASE_URL = (function () {
  try {
    if (document.currentScript && document.currentScript.src) {
      return document.currentScript.src.replace(/\/js\/config\.js(\?.*)?$/, '');
    }
  } catch (e) {}
  return '';
})();

function resolveUrl(path) {
  if (!path) return BASE_URL ? `${BASE_URL}/index.html` : 'index.html';
  if (/^(https?:\/\/|mailto:|tel:|data:|#|javascript:)/i.test(path)) return path;
  const clean = path.replace(/^\.?\//, '');
  return BASE_URL ? `${BASE_URL}/${clean}` : `/${clean}`;
}

function resolveAsset(path) {
  if (!path) return resolveUrl('assets/images/gedung.jpg');
  if (/^(https?:\/\/|data:)/i.test(path)) return path;
  const clean = path.replace(/^\.?\//, '');
  return BASE_URL ? `${BASE_URL}/${clean}` : `/${clean}`;
}

const CONFIG = {
  INSTITUTION_NAME: "Institut Bisnis dan Informatika Kosgoro 1957",
  SHORT_NAME: "IBIK 1957",
  FOUNDATION: "Yayasan Universitas Kosgoro 1957",
  URLS: {
    PMB: "https://pmb.ibi-k57.ac.id/",
    LABORAN: "https://laboran.ibi-k57.ac.id/",
    PERPUSTAKAAN: "https://perpustakaan.ibi-k57.ac.id/",
    THIRD_SERVICE: "https://layanan3.ibi-k57.ac.id/"
  },
  CONTACT: {
    ADDRESS: "Jl. M. Kahfi II No. 33, Lenteng Agung, Jagakarsa, Jakarta Selatan 12610",
    PHONE: "(021) 7888899",
    WHATSAPP: "6281288881957",
    EMAIL: "info@ibi-k57.ac.id",
    HOURS: "Senin - Jumat: 08.00 - 16.00 WIB | Sabtu: 08.00 - 14.00 WIB",
    INSTAGRAM: "https://instagram.com/ibik1957_official",
    MAPS_EMBED: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.34091924614!2d106.8242!3d-6.3508!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMjEnMDIuOSJTIDEwNsKwNDknMjcuMSJF!5e0!3m2!1sid!2sid!4v1620000000000!5m2!1sid!2sid"
  }
};
