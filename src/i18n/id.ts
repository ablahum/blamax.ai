import type { Dict } from './en';

export const id: Dict = {
  meta: {
    title: 'blaMax.ai — Website, sistem, dan AI untuk bisnis Anda',
    description:
      'blaMax.ai merancang, membangun, dan mengelola company profile, landing page, sistem booking & payment, CRM, iklan, dan otomasi AI untuk UMKM.',
  },
  nav: {
    services: 'Layanan',
    products: 'Produk',
    ai: 'AI kami',
    process: 'Cara kerja',
    work: 'Portofolio',
    about: 'Tentang kami',
    contact: 'Kontak',
    contactUs: 'Hubungi kami',
    cta: 'Chat WhatsApp',
    theme: 'Ganti tema',
  },
  wa: {
    hero: 'Hai blaMax.ai! Saya ingin mengembangkan bisnis saya.',
    nav: 'Hai blaMax.ai, saya ingin bicara.',
    crm: 'Hai blaMax.ai, ceritakan lebih tentang blaMax CRM.',
    leads: 'Hai blaMax.ai, saya ingin akses awal blaMax Leads.',
    contact: 'Hai blaMax.ai!',
  },
  hero: {
    titleA: 'Bisnis Anda,',
    titleAccent: 'dibangun & dijalankan',
    titleB: 'dengan AI yang nyata.',
    sub: 'Kami merancang, membangun, dan menjalankan company profile, landing page, sistem booking & payment, CRM, iklan, dan otomasi AI. AI yang sama kami pakai sehari-hari di agensi kami sendiri.',
    cta1: 'Mulai lewat WhatsApp',
    cta2: 'Lihat layanan kami',
    // Decorative chatbot mockup (hero, aria-hidden): no real claims or numbers
    chat: {
      msgs: [
        'Jadi, blaMax.ai itu apa?',
        'blaMax.ai adalah agensi yang membangun dan menjalankan website, sistem, dan AI Anda dari awal sampai akhir.',
        'Kita mulai? Cukup satu chat WhatsApp.',
      ],
      // Salah satu dipilih setiap halaman dimuat (topik sama, kalimat berbeda)
      questions: [
        'Jadi, blaMax.ai itu apa?',
        'Sebenarnya blaMax.ai itu apa, sih?',
        'Singkat saja: blaMax.ai itu apa?',
        'Boleh jelaskan blaMax.ai itu apa?',
        'blaMax.ai itu apa, dengan kata sederhana?',
      ],
      // Salah satu dipilih setiap halaman dimuat, terpisah dari pilihan pertanyaan
      answers: [
        'blaMax.ai adalah agensi yang membangun dan menjalankan website, sistem, dan AI Anda dari awal sampai akhir.',
        'Kami merancang, membangun, dan menjalankan website, sistem booking & payment, CRM, serta otomasi AI, dari awal sampai akhir.',
        'Anggap kami tim Anda yang membangun sekaligus menjalankan website, sistem, iklan, dan otomasi AI dari awal sampai akhir.',
        'Kami membangun website, sistem, dan otomasi AI yang dibutuhkan bisnis yang sedang tumbuh, lalu menjalankannya untuk Anda.',
        'blaMax.ai adalah agensi yang mengubah ide website, sistem, dan AI Anda menjadi tools yang benar-benar jalan, lalu merawatnya setiap hari.',
      ],
    },
  },
  // Icons: OpenMoji (CC BY-SA 4.0), see public/icons/marquee/README.md
  // Must mirror services.pillars items one-to-one (28 items, pillar order) —
  // marquee is a preview of services; keep counts and names in sync.
  marquee: [
    { text: 'AI agent', icon: '/icons/marquee/ai-agent.svg' },
    { text: 'Otomasi AI', icon: '/icons/marquee/ai.svg' },
    { text: 'Chatbot', icon: '/icons/marquee/chatbot.svg' },
    { text: 'Otomasi WhatsApp', icon: '/icons/marquee/whatsapp-automation.svg' },
    { text: 'Integrasi LLM', icon: '/icons/marquee/llm.svg' },
    { text: 'Pemrosesan dokumen AI', icon: '/icons/marquee/document-processing.svg' },
    { text: 'Pembuatan konten', icon: '/icons/marquee/content-generation.svg' },
    { text: 'Company profile', icon: '/icons/marquee/company-profile.svg' },
    { text: 'Landing page', icon: '/icons/marquee/landing-page.svg' },
    { text: 'E-commerce / toko online', icon: '/icons/marquee/ecommerce.svg' },
    { text: 'CMS', icon: '/icons/marquee/cms.svg' },
    { text: 'Sistem booking', icon: '/icons/marquee/booking.svg' },
    { text: 'Integrasi pembayaran', icon: '/icons/marquee/payment.svg' },
    { text: 'Integrasi API', icon: '/icons/marquee/api-integration.svg' },
    { text: 'Dashboard', icon: '/icons/marquee/dashboard.svg' },
    { text: 'Perawatan, hosting & backup', icon: '/icons/marquee/hosting.svg' },
    { text: 'Monitoring & perbaikan bug', icon: '/icons/marquee/monitoring.svg' },
    { text: 'Manajemen konten', icon: '/icons/marquee/content-management.svg' },
    { text: 'Laporan bulanan', icon: '/icons/marquee/reporting.svg' },
    { text: 'Audit & konsultasi', icon: '/icons/marquee/audit.svg' },
    { text: 'SEO', icon: '/icons/marquee/seo.svg' },
    { text: 'Local SEO', icon: '/icons/marquee/local-seo.svg' },
    { text: 'Optimasi pencarian AI', icon: '/icons/marquee/ai-search.svg' },
    { text: 'Meta / TikTok / Google Ads', icon: '/icons/marquee/ads.svg' },
    { text: 'Pengelolaan media sosial', icon: '/icons/marquee/social-media.svg' },
    { text: 'Pixel & pelacakan konversi', icon: '/icons/marquee/tracking.svg' },
    { text: 'Laporan iklan', icon: '/icons/marquee/ads-reporting.svg' },
    { text: 'Iklan digital', icon: '/icons/marquee/digital-ads.svg' },
  ],
  services: {
    label: '01 — Layanan',
    title: 'Semua yang bisnis Anda butuhkan secara online. **Satu tim.**',
    intro: 'Dari landing page pertama sampai laporan bulanan. Empat pilar, satu tim, cukup satu pesan WhatsApp.',
    pillars: [
      {
        name: 'AI & Otomasi',
        desc: 'Pekerjaan yang jalan saat Anda tidur.',
        items: ['AI agent', 'Otomasi AI', 'Chatbot', 'Otomasi WhatsApp', 'Integrasi LLM', 'Pemrosesan dokumen AI', 'Pembuatan konten'],
      },
      {
        name: 'Website & Sistem',
        desc: 'Bagian yang dipakai pelanggan Anda.',
        items: ['Company profile', 'Landing page', 'E-commerce / toko online', 'CMS', 'Sistem booking', 'Integrasi pembayaran', 'Integrasi API', 'Dashboard'],
      },
      {
        name: 'Perawatan & Konsultasi',
        desc: 'Kami tetap ada setelah rilis.',
        items: ['Perawatan, hosting & backup', 'Monitoring & perbaikan bug', 'Manajemen konten', 'Laporan bulanan', 'Audit & konsultasi'],
      },
      {
        name: 'Growth & Iklan',
        desc: 'Jangkau orang yang tepat. Ubah kunjungan jadi penjualan.',
        items: ['SEO', 'Local SEO', 'Optimasi pencarian AI', 'Meta / TikTok / Google Ads', 'Pengelolaan media sosial', 'Pixel & pelacakan konversi', 'Laporan iklan', 'Iklan digital'],
      },
    ],
  },
  products: {
    label: '02 — Buatan kami',
    title: 'Kami bukan sekadar memasang alat. **Kami membangunnya.**',
    crm: {
      name: 'blaMax CRM',
      tag: 'Live',
      desc: 'SaaS CRM milik kami. Lead, follow-up, dan pipeline penjualan dalam satu tempat, yang juga kami pakai untuk klien kami.',
      cta: 'Tanya soal CRM',
    },
    leads: {
      name: 'blaMax Leads',
      tag: 'Segera',
      desc: 'SaaS lead generation yang ditenagai AI. Saat ini masih berjalan diam-diam di sistem outbound kami sendiri.',
      cta: 'Dapat akses awal',
    },
    babe: {
      name: 'Babe',
      tag: 'Segera',
      desc: '[PLACEHOLDER: apa itu Babe — satu-dua kalimat]',
      cta: '[PLACEHOLDER: label tombol]',
    },
  },
  ownai: {
    label: '03 — Dibuat untuk kami',
    title: 'Agensi ini dijalankan oleh **AI buatan kami sendiri.**',
    intro: 'Agensi mana pun bisa mengaku “berbasis AI”. Bagi kami itu bukan klaim: AI inilah yang mencari klien kami sendiri. Mesin lead kami adalah rangkaian alur kerja n8n dengan AI di setiap langkah:',
    steps: [
      { name: 'Cari', desc: 'Mesin menemukan bisnis yang cocok dengan profil klien ideal kami.' },
      { name: 'Kualifikasi', desc: 'AI memberi skor dan melengkapi data setiap prospek sesuai yang kami jual.' },
      { name: 'Jangkau', desc: 'Pesan pendekatan personal yang disusun AI, diperiksa manusia sebelum dikirim.' },
      { name: 'Laporkan', desc: 'Balasan dan telepon masuk langsung ke CRM kami, dengan laporan mingguan.' },
    ],
    note: 'Pipeline yang kami bangun untuk klien **sama dengan yang membawa Anda ke halaman ini.** Kualitas dan konsistensi yang sama juga kami jaga untuk proyek Anda, seperti untuk pekerjaan kami sendiri.',
  },
  process: {
    label: '04 — Cara kerja',
    title: 'Audit. Bangun. Jalankan. **Ulangi.**',
    steps: [
      { name: 'Audit & konsultasi', desc: 'Kami lihat apa yang Anda punya, apa yang bocor, dan apa yang bisa diambil alih AI. Jawaban langsung, harga jelas.' },
      { name: 'Desain & bangun', desc: 'Website, sistem, dan integrasi dirancang, dibangun, dan diuji bersama Anda.' },
      { name: 'Rilis & hubungkan', desc: 'Tracking, iklan, CRM, chatbot, dan otomasi diaktifkan bersamaan.' },
      { name: 'Kelola & tingkatkan', desc: 'Hosting, monitoring, perbaikan, dan laporan bulanan yang benar-benar bisa Anda baca.' },
    ],
  },
  cases: {
    label: '05 — Portofolio',
    title: 'Bukti nyata, **segera setelah boleh dipamerkan.**',
    note: '[PLACEHOLDER: ganti dengan studi kasus nyata — klien, industri, apa yang dibangun, hasil terukur]',
    items: [
      { title: '[PLACEHOLDER: Studi kasus 1]', desc: 'Industri, lingkup kerja, dan angka yang bergerak.' },
      { title: '[PLACEHOLDER: Studi kasus 2]', desc: 'Industri, lingkup kerja, dan angka yang bergerak.' },
      { title: '[PLACEHOLDER: Studi kasus 3]', desc: 'Industri, lingkup kerja, dan angka yang bergerak.' },
    ],
  },
  about: {
    label: '06 — Tentang kami',
    title: 'Bicara langsung dengan **yang mengerjakan.**',
    intro:
      'blaMax.ai adalah agensi. Orang yang merancang proyek Anda juga yang membangun dan menjalankannya. Tidak ada account manager yang meneruskan pesan: Anda berurusan langsung dengan orang yang mengerjakan, dan kami menjaga cara ini saat tim bertambah.',
    people: [
      {
        name: '[PLACEHOLDER: nama Anda]',
        role: '[PLACEHOLDER: peran Anda, mis. Founder & Engineering]',
        desc: '[PLACEHOLDER: satu-dua baris — apa yang Anda bangun dan jalankan.]',
        photo: '/images/team/team-1.svg',
      },
      {
        name: '[PLACEHOLDER: nama rekan Anda]',
        role: '[PLACEHOLDER: peran rekan Anda]',
        desc: '[PLACEHOLDER: satu-dua baris — apa yang dia tangani.]',
        photo: '/images/team/team-2.svg',
      },
    ],
  },
  contact: {
    label: '07 — Mulai di sini',
    title: 'Ceritakan **apa yang memperlambat bisnis Anda.**',
    sub: 'Isi form ini dan WhatsApp akan terbuka dengan pesan Anda siap kirim. Tanpa email dan tanpa panggilan sales, kecuali Anda mau.',
    fields: {
      name: 'Nama Anda',
      business: 'Nama bisnis',
      need: 'Apa yang Anda butuhkan?',
      message: 'Tambahan lain (opsional)',
      notSure: 'Belum yakin — audit dulu',
      needPlaceholder: 'Pilih layanan…',
    },
    submit: 'Kirim lewat WhatsApp',
  },
  chat: {
    title: 'Asisten blaMax.ai',
    placeholder: 'Tulis pesan Anda…',
    send: 'Kirim pesan',
    open: 'Buka chat',
    close: 'Tutup chat',
    typing: 'Sedang menulis…',
    error: 'Asisten sedang tidak tersedia.',
    errorCta: 'Chat lewat WhatsApp',
    // Local rule-based answers used when N8N_CHAT_URL is not configured yet.
    // No invented facts: pricing/timeline answers route to WhatsApp for a quote.
    fallback: 'Yang ini belum saya tahu. Tim kami di WhatsApp bisa bantu.',
    rules: [
      {
        q: ['berapa lama', 'durasi', 'timeline', 'deadline', 'kapan selesai'],
        a: 'Waktu pengerjaan tergantung skala. Sampaikan deadline dan kebutuhan Anda lewat WhatsApp, kami konfirmasi yang realistis.',
      },
      {
        q: ['harga', 'biaya', 'tarif', 'berapa', 'quote', 'budget'],
        a: 'Harga tergantung skala: landing page dan CRM penuh itu proyek yang berbeda. Ceritakan kebutuhan Anda lewat WhatsApp untuk estimasi yang jelas.',
      },
      {
        q: ['layanan', 'jasa', 'bisa apa', 'bisa buat', 'buatkan', 'bikin', 'apa saja', 'company profile', 'landing page', 'website', 'booking', 'crm', 'iklan'],
        a: 'Company profile, landing page, sistem booking & payment, CRM, iklan, dan otomasi AI. Apa yang paling dibutuhkan bisnis Anda?',
      },
      {
        q: ['ai', 'otomasi', 'automasi', 'agent', 'chatbot', 'prospek'],
        a: 'Otomasi AI adalah inti kami: kami membangun sistem AI dan menjalankan sistem yang sama di agensi kami sendiri. Chat ini contoh kecilnya.',
      },
      {
        q: ['kontak', 'hubungi', 'whatsapp', 'email', 'telepon', 'manusia', 'orang'],
        a: 'Cara tercepat menghubungi tim kami: WhatsApp. Klik tautan di bawah dan sapa kami.',
      },
      {
        q: ['hai', 'halo', 'hi', 'hello', 'selamat pagi', 'selamat siang'],
        a: 'Halo! Tanyakan soal layanan, harga, atau proses kami, atau langsung ke WhatsApp.',
      },
    ],
  },
  footer: {
    tagline: 'Dirancang, dibangun, dan dijalankan oleh tim internal kami.',
    rights: 'Hak cipta dilindungi.',
    langLabel: 'English',
  },
};
