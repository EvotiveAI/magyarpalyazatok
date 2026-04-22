import type { HomepageContent } from "@/types/content";

export const homepageContent: HomepageContent = {
  hero: {
    eyebrow: "MagyarPályázatok.hu — várólista nyitva",
    headline: "Pályázatok magyarul.",
    highlightedWord: "Végre érthetően.",
    subheadline:
      "Az oldalunk azért készül, hogy a vállalkozók végre közérthetően lássák, milyen pályázatok jönnek, melyik lehet számukra releváns, és mikor érdemes lépni.",
    primaryCta: { label: "Felkerülök a várólistára", href: "/varolista", variant: "primary" },
    secondaryCta: { label: "Hogyan működik", href: "/hogyan-mukodik", variant: "ghost" },
    trustNote: "1,5M+ megtekintés · 14 000+ jelentkező · 20 nap alatt — egy korábbi kampányban már működött.",
  },

  problem: {
    eyebrow: "A probléma",
    headline:
      "A legtöbb pályázat nem azért marad kihasználatlan, mert nincs rá igény. Hanem mert senki nem beszél róla érthetően.",
    description:
      "A pályázatok kommunikációja ma jellemzően szakmai zsargonra épül. Az átlagos vállalkozó számára nehezen átlátható, hogy pontosan miről szól egy lehetőség, kinek való, és mikor kell rá reagálni.",
    points: [
      {
        id: "p1",
        title: "Bonyolult megfogalmazás",
        description:
          "Hivatalos nyelv, rövidítések, jogszabályi hivatkozások — már az első bekezdésnél elveszik a lényeg.",
        icon: "fileText",
      },
      {
        id: "p2",
        title: "Nehezen átlátható feltételek",
        description:
          "Ki pályázhat? Mire? Mennyi önerő kell? A legfontosabb kérdésekre nincs gyors válasz.",
        icon: "search",
      },
      {
        id: "p3",
        title: "Későn érkező, szétszórt információk",
        description:
          "Mire egy vállalkozóhoz eljut a hír, már sokszor késő. Az infó tíz helyen van — sehol sem teljes.",
        icon: "bell",
      },
    ],
    cta: { label: "Kerülj fel a várólistára", href: "/varolista", variant: "primary" },
  },

  solution: {
    eyebrow: "A megoldás",
    headline: "Mi ezen változtatunk.",
    description:
      "A mi célunk, hogy a pályázatokat ne hivatalos nyelven, hanem a vállalkozók nyelvén mutassuk be. Egyszerűen, gyorsan érthetően, és időben.",
    values: [
      {
        id: "s1",
        title: "Érthetően",
        description: "Pár perc alatt megértheted, miről szól egy pályázat.",
        icon: "messageCircle",
      },
      {
        id: "s2",
        title: "Relevánsan",
        description: "Segítünk látni, hogy neked való-e, vagy sem.",
        icon: "target",
      },
      {
        id: "s3",
        title: "Időben",
        description:
          "Nem utólag értesülsz róla, hanem akkor, amikor még van értelme lépni.",
        icon: "clock",
      },
    ],
    cta: { label: "Felkerülök a várólistára", href: "/varolista", variant: "primary" },
  },

  validation: {
    eyebrow: "Validáció",
    headline: "Ezt a modellt már egyszer validáltuk.",
    description:
      "A DIMOP 1.2.6/B kampány során nem a pályázat volt a különleges, hanem az, ahogyan kommunikáltunk róla. Közérthető, hétköznapi nyelven kezdtünk el beszélni egy addig nehezen értelmezhető konstrukcióról.",
    stats: [
      { id: "v1", value: "1,5M+", label: "organikus megtekintés", caption: "kevesebb mint 20 nap alatt" },
      { id: "v2", value: "10 000+", label: "bejövő üzenet", caption: "valódi vállalkozóktól" },
      { id: "v3", value: "14 000+", label: "jelentkező", caption: "rendszer nélkül" },
      { id: "v4", value: "20 nap", label: "alatt — rendszerek nélkül", caption: "csak közérthető kommunikációval" },
    ],
    closing:
      "Ez megmutatta, hogy az igény nem hiányzik a piacról. Csak végre érthetően kell megszólítani az embereket.",
  },

  vision: {
    eyebrow: "Jövőkép",
    headline: "Most ebből építünk rendszert.",
    description:
      "A magyarpályázatok.hu egy olyan platform lesz, ahol a vállalkozók előre láthatják a releváns pályázati lehetőségeket, érthető magyarázatokat kapnak, és végigkövethetik a számukra fontos folyamatokat.",
    pillars: [
      {
        id: "vi1",
        title: "Előre jelzett lehetőségek",
        description:
          "Nem akkor tudsz róla, amikor már lejárt — hanem amikor még van időd felkészülni.",
        icon: "trendingUp",
      },
      {
        id: "vi2",
        title: "Közérthető összefoglalók",
        description:
          "Minden pályázat 2 percben — emberi nyelven, a lényegről.",
        icon: "lightbulb",
      },
      {
        id: "vi3",
        title: "Relevancia szerinti eligazítás",
        description:
          "Csak az kerül eléd, ami valóban illik a vállalkozásodhoz.",
        icon: "compass",
      },
      {
        id: "vi4",
        title: "Végigvezetett folyamat",
        description:
          "A felfedezéstől a beadásig — egy átlátható, követhető útvonalon.",
        icon: "layers",
      },
    ],
  },

  waitlist: {
    eyebrow: "Várólista",
    headline: "Kerülj fel a várólistára, és elsőként értesülj az indulásról.",
    description:
      "Ha szeretnél a jövőben érthetőbben, gyorsabban és időben tájékozódni a vállalkozásod számára releváns pályázatokról, iratkozz fel a várólistára.",
    formCta: "Felkerülök a várólistára",
    perks: [
      "Elsőként értesülsz az indulásról",
      "Korai hozzáférés a platformhoz",
      "Heti összefoglaló a friss lehetőségekről",
      "Nincs spam — csak az, ami releváns",
    ],
  },

  faq: {
    headline: "Gyakori kérdések",
    description:
      "Néhány őszinte válasz a legfontosabb kérdésekre — szakzsargon nélkül.",
    items: [
      {
        id: "f1",
        question: "Mit kapok, ha feliratkozom a várólistára?",
        answer:
          "Elsőként értesülsz az indulásról, és korai hozzáférést kapsz a platformhoz. Addig is rendszeres, közérthető összefoglalókat küldünk a friss pályázati lehetőségekről — csak akkor, ha tényleg van miről beszélni.",
      },
      {
        id: "f2",
        question: "Pénzbe fog kerülni a használat?",
        answer:
          "Az alap használatot ingyenessé tervezzük. A részleteket az indulás előtt kommunikáljuk, és a várólistán szereplők fognak először tudni róla.",
      },
      {
        id: "f3",
        question: "Kinek készül a platform?",
        answer:
          "Magyar vállalkozóknak — a kisvállalkozóktól a közepes méretű cégekig. Olyanoknak, akik nem akarnak hetekig pályázati dokumentumokat olvasgatni, mégis nem akarnak lemaradni a releváns lehetőségekről.",
      },
      {
        id: "f4",
        question: "Honnan tudjátok, hogy ez működni fog?",
        answer:
          "Egy korábbi kampányunk során közérthető nyelven beszéltünk egy addig nehezen értelmezhető konstrukcióról. 20 nap alatt 1,5 millió organikus megtekintés, 10 000+ üzenet és 14 000+ jelentkező lett az eredmény. Ez nem szerencse volt — ez azt mutatta meg, hogy az igény régóta megvan, csak senki nem szólította meg jól az embereket.",
      },
      {
        id: "f5",
        question: "Pályázatírást is csináltok majd?",
        answer:
          "Az első körben a megértésre és az időbeli tájékozódásra fókuszálunk. A folyamat további lépéseit később, fokozatosan építjük be — átláthatóan és úgy, hogy minden lépés valódi értéket adjon.",
      },
      {
        id: "f6",
        question: "Mi történik az adataimmal?",
        answer:
          "Az e-mail címedet kizárólag a várólistához és a kapcsolódó értesítésekhez használjuk. Bármikor leiratkozhatsz, és nem adjuk tovább harmadik félnek. A részletek az adatvédelmi oldalunkon.",
      },
    ],
  },
};
