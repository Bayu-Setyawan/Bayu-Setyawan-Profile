// 1. Pengaturan Mode Gelap / Terang dengan LocalStorage
const tombolTema = document.getElementById('tombol-tema');
const body = document.body;

function terapkanTema(isDark) {
  if (isDark) {
    body.classList.add('dark-mode');
    tombolTema.textContent = '☀️ Mode Terang';
  } else {
    body.classList.remove('dark-mode');
    tombolTema.textContent = '🌙 Mode Gelap';
  }
}

const temaTersimpan = localStorage.getItem('temaPortofolio') === 'dark';
terapkanTema(temaTersimpan);

tombolTema.addEventListener('click', () => {
  const isDarkSekarang = !body.classList.contains('dark-mode');
  terapkanTema(isDarkSekarang);
  localStorage.setItem('temaPortofolio', isDarkSekarang ? 'dark' : 'light');
});

// 2. Filter Kategori Proyek
const tombolFilterList = document.querySelectorAll('.btn-filter');
const kartuProyekList = document.querySelectorAll('.kartu-proyek');

tombolFilterList.forEach((btn) => {
  btn.addEventListener('click', () => {
    const kategoriDipilih = btn.getAttribute('data-filter');

    tombolFilterList.forEach((b) => b.classList.remove('aktif'));
    btn.classList.add('aktif');

    kartuProyekList.forEach((kartu) => {
      const kategoriKartu = kartu.getAttribute('data-kategori');
      if (kategoriDipilih === 'semua' || kategoriKartu === kategoriDipilih) {
        kartu.classList.remove('tersembunyi');
      } else {
        kartu.classList.add('tersembunyi');
      }
    });
  });
});

// 3. Data Studi Kasus Proyek
const dataProyek = {
  rute: {
    kategori: 'Fleet Analytics & Efisiensi BBM',
    judul: 'Sistem Kontrol Rasio BBM, Kilometer & Rute Armada',
    konteks: 'Studi Kasus Operasional: Diva Elektronik / Candi Elektronik Sragen (2025 – 2026)',
    metrik: [
      { angka: '28 Unit', label: 'Armada Terpantau' },
      { angka: '211 Titik', label: 'Database Rute Toko' },
      { angka: '±120.000 km', label: 'Tracking / Bulan' }
    ],
    masalah: 'Pengelolaan 28 unit armada lintas divisi (Grosir, Retail, Teknisi AC, HRGA) dengan jarak tempuh rata-rata ±120.000 km per bulan membutuhkan kontrol ketat terhadap rasio konsumsi Solar dan Pertalite serta akurasi jarak pengiriman ke 211 toko tujuan (downline) yang tersebar hingga jarak 785 km.',
    solusi: 'Merancang sistem tracking terintegrasi di Microsoft Excel yang menghubungkan log odometer pengisian BBM dengan database standar jarak rute (+5% toleransi kemacetan/detour) dan benchmark rasio per jenis unit (7,0–8,0 km/L untuk Light Truck Canter/Elf dan 11,7–12,7 km/L untuk Pick Up Gran Max/Mega Carry). Sistem secara otomatis menghitung selisih sisa BBM dan memberi status kontrol (EFISIEN / BOROS).',
    hasil: 'Mempermudah audit penggunaan BBM bulanan (±12.500–13.200 liter/bulan), mendeteksi anomali pemborosan atau selisih odometer secara dini, serta menyediakan dashboard ringkasan pemakaian per divisi dan jenis pembayaran (Cash/Tempo) bagi manajemen.'
  },
  armada: {
    kategori: 'Fleet Maintenance & Kontrol Bengkel',
    judul: 'Sistem Tracking Servis & Riwayat Perbaikan Armada',
    konteks: 'Studi Kasus Operasional: Diva Elektronik / Candi Elektronik Sragen (2025 – 2026)',
    metrik: [
      { angka: '25+ Unit', label: 'Log Armada Terdata' },
      { angka: '4 Segmen', label: 'Truck, Grosir, Retail & Roda 3' },
      { angka: '6+ Bengkel', label: 'Rekapitulasi Vendor & SPK' }
    ],
    masalah: 'Pemantauan riwayat perawatan rutin (oli mesin, gardan, transmisi, filter, ban) dan perbaikan kerusakan teknis (mesin, kaki-kaki, kemudi/steer, kelistrikan) di berbagai bengkel rekanan rentan terselip atau berulang jika tidak dikelompokkan per kendaraan dan per bengkel.',
    solusi: 'Menyusun buku kerja pencatatan servis terstruktur yang memisahkan riwayat per unit kendaraan (berdasarkan kategori Truck, Pick Up Grosir, Pick Up Retail, dan unit Roda 3) sekaligus merekapitulasi transaksi per bengkel rekanan (bengkel umum, spesialis ban, oli, dealer resmi, dan aki) lengkap dengan rujukan SPK, rincian jasa vs suku cadang, serta potongan retur ban/aki bekas.',
    hasil: 'Memudahkan penelusuran histori kerusakan berulang per unit, mempermudah verifikasi nota/SPK bengkel dan potongan retur komponen, serta mendukung perencanaan perawatan preventif armada.'
  },
  sparepart: {
    kategori: 'Inventaris Sparepart & Google Sheets',
    judul: 'Sistem Tracking Amprahan & Stok Sparepart',
    konteks: 'Workflow Logistik Suku Cadang PT Sinarbali Binakarya',
    metrik: [
      { angka: 'Stok Rendah', label: 'Filter Otomatis Prioritas' },
      { angka: 'Fast / Slow', label: 'Klasifikasi Perputaran Item' },
      { angka: 'Nomor PO', label: 'Pelacakan Status Pengadaan' }
    ],
    masalah: 'Pengajuan amprahan suku cadang dari operasional/bengkel dan pemantauan stok gudang sering mengalami keterlambatan tindak lanjut pembelian atau penumpukan item lambat laku apabila rekapitulasi belum terstruktur dan belum terhubung dengan status nomor PO.',
    solusi: 'Membangun tracker amprahan dan inventaris suku cadang di Google Sheets/Excel menggunakan formula lookup serta penyaringan otomatis untuk menandai item berstatus stok rendah, mengelompokkan item fast-moving dan slow-moving, serta menyertakan kolom pelacakan nomor PO dengan menjaga kerahasiaan data harga pada tampilan operasional.',
    hasil: 'Mengatasi kelemahan sistem ERP Internal perusahaan dan Mempercepat identifikasi suku cadang kritis yang perlu segera dipesan, mempermudah pengecekan progres pengadaan melalui nomor PO, dan menghasilkan dokumentasi alur kerja inventaris yang rapi serta aman untuk portofolio.'
  }
};

// 4. Logika Buka & Tutup Modal
const modal = document.getElementById('modal-proyek');
const tombolTutup = document.getElementById('tutup-modal');

kartuProyekList.forEach((kartu) => {
  const bukaDetail = () => {
    const kunci = kartu.getAttribute('data-proyek');
    const detail = dataProyek[kunci];
    if (!detail) return;

    document.getElementById('modal-kategori').textContent = detail.kategori;
    document.getElementById('modal-judul').textContent = detail.judul;
    document.getElementById('modal-konteks').textContent = detail.konteks || '';
    document.getElementById('modal-masalah').textContent = detail.masalah;
    document.getElementById('modal-solusi').textContent = detail.solusi;
    document.getElementById('modal-hasil').textContent = detail.hasil;

    const wadahMetrik = document.getElementById('modal-metrik');
    wadahMetrik.innerHTML = (detail.metrik || [])
      .map((m) => `<div class="item-metrik"><strong>${m.angka}</strong><span>${m.label}</span></div>`)
      .join('');

    modal.classList.add('aktif');
    modal.setAttribute('aria-hidden', 'false');
  };

  kartu.addEventListener('click', bukaDetail);
  kartu.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      bukaDetail();
    }
  });
});

function tutupModal() {
  modal.classList.remove('aktif');
  modal.setAttribute('aria-hidden', 'true');
}

tombolTutup.addEventListener('click', tutupModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) tutupModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('aktif')) tutupModal();
});// 5. Data & Logika Modal Pratinjau Sertifikat
// Simpan file sertifikat di folder yang sama dengan nama di bawah ini (bisa .png, .jpg, atau .pdf)
const dataSertifikat = {
  cap: {
    tahun: 'Oktober 2026',
    judul: 'Management Supply Chain untuk Perusahaan Manufaktur',
    penerbit: 'Diterbitkan oleh: Kelas.Com',
    file: 'Management-SCM.pdf' // Ubah ke 'sertifikat-cap.pdf' jika file berupa PDF
  },
  cade: {
    tahun: 'Agustus 2026',
    judul: 'Certified Microsoft Excel ( Intermediate )',
    penerbit: 'Diterbitkan oleh: PT Linimuda Inspirasi Negeri',
    file: 'Excel-Intermediate.pdf' // Ubah ke 'sertifikat-cade.pdf' jika file berupa PDF
  }
};

const modalSertif = document.getElementById('modal-sertifikat');
const tombolTutupSertif = document.getElementById('tutup-modal-sertif');
const kartuSertifList = document.querySelectorAll('.kartu-sertifikat');

kartuSertifList.forEach((kartu) => {
  const bukaSertif = () => {
    const kunci = kartu.getAttribute('data-sertifikat');
    const info = dataSertifikat[kunci];
    if (!info) return;

    document.getElementById('sertif-tahun').textContent = info.tahun;
    document.getElementById('sertif-judul').textContent = info.judul;
    document.getElementById('sertif-penerbit').textContent = info.penerbit;

    const wadah = document.getElementById('wadah-pratinjau-sertif');
    const linkBuka = document.getElementById('link-buka-sertif');
    linkBuka.href = info.file;

    // Deteksi otomatis apakah file berupa PDF atau Gambar
    if (info.file.toLowerCase().endsWith('.pdf')) {
      wadah.innerHTML = `<iframe src="${info.file}" title="Pratinjau ${info.judul}"></iframe>`;
    } else {
      wadah.innerHTML = `<img src="${info.file}" alt="Pratinjau ${info.judul}" onerror="this.parentElement.innerHTML='<p style=\\'padding:24px;text-align:center;font-size:0.9rem;color:var(--teks-sekunder);\\'>Letakkan file <strong>${info.file}</strong> di folder website untuk menampilkan pratinjau.</p>'">`;
    }

    modalSertif.classList.add('aktif');
    modalSertif.setAttribute('aria-hidden', 'false');
  };

  kartu.addEventListener('click', bukaSertif);
  kartu.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      bukaSertif();
    }
  });
});

function tutupModalSertif() {
  modalSertif.classList.remove('aktif');
  modalSertif.setAttribute('aria-hidden', 'true');
  document.getElementById('wadah-pratinjau-sertif').innerHTML = '';
}

tombolTutupSertif.addEventListener('click', tutupModalSertif);
modalSertif.addEventListener('click', (e) => {
  if (e.target === modalSertif) tutupModalSertif();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalSertif.classList.contains('aktif')) tutupModalSertif();
});