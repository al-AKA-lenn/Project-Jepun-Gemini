// =============================================
//  NIHONGO YOMI — DATA (REPAIRED)
//  Hiragana & Katakana Character Data
// =============================================

const HIRAGANA = [
  // Vowels
  { char: "あ", roma: "a",  group: "vowel", example: "あお (ao) = biru" },
  { char: "い", roma: "i",  group: "vowel", example: "いぬ (inu) = anjing" },
  { char: "う", roma: "u",  group: "vowel", example: "うみ (umi) = laut" },
  { char: "え", roma: "e",  group: "vowel", example: "えき (eki) = stasiun" },
  { char: "お", roma: "o",  group: "vowel", example: "おかね (okane) = uang" },
  // K row
  { char: "か", roma: "ka", group: "k", example: "かわ (kawa) = sungai" },
  { char: "き", roma: "ki", group: "k", example: "きもの (kimono) = kimono" },
  { char: "く", roma: "ku", group: "k", example: "くに (kuni) = negara" },
  { char: "け", roma: "ke", group: "k", example: "けむり (kemuri) = asap" },
  { char: "こ", roma: "ko", group: "k", example: "こい (koi) = ikan koi" },
  // S row
  { char: "さ", roma: "sa", group: "s", example: "さかな (sakana) = ikan" },
  { char: "し", roma: "shi", group: "s", example: "しお (shio) = garam" },
  { char: "す", roma: "su", group: "s", example: "すし (sushi) = sushi" },
  { char: "せ", roma: "se", group: "s", example: "せんせい (sensei) = guru" },
  { char: "そ", roma: "so", group: "s", example: "そら (sora) = langit" },
  // T row
  { char: "た", roma: "ta", group: "t", example: "たまご (tamago) = telur" },
  { char: "ち", roma: "chi", group: "t", example: "ちず (chizu) = peta" },
  { char: "つ", roma: "tsu", group: "t", example: "つくえ (tsukue) = meja" },
  { char: "て", roma: "te", group: "t", example: "てがみ (tegami) = surat" },
  { char: "と", roma: "to", group: "t", example: "ともだち (tomodachi) = teman" },
  // N row
  { char: "な", roma: "na", group: "n", example: "なつ (natsu) = musim panas" },
  { char: "に", roma: "ni", group: "n", example: "にく (niku) = daging" },
  { char: "ぬ", roma: "nu", group: "n", example: "ぬの (nuno) = kain" },
  { char: "ね", roma: "ne", group: "n", example: "ねこ (neko) = kucing" },
  { char: "の", roma: "no", group: "n", example: "のり (nori) = rumput laut" },
  // H row
  { char: "は", roma: "ha", group: "h", example: "はな (hana) = bunga" },
  { char: "ひ", roma: "hi", group: "h", example: "ひと (hito) = orang" },
  { char: "ふ", roma: "fu", group: "h", example: "ふね (fune) = kapal" },
  { char: "へ", roma: "he", group: "h", example: "へや (heya) = kamar" },
  { char: "ほ", roma: "ho", group: "h", example: "ほん (hon) = buku" },
  // M row
  { char: "ま", roma: "ma", group: "m", example: "まち (machi) = kota" },
  { char: "み", roma: "mi", group: "m", example: "みず (mizu) = air" },
  { char: "む", roma: "mu", group: "m", example: "むし (mushi) = serangga" },
  { char: "め", roma: "me", group: "m", example: "めがね (megane) = kacamata" },
  { char: "も", roma: "mo", group: "m", example: "もり (mori) = hutan" },
  // Y row
  { char: "や", roma: "ya", group: "y", example: "やま (yama) = gunung" },
  { char: "ゆ", roma: "yu", group: "y", example: "ゆき (yuki) = salju" },
  { char: "よ", roma: "yo", group: "y", example: "よる (yoru) = malam" },
  // R row
  { char: "ら", roma: "ra", group: "r", example: "らいねん (rainen) = tahun depan" },
  { char: "り", roma: "ri", group: "r", example: "りんご (ringo) = apel" },
  { char: "る", roma: "ru", group: "r", example: "るす (rusu) = tidak di rumah" },
  { char: "れ", roma: "re", group: "r", example: "れいぞうこ (reizouko) = kulkas" },
  { char: "ろ", roma: "ro", group: "r", example: "ろく (roku) = enam" },
  // W row & N standalone
  { char: "わ", roma: "wa", group: "w", example: "わたし (watashi) = saya" },
  { char: "を", roma: "wo", group: "w", example: "を (wo) = partikel objek" },
  { char: "ん", roma: "n",  group: "n", example: "ほん (hon) = buku" }
];

const KATAKANA = [
  // Vowels
  { char: "ア", roma: "a",  group: "vowel", example: "アイス (aisu) = es krim" },
  { char: "イ", roma: "i",  group: "vowel", example: "インク (inku) = tinta" },
  { char: "ウ", roma: "u",  group: "vowel", example: "ウサギ (usagi) = kelinci" },
  { char: "エ", roma: "e",  group: "vowel", example: "エアコン (eakon) = AC" },
  { char: "オ", roma: "o",  group: "vowel", example: "オレンジ (orenji) = jeruk" },
  // K row
  { char: "カ", roma: "ka", group: "k", example: "カメラ (kamera) = kamera" },
  { char: "キ", roma: "ki", group: "k", example: "ギター (gitaa) = gitar" },
  { char: "ク", roma: "ku", group: "k", example: "クラス (kurasu) = kelas" },
  { char: "ケ", roma: "ke", group: "k", example: "ケーキ (keeki) = kue" },
  { char: "コ", roma: "ko", group: "k", example: "コイン (koin) = koin" },
  // S row
  { char: "サ", roma: "sa", group: "s", example: "サラダ (sarada) = salad" },
  { char: "シ", roma: "shi", group: "s", example: "シャツ (shatsu) = kemeja" },
  { char: "ス", roma: "su", group: "s", example: "スキー (sukii) = ski" },
  { char: "セ", roma: "se", group: "s", example: "センター (sentaa) = pusat" },
  { char: "ソ", roma: "so", group: "s", example: "ソファ (sofa) = sofa" },
  // T row
  { char: "タ", roma: "ta", group: "t", example: "タクシー (takushii) = taksi" },
  { char: "チ", roma: "chi", group: "t", example: "チーム (chiimu) = tim" },
  { char: "ツ", roma: "tsu", group: "t", example: "ツアー (tsuaa) = tur" },
  { char: "テ", roma: "te", group: "t", example: "テスト (tesuto) = ujian/tes" },
  { char: "ト", roma: "to", group: "t", example: "トイレ (toire) = toilet" },
  // N row
  { char: "ナ", roma: "na", group: "n", example: "ナイフ (naifu) = pisau" },
  { char: "ニ", roma: "ni", group: "n", example: "ニュース (nyuusu) = berita" },
  { char: "ヌ", roma: "nu", group: "n", example: "ヌードル (nuudoru) = mi" },
  { char: "ネ", roma: "ne", group: "n", example: "ネクタイ (nekutai) = dasi" },
  { char: "ノ", roma: "no", group: "n", example: "ノート (nooto) = catatan" },
  // H row
  { char: "ハ", roma: "ha", group: "h", example: "ハム (hamu) = daging ham" },
  { char: "ヒ", roma: "hi", group: "h", example: "ヒーター (hiitaa) = pemanas" },
  { char: "フ", roma: "fu", group: "h", example: "フィルム (firumu) = film" },
  { char: "ヘ", roma: "he", group: "h", example: "ヘリコプター (herikoputaa)" },
  { char: "ホ", roma: "ho", group: "h", example: "ホテル (hoteru) = hotel" },
  // M row
  { char: "マ", roma: "ma", group: "m", example: "マスク (masuku) = masker" },
  { char: "ミ", roma: "mi", group: "m", example: "ミルク (miruku) = susu" },
  { char: "ム", roma: "mu", group: "m", example: "ムービー (muubii) = film" },
  { char: "メ", roma: "me", group: "m", example: "メーター (meetaa) = meteran" },
  { char: "モ", roma: "mo", group: "m", example: "モノレール (monoreeru)" },
  // Y row
  { char: "ヤ", roma: "ya", group: "y", example: "ヤード (yaado) = yard" },
  { char: "ユ", roma: "yu", group: "y", example: "ユニフォーム (yunifoomu)" },
  { char: "ヨ", roma: "yo", group: "y", example: "ヨーグルト (yooguruto)" },
  // R row
  { char: "ラ", roma: "ra", group: "r", example: "ラジオ (rajio) = radio" },
  { char: "リ", roma: "ri", group: "r", example: "リンゴ (ringo) = apel" },
  { char: "ル", roma: "ru", group: "r", example: "ルール (ruuru) = aturan" },
  { char: "レ", roma: "re", group: "r", example: "レストラン (resutoran)" },
  { char: "ロ", roma: "ro", group: "r", example: "ロボット (robotto) = robot" },
  // W row & N standalone
  { char: "ワ", roma: "wa", group: "w", example: "ワイン (wain) = wine" },
  { char: "ヲ", roma: "wo", group: "w", example: "ヲ (wo) = partikel khusus" },
  { char: "ン", roma: "n",  group: "n", example: "パン (pan) = roti" }
];

// Edu Quotes & Feedback
const EDU_MESSAGES = [
  "継続は力なり<br/>Keberlanjutan adalah sumber kekuatan. Semangat belajar! 🌿",
  "Pelajari Hiragana untuk kata dasar asli Jepang.",
  "Katakana digunakan untuk penyerapan istilah asing.",
  "Gunakan audio pelafalan untuk menyelaraskan pendengaran.",
  "Kunci menguasai bahasa baru adalah latihan berkala.",
  "Mengerjakan kuis membantu mempertajam memori visual Anda."
];

const QUIZ_FEEDBACK_CORRECT = [
  { icon: "✓", msg: "Analisis tepat! Pelafalan terlampir." },
  { icon: "✓", msg: "Benar sekali! Pertahankan fokus Anda." },
  { icon: "✓", msg: "Tepat. Pemahaman Anda semakin matang." }
];

const QUIZ_FEEDBACK_WRONG = [
  { icon: "•", msg: "Kurang tepat. Perhatikan kembali bentuk karakternya." },
  { icon: "•", msg: "Hampir benar. Coba fokuskan pada guratan aksara." },
  { icon: "•", msg: "Mari catat dan coba lagi di pertanyaan selanjutnya." }
];