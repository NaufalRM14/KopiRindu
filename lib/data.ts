export type MenuItem = {
    id: string;
    name: string;
    description: string;
    price: number;
    category: 'Kopi' | 'Non-Kopi' | 'Makanan';
    image: string;
};

export const MENU_ITEMS: MenuItem[] = [
    {
        id: '1',
        name: 'Kopi Rindu Original',
        description: 'Es kopi susu gula aren dengan resep rahasia keluarga.',
        price: 25000,
        category: 'Kopi',
        image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1937&auto=format&fit=crop',
    },
    {
        id: '2',
        name: 'Cappuccino Senja',
        description: 'Espresso dengan susu steamed dan foam tebal yang lembut.',
        price: 28000,
        category: 'Kopi',
        image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=1935&auto=format&fit=crop',
    },
    {
        id: '3',
        name: 'Americano Pahit Manis',
        description: 'Espresso murni dengan air panas, cocok untuk pecinta kopi sejati.',
        price: 22000,
        category: 'Kopi',
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1887&auto=format&fit=crop',
    },
    {
        id: '4',
        name: 'Matcha Latte Kenangan',
        description: 'Perpaduan matcha premium Jepang dengan susu segar creamy.',
        price: 30000,
        category: 'Non-Kopi',
        image: 'https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?q=80&w=1887&auto=format&fit=crop',
    },
    {
        id: '5',
        name: 'Coklat Klasik',
        description: 'Coklat panas/dingin yang kental dan manis pas di lidah.',
        price: 28000,
        category: 'Non-Kopi',
        image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?q=80&w=1887&auto=format&fit=crop',
    },
    {
        id: '6',
        name: 'Red Velvet Latte',
        description: 'Minuman manis dengan rasa red velvet cake yang unik.',
        price: 29000,
        category: 'Non-Kopi',
        image: 'https://images.unsplash.com/photo-1616486029423-aaa478965c97?q=80&w=2070&auto=format&fit=crop',
    },
    {
        id: '7',
        name: 'Croissant Butter',
        description: 'Roti sabit perancis yang renyah di luar, lembut di dalam.',
        price: 20000,
        category: 'Makanan',
        image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=1926&auto=format&fit=crop',
    },
    {
        id: '8',
        name: 'Pisang Goreng Keju',
        description: 'Pisang pilihan digoreng tepung dengan topping keju melimpah.',
        price: 18000,
        category: 'Makanan',
        image: 'https://images.unsplash.com/photo-1603569283847-aa295f0d016a?q=80&w=1972&auto=format&fit=crop',
    },
    {
        id: '9',
        name: 'Toast Kaya',
        description: 'Roti bakar dengan selai srikaya homemade.',
        price: 22000,
        category: 'Makanan',
        image: 'https://images.unsplash.com/photo-1532466085523-2868dd80145c?q=80&w=1887&auto=format&fit=crop',
    },
];

export type Article = {
    slug: string;
    title: string;
    date: string;
    summary: string;
    content: string;
    thumbnail: string;
};

export const ARTICLES: Article[] = [
    {
        slug: 'cara-menyeduh-kopi-v60',
        title: 'Tips Menyeduh Kopi dengan Teknik V60',
        date: '12 Desember 2024',
        summary: 'Panduan lengkap bagi pemula untuk menghasilkan seduhan V60 yang bersih dan aromatik.',
        content: `
      <p>Teknik seduh V60 adalah salah satu metode manual brew paling populer di dunia. Dengan bentuk kerucut 60 derajat, alat ini memungkinkan air mengalir ke pusat ampas kopi, memperpanjang waktu kontak.</p>
      <h3>Bahan yang Diperlukan:</h3>
      <ul>
        <li>15gr biji kopi (giling medium-fine)</li>
        <li>225ml air panas (suhu 90-93°C)</li>
        <li>Kertas filter V60</li>
        <li>Timbangan digital</li>
      </ul>
      <h3>Langkah-langkah:</h3>
      <ol>
        <li>Lipat kertas filter dan letakkan di dripper. Bilas dengan air panas untuk menghilangkan rasa kertas.</li>
        <li>Masukkan bubuk kopi, ratakan.</li>
        <li>Lakukan blooming: tuang 30ml air, diamkan 30-45 detik.</li>
        <li>Tuang sisa air secara perlahan dengan gerakan melingkar.</li>
        <li>Tunggu hingga air turun sepenuhnya. Nikmati!</li>
      </ol>
    `,
        thumbnail: 'https://images.unsplash.com/photo-1544333323-ec919808608f?q=80&w=1968&auto=format&fit=crop',
    },
    {
        slug: 'filosofi-kopi-rindu',
        title: 'Filosofi di Balik Nama "Toko Kopi Rindu"',
        date: '10 Desember 2024',
        summary: 'Mengapa kami memilih nama Rindu? Sebuah cerita tentang kenangan dan harapan.',
        content: `
      <p>Rindu bukan sekadar perasaan ingin bertemu. Bagi kami, rindu adalah manifestasi dari sebuah hubungan yang mendalam antar manusia.</p>
      <p>Kami membangun Toko Kopi Rindu dengan harapan tempat ini menjadi ruang di mana kerinduan bisa dirayakan. Entah itu rindu pada teman lama, rindu pada kampung halaman, atau rindu pada ketenangan di tengah hiruk pikuk kota.</p>
      <p>Setiap cangkir kopi yang kami sajikan diracik dengan doa agar penikmatnya menemukan kehangatan yang mereka cari.</p>
    `,
        thumbnail: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop',
    },
    {
        slug: 'manfaat-minum-kopi-pagi',
        title: 'Manfaat Minum Kopi di Pagi Hari',
        date: '08 Desember 2024',
        summary: 'Selain menghilangkan kantuk, ternyata kopi pagi punya segudang manfaat kesehatan.',
        content: `
      <p>Banyak dari kita tidak bisa memulai hari tanpa secangkir kopi. Tapi tahukah Anda bahwa kebiasaan ini memiliki manfaat ilmiah?</p>
      <h3>1. Meningkatkan Fokus</h3>
      <p>Kafein memblokir adenosin, neurotransmitter yang membuat Anda merasa lelah.</p>
      <h3>2. Kaya Antioksidan</h3>
      <p>Kopi adalah salah satu sumber antioksidan terbesar dalam diet modern.</p>
      <h3>3. Meningkatkan Mood</h3>
      <p>Minum kopi dapat merangsang produksi dopamin, membuat Anda merasa lebih bahagia.</p>
    `,
        thumbnail: 'https://images.unsplash.com/photo-1497515114629-f71d768fd61c?q=80&w=2084&auto=format&fit=crop',
    },
];
