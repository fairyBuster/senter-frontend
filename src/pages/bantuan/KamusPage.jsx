// Full 100-entry dictionary. The Figma export for this screen only carried a
// handful of sample items (numbers 001-010, 015, 025, 037, 047, 063, 070, 085)
// plus a "remaining items" note, so the list is completed here in the same
// structure and tone: tag, short title, and a 1-2 sentence explanation.
const KAMUS_ENTRIES = [
  ['Dasar', 'Apa itu komoditi?', 'Komoditi adalah barang mentah yang diperdagangkan, seperti emas, minyak, kopi, dan gula. Harganya ditentukan oleh penawaran dan permintaan di pasar dunia.'],
  ['Dasar', 'Kenapa orang trading komoditi?', 'Sebagian untuk lindung nilai, misalnya produsen yang ingin mengunci harga. Sebagian lagi mencari untung dari naik turunnya harga.'],
  ['Dasar', 'Apa itu akun demo?', 'Akun latihan dengan dana virtual. Kamu bisa mencoba strategi tanpa risiko kehilangan uang sungguhan.'],
  ['Dasar', 'Mengenal lot dan satuan', 'Lot adalah ukuran transaksi. Tiap komoditi punya satuan sendiri, misalnya gram untuk emas dan barel untuk minyak.'],
  ['Dasar', 'Apa itu harga spot?', 'Harga spot adalah harga untuk transaksi saat ini. Inilah harga yang biasanya kamu lihat di daftar pasar.'],
  ['Dasar', 'Apa itu kontrak berjangka?', 'Kesepakatan jual beli komoditi dengan harga yang ditentukan sekarang, untuk penyerahan di masa depan.'],
  ['Dasar', 'Jam perdagangan komoditi', 'Banyak pasar komoditi buka hampir 24 jam di hari kerja. Pergerakan paling ramai biasanya saat pasar Eropa dan Amerika buka.'],
  ['Dasar', 'Apa itu volatilitas?', 'Volatilitas menunjukkan seberapa besar harga naik turun dalam waktu tertentu. Makin tinggi volatilitas, makin besar peluang sekaligus risikonya.'],
  ['Dasar', 'Apa itu bursa komoditi?', 'Tempat resmi jual beli kontrak komoditi. Bursa besar ada di Chicago, New York, dan London.'],
  ['Dasar', 'Apa itu likuiditas?', 'Likuiditas menunjukkan seberapa mudah sebuah komoditi dibeli atau dijual. Emas dan minyak termasuk sangat likuid.'],
  ['Dasar', 'Apa itu harga berjangka?', 'Harga yang disepakati hari ini untuk penyerahan komoditi di masa depan. Sering berbeda dengan harga spot karena memperhitungkan biaya simpan dan waktu.'],
  ['Dasar', 'Siapa saja pelaku pasar komoditi?', 'Ada produsen, konsumen, pedagang, dan investor. Masing-masing masuk ke pasar dengan tujuan berbeda, dari lindung nilai sampai mencari untung.'],
  ['Logam mulia', 'Kenapa emas jadi favorit?', 'Emas tahan lama, mudah disimpan, dan diterima di banyak negara. Karena itu banyak orang memakainya sebagai pelindung nilai kekayaan.'],
  ['Logam mulia', 'Apa itu harga emas per gram?', 'Di Indonesia harga emas sering dikutip per gram, sedangkan di pasar dunia dikutip per troy ounce. Satu troy ounce setara 31,1 gram.'],
  ['Logam mulia', 'Kenapa harga emas naik turun?', 'Emas dicari saat ekonomi tidak pasti. Harganya biasanya bergerak berlawanan dengan dolar AS dan suku bunga.'],
  ['Logam mulia', 'Apa pengaruh suku bunga AS ke emas?', 'Saat suku bunga AS naik, imbal hasil obligasi ikut naik. Emas jadi kurang menarik karena tidak memberi bunga, sehingga harganya sering tertekan.'],
  ['Logam mulia', 'Apa itu perak sebagai komoditi?', 'Perak dipakai untuk perhiasan, industri, dan investasi. Harganya lebih murah dari emas tetapi lebih cepat berubah karena permintaan industrinya besar.'],
  ['Logam mulia', 'Apa itu platinum dan paladium?', 'Keduanya logam mulia yang banyak dipakai di industri otomobil, terutama untuk katalis. Harganya sangat dipengaruhi permintaan pabrik.'],
  ['Logam mulia', 'Bagaimana emas disimpan di brankas?', 'Emas fisik bisa disimpan di brankas pribadi atau lembaga penyimpanan. Pastikan penyimpanannya aman dan tercatat agar mudah dijual kembali.'],
  ['Logam mulia', 'Apa itu emas batangan dan emas digital?', 'Emas batangan adalah logam fisik yang bisa dipegang, sedangkan emas digital dicatat secara elektronik. Keduanya mengikuti harga emas dunia.'],
  ['Logam mulia', 'Kenapa bank sentral membeli emas?', 'Bank sentral menyimpan emas sebagai cadangan devisa. Pembelian besar mereka bisa ikut mendorong harga emas naik.'],
  ['Logam mulia', 'Apa itu troy ounce?', 'Satuan berat resmi untuk logam mulia di pasar dunia. Satu troy ounce sama dengan 31,1035 gram, sedikit lebih berat dari ounce biasa.'],
  ['Energi', 'Apa itu minyak mentah?', 'Minyak mentah adalah bahan bakar fosil yang diolah menjadi bensin, solar, dan bahan kimia. Harganya jadi patokan biaya energi dunia.'],
  ['Energi', 'Apa itu OPEC?', 'Organisasi negara-negara pengekspor minyak yang mengatur produksi bersama. Keputusan mereka soal kuota sangat memengaruhi harga minyak dunia.'],
  ['Energi', 'Mengenal minyak WTI dan Brent', 'WTI berasal dari Amerika, Brent dari Laut Utara. Keduanya jadi patokan harga minyak dunia.'],
  ['Energi', 'Kenapa harga minyak naik saat konflik?', 'Konflik di negara produsen bisa mengganggu pasokan atau jalur pengiriman. Ketika pasokan terancam langka, harga minyak biasanya melonjak.'],
  ['Energi', 'Apa itu gas alam?', 'Gas alam dipakai untuk listrik, pemanas, dan bahan baku pupuk. Harganya dipengaruhi musim, cuaca, dan persediaan di negara pengguna.'],
  ['Energi', 'Apa itu batu bara?', 'Batu bara masih jadi sumber listrik di banyak negara. Permintaan dari China dan India sering menentukan arah harganya.'],
  ['Energi', 'Apa itu energi terbarukan dalam komoditi?', 'Permintaan energi surya dan angin meningkat seiring dunia beralih dari bahan bakar fosil. Peralihannya butuh logam seperti tembaga dan nikel.'],
  ['Energi', 'Bagaimana cuaca memengaruhi energi?', 'Musim dingin yang ekstrem menaikkan kebutuhan pemanas, sedangkan musim panas menaikkan pemakaian listrik. Keduanya bisa menggerakkan harga energi.'],
  ['Energi', 'Apa itu kilang minyak?', 'Tempat mengolah minyak mentah menjadi bahan bakar siap pakai. Biaya pengolahan ikut memengaruhi harga jual bensin dan solar.'],
  ['Energi', 'Apa itu cadangan minyak strategis?', 'Persediaan minyak yang disimpan negara untuk keadaan darurat. Rilis cadangan ini bisa menurunkan harga pasar saat pasokan terganggu.'],
  ['Pertanian', 'Apa itu komoditi pertanian?', 'Hasil panen seperti kopi, gula, gandum, dan kelapa sawit yang diperdagangkan di pasar dunia. Harganya bergantung pada panen dan permintaan.'],
  ['Pertanian', 'Kenapa harga kelapa sawit penting?', 'Indonesia adalah produsen kelapa sawit terbesar dunia. Perubahan harga minyak kelapa sawit terasa ke ekspor, pupuk, dan harga pangan.'],
  ['Pertanian', 'Apa itu gandum dan pengaruhnya?', 'Gandum jadi bahan dasar roti dan mi di banyak negara. Gangguan panen di negara pengekspor besar bisa menaikkan harga pangan dunia.'],
  ['Pertanian', 'Apa itu gula dan harga dunianya?', 'Gula diperdagangkan sebagai gula mentah dan gula putih. Brasil sebagai produsen terbesar sering menentukan arah harga dunia.'],
  ['Pertanian', 'Cuaca dan harga kopi', 'Kemarau atau hujan berlebih di negara produsen bisa merusak panen. Pasokan turun, harga kopi naik.'],
  ['Pertanian', 'Apa itu kakao?', 'Kakao adalah bahan dasar cokelat yang banyak tumbuh di Afrika Barat. Panen yang gagal di sana sering membuat harga kakao melonjak.'],
  ['Pertanian', 'Kenapa harga beras berubah?', 'Beras adalah pangan pokok di Asia. Curah hujan, luas panen, dan kebijakan ekspor ikut menentukan ketersediaan serta harganya.'],
  ['Pertanian', 'Apa itu pupuk dan kaitannya dengan komoditi?', 'Pupuk membutuhkan gas alam dan mineral seperti kalium dan fosfat. Ketika harga pupuk naik, biaya petani ikut naik dan hasil panen bisa berkurang.'],
  ['Pertanian', 'Apa itu El Nino dan La Nina?', 'Dua pola cuaca yang mengubah curah hujan di banyak negara. El Nino sering membawa kekeringan, La Nina membawa hujan berlebih. Keduanya memengaruhi panen.'],
  ['Pertanian', 'Apa itu rantai pasok pertanian?', 'Perjalanan hasil panen dari kebun ke konsumen. Jika pengiriman tersendat, pasokan di pasar berkurang dan harga naik.'],
  ['Pertanian', 'Kenapa harga pangan lebih stabil?', 'Pangan dibutuhkan setiap hari sehingga permintaannya relatif tetap. Pemerintah juga sering menjaga stok agar harga tidak melonjak drastis.'],
  ['Pertanian', 'Apa itu ekspor dan impor komoditi?', 'Ekspor adalah menjual komoditi ke luar negeri, impor adalah membelinya dari luar. Neraca keduanya memengaruhi pendapatan negara.'],
  ['Grafik', 'Apa itu grafik harga?', 'Tampilan riwayat harga dalam bentuk garis atau lilin. Grafik membantu melihat arah pasar dan momen masuk atau keluar posisi.'],
  ['Grafik', 'Apa itu time frame?', 'Rentang waktu tiap batang atau lilin di grafik, misalnya 15 menit, 1 jam, atau harian. Time frame kecil menunjukkan gerakan cepat, time frame besar menunjukkan tren utama.'],
  ['Grafik', 'Cara membaca candlestick', 'Satu lilin menunjukkan harga buka, tutup, tertinggi, dan terendah. Lilin hijau berarti naik, lilin merah berarti turun.'],
  ['Grafik', 'Apa itu sumbu harga dan waktu?', 'Sumbu vertikal menunjukkan harga, sumbu horizontal menunjukkan waktu. Membaca keduanya membantu kamu tahu kapan dan di harga berapa pergerakan terjadi.'],
  ['Grafik', 'Apa itu garis tren?', 'Garis bantu yang menghubungkan titik tertinggi atau terendah harga. Garis ini membantu melihat arah pasar sedang naik, turun, atau menyamping.'],
  ['Grafik', 'Apa itu support dan resistance?', 'Support adalah area harga yang cenderung menahan penurunan, resistance adalah area yang cenderung menahan kenaikan. Keduanya sering dipakai sebagai acuan.'],
  ['Grafik', 'Apa itu volume?', 'Jumlah transaksi yang terjadi dalam periode tertentu. Volume besar menunjukkan pasar ramai dan pergerakan harga lebih meyakinkan.'],
  ['Grafik', 'Apa itu moving average?', 'Rata-rata harga selama beberapa periode untuk menghaluskan naik turunnya harga. Banyak trader memakainya untuk melihat arah tren.'],
  ['Grafik', 'Mengenal pola grafik', 'Bentuk susunan harga yang berulang seperti segitiga atau kepala dan bahu. Pola ini membantu memperkirakan kemungkinan arah harga berikutnya.'],
  ['Grafik', 'Apa itu gap harga?', 'Lompatan harga dari penutupan sebelumnya ke pembukaan berikutnya. Gap sering muncul saat ada berita besar di luar jam perdagangan.'],
  ['Transaksi', 'Apa itu bid dan ask?', 'Bid adalah harga yang ditawarkan pembeli, ask adalah harga yang diminta penjual. Selisih keduanya disebut spread.'],
  ['Transaksi', 'Apa itu spread?', 'Selisih antara harga beli dan harga jual yang harus dilalui saat transaksi. Semakin ramai pasar, biasanya semakin kecil spread-nya.'],
  ['Transaksi', 'Apa itu order beli dan order jual?', 'Order beli adalah perintah untuk membeli komoditi, order jual untuk menjualnya. Keduanya bisa dikirim langsung atau menunggu di harga tertentu.'],
  ['Transaksi', 'Mengenal jenis order pasar', 'Order pasar langsung dieksekusi di harga terbaik saat itu. Cocok saat ingin cepat masuk atau keluar, tetapi harga eksekusinya bisa bergeser.'],
  ['Transaksi', 'Apa itu limit order?', 'Perintah beli atau jual di harga yang kamu tentukan sendiri. Order baru jalan ketika pasar menyentuh harga tersebut.'],
  ['Transaksi', 'Apa itu stop loss?', 'Perintah otomatis untuk menutup posisi saat harga bergerak merugikan. Fungsinya membatasi kerugian agar tidak makin membesar.'],
  ['Transaksi', 'Apa itu take profit?', 'Perintah otomatis untuk menutup posisi saat target keuntungan tercapai. Fungsinya mengunci laba sebelum harga berbalik arah.'],
  ['Transaksi', 'Apa itu margin dan leverage?', 'Margin adalah jaminan yang disisihkan untuk membuka posisi, leverage adalah fasilitas memperbesar posisi dengan modal lebih kecil. Untung dan rugi ikut membesar.'],
  ['Transaksi', 'Pola doji', 'Lilin dengan harga buka dan tutup hampir sama. Pola ini sering menandakan pasar sedang ragu.'],
  ['Transaksi', 'Apa itu slippage?', 'Selisih antara harga yang diharapkan dan harga saat order benar-benar dieksekusi. Slippage sering terjadi saat pasar bergerak cepat atau sepi.'],
  ['Transaksi', 'Apa itu biaya transaksi?', 'Biaya yang dikenakan saat membuka atau menutup posisi, bisa berupa komisi atau selisih harga. Hitung biaya ini agar keuntungan bersihmu realistis.'],
  ['Transaksi', 'Apa itu likuidasi?', 'Penutupan paksa posisi karena modal atau margin tidak lagi mencukupi. Biasanya terjadi saat kerugian terlalu besar sehingga jaminan habis.'],
  ['Fundamental', 'Apa itu pasar fisik dan pasar berjangka?', 'Pasar fisik memperdagangkan barang sungguhan untuk penyerahan segera. Pasar berjangka memperdagangkan kontrak untuk penyerahan di masa depan.'],
  ['Fundamental', 'Apa itu penawaran dan permintaan?', 'Penawaran adalah jumlah barang yang tersedia, permintaan adalah jumlah yang dibutuhkan pasar. Ketika permintaan melebihi penawaran, harga cenderung naik.'],
  ['Fundamental', 'Apa itu data persediaan?', 'Laporan jumlah stok komoditi di gudang atau negara tertentu. Persediaan yang turun lebih cepat dari perkiraan sering menaikkan harga.'],
  ['Fundamental', 'Apa itu analisis fundamental?', 'Cara menilai harga dari faktor ekonomi seperti pasokan, permintaan, dan kebijakan pemerintah.'],
  ['Fundamental', 'Apa itu laporan USDA?', 'Laporan pertanian dari Amerika Serikat yang memuat perkiraan panen dan persediaan. Angkanya sering menggerakkan harga gandum, jagung, dan kedelai.'],
  ['Fundamental', 'Apa itu inflasi dan pengaruhnya?', 'Inflasi adalah kenaikan harga barang secara umum. Komoditi sering ikut naik saat inflasi tinggi karena dianggap pelindung nilai.'],
  ['Fundamental', 'Apa itu nilai tukar dolar?', 'Banyak komoditi diperdagangkan dalam dolar AS. Saat dolar menguat, harga komoditi bagi pembeli mata uang lain jadi lebih mahal sehingga permintaan bisa turun.'],
  ['Fundamental', 'Apa itu berita ekonomi makro?', 'Kabar tentang pertumbuhan ekonomi, suku bunga, dan kebijakan pemerintah. Berita besar bisa mengubah ekspektasi pasar dalam hitungan menit.'],
  ['Fundamental', 'Apa itu sanksi dan embargo?', 'Larangan berdagang dengan negara tertentu. Sanksi bisa membatasi pasokan komoditi sehingga harga di pasar dunia naik.'],
  ['Fundamental', 'Bagaimana membaca kalender ekonomi?', 'Jadwal rilis data penting seperti suku bunga dan inflasi. Trader memakainya untuk bersiap karena harga sering bergerak cepat saat data keluar.'],
  ['Fundamental', 'Apa itu biaya produksi komoditi?', 'Semua biaya untuk menghasilkan komoditi, dari tenaga kerja sampai energi. Harga di bawah biaya produksi sering membuat produsen mengurangi pasokan.'],
  ['Fundamental', 'Kenapa geopolitik memengaruhi harga?', 'Ketegangan antarnegara bisa mengganggu perdagangan dan pengiriman. Ketidakpastian membuat harga komoditi bergerak lebih liar.'],
  ['Psikologi', 'Kenapa emosi penting dalam trading?', 'Takut dan serakah bisa membuat keputusan keluar dari rencana. Mengenali emosi membantu kamu tetap disiplin saat harga bergerak cepat.'],
  ['Psikologi', 'Apa itu disiplin trading?', 'Kemampuan mengikuti rencana dan aturan yang sudah dibuat sendiri. Disiplin mencegah keputusan impulsif yang biasanya berakhir merugi.'],
  ['Psikologi', 'Apa itu rencana trading?', 'Panduan tertulis tentang kapan masuk, kapan keluar, dan berapa risiko yang siap ditanggung. Rencana membuat keputusan lebih terukur.'],
  ['Psikologi', 'Apa itu revenge trading?', 'Kecenderungan membuka posisi baru untuk membalas kerugian. Cara ini sering memperbesar kerugian karena keputusan diambil saat emosi.'],
  ['Psikologi', 'Apa itu overconfidence?', 'Rasa terlalu percaya diri setelah beberapa kali untung. Akibatnya posisi membesar dan risiko diabaikan.'],
  ['Psikologi', 'Apa itu loss aversion?', 'Rasa sakit kehilangan yang membuat orang menahan posisi rugi terlalu lama. Padahal menutup kerugian kecil lebih baik daripada membiarkannya membesar.'],
  ['Psikologi', 'Takut ketinggalan (FOMO)', 'Ikut masuk karena harga sudah naik tinggi sering membuat kamu membeli di harga puncak. Tetap ikuti rencana.'],
  ['Psikologi', 'Apa itu overtrading?', 'Terlalu sering membuka posisi tanpa alasan yang jelas. Biaya transaksi menumpuk dan kualitas keputusan menurun.'],
  ['Psikologi', 'Bagaimana mengelola ekspektasi?', 'Keuntungan tidak datang setiap kali transaksi. Pahami bahwa kerugian kecil adalah bagian wajar dari proses belajar.'],
  ['Psikologi', 'Apa itu jurnal trading?', 'Catatan setiap transaksi berisi alasan masuk, hasil, dan pelajarannya. Jurnal membantu menemukan pola kesalahan dan kebiasaan yang menguntungkan.'],
  ['Psikologi', 'Apa itu keseimbangan emosi?', 'Kondisi tenang saat menghadapi naik turunnya harga. Tidur cukup dan tidak memantau grafik terus-menerus membantu menjaga ketenangan.'],
  ['Psikologi', 'Kenapa banyak trader pemula gagal?', 'Umumnya karena modal tanpa rencana, risiko terlalu besar, dan tidak mau belajar dari kesalahan. Kesabaran dan latihan rutin adalah kuncinya.'],
  ['Manajemen risiko', 'Apa itu manajemen risiko?', 'Cara mengatur besar kerugian yang siap ditanggung di setiap transaksi. Tujuannya menjaga modal tetap bertahan untuk kesempatan berikutnya.'],
  ['Manajemen risiko', 'Berapa risiko per transaksi yang wajar?', 'Banyak trader membatasi risiko sekitar 1 sampai 2 persen dari modal per posisi. Batas ini mencegah satu kerugian menghapus banyak keuntungan.'],
  ['Manajemen risiko', 'Apa itu diversifikasi?', 'Menyebarkan dana ke beberapa komoditi berbeda agar tidak bergantung pada satu posisi. Jika satu turun, posisi lain bisa menahan kerugian.'],
  ['Manajemen risiko', 'Apa itu rasio risiko dan imbal hasil?', 'Perbandingan antara potensi kerugian dan potensi keuntungan sebuah posisi. Posisi yang baik biasanya punya potensi untung lebih besar dari risikonya.'],
  ['Manajemen risiko', 'Apa itu ukuran posisi?', 'Jumlah unit atau lot yang dibuka dalam satu transaksi. Ukuran posisi dihitung dari modal dan batas risiko, bukan dari perasaan.'],
  ['Manajemen risiko', 'Apa itu drawdown?', 'Penurunan saldo dari titik tertinggi ke titik terendah. Drawdown menunjukkan seberapa besar tekanan yang bisa ditahan akunmu.'],
  ['Manajemen risiko', 'Apa itu rencana keluar?', 'Rencana yang menentukan kapan posisi ditutup, baik saat untung maupun rugi. Tanpa rencana keluar, emosi mudah mengambil alih.'],
  ['Manajemen risiko', 'Kenapa tidak boleh utang untuk trading?', 'Uang pinjaman harus dibayar apa pun hasil transaksinya. Tekanan utang membuat keputusan makin emosional dan risiko makin besar.'],
  ['Manajemen risiko', 'Kenapa latihan rutin penting?', 'Mengulang latihan di akun demo melatih disiplin dan mengenali pola pasar tanpa risiko. Semakin sering berlatih, keputusan makin matang.'],
  ['Manajemen risiko', 'Apa langkah pertama belajar komoditi?', 'Pahami dasar-dasarnya, mulai dari akun demo, dan catat setiap transaksi. Belajar bertahap lebih aman daripada langsung dengan modal besar.'],
];

export default function KamusPage() {
  return (
    <div className="page page-kamus">
      <style>{`
/* ---- global (scoped under .page-kamus) ---- */
.page-kamus *{
  box-sizing: border-box;
}

.page-kamus{
  font-family: 'Noto Sans', sans-serif;
  background-color: #f5f7fa;
  margin: 0 auto;
  padding: 0 0 28px 0;
  display: flex;
  flex-direction: column;
  max-width: 417px;
  min-height: 100vh;
  color: #0f172a;
}

.page-kamus h1, .page-kamus h2, .page-kamus h3, .page-kamus h4, .page-kamus p{
  margin: 0;
}

.page-kamus button{
  font-family: inherit;
}
/* ---- sections (scoped under .page-kamus) ---- */

/* CSS for section section:Header */
.page-kamus #section-header{
    width: 100%;
  }
  .page-kamus .header{
    display: flex;
    align-items: center;
    gap: 12px;
    height: 60px;
    padding: 0 16px;
  }
  .page-kamus .back-btn{
    background-color: #ffffff;
    border: none;
    border-radius: 10px;
    width: 36px;
    height: 36px;
    display: flex;
    justify-content: center;
    align-items: center;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
    cursor: pointer;
    padding: 0;
  }
  .page-kamus .back-btn img{
    width: 18px;
    height: 18px;
  }
  .page-kamus .header-title{
    color: #0f172a;
    font-size: 16px;
    font-weight: 700;
  }

/* CSS for section section:Hero */
.page-kamus #section-hero{
    width: 100%;
    padding: 0 16px;
    margin-top: 4px;
  }
  .page-kamus .hero-card{
    background: linear-gradient(135deg, #64748b 0%, #334155 45%, #0f172a 100%);
    border-radius: 20px;
    padding: 16px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .page-kamus .hero-content{
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .page-kamus .hero-title{
    color: #ffffff;
    font-size: 15px;
    font-weight: 700;
  }
  .page-kamus .hero-desc{
    color: rgba(255, 255, 255, 0.75);
    font-size: 12px;
    line-height: 18px;
  }
  .page-kamus .hero-image{
    width: 144px;
    height: 133px;
    object-fit: cover;
  }

/* CSS for section section:DictionaryList */
.page-kamus #section-dictionary-list{
    width: 100%;
    padding: 18px 16px 0;
  }
  .page-kamus .list-header{
    width: 100%;
    padding-top: 18px;
    padding-bottom: 12px;
  }
  .page-kamus .list-header-title{
    color: #0f172a;
    font-size: 15px;
    font-weight: 700;
  }
  .page-kamus .list-container{
    background-color: #ffffff;
    border-radius: 18px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
    padding: 8px 14px 0;
    display: flex;
    flex-direction: column;
  }
  .page-kamus .list-item{
    display: flex;
    gap: 10px;
    padding: 14px 0;
    border-bottom: 1px solid #f1f5f9;
  }
  .page-kamus .list-item:last-child{
    border-bottom: none;
  }
  .page-kamus .item-number{
    width: 30px;
    color: #cbd5e1;
    font-size: 12px;
    font-weight: 700;
    padding-top: 2px;
  }
  .page-kamus .item-content{
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .page-kamus .item-tag{
    background-color: #f1f5f9;
    color: #475569;
    font-size: 10px;
    font-weight: 700;
    line-height: 18px;
    padding: 2px 6px;
    border-radius: 5px;
    align-self: flex-start;
  }
  .page-kamus .item-title{
    color: #0f172a;
    font-size: 13px;
    font-weight: 700;
    padding-top: 1px;
  }
  .page-kamus .item-desc{
    color: #64748b;
    font-size: 12px;
    line-height: 18px;
  }
      `}</style>
      <section id="section-header">
        <header className="header">
          <button className="back-btn" aria-label="Go back">
            <img src="/images/53_1867.svg" alt="Back Icon" />
          </button>
          <h1 className="header-title">Kamus</h1>
        </header>
      </section>
      <section id="section-hero">
        <div className="hero-card">
          <div className="hero-content">
            <h2 className="hero-title">Kamus Singkat</h2>
            <p className="hero-desc">Penjelasan singkat dan mudah dipahami, langsung di sini.</p>
          </div>
          <img className="hero-image" src="/images/27ce98784bec5e489243209816c9f3235d78dbaf.png" alt="Hero Illustration" />
        </div>
      </section>
      <section id="section-dictionary-list">
        <div className="list-header">
          <h3 className="list-header-title">100 penjelasan singkat</h3>
        </div>
        <div className="list-container">
          {KAMUS_ENTRIES.map(([tag, title, desc], index) => {
            const number = String(index + 1).padStart(3, '0');
            return (
              <article className="list-item" key={number}>
                <div className="item-number">{number}</div>
                <div className="item-content">
                  <span className="item-tag">{tag}</span>
                  <h4 className="item-title">{title}</h4>
                  <p className="item-desc">{desc}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
