import type { Article } from "@/types/content";

export const articles: Article[] = [
  {
    id: "a1",
    slug: "miert-marad-kihasznalatlan-sok-palyazat",
    title: "Miért marad kihasználatlan sok pályázat — pedig az igény ott van?",
    excerpt:
      "Nem az emberek lustasága a baj. A kommunikáció. Megnézzük, miért nem jut el az infó időben azokhoz, akiknek szüksége lenne rá.",
    category: "Elemzés",
    readingMinutes: 5,
    publishedAt: "2025-09-12",
    author: { name: "MagyarPályázatok szerkesztőség", role: "Szerkesztőség" },
    body: [
      "A statisztikák évek óta ugyanazt mutatják: jelentős pályázati keretek nem kerülnek lehívásra. A felszínes magyarázat sokszor a vállalkozókra mutogat — pedig az ok ennél jóval prózaibb.",
      "Ha valamiről nem beszélünk érthetően, nem fog arra reagálni az ember. Egyszerű. A pályázati kommunikáció ma jellemzően jogi és pénzügyi nyelven szól. A vállalkozó nem ezen a nyelven gondolkodik a saját üzletéről.",
      "Ezért az első és legfontosabb lépés nem új pályázatok kiírása, hanem a meglévők érthető elmagyarázása. Pontosan ezt csináljuk.",
    ],
  },
  {
    id: "a2",
    slug: "mit-tanultunk-a-dimop-126b-kampanybol",
    title: "Mit tanultunk a DIMOP 1.2.6/B kampányból?",
    excerpt:
      "20 nap. 1,5 millió organikus megtekintés. 14 000+ jelentkező. Nem rendszerek miatt. Hanem mert végre érthetően beszéltünk.",
    category: "Use case",
    readingMinutes: 6,
    publishedAt: "2025-08-28",
    author: { name: "MagyarPályázatok szerkesztőség", role: "Szerkesztőség" },
    body: [
      "Egy valódi terepen vizsgáztunk: vettünk egy bonyolult pályázati konstrukciót, és elkezdtünk róla emberi nyelven beszélni. Nem vettünk hozzá fizetett hirdetést, nem építettünk hozzá rendszert.",
      "Csak közérthetően magyaráztuk el, kinek miért lehet érdekes — mit jelent az életében, ha igénybe veszi.",
      "Az eredmény minden várakozást felülmúlt. Ez bizonyította be, hogy a piacon nem az érdeklődés hiányzik. A híd hiányzik a hivatalos nyelv és a vállalkozói gondolkodás között.",
    ],
  },
  {
    id: "a3",
    slug: "5-kerdes-amit-mindig-fel-kell-tenned-egy-palyazatnal",
    title: "5 kérdés, amit mindig fel kell tenned egy pályázatnál",
    excerpt:
      "Mielőtt belevágsz, futtasd át ezt az 5 kérdést. Megspórolhat heteket — és azt a kínos érzést, hogy fölöslegesen dolgoztál.",
    category: "Útmutató",
    readingMinutes: 4,
    publishedAt: "2025-09-02",
    author: { name: "MagyarPályázatok szerkesztőség", role: "Szerkesztőség" },
    body: [
      "1. Tényleg jogosult vagyok rá? Nézd meg a tevékenységi kört, az árbevételt, a foglalkoztatottak számát.",
      "2. Mire szabad költeni? Az elszámolható költségek köre dönt. Ha amire kell, az nincs benne — ne kezdd el.",
      "3. Mennyi az önerő? És az mikor kell? Cash flow szempontból sokszor ez a buktató.",
      "4. Mi az időtáv? A beadástól a kifizetésig hónapok telhetnek el. Ezt belebírja-e a vállalkozásod?",
      "5. Mi van, ha nem nyer? Ne dolgozz olyan terven, amit csak akkor tudsz megvalósítani, ha nyersz.",
    ],
  },
];
