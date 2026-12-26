import type { Dict } from './en';

export const id: Dict = {
  meta: {
    title: 'Mikir.ai: Otomasi AI, sistem berbasis website, dan pertumbuhan bisnis dengan digital marketing',
    description:
      'Mikir.ai adalah merek dari PT Mikir Bareng Mesin, agensi otomasi AI, sistem berbasis website, dan pertumbuhan bisnis dengan digital marketing. Kami petakan proses yang menghambat bisnis, lalu bangun otomasi AI dan sistem berbasis website yang bisa dipakai bisnis. Kami juga memiliki produk SaaS sendiri yang hadir sebagai solusi dari berbagai masalah nyata.',
  },
  nav: {
    services: 'Layanan',
    products: 'Produk',
    portfolio: 'Portofolio',
    about: 'Tentang',
    contact: 'Kontak',
    theme: 'Ganti tema',
    menu: 'Buka menu',
    closeMenu: 'Tutup menu',
    mainLabel: 'Utama',
    footerLabel: 'Navigasi footer',
  },
  a11y: {
    skip: 'Lompat ke konten',
  },
  wa: {
    hero: 'Halo Mikir.ai, saya mau cerita soal satu kendala yang menyita waktu tim saya.',
    product: 'Halo Mikir.ai, ceritakan lebih tentang {name}.',
    contact: 'Halo Mikir.ai, saya ingin cerita tentang bisnis saya.',
    service: 'Halo Mikir.ai, saya ingin tanya layanan {name}.',
  },
  hero: {
    titleA: 'Masih salin data',
    titleAccent: 'antar aplikasi?',
    titleB: 'Kami petakan, lalu bangun.',
    sub: 'Data dipindah manual, persetujuan ditunggu lewat chat, pertanyaan yang sama dijawab berulang. Ceritakan bagian mana yang paling menyita waktu, kami mulai dari situ.',
    cta1: 'Ceritakan kendala Anda',
    cta2: 'Lihat layanan',
    // Decorative chatbot mockup (hero, aria-hidden): no real claims or numbers
    chat: {
      msgs: [
        'Apa itu Mikir.ai?',
        'Mikir.ai adalah agensi otomasi AI, sistem berbasis website, dan pertumbuhan bisnis dengan digital marketing. Kami petakan proses yang lambat, lalu bangun otomasi dan sistem berbasis website yang bisa dipakai bisnis. Kami juga memiliki produk SaaS sendiri yang hadir sebagai solusi dari berbagai masalah nyata.',
        'Ceritakan satu kendala yang menyita waktu tim Anda. Kami jawab lewat WhatsApp.',
      ],
      // Salah satu dipilih setiap halaman dimuat (topik sama, kalimat berbeda)
      questions: [
        'Apa itu Mikir.ai?',
        'Apa yang dilakukan Mikir.ai?',
        'Boleh jelaskan apa itu Mikir.ai?',
        'Mikir.ai itu apa?',
        'Apa yang dilakukan Mikir.ai?',
      ],
      // Salah satu dipilih setiap halaman dimuat, terpisah dari pilihan pertanyaan
      answers: [
        'Mikir.ai adalah agensi otomasi AI, sistem berbasis website, dan pertumbuhan bisnis dengan digital marketing. Kami petakan proses yang lambat, lalu bangun otomasi dan sistem berbasis website yang bisa dipakai bisnis. Kami juga memiliki produk SaaS sendiri yang hadir sebagai solusi dari berbagai masalah nyata.',
        'Kami mulai dari satu proses yang menghambat bisnis, lalu membangun otomasi AI, sistem berbasis website, atau pertumbuhan bisnis dengan digital marketing untuk proses itu. Kami juga memiliki produk sendiri yang hadir sebagai solusi dari masalah nyata.',
        'Mikir.ai adalah merek dari PT Mikir Bareng Mesin. Kami membantu bisnis dengan otomasi AI, sistem berbasis website, dan pertumbuhan bisnis dengan digital marketing, serta memiliki produk SaaS sendiri yang hadir sebagai solusi dari masalah nyata.',
        'Agensi otomasi AI, sistem berbasis website, dan pertumbuhan bisnis dengan digital marketing. Kami petakan cara bisnis bekerja saat ini, lalu bangun otomasi dan sistem berbasis website yang bisa dipakai, plus produk SaaS sendiri yang hadir sebagai solusi dari masalah nyata.',
        'Kami membangun otomasi AI, sistem berbasis website, dan pertumbuhan bisnis dengan digital marketing untuk bisnis, serta memiliki produk SaaS sendiri yang hadir sebagai solusi dari masalah nyata.',
      ],
    },
  },
  services: {
    label: 'Layanan',
    title: 'Kami menyediakan **40 layanan** yang terbagi menjadi **4 kategori**',
    problemLabel: 'Masalah/kendala',
    solutionLabel: 'Solusi',
    goalsLabel: 'Hasil',
    closeLabel: 'Tutup',
    modalLabel: 'Detail layanan',
    serviceCta: 'Tanya layanan ini lewat WhatsApp',
    offersTitle: 'Mulai dari apa yang **menghambat bisnis Anda.**',
    offersIntro: 'Tujuh titik awal. Pilih yang paling dekat dengan kondisi Anda; penawaran disusun setelah proses dipetakan.',
    offersServicesLabel: 'Layanan terkait:',
    offers: [
      {
        name: 'Automation',
        line: 'Data masih dipindah dan diinput manual.',
        desc: 'Langkah berulang antar aplikasi ditelusuri dan disambungkan, dengan titik persetujuan saat manusia perlu memutuskan.',
        items: ['Automation Workflow', 'Multimodal Content Generation', 'API Integration', 'ERP / POS Integration'],
      },
      {
        name: 'AI Assistant',
        line: 'Pertanyaan yang sama terus dijawab, jawabannya tersebar di chat dan dokumen.',
        desc: 'Asisten menjawab dari informasi bisnis sendiri, menampilkan sumber, dan menyerahkan kasus ambigu ke tim.',
        items: ['AI Chatbot / Customer Service Assistant', 'Agentic AI', 'RAG Pipeline', 'Deep Research', 'Data Extraction & OCR', 'Human-in-the-Loop Review', 'AI Input Filter'],
      },
      {
        name: 'Website',
        line: 'Orang sulit menemukan situs bisnis yang kredibel.',
        desc: 'Situs yang jelas dengan halaman, struktur, dan jalur kontak yang dicari pengunjung.',
        items: ['Company Profile', 'Landing Page', 'CMS', 'Website & Data Migration'],
      },
      {
        name: 'Systems',
        line: 'Jadwal, lead, dan pesanan tercatat di chat dan spreadsheet.',
        desc: 'Satu alur untuk booking, kontak, pesanan, dan laporan yang bisa langsung ditindaklanjuti tim.',
        items: ['E-commerce', 'Booking System', 'CRM', 'Payment Gateway', 'Dashboard', 'Custom Web App', 'SSO & Access Control'],
      },
      {
        name: 'Growth',
        line: 'Iklan dan konten jalan, inquiry tidak bertambah.',
        desc: 'Pesan, halaman, audiens, dan tracking diselaraskan, lalu tiap langkah mengikuti data yang terlihat.',
        items: ['SEO', 'Local SEO', 'AEO & GEO', 'Meta, TikTok & Google Ads', 'Pixel & Conversion Tracking', 'Conversion Optimization (CRO)', 'Keyword Research', 'Content Strategy', 'A/B Testing', 'SWOT & POAC Analysis', 'Reputation & Review Management', 'Marketplace Ads'],
      },
      {
        name: 'Care',
        line: 'Sistem bermasalah sebelum ada yang tahu.',
        desc: 'Monitoring, backup yang teruji, perbaikan akses, dan tinjauan rutin menjaga sistem tetap berjalan dan terkendali.',
        items: ['Monitoring & Maintenance', 'Backup & Restore', 'Security Hardening', 'Monthly Reporting', 'Training & Handover'],
      },
      {
        name: 'Audit',
        line: 'Belum tahu bagian bisnis mana yang harus dibenahi dulu.',
        desc: 'Tinjauan independen atas satu sistem, proses, atau pengaturan akses, dengan temuan diurutkan berdasarkan dampak.',
        items: ['Audit & Consulting'],
      },
    ],
    pillars: [
      {
        name: 'AI & Automation',
        desc: 'Waktu bisnis habis untuk menyalin data, menjawab pertanyaan yang sama, dan menunggu persetujuan. Kami telusuri cara kerja saat ini, lalu bangun otomasi yang berjalan saat dibutuhkan dan berhenti saat manusia perlu memutuskan.',
        items: ['Automation Workflow', 'Agentic AI', 'Deep Research', 'RAG Pipeline', 'Multimodal Content Generation', 'Human-in-the-Loop Review', 'AI Input Filter', 'Data Extraction & OCR', 'AI Chatbot / Customer Service Assistant'],
      },
      {
        name: 'Websites & Systems',
        desc: 'Data pelanggan, form, dan pekerjaan harian sering tercecer di chat, spreadsheet, dan aplikasi berbeda. Kami satukan dalam satu alur yang jelas, supaya pelanggan mudah menemukan yang dicari dan bisnis bisa langsung follow up tanpa harus mencari data.',
        items: ['Company Profile', 'Landing Page', 'E-commerce', 'CMS', 'Booking System', 'CRM', 'Payment Gateway', 'API Integration', 'Dashboard', 'Custom Web App', 'SSO & Access Control', 'Website & Data Migration', 'ERP / POS Integration'],
      },
      {
        name: 'Growth & Ads',
        desc: 'Iklan dan konten baru efektif kalau pesan, halaman, dan audiensnya selaras. Kami bantu menentukan siapa yang perlu dituju, mempertajam penawaran dan halamannya, lalu memantau apa yang mendatangkan inquiry. Langkah berikutnya mengikuti data yang terlihat.',
        items: ['SEO', 'Local SEO', 'AEO & GEO', 'Meta, TikTok & Google Ads', 'Pixel & Conversion Tracking', 'SWOT & POAC Analysis', 'A/B Testing', 'Keyword Research', 'Conversion Optimization (CRO)', 'Content Strategy', 'Reputation & Review Management', 'Marketplace Ads'],
      },
      {
        name: 'Care & Consulting',
        desc: 'Masalah kecil bisa membesar kalau update, backup, dan hasilnya tidak ditinjau rutin. Kami bantu menjaga sistem tetap berjalan, memantau biaya dan akses, serta meninjau hasilnya secara berkala, supaya masalah diketahui lebih awal dan bisnis tetap terkendali.',
        items: ['Audit & Consulting', 'Security Hardening', 'Monitoring & Maintenance', 'Backup & Restore', 'Monthly Reporting', 'Training & Handover'],
      },
    ],
    details: {
      'Automation Workflow': {
        summary: 'Otomasi untuk pekerjaan berulang antar aplikasi: trigger, aturan, pembaruan data, dan langkah persetujuan yang mengikuti cara bisnis bekerja.',
        problem: 'Langkah yang sama diulang setiap hari dengan urutan sama di aplikasi berbeda, dan ada saja yang masih menyalin data atau mengirim update manual.',
        solution: [
          'Kami telusuri alurnya dari awal sampai akhir dan sambungkan aplikasi yang terlibat.',
          'Kami atur trigger, aturan, penanganan error, dan langkah persetujuan saat manusia perlu memutuskan.',
        ],
        goals: ['Salin data dan cek status manual jadi lebih sedikit langkah.', 'Bisnis paham alur kerjanya dan bisa menyesuaikannya.'],
      },
      'Agentic AI': {
        summary: 'Asisten AI untuk tugas multi-langkah di berbagai tools dalam batas yang Anda tetapkan, dan mengembalikan kasus ambigu ke manusia.',
        problem: 'Pekerjaannya terdiri dari beberapa langkah, langkahnya berubah tergantung kasus, dan butuh penilaian di berbagai tools. Script biasa tidak cukup untuk itu.',
        solution: [
          'Kami sepakati tujuannya, tools yang boleh dipakai, dan batasnya.',
          'Kami bangun asisten yang bisa menyusun langkah, memakai tools tersebut, dan mengembalikan kasus ambigu ke bisnis.',
        ],
        goals: ['Pekerjaan beberapa langkah bisa diserahkan dengan batas yang jelas.', 'Kasus di luar aturan dikembalikan ke manusia.'],
      },
      'Deep Research': {
        summary: 'Riset terstruktur untuk keputusan: sumber dikumpulkan, dibandingkan, lalu ditulis jadi laporan dengan referensi dan pertanyaan terbuka.',
        problem: 'Butuh jawaban yang kuat, tetapi informasinya tercecer di dokumen, website, dan catatan.',
        solution: [
          'Kami ubah pertanyaan menjadi rencana riset dan kumpulkan sumber yang relevan.',
          'Kami bandingkan temuannya, lalu tulis laporan dengan referensi dan pertanyaan yang masih terbuka.',
        ],
        goals: ['Gambaran jelas tentang isi sumber.', 'Laporan yang bisa ditinjau dan dipakai lagi oleh bisnis.'],
      },
      'RAG Pipeline': {
        summary: 'Setup AI yang menjawab dari dokumen Anda sendiri, menampilkan sumber kutipan, dan mengikuti hak akses file tiap orang.',
        problem: 'Bisnis butuh jawaban dari dokumen internal, tetapi mencari manual makan waktu dan sumbernya sulit ditelusuri.',
        solution: [
          'Kami siapkan dokumennya dan bangun basis pengetahuan yang bisa dicari.',
          'Kami sambungkan ke AI supaya jawaban menyertakan sumber dan mengikuti hak akses tiap orang.',
        ],
        goals: ['Jawaban mengarah ke dokumen aslinya.', 'Bisnis bisa mengecek kutipannya sebelum dipakai.'],
      },
      'Multimodal Content Generation': {
        summary: 'Alur produksi draft awal teks, gambar, dan video dari satu arahan, dengan template, tools AI, dan langkah persetujuan sebelum publikasi.',
        problem: 'Membuat konten teks, gambar, dan video memakan waktu lama dan hasilnya sering tidak konsisten antar channel.',
        solution: [
          'Kami siapkan template dan prompt, lalu sambungkan tools kontennya.',
          'Kami tambahkan langkah persetujuan supaya tiap draft mengikuti arahan yang sama sebelum dipublikasikan.',
        ],
        goals: ['Draft awal berangkat dari arah yang konsisten.', 'Manusia tetap memegang kendali sebelum publikasi.'],
      },
      'Human-in-the-Loop Review': {
        summary: 'Lapisan review untuk output AI: antrean persetujuan, aturan keputusan, riwayat edit, dan eskalasi supaya orang hanya meninjau yang perlu diputuskan.',
        problem: 'Output AI bisa salah atau keluar dari aturan, tetapi mengecek semuanya manual membuat alurnya lambat.',
        solution: [
          'Kami pasang antrean review, aturan persetujuan, riwayat edit, dan jalur eskalasi di sekitar langkah AI.',
          'Orang hanya meninjau yang perlu diputuskan.',
        ],
        goals: ['Jelas siapa yang bertanggung jawab atas hasil kerja AI.', 'Ada jejak review yang bisa dicek belakangan.'],
      },
      'AI Input Filter': {
        summary: 'Penyaring awal yang memvalidasi request masuk, memblokir input tidak aman atau di luar topik, memberi balasan aman, dan mencatat pelanggaran untuk ditinjau.',
        problem: 'Input yang buruk atau tidak relevan masuk ke AI dan menghasilkan jawaban yang tidak bisa diandalkan atau berisiko.',
        solution: [
          'Kami tetapkan aturan input, validasi, daftar blokir, dan balasan aman sebelum request sampai ke model.',
          'Pelanggaran berulang dicatat untuk ditinjau.',
        ],
        goals: ['Lebih sedikit request tidak aman atau tidak relevan yang sampai ke model.', 'Kasus yang diblokir mudah ditinjau.'],
      },
      'Data Extraction & OCR': {
        summary: 'Alur yang membaca PDF, hasil pindai, dan gambar, mengambil datanya, mengecek sesuai aturan Anda, lalu mengirimnya ke spreadsheet, database, atau sistem yang sudah dipakai.',
        problem: 'Data penting ada di PDF, form pindai, dan gambar, lalu ada saja yang harus mengetik ulang.',
        solution: [
          'Kami bangun alur yang membaca file dan mengambil datanya.',
          'Data dicek sesuai aturan Anda, lalu dikirim ke spreadsheet, database, atau sistem yang sudah dipakai bisnis.',
        ],
        goals: ['Lebih sedikit mengetik ulang dari dokumen.', 'Data hasil ekstraksi diperiksa sebelum dipakai.'],
      },
      'AI Chatbot / Customer Service Assistant': {
        summary: 'Asisten chat yang menjawab pertanyaan pelanggan berulang dari informasi bisnis Anda, tetap dalam batas topik, dan menyerahkan ke orang saat perlu.',
        problem: 'Pertanyaan yang sama terus masuk lewat chat, dan calon pelanggan menunggu saat tim sedang sibuk.',
        solution: [
          'Kami kumpulkan pertanyaan yang paling sering masuk dan informasi bisnis yang boleh dipakai asisten untuk menjawab.',
          'Kami bangun asisten chat yang menjawab dari informasi itu, menolak topik di luar cakupannya, dan meneruskan percakapan ke tim saat perlu.',
        ],
        goals: ['Pertanyaan berulang terjawab tanpa menunggu balasan manual.', 'Percakapan yang butuh manusia sampai ke tim beserta konteksnya.'],
      },
      'Company Profile': {
        summary: 'Website profil perusahaan yang menampilkan layanan, kredibilitas, dan kontak, dengan layout responsif, struktur halaman rapi, metadata, dan jalur inquiry.',
        problem: 'Bisnis belum punya website yang jelas, jadi orang sulit mengecek apa yang Anda kerjakan dan cara menghubungi.',
        solution: [
          'Kami susun halaman untuk menampilkan layanan, bukti kerja, dan kontak yang jelas.',
          'Kami bangun website responsif dengan struktur halaman yang rapi, metadata, dan jalur inquiry yang jelas.',
        ],
        goals: ['Website yang menjelaskan bisnis dalam sekali kunjungan.', 'Pengunjung menemukan kontak tanpa harus mencari.'],
      },
      'Landing Page': {
        summary: 'Satu halaman fokus untuk satu penawaran atau kampanye, dengan pesan jelas, CTA, form singkat, dan tracking konversi dasar.',
        problem: 'Kampanye mengarahkan orang ke halaman umum yang tidak selaras dengan penawarannya dan tidak menjelaskan langkah berikutnya.',
        solution: [
          'Kami tulis dan bangun satu halaman untuk satu penawaran.',
          'Halaman dilengkapi CTA yang jelas, form singkat, dan tracking konversi dasar.',
        ],
        goals: ['Halaman selaras dengan pesan kampanyenya.', 'Pengunjung tahu harus melakukan apa.'],
      },
      'E-commerce': {
        summary: 'Toko online dengan katalog produk, cart, checkout, aturan ongkir, dan opsi pembayaran standar, tersambung ke data pesanan yang siap ditindaklanjuti.',
        problem: 'Pelanggan order lewat chat, dan bisnis mencatat stok serta pesanan manual di spreadsheet.',
        solution: [
          'Kami bangun katalog produk, cart, checkout, aturan ongkir, dan opsi pembayaran standar.',
          'Kami sambungkan data pesanan ke alur kerja bisnis.',
        ],
        goals: ['Pelanggan bisa order tanpa menunggu balasan chat.', 'Status pesanan lebih mudah dipantau bisnis.'],
      },
      'CMS': {
        summary: 'Editor konten untuk memperbarui halaman dan konten langsung, dengan peran pengguna, pratinjau, dan kontrol publikasi.',
        problem: 'Perubahan konten bergantung pada developer atau satu orang yang hafal letak semuanya.',
        solution: [
          'Kami susun struktur konten dan siapkan editor dengan peran pengguna dan pratinjau.',
          'Kami tulis panduan singkat supaya bisnis bisa memperbarui halaman tanpa menyentuh kode.',
        ],
        goals: ['Bisnis bisa memperbarui konten sendiri.', 'Perubahan mengikuti izin yang jelas.'],
      },
      'Booking System': {
        summary: 'Alur booking dengan pilihan layanan, ketersediaan, jeda, aturan konfirmasi, tampilan kalender, dan notifikasi.',
        problem: 'Booking masuk lewat chat, dicek manual, dan mudah bentrok.',
        solution: [
          'Kami tentukan layanan, ketersediaan, jeda, dan aturan konfirmasi.',
          'Kami bangun alur booking dengan tampilan kalender dan notifikasi.',
        ],
        goals: ['Semua booking tercatat di satu tempat.', 'Bisnis tidak perlu mengecek jadwal yang sama berulang kali.'],
      },
      'CRM': {
        summary: 'Ruang kerja bersama untuk calon pelanggan, riwayat percakapan, dan langkah berikutnya, dengan tahap penjualan, aturan tindak lanjut, dan tampilan sesuai peran.',
        problem: 'Calon pelanggan tercecer di chat dan spreadsheet, tindak lanjut terlewat, dan riwayat lengkapnya tidak terlihat.',
        solution: [
          'Kami atur tahap penjualan, detail kontak, aturan tindak lanjut, dan tampilan sesuai peran.',
          'Kami impor data calon pelanggan yang ada dan latih pengguna memakainya.',
        ],
        goals: ['Setiap calon pelanggan punya status dan riwayat yang terlihat.', 'Setiap tindak lanjut punya penanggung jawab dan langkah berikutnya.'],
      },
      'Payment Gateway': {
        summary: 'Pemrosesan pembayaran yang tersambung ke pesanan atau invoice, dengan update status otomatis, pencocokan pembayaran, penanganan gagal, dan percobaan ulang.',
        problem: 'Pembayaran dikonfirmasi dengan mengirim screenshot dan mengecek mutasi bank manual.',
        solution: [
          'Kami sambungkan payment gateway dan tangani notifikasi pembayarannya.',
          'Kami cocokkan pembayaran dengan invoice atau pesanan, lalu tambahkan penanganan kegagalan serta percobaan ulang.',
        ],
        goals: ['Status pembayaran ter-update tanpa pengecekan manual.', 'Yang tidak cocok ditandai untuk ditinjau.'],
      },
      'API Integration': {
        summary: 'Koneksi antar aplikasi yang berbagi data, dengan pemetaan field, aturan sinkronisasi, catatan error, dan penanganan percobaan ulang.',
        problem: 'Dua aplikasi atau lebih menyimpan data yang sama tetapi tidak tersinkron, jadi orang menyalin data di antaranya.',
        solution: [
          'Kami cocokkan datanya dan sambungkan aplikasinya.',
          'Kami atur kapan data harus sinkron dan apa yang terjadi kalau gagal, lalu simpan catatan error.',
        ],
        goals: ['Data pindah antar aplikasi tanpa salin manual.', 'Sinkronisasi yang gagal terlihat dan bisa dicoba ulang.'],
      },
      'Dashboard': {
        summary: 'Satu tampilan untuk metrik yang disepakati dari sumber terhubung, dengan cara hitung terdokumentasi dan tampilan sesuai peran.',
        problem: 'Laporan dibuat ulang di spreadsheet dari beberapa sumber, dan tiap orang bisa mendapat angka yang berbeda.',
        solution: [
          'Kami tentukan metriknya dan sambungkan sumber datanya.',
          'Kami bangun dashboard dengan tampilan sesuai peran dan dokumentasikan cara tiap angka dihitung.',
        ],
        goals: ['Satu tempat untuk melihat metrik utama.', 'Semua memakai perhitungan yang sama.'],
      },
      'Custom Web App': {
        summary: 'Aplikasi web yang dibangun mengikuti alur kerja spesifik, dengan model data, layar, peran pengguna, dan riwayat perubahan, dirilis bertahap dalam bagian yang diuji.',
        problem: 'Alur kerja bisnis tidak cocok dengan tools siap pakai, dan solusi sementara menambah langkah serta kesalahan.',
        solution: [
          'Kami pelajari cara kerja bisnis, lalu rancang data dan tampilannya.',
          'Kami bangun aplikasi dengan peran pengguna dan riwayat perubahan, lalu rilis bertahap dalam bagian kecil untuk diuji.',
        ],
        goals: ['Aplikasi sesuai cara kerja bisnis.', 'Akses dan perubahan bisa dilacak.'],
      },
      'SSO & Access Control': {
        summary: 'Login perusahaan terpusat dengan izin akses per orang dan catatan perubahan akses.',
        problem: 'Orang berbagi login atau punya akun terpisah, dan tidak ada yang tahu siapa mengubah apa.',
        solution: [
          'Kami sambungkan login ke akun perusahaan dan atur apa yang boleh dibuka tiap orang.',
          'Kami simpan catatan perubahan akses.',
        ],
        goals: ['Tiap orang masuk dengan akun sendiri.', 'Akses bisa diatur dan diperiksa tanpa berbagi password.'],
      },
      'Website & Data Migration': {
        summary: 'Proses bertahap untuk memindahkan website dan datanya ke host atau platform baru: inventaris halaman dan aset, pemindahan data, redirect, pengecekan form dan tracking, serta rencana rollback.',
        problem: 'Pindah host, platform, atau sistem berisiko menghilangkan konten dan data, merusak link, dan menurunkan visibilitas di pencarian.',
        solution: [
          'Kami catat semua halaman, aset, dan data yang perlu dipindah, lalu pindahkan ke lingkungan uji.',
          'Kami pasang redirect, cek form dan tracking, lalu pindah dengan rencana kembali ke versi sebelumnya bila perlu.',
        ],
        goals: ['Konten, data, dan link tetap utuh setelah pindah.', 'Bisnis tahu cara kembali ke versi sebelumnya bila perlu.'],
      },
      'ERP / POS Integration': {
        summary: 'Koneksi antara POS atau ERP dan aplikasi lain yang butuh data penjualan dan stok, dengan aturan sinkronisasi, pelacakan kegagalan, dan percobaan ulang.',
        problem: 'Data penjualan dan stok di POS atau ERP tidak sampai ke sistem lain, jadi laporan dan update stok terlambat.',
        solution: [
          'Kami petakan aliran datanya dan sambungkan POS atau ERP.',
          'Kami atur aturan sinkronisasi dan pantau record yang gagal agar bisa dicoba ulang.',
        ],
        goals: ['Angka stok dan penjualan cocok antar sistem.', 'Transfer yang gagal terlihat oleh bisnis.'],
      },
      'Audit & Consulting': {
        summary: 'Tinjauan independen atas satu sistem, proses, atau pengaturan akses, dengan temuan diurutkan berdasarkan dampak dan upaya plus sesi pembahasan.',
        problem: 'Satu sistem atau proses terasa tidak efisien atau berisiko, tetapi bisnis tidak tahu harus mulai dari mana.',
        solution: [
          'Kami tinjau sistem, akses, aliran data, dan prosesnya.',
          'Kami berikan temuan yang diurutkan berdasarkan dampak dan upaya, plus sesi pembahasan.',
        ],
        goals: ['Bisnis tahu masalah mana di sistem itu yang paling penting.', 'Rekomendasinya praktis dan bisa langsung dijalankan.'],
      },
      'Security Hardening': {
        summary: 'Tinjauan praktis atas akun, izin, dan konfigurasi terbuka, dengan celah terpenting ditutup dan setiap perubahan dicatat.',
        problem: 'Pengaturan default, aturan akses yang lemah, atau konfigurasi yang terbuka membuat sistem lebih mudah disalahgunakan.',
        solution: [
          'Kami periksa siapa yang punya akses, cara akun diatur, dan konfigurasi yang terbuka.',
          'Kami tutup celah terpenting dan catat perubahannya.',
        ],
        goals: ['Lebih sedikit celah yang jelas pada akses dan konfigurasi.', 'Perbaikan keamanan terdokumentasi untuk bisnis.'],
      },
      'Monitoring & Maintenance': {
        summary: 'Pengawasan rutin untuk website atau sistem yang berjalan, mencakup alert uptime dan error, jadwal update, dan checklist insiden.',
        problem: 'Website atau sistem bisa gagal diam-diam, dan update menumpuk sampai akhirnya ada yang rusak.',
        solution: [
          'Kami pasang monitoring uptime dan error, jalur alert, jadwal update, dan checklist insiden yang jelas.',
          'Kami laporkan apa yang sudah ditangani.',
        ],
        goals: ['Masalah punya jalur jelas untuk diketahui dan ditangani.', 'Pekerjaan maintenance tercatat dan bisa diprediksi.'],
      },
      'Backup & Restore': {
        summary: 'Jadwal backup dengan salinan terpisah, uji pemulihan berkala, dan panduan pemulihan yang bisa diikuti bisnis.',
        problem: 'Backup tersimpan, tetapi belum pernah diuji apakah bisa dipulihkan.',
        solution: [
          'Kami atur jadwal backup, simpan salinan terpisah, dan uji pemulihan secara berkala.',
          'Kami tulis panduan pemulihan yang bisa diikuti bisnis.',
        ],
        goals: ['Backup yang sudah teruji tersedia saat dibutuhkan.', 'Bisnis bisa mengikuti langkah pemulihan meski sedang tertekan.'],
      },
      'Monthly Reporting': {
        summary: 'Laporan bulanan yang bisa diulang dari sumber data yang disepakati, membahas apa yang berubah dan keputusan berikutnya.',
        problem: 'Rekap bulanan disusun manual, sering terlambat, dan jarang terkait dengan keputusan.',
        solution: [
          'Kami tetapkan pertanyaan yang perlu dijawab laporan, ambil data dari sumber yang disepakati, dan bangun laporan yang bisa diulang.',
          'Kami tinjau bersama Anda setiap bulan.',
        ],
        goals: ['Laporan bulanan datang dengan format yang konsisten.', 'Bisnis bisa melihat apa yang berubah dan langkah berikutnya.'],
      },
      'Training & Handover': {
        summary: 'Dokumentasi praktis, rekaman panduan, sesi pelatihan langsung, dan checklist serah terima untuk menjalankan sistem.',
        problem: 'Sistemnya berjalan, tetapi bisnis bergantung pada satu orang atau vendor untuk mengoperasikannya.',
        solution: [
          'Kami tulis dokumentasi yang praktis dan rekam panduan langkah demi langkah.',
          'Kami adakan pelatihan langsung dan sepakati checklist serah terima bersama Anda.',
        ],
        goals: ['Bisnis bisa menjalankan sistem untuk kerja harian.', 'Pengetahuan terdokumentasi di tempat yang bisa ditemukan bisnis.'],
      },
      'SEO': {
        summary: 'Pekerjaan pencarian di situs: title, struktur halaman, internal link, dan kecepatan, lalu pemantauan performa pencarian.',
        problem: 'Website tidak muncul untuk pencarian yang relevan, atau halamannya sulit dibaca dan diindeks mesin pencari.',
        solution: [
          'Kami perbaiki cara mesin pencari membaca dan menampilkan halaman, serta tingkatkan title, struktur, internal link, dan kecepatan.',
          'Kami pantau performa pencarian.',
        ],
        goals: ['Mesin pencari bisa membaca dan mengindeks halaman penting.', 'Bisnis bisa melihat halaman mana yang mulai muncul di pencarian.'],
      },
      'Local SEO': {
        summary: 'Pengaturan pencarian lokal: profil bisnis, konsistensi alamat dan jam buka, halaman lokal, dan listing direktori.',
        problem: 'Pelanggan lokal tidak menemukan bisnis Anda di maps atau hasil pencarian lokal.',
        solution: [
          'Kami lengkapi profil bisnis dan samakan alamat serta jam buka.',
          'Kami bangun halaman lokal dan kelola listing direktori secara konsisten.',
        ],
        goals: ['Bisnis muncul dengan benar di hasil pencarian lokal.', 'Kontak dan jam buka konsisten di semua direktori.'],
      },
      'AEO & GEO': {
        summary: 'Pekerjaan visibilitas di jawaban AI: halaman fakta yang jelas, data terstruktur, dan konten yang membantu sistem AI menggambarkan bisnis dengan akurat.',
        problem: 'Asisten AI tidak menyebut atau mengutip bisnis Anda saat orang bertanya soal layanannya.',
        solution: [
          'Kami terbitkan halaman fakta yang jelas, data terstruktur, dan konten perbandingan yang menjawab pertanyaan umum.',
          'Kami periksa bagaimana jawaban AI menggambarkan brand.',
        ],
        goals: ['Fakta utama mudah dibaca dan dikutip sistem AI.', 'Bisnis bisa melihat bagaimana brand muncul di jawaban AI.'],
      },
      'Meta, TikTok & Google Ads': {
        summary: 'Perencanaan dan pengelolaan kampanye berbayar di Meta, TikTok, dan Google, mencakup audiens, aturan budget, struktur kampanye, creative, dan tinjauan performa.',
        problem: 'Kampanye berbayar berjalan tanpa struktur yang jelas, dan budget terpakai tanpa tahu iklan mana yang berhasil.',
        solution: [
          'Kami atur audiens, aturan budget, struktur kampanye, dan creative.',
          'Kami tinjau performanya secara rutin sesuai kesepakatan.',
        ],
        goals: ['Kampanye lebih rapi dan terukur.', 'Pergeseran budget berdasarkan hasil yang terlihat.'],
      },
      'Pixel & Conversion Tracking': {
        summary: 'Setup tracking konversi untuk aksi penting, dengan event di langkah yang benar, diuji, dan didokumentasikan.',
        problem: 'Platform iklan dan analytics tidak mencatat konversi yang sama, atau event-nya terpicu di langkah yang salah.',
        solution: [
          'Kami daftar aksi yang dihitung sebagai konversi dan pasang tracking di website serta sistem terkait bila perlu.',
          'Kami uji tiap aksi dan catat apa yang diukurnya.',
        ],
        goals: ['Tiap konversi tercatat sekali di langkah yang benar.', 'Bisnis tahu angka itu berasal dari aksi mana.'],
      },
      'SWOT & POAC Analysis': {
        summary: 'Sesi terpandu yang membahas SWOT dan POAC, menghasilkan gambaran bersama tentang bisnis dan daftar prioritas awal dengan penanggung jawab.',
        problem: 'Bisnis butuh gambaran bersama soal kekuatan, risiko, dan celah eksekusi sebelum menentukan arah.',
        solution: [
          'Kami jalankan sesi SWOT dan POAC terstruktur bersama Anda.',
          'Sesi membahas kekuatan, kelemahan, peluang, dan ancaman, lalu planning, organizing, actuating, dan controlling.',
          'Catatannya diubah menjadi daftar prioritas dengan penanggung jawab.',
        ],
        goals: ['Bisnis mendapat satu gambaran yang sama tentang kondisinya.', 'Prioritas awal dan penanggung jawab disepakati dalam sesi.'],
      },
      'A/B Testing': {
        summary: 'Uji terkendali antara dua versi halaman atau kampanye berdasarkan satu hipotesis, dengan metrik sukses yang ditetapkan dan hasil yang ditulis sederhana.',
        problem: 'Bisnis punya dua versi halaman atau kampanye, tetapi belum ada dasar yang teruji untuk memilih.',
        solution: [
          'Kami tentukan satu hipotesis, lalu atur metrik sukses dan aturan sampel.',
          'Kami siapkan variannya, jalankan tes, lalu tulis hasilnya dengan bahasa yang mudah dipahami.',
        ],
        goals: ['Perubahan diuji terhadap baseline yang jelas.', 'Bisnis tahu varian mana yang lebih baik dan mengapa itu penting.'],
      },
      'Keyword Research': {
        summary: 'Peta istilah pencarian pelanggan yang dikelompokkan berdasarkan maksud dan diurutkan berdasarkan relevansi serta tingkat kesulitan, untuk menunjukkan topik prioritas.',
        problem: 'Bisnis tidak tahu istilah pencarian apa yang dipakai calon pelanggan atau topik mana yang layak disasar.',
        solution: [
          'Kami kumpulkan istilah pencarian dari tools, halaman publik, dan obrolan sales.',
          'Kami kelompokkan sesuai maksud pencarinya, lalu urutkan berdasarkan relevansi dan tingkat kesulitan.',
        ],
        goals: ['Peta keyword yang terkait pertanyaan nyata calon pelanggan.', 'Topik prioritas jadi lebih jelas.'],
      },
      'Conversion Optimization (CRO)': {
        summary: 'Tinjauan terstruktur atas perjalanan pengunjung, kejelasan halaman, hambatan di form, dan tracking, dengan perubahan diurutkan berdasarkan dampak.',
        problem: 'Pengunjung datang ke website, tetapi sedikit yang lanjut ke langkah berikutnya, dan bisnis tidak tahu di mana mereka berhenti.',
        solution: [
          'Kami tinjau funnel-nya, kejelasan halaman, hambatan di form, dan tracking.',
          'Kami perbaiki penghambat terbesar secara berurutan.',
        ],
        goals: ['Titik drop-off terlihat di funnel.', 'Perubahan halaman dan form menyasar penghambat terbesar lebih dulu.'],
      },
      'Content Strategy': {
        summary: 'Rencana publikasi yang mencakup pertanyaan audiens, klaster topik, format, dan channel distribusi, dengan alur review sederhana.',
        problem: 'Konten dipublikasikan kalau ada waktu, tanpa topik, audiens, atau rencana distribusi yang jelas.',
        solution: [
          'Kami tentukan pertanyaan audiens, klaster topik, format, dan channel distribusi.',
          'Kami buat alur review yang sederhana.',
        ],
        goals: ['Topik konten selaras dengan pertanyaan calon pelanggan.', 'Publikasi mengikuti rencana yang bisa ditinjau bisnis.'],
      },
      'Reputation & Review Management': {
        summary: 'Pemantauan review dan mention publik, panduan balasan, penanggung jawab respons, dan rangkuman isu berulang.',
        problem: 'Review dan mention publik muncul tanpa dibalas, dan keluhan berulang tidak dilacak.',
        solution: [
          'Kami pasang monitoring untuk review dan mention publik dan tulis panduan balasan.',
          'Kami tentukan siapa yang menjawab, lalu rangkum isu berulang untuk bisnis.',
        ],
        goals: ['Review mendapat balasan yang konsisten dan tidak terlambat.', 'Keluhan berulang terlihat oleh operasional.'],
      },
      'Marketplace Ads': {
        summary: 'Promosi produk yang listing di marketplace, mencakup tinjauan listing, struktur kampanye, aturan budget, dan pelacakan hasil per produk.',
        problem: 'Produk sudah listing di marketplace tetapi tidak dipromosikan, atau iklan berjalan tanpa kaitan jelas dengan listing dan stok.',
        solution: [
          'Kami tinjau listing-nya dan perbaiki judul serta gambar.',
          'Kami atur struktur kampanye dan aturan budget, lalu lacak hasilnya per produk.',
        ],
        goals: ['Listing dan iklan menampilkan informasi produk yang sama.', 'Biaya iklan ditinjau berdasarkan performa tiap produk.'],
      },
    },
  },
  products: {
    label: 'Produk',
    title: 'Produk SaaS kami sendiri, hadir sebagai **solusi untuk masalah yang nyata.**',
    tag: 'SaaS',
    cta: 'Kunjungi situs',
    items: [
      {
        name: 'Qualwick',
        url: 'https://qualwick.example.com',
        line: 'AI Lead Generation',
        desc: 'Permintaan calon pelanggan datang dari formulir, WhatsApp, dan kampanye. Qualwick mengumpulkannya, membaca kebutuhan awalnya, lalu meneruskannya ke bisnis.',
        capabilities: ['Kualifikasi awal', 'Sumber kanal', 'Penerusan ke bisnis'],
      },
      {
        name: 'Babe',
        url: 'https://babe.example.com',
        line: 'Siklus kolam tercatat per hari.',
        desc: 'Pakan, kualitas air, dan kondisi kolam sulit dilacak kalau catatannya terpisah. Babe mencatat tiap kolam setiap hari dalam satu riwayat yang bisa dibaca oleh operasional.',
        capabilities: ['Log per kolam', 'Kualitas air', 'Riwayat siklus'],
      },
      {
        name: 'Learning Center',
        url: 'https://learning-center.example.com',
        line: 'Materi, peserta, dan progres dalam satu tempat.',
        desc: 'Materi kelas, daftar peserta, dan progres sulit diikuti kalau letaknya terpisah-pisah. Learning Center menyimpan kelas, materi, dan progres peserta di satu tempat.',
        capabilities: ['Materi', 'Peserta', 'Progres'],
      },
    ],
  },
  motto: {
    text: '**Kami memakai apa yang kami bangun.** Setiap layanan yang ditawarkan **dipakai juga oleh kami,** sehingga kualitas dan penyampaiannya **konsisten dan terjamin.**',
  },
  cases: {
    label: 'Portofolio',
    title: 'Karya terpilih, **dari berbagai masalah dan berbagai bidang.**',
    intro: 'Proyek klien akan tampil di sini setelah disetujui untuk dipublikasikan.',
    labels: { problem: 'Masalah/kendala', solution: 'Solusi', outcome: 'Hasil' },
    viewLabel: 'Lihat detail',
    siteLabel: 'Kunjungi situs',
    studyLabel: 'Baca studi kasus',
    githubLabel: 'Lihat di GitHub',
    items: [
      {
        title: 'Ringkas PDF dengan AI dan LLM dari Gemini & OpenAI',
        line: 'Sommaire',
        desc: 'Tool AI yang mengubah file PDF panjang menjadi ringkasan singkat dengan poin-poin utama. Unggah dokumen, lalu Sommaire membaca isinya dan mengembalikan poin utama beserta detail penting dalam ringkasan yang cepat dan mudah dibaca.',
        url: 'https://sommaire-ablahum.vercel.app/',
        githubUrl: 'https://github.com/ablahum/sommaire',
        problem: 'PDF panjang butuh waktu dibaca sebelum poin utamanya ditemukan.',
        solution: 'Sommaire membaca PDF yang diunggah dan menghasilkan ringkasan singkat dari poin utama.',
        outcome: 'Poin utama dari dokumen panjang tersedia dalam satu ringkasan singkat.',
      },
      {
        title: 'Integrasi Payment Gateway pada Aplikasi Point of Sales',
        line: 'Quickie',
        desc: 'Aplikasi point of sales yang dibangun dengan Next.js, terhubung ke payment gateway Xendit agar transaksi bisa menerima pembayaran melaluinya.',
        url: 'https://quickie-ablahum.vercel.app/',
        studyUrl:
          'https://medium.com/@ablahum/my-experience-integrating-xendit-payment-gateway-into-a-personal-pos-web-app-built-with-next-js-5ab27f90fb8e',
        githubUrl: 'https://github.com/ablahum/quickie',
        problem: 'Aplikasi POS sederhana butuh menerima pembayaran tanpa membangun alur pembayaran sendiri.',
        solution: 'Quickie mengintegrasikan payment gateway Xendit ke dalam aplikasi POS Next.js.',
        outcome: 'Pembayaran bisa dimulai dari alur POS melalui payment gateway.',
      },
      {
        title: 'Tanya Jawab Berbasis Dokumen dengan AI (LangChain, RAG & Pinecone)',
        line: 'Readocs',
        desc: 'Alat tanya jawab dokumen AI yang dibangun dengan LangChain, RAG, dan Pinecone. Dapatkan jawaban yang berdasar pada isi dokumen yang diunggah.',
        url: 'https://readocs-ablahum.vercel.app/',
        githubUrl: 'https://github.com/ablahum/readocs',
        problem: 'Mencari jawaban di dalam dokumen panjang butuh waktu dan sering berarti harus membaca seluruh file.',
        solution: 'Readocs memakai LangChain, RAG, dan Pinecone untuk mengambil bagian dokumen yang relevan lalu menjawab pertanyaan dari bagian itu.',
        outcome: 'Jawaban atas pertanyaan dokumen bisa ditemukan tanpa membaca seluruh file.',
      },
      {
        title: 'Aplikasi Web untuk Merampingkan Operasional Internal',
        line: 'Bisdev',
        desc: 'Aplikasi web yang dibangun untuk merampingkan operasional internal, menyatukan pekerjaan operasional harian dalam satu aplikasi yang terhubung.',
        url: '',
        studyUrl:
          'https://medium.com/@ablahum/bisdev-a-web-application-to-streamline-internal-operations-a-case-study-144c7dbfb9ea',
        problem: 'Operasional internal tersebar di berbagai tools dan langkah manual yang terpisah.',
        solution: 'Bisdev menyatukan pekerjaan operasional internal dalam satu aplikasi web.',
        outcome: 'Operasional internal bisa berjalan melalui satu aplikasi web yang terintegrasi.',
      },
      {
        title: 'Pengembangan LMS Internal untuk Ribuan Siswa',
        line: 'Edulab',
        desc: 'Learning management system internal yang dibangun untuk ribuan siswa, mencakup kelas, penjadwalan belajar, tes akademik dan try out, dan materi pembelajaran dalam satu tempat.',
        url: '',
        studyUrl:
          'https://medium.com/@ablahum/building-myedulab-developing-an-internal-lms-for-thousands-of-students-dc11130d7c5d',
        problem: 'Ribuan siswa butuh satu sistem internal untuk kelas dan materi pembelajaran.',
        solution: 'Edulab membangun LMS internal yang menangani siswa, kelas, dan materi pembelajaran dalam satu tempat.',
        outcome: 'LMS internal melayani ribuan siswa dari satu platform.',
      },
    ],
  },
  about: {
    label: 'Tentang',
    work: {
      title: 'Cara kerja: **Map, Build, Care.**',
      intro: 'Kami mulai dari cara bisnis bekerja, bukan dari alat.',
      steps: [
        { name: 'Map', caption: 'Proses dulu' },
        { name: 'Build', caption: 'Uji dengan pemakaian' },
        { name: 'Care', caption: 'Tinggalkan yang tidak perlu' },
      ],
    },
    title: 'Kami hadir untuk menyelesaikan **masalah bisnis Anda.**',
    intro:
      'Mikir.ai adalah brand dari PT Mikir Bareng Mesin, perusahaan agensi otomasi AI, sistem berbasis website, dan pertumbuhan bisnis dengan digital marketing. Kami mulai dari satu proses yang paling menyita waktu dan tidak efisien, lalu membangun versi konkret yang langsung diterapkan dalam kasus bisnis yang riil. Kami juga memiliki produk SaaS sendiri yang hadir sebagai solusi untuk berbagai masalah nyata.',
    facts: [
      {
        label: 'Badan hukum',
        value: 'PT Mikir Bareng Mesin, perseroan terbatas yang terdaftar di Kementerian Hukum Republik Indonesia.',
      },
      { label: 'NIB', value: '1212260022667' },
      { label: 'Pengesahan pendirian', value: 'AHU-A147725.AH.01.30.Tahun 2026' },
    ],
    faqTitle: 'Pertanyaan singkat',
    faq: [
      {
        q: 'Mulainya dari mana?',
        a: 'Dari satu proses yang paling menyita waktu. Kami telusuri langkahnya bersama, termasuk data yang dipakai, bagian yang sering macet, serta pengecualian yang ditetapkan.',
      },
      {
        q: 'Bisa mulai dari versi kecil dulu?',
        a: 'Bisa. Kami bangun versi kecil dulu, tim memakainya, lalu kami perbaiki dari apa yang terjadi saat dipakai.',
      },
      {
        q: 'Setelah sistemnya dipakai, bagaimana?',
        a: 'Kami pantau error, biaya, dan hasilnya. Bagian yang tidak terpakai kami sederhanakan. Yang masih berguna kami pertahankan dan ukur.',
      },
      {
        q: 'Berapa biaya untuk satu proyek?',
        a: 'Biaya menyesuaikan proses dan ruang lingkup pekerjaan. Hubungi kami untuk penawaran menarik.',
      },
    ],
    // Testimoni placeholder: ganti dengan kutipan nyata yang sudah disetujui sebelum rilis.
    testimonialsTitle: 'Kata mereka yang sudah bekerja sama',
    testimonialsNote: 'Contoh',
    testimonials: [
      {
        quote: 'Setelah alur pemesanan dirapikan, pesanan dari chat dan form masuk ke satu tempat. Kami tidak lagi menyalin data dua kali.',
        name: 'Contoh Klien',
        role: 'Pemilik bisnis retail',
      },
      {
        quote: 'Laporan yang biasanya disusun manual setiap minggu sekarang keluar dengan sendirinya. Waktu itu bisa dipakai untuk meninjau angka.',
        name: 'Contoh Klien',
        role: 'Manajer operasional',
      },
    ],
  },
  contact: {
    label: 'Kontak',
    title: 'Ceritakan bisnis Anda, **kami bantu cari jalan keluarnya.**',
    subBefore:
      'Setiap bisnis punya kendalanya sendiri. Ceritakan bagian yang paling melelahkan atau sering berulang, lalu kita cari solusinya. Setelah formulir diisi, WhatsApp terbuka dan pesan siap dikirim, atau hubungi kami lewat ',
    subAfter: '.',
    fields: {
      name: 'Nama Anda',
      business: 'Nama bisnis',
      need: 'Bagian apa yang ingin Anda benahi?',
      message: 'Ceritakan bisnis Anda (opsional)',
      notSure: 'Belum yakin',
      needPlaceholder: 'Pilih layanan…',
    },
    submit: 'Kirim lewat WhatsApp',
    status: 'Membuka WhatsApp…',
    waLabel: 'WhatsApp',
    emailLabel: 'Email',
    msgName: 'Nama',
    msgBusiness: 'Bisnis',
    msgNeed: 'Kebutuhan',
    msgDetail: 'Detail',
    needError: 'Pilih minimal satu layanan, atau pilih "Belum yakin".',
  },
  chat: {
    title: 'Mikki: asisten Mikir.ai',
    placeholder: 'Tulis pesan Anda…',
    suggestions: ['Apa saja yang bisa dibantu?', 'Ceritakan produknya', 'Bagaimana cara kerjanya?'],
    send: 'Kirim pesan',
    open: 'Buka chat',
    close: 'Tutup chat',
    typing: 'Sedang menulis…',
    error: 'Asisten sedang tidak tersedia.',
    errorCta: 'Chat lewat WhatsApp',
    // Local rule-based answers used when N8N_CHAT_URL is not configured yet.
    // No invented facts: pricing/timeline answers route to WhatsApp for a quote.
    fallback: 'Yang itu belum saya tahu. Hubungi kami lewat bagian kontak di halaman ini.',
    rules: [
      {
        q: ['harga', 'biaya', 'tarif', 'berapa', 'quote', 'budget'],
        a: 'Kami tidak mencantumkan harga. Penawaran disusun setelah proses dipetakan, karena biaya mengikuti pekerjaan yang ditemukan. Sampaikan kebutuhan Anda lewat bagian kontak.',
      },
      {
        q: ['layanan', 'jasa', 'bisa apa', 'bisa buat', 'buatkan', 'bikin', 'apa saja', 'company profile', 'landing page', 'website', 'booking', 'cms', 'dashboard', 'iklan'],
        a: 'Ada empat kelompok layanan: AI & Automation, Websites & Systems, Growth & Ads, dan Care & Consulting. Ceritakan apa yang menghambat bisnis Anda.',
      },
      {
        q: ['berapa lama', 'durasi', 'timeline', 'deadline', 'kapan selesai', 'jadwal'],
        a: 'Saya belum bisa memastikan jadwal. Durasi mengikuti hasil pemetaan proses. Kirim pesan lewat bagian kontak di halaman ini.',
      },
      {
        q: ['produk', 'qualwick', 'learning center', 'babe'],
        a: 'Qualwick, Learning Center, dan Babe adalah produk kami sendiri, hadir sebagai solusi dari masalah nyata. Saya bisa jelaskan kemampuannya.',
      },
      {
        q: ['ai', 'otomasi', 'automasi', 'agent', 'chatbot'],
        a: 'Otomasi AI adalah bagian dari pekerjaan kami: alur kerja otomatis, asisten AI, pencarian dokumen dengan sumber, ekstraksi data, dan langkah tinjauan manusia.',
      },
      {
        q: ['kontak', 'hubungi', 'whatsapp', 'email', 'telepon', 'manusia', 'tim'],
        a: 'Cara tercepat menghubungi kami: WhatsApp atau email. Gunakan bagian kontak di halaman ini.',
      },
      {
        q: ['siapa kamu', 'kamu manusia', 'mikki'],
        a: 'Saya Mikki, asisten website Mikir.ai. Saya bukan manusia. Saya menjawab pertanyaan tentang Mikir.ai, layanan, produk, dan cara kerja kami.',
      },
      {
        q: ['apa itu mikir', 'mikir.ai', 'tentang'],
        a: 'Mikir.ai adalah merek dari PT Mikir Bareng Mesin, agensi otomasi AI, sistem berbasis website, dan pertumbuhan bisnis dengan digital marketing. Kami membangun otomasi AI dan sistem berbasis website yang bisa dipakai bisnis, serta sedang mengembangkan produk SaaS sendiri.',
      },
      {
        q: ['hai', 'halo', 'hi', 'hello', 'selamat pagi', 'selamat siang'],
        a: 'Halo, saya Mikki, asisten Mikir.ai. Tanyakan soal layanan, produk, atau cara kerja kami.',
      },
    ],
    consult: {
      greeting:
        'Halo, saya Mikki. Ceritakan kendala bisnis Anda, saya bantu petakan dulu. Hindari mengirim data pribadi seperti kata sandi atau nomor rekening.',
      skip: 'Lewati',
      doneHint: 'Gunakan kartu ringkasan di atas, atau mulai ulang percakapan.',
      stages: {
        business: {
          q: 'Bisnis Anda bergerak di bidang apa?',
          suggest: [
            'Retail / toko',
            'Jasa / agensi',
            'F&B / restoran',
            'Manufaktur / produksi',
            'Kesehatan / klinik',
            'Pendidikan / pelatihan',
            'Properti / konstruksi',
            'Logistik / pertanian',
            'Teknologi / software',
          ],
        },
        problem: {
          q: 'Kendala apa yang paling sering menyita waktu tim Anda?',
          suggest: [
            'Data dipindah manual antar aplikasi',
            'Pertanyaan yang sama dijawab berulang',
            'Persetujuan ditunggu lewat chat',
            'Belum tahu, ingin dibantu memetakan',
          ],
        },
        impact: {
          q: 'Kalau kendala itu terus terjadi, apa dampaknya ke bisnis?',
          suggest: ['Waktu tim habis', 'Lead atau pesanan terlewat', 'Biaya operasional naik', 'Sulit memantau pekerjaan'],
        },
        current: {
          q: 'Saat ini proses itu dikerjakan bagaimana?',
          suggest: ['Manual di spreadsheet atau chat', 'Sudah pakai aplikasi tapi terpisah', 'Belum ada proses tetap'],
        },
        goal: {
          q: 'Kalau kendala ini beres, kondisi apa yang Anda inginkan?',
          suggest: ['Lebih cepat dengan kerja manual lebih sedikit', 'Data ada di satu tempat', 'Tim bisa fokus ke pekerjaan lain'],
        },
      },
      closing: 'Terima kasih. Berikut ringkasan yang saya catat. Periksa atau ubah dulu, lalu kirim ke tim lewat WhatsApp.',
      variants: [
        {
          match: ['retail', 'toko', 'store', 'shop', 'ecommerce', 'e-commerce', 'toko online'],
          suggest: {
            problem: ['Stok sering selisih', 'Pesanan dari chat dan marketplace dicatat ulang manual', 'Data penjualan tersebar di beberapa aplikasi'],
            impact: ['Pesanan atau lead terlewat', 'Selisih stok sulit dilacak', 'Waktu tim habis untuk rekap manual'],
            current: ['Aplikasi kasir dan Excel masih terpisah', 'Pesanan disalin manual dari chat', 'Belum ada catatan stok terpusat'],
            goal: ['Stok dan penjualan tercatat di satu tempat', 'Pesanan masuk tanpa salin manual', 'Rekap harian berjalan otomatis'],
          },
        },
        {
          match: ['jasa', 'agensi', 'agency', 'service', 'konsultan', 'consult', 'freelance'],
          suggest: {
            problem: ['Proposal dan laporan harus disusun ulang tiap klien', 'Follow-up klien terlewat', 'Pertanyaan klien dijawab berulang'],
            impact: ['Waktu tim habis', 'Lead atau klien berulang terlewat', 'Status pekerjaan sulit dipantau'],
            current: ['Catatan tersebar di dokumen dan chat', 'Klien dicatat di spreadsheet', 'Belum ada proses follow-up tetap'],
            goal: ['Follow-up jalan tanpa diingatkan manual', 'Data klien dan pekerjaan di satu tempat', 'Laporan lebih cepat disusun'],
          },
        },
        {
          match: ['f&b', 'restoran', 'restaurant', 'kafe', 'cafe', 'warung', 'makanan', 'food'],
          suggest: {
            problem: ['Pesanan masuk lewat banyak chat', 'Stok bahan dihitung manual', 'Update menu dan promo masih manual'],
            impact: ['Pesanan terlewat', 'Biaya operasional naik', 'Waktu tim habis untuk rekap manual'],
            current: ['Pesanan dicatat di buku atau chat', 'Stok dicek manual', 'Menu diubah satu per satu di aplikasi'],
            goal: ['Pesanan masuk dalam satu alur', 'Stok dan penjualan terlihat harian', 'Menu dan promo diubah sekali saja'],
          },
        },
        {
          match: ['manufaktur', 'produksi', 'manufactur', 'production', 'pabrik', 'factory', 'workshop'],
          suggest: {
            problem: ['Progres produksi dicatat manual', 'Perintah kerja disalin antar aplikasi', 'Stok dan bahan belum sinkron'],
            impact: ['Waktu tim habis', 'Pesanan atau lead terlewat', 'Status pekerjaan sulit dipantau'],
            current: ['Excel dan formulir kertas', 'Aplikasi terpisah belum saling terhubung', 'Belum ada proses tetap'],
            goal: ['Progres terlihat di satu tempat', 'Data ada di satu tempat', 'Tim bisa fokus ke pekerjaan lain'],
          },
        },
        {
          match: ['kesehatan', 'klinik', 'clinic', 'health', 'rumah sakit', 'hospital', 'apotek', 'dokter'],
          suggest: {
            problem: ['Booking dan pertanyaan berulang di chat', 'Jadwal dan catatan dikelola manual', 'Follow-up pasien terlewat'],
            impact: ['Booking atau lead terlewat', 'Waktu tim habis', 'Status pekerjaan sulit dipantau'],
            current: ['Booking dan catatan di chat atau kertas', 'Spreadsheet dan aplikasi terpisah', 'Belum ada proses tetap'],
            goal: ['Booking dan follow-up tidak terlewat', 'Data ada di satu tempat', 'Tim bisa fokus ke pekerjaan lain'],
          },
        },
        {
          match: ['pendidikan', 'pelatihan', 'education', 'training', 'sekolah', 'kursus', 'learning'],
          suggest: {
            problem: ['Pendaftaran dan pembayaran dicatat manual', 'Materi dan progres peserta tersebar', 'Pertanyaan peserta berulang'],
            impact: ['Lead atau peserta terlewat', 'Waktu tim habis', 'Progres peserta sulit dipantau'],
            current: ['Spreadsheet dan grup chat', 'Aplikasi pembayaran dan kelas terpisah', 'Belum ada proses tetap'],
            goal: ['Peserta dan progres di satu tempat', 'Data ada di satu tempat', 'Tim bisa fokus ke pekerjaan lain'],
          },
        },
        {
          match: ['properti', 'property', 'konstruksi', 'construction', 'kontraktor', 'contractor'],
          suggest: {
            problem: ['Update proyek ditanya berulang di chat', 'Penawaran dan dokumen disusun ulang tiap proyek', 'Progres pekerjaan dicatat manual'],
            impact: ['Lead atau proyek terlewat', 'Waktu tim habis', 'Status pekerjaan sulit dipantau'],
            current: ['Foto dan update di grup chat', 'Spreadsheet dan aplikasi terpisah', 'Belum ada proses tetap'],
            goal: ['Progres proyek terlihat di satu tempat', 'Data ada di satu tempat', 'Update lebih cepat dengan kerja manual lebih sedikit'],
          },
        },
        {
          match: ['logistik', 'logistics', 'pertanian', 'agriculture', 'tambak', 'peternakan', 'farm', 'pengiriman', 'delivery'],
          suggest: {
            problem: ['Stok dan pengiriman dicatat manual', 'Pesanan disalin antar aplikasi', 'Laporan harian disusun manual'],
            impact: ['Pesanan atau lead terlewat', 'Biaya operasional naik', 'Waktu tim habis'],
            current: ['Chat dan spreadsheet', 'Aplikasi terpisah belum saling terhubung', 'Belum ada proses tetap'],
            goal: ['Stok dan pengiriman dalam satu catatan', 'Data ada di satu tempat', 'Laporan lebih cepat dengan kerja manual lebih sedikit'],
          },
        },
        {
          match: ['teknologi', 'technology', 'software', 'tech', 'it', 'startup'],
          suggest: {
            problem: ['Pertanyaan support berulang', 'Lead dari form dan chat di-follow-up manual', 'Laporan disusun manual'],
            impact: ['Lead terlewat', 'Waktu tim habis', 'Status pekerjaan sulit dipantau'],
            current: ['Spreadsheet dan thread chat', 'Tools terpisah belum tersinkron', 'Belum ada proses tetap'],
            goal: ['Lead dan support dalam satu alur', 'Data ada di satu tempat', 'Laporan lebih cepat dengan kerja manual lebih sedikit'],
          },
        },
      ],
      summary: {
        title: 'Ringkasan kendala',
        hint: 'Ubah bagian mana pun jika ada yang kurang tepat.',
        labels: {
          business: 'Bisnis',
          problem: 'Kendala',
          impact: 'Dampak',
          current: 'Proses saat ini',
          goal: 'Hasil yang diinginkan',
        },
        empty: '(belum diisi)',
        sendWa: 'Kirim lewat WhatsApp',
        restart: 'Mulai ulang',
        waIntro: 'Halo Mikir.ai, saya ingin mulai konsultasi. Berikut ringkasan kendala saya:',
      },
    },
  },
  footer: {
    tagline: 'Otomasi AI, sistem berbasis website, dan pertumbuhan bisnis dengan digital marketing.',
    rights: 'Hak cipta dilindungi.',
    legal: 'Terdaftar di Kementerian Hukum Republik Indonesia.',
    langLabel: 'English',
  },
};
