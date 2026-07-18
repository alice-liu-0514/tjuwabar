# tjuwabar 元件範例（Component Patterns）

> Stage 2 產出 | 2026-07-18 | 所有值取自 tjuwabar-design-tokens.json，程式碼中以 CSS 變數引用，不 hard-code。
> 說明:本站無表單，故以本專案的招牌元件 **PaiwanTerm（排灣語詞彙標註）** 取代慣例的 Input 範例；若日後加入表單再補。

## 0. Token 先行:CSS 變數定義（全站唯一顏色來源）

```css
/* tokens.css — 由 design-tokens.json 轉出，Tailwind 透過 arbitrary value 引用 */
:root {
  --wood-deep: #241A12;   --wood: #3A2B1D;      --wood-warm: #54402B;
  --clay: #E8DCC8;        --clay-dim: #C7B79E;  --millet-gold: #C9973E;
  --ochre-red: #8F3B26;   --bead-teal: #2E6E63; --millet-green: #7E9A42;
  --notice-amber: #B07A2A;
  --carve-inset: inset 1px 1px 0 rgba(232,220,200,0.14), inset -1px -2px 0 rgba(0,0,0,0.45);
  --relief-raise: 0 1px 0 rgba(232,220,200,0.10), 0 12px 32px -16px rgba(12,7,3,0.65);
  --lamp: 0 0 120px 24px rgba(201,151,62,0.08);
  --ease-carve: cubic-bezier(0.22, 1, 0.36, 1);
}
```

---

## 1. Button

```tsx
// 為什麼:按鈕像「刻在木頭上的字牌」— 直角、carve-inset 靜態凹面、
// hover 時轉為 relief-raise 凸面（雙面材質規則:凹凸不同時存在）。
// 文字必須是具體行為（設計原則 §2），由呼叫端負責。
type ButtonVariant = "primary" | "secondary" | "ghost";

const base =
  "inline-flex items-center gap-2 px-6 py-3 rounded-none " + // 直角:radius=structural 0px
  "font-medium tracking-wide transition-all duration-[420ms] ease-[var(--ease-carve)] " +
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "focus-visible:outline-[var(--millet-gold)]";

const variants: Record<ButtonVariant, string> = {
  // primary:赭紅底 — 全頁最多出現一次（accent 限額規則）
  primary:
    "bg-[var(--ochre-red)] text-[var(--clay)] shadow-[var(--carve-inset)] " +
    "hover:shadow-[var(--relief-raise)] hover:-translate-y-[2px]",
  // secondary:木底陶字，凹面框
  secondary:
    "bg-[var(--wood)] text-[var(--clay)] shadow-[var(--carve-inset)] " +
    "hover:bg-[var(--wood-warm)] hover:shadow-[var(--relief-raise)] hover:-translate-y-[2px]",
  // ghost:純文字＋點狀底線，hover 轉實線（連結規則沿用）
  ghost:
    "bg-transparent text-[var(--clay-dim)] underline decoration-dotted underline-offset-4 " +
    "hover:text-[var(--clay)] hover:decoration-solid",
};

export function Button({ variant = "secondary", children, ...props }:
  React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
  return (
    <button className={`${base} ${variants[variant]}`} {...props}>
      {children}
    </button>
  );
}
// 用法:<Button variant="primary">走進第一展間</Button>
//      <Button variant="ghost">在 Google Maps 開啟</Button>
```

## 2. PaiwanTerm（招牌元件:排灣語詞彙標註）

```tsx
// 為什麼:三語系統的視覺記憶點。全站唯一 italic;琉璃藍綠+點狀底線。
// 資料來自 content/glossary.json，維護者新增詞彙不碰元件。
// 無障礙:用 <button> 而非 <span onClick>，鍵盤可操作;釋義卡用 aria-describedby。
import { useId, useState } from "react";
import glossary from "@/content/glossary.json";
// glossary.json 範例: { "maljeveq": { "zh": "五年祭;人神盟約祭", "en": "Quinquennial rites; the covenant between people and ancestral spirits" } }

export function PaiwanTerm({ term }: { term: keyof typeof glossary }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const entry = glossary[term];
  return (
    <span className="relative inline-block">
      <button
        aria-describedby={open ? id : undefined}
        onClick={() => setOpen(v => !v)}
        onBlur={() => setOpen(false)}
        className="font-['Fraunces'] italic font-medium tracking-[0.02em]
                   text-[var(--bead-teal)] underline decoration-dotted underline-offset-4
                   hover:decoration-solid cursor-help rounded-none"
      >
        {term}
      </button>
      {open && (
        <span role="tooltip" id={id}
          className="absolute left-0 top-full mt-2 z-20 w-64 p-3 text-sm not-italic
                     bg-[var(--wood)] text-[var(--clay)] shadow-[var(--carve-inset)]">
          <span className="block">{entry.zh}</span>
          <span className="block mt-1 text-[var(--clay-dim)]">{entry.en}</span>
        </span>
      )}
    </span>
  );
}
// 用法:土坂的 <PaiwanTerm term="maljeveq" /> 自 1913 年從未中斷。
```

## 3. Card(店家/點位卡)

```tsx
// 為什麼:卡片是「展櫃」— wood 底、2px 圓角(card 檔)、carve-inset 靜態凹面。
// hover 抬升 2px 轉凸面。插圖區用 wood-deep 佔位淡入,不用灰色骨架。
// 資料來自 content/shops.json / map-points.json。
type ShopCardProps = {
  name: string; namePaiwan?: string; category: string;
  description: string; illustration: string; mapUrl?: string;
};

export function ShopCard({ name, namePaiwan, category, description, illustration, mapUrl }: ShopCardProps) {
  return (
    <article
      className="group bg-[var(--wood)] rounded-[2px] shadow-[var(--carve-inset)]
                 transition-all duration-[420ms] ease-[var(--ease-carve)]
                 hover:shadow-[var(--relief-raise)] hover:-translate-y-[2px]"
    >
      <div className="aspect-[4/3] bg-[var(--wood-deep)] overflow-hidden">
        <img src={illustration} alt={`${name} 插畫`} loading="lazy"
             className="h-full w-full object-cover opacity-0 transition-opacity duration-[700ms] [&.loaded]:opacity-100"
             onLoad={e => e.currentTarget.classList.add("loaded")} />
      </div>
      <div className="p-5">
        {/* caption 樣式:13px、字距 0.12em — 展櫃銘牌 */}
        <p className="text-[13px] tracking-[0.12em] text-[var(--clay-dim)] font-medium">{category}</p>
        <h3 className="mt-1 font-['Noto_Serif_TC'] font-black text-[1.35rem] text-[var(--clay)]">
          {name}
          {namePaiwan && (
            <span className="ml-2 font-['Fraunces'] italic font-medium text-base text-[var(--bead-teal)]">
              {namePaiwan}
            </span>
          )}
        </h3>
        <p className="mt-2 text-[17px] leading-[1.85] text-[var(--clay-dim)]">{description}</p>
        {mapUrl && (
          <a href={mapUrl} target="_blank" rel="noopener noreferrer"
             className="mt-4 inline-block text-[var(--clay-dim)] underline decoration-dotted underline-offset-4 hover:text-[var(--clay)] hover:decoration-solid">
            在 Google Maps 開啟
          </a>
        )}
      </div>
    </article>
  );
}
```

## 4. Navigation(頂部導覽)

```tsx
// 為什麼:導覽是「廊道的樑」— 貼齊上緣、wood-deep 半透明+模糊,底邊一條刻痕
// (亮/暗雙線,不是 1px 灰線)。當前頁以琉璃珠圓點標記(全圓只給珠)。
// 語言切換是文字對,不做膠囊切換器。
const links = [
  { to: "/", zh: "展覽", en: "Exhibition" },
  { to: "/culture", zh: "文化誌", en: "Culture" },
  { to: "/map", zh: "地圖走讀", en: "Map" },
  { to: "/visit", zh: "商店與體驗", en: "Visit" },
  { to: "/school", zh: "學校誌", en: "School" },
  { to: "/guide", zh: "旅人須知", en: "Guide" },
];

export function Nav({ lang, onLangChange, current }: {
  lang: "zh" | "en"; onLangChange: (l: "zh" | "en") => void; current: string;
}) {
  return (
    <header className="sticky top-0 z-40 bg-[color-mix(in_srgb,var(--wood-deep)_86%,transparent)] backdrop-blur
                       border-b border-b-[rgba(0,0,0,0.45)]
                       shadow-[0_1px_0_rgba(232,220,200,0.14)]"> {/* 刻痕:暗線+亮線 */}
      <nav className="mx-auto max-w-[1120px] flex items-center justify-between px-6 h-16">
        <a href="/" className="font-['Fraunces'] font-semibold text-[var(--clay)] tracking-wide">
          Tjuwabar <span className="font-['Noto_Serif_TC'] font-black">土坂</span>
        </a>
        <ul className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <li key={l.to} className="relative">
              <a href={l.to}
                 className={`text-[15px] transition-colors duration-[180ms]
                   ${current === l.to ? "text-[var(--clay)]" : "text-[var(--clay-dim)] hover:text-[var(--clay)]"}`}>
                {lang === "zh" ? l.zh : l.en}
              </a>
              {current === l.to && ( /* 琉璃珠標記 */
                <span aria-hidden className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-[5px] w-[5px] rounded-full bg-[var(--millet-gold)]" />
              )}
            </li>
          ))}
        </ul>
        <div className="text-[13px] tracking-[0.12em] text-[var(--clay-dim)]">
          <button onClick={() => onLangChange("zh")} aria-pressed={lang === "zh"}
                  className={lang === "zh" ? "text-[var(--clay)]" : "hover:text-[var(--clay)]"}>中文</button>
          <span aria-hidden className="mx-2">·</span>
          <button onClick={() => onLangChange("en")} aria-pressed={lang === "en"}
                  className={lang === "en" ? "text-[var(--clay)]" : "hover:text-[var(--clay)]"}>EN</button>
        </div>
      </nav>
    </header>
  );
}
// 行動版:漢堡展開為全螢幕 wood-deep 覆層,選單直排,沿用琉璃珠標記。
```

## 5. Typography Scale + 刻紋門楣(展間標題)

```tsx
// 為什麼:門楣是全站 signature。展間編號=琉璃珠圓,楣身=抽象菱形鋸齒 SVG
// (幾何衍生,非家族紋樣),進場以 clip-path 由左向右「刻出來」。
export function RoomLintel({ number, titleZh, titleEn, titlePaiwan, accent = "var(--millet-gold)" }: {
  number: string; titleZh: string; titleEn: string; titlePaiwan?: string; accent?: string;
}) {
  return (
    <header className="max-w-[62ch]">
      {/* 門楣:進場動畫 clip-path inset(0 100% 0 0) → inset(0) , 700ms ease-carve */}
      <div className="flex items-center gap-4 motion-safe:animate-[lintel-carve_700ms_var(--ease-carve)_both]">
        <span aria-hidden
          className="grid h-8 w-8 place-items-center rounded-full text-[13px] font-medium"
          style={{ background: accent, color: "var(--wood-deep)" }}>
          {number}
        </span>
        <svg aria-hidden className="h-3 flex-1" preserveAspectRatio="none" viewBox="0 0 400 12">
          {/* 抽象菱形鋸齒:1.5px 線、直角端點(設計原則 §2 圖示規範) */}
          <path d="M0 6 L12 1 L24 11 L36 1 L48 11 L60 1 L72 11 L84 6 H400"
                fill="none" stroke={accent} strokeWidth="1.5" opacity="0.7" />
        </svg>
      </div>
      <p className="mt-6 text-[13px] tracking-[0.12em] uppercase text-[var(--clay-dim)] font-medium">
        {titleEn}{titlePaiwan && <> · <span className="font-['Fraunces'] italic normal-case text-[var(--bead-teal)]">{titlePaiwan}</span></>}
      </p>
      <h2 className="mt-2 font-['Noto_Serif_TC'] font-black tracking-[0.06em] text-[var(--clay)]
                     text-[clamp(1.8rem,4vw,2.6rem)]">
        {titleZh}
      </h2>
    </header>
  );
}

/* Typography scale 總表(tokens.typography.scale)
   h1  clamp(2.4rem,6vw,4.2rem)  Noto Serif TC 900 / 字距 .06em — 僅序廳使用一次
   h2  clamp(1.8rem,4vw,2.6rem)  同上 — 展間標題(必配門楣)
   h3  1.35rem                   同上 — 卡片標題
   body 17px / lh 1.85           Noto Sans TC 400
   caption 13px / 字距 .12em     Noto Sans TC 500 — 銘牌、eyebrow、圖說
   Latin display                 Fraunces 600
   Paiwan term                   Fraunces 500 italic + bead-teal + dotted underline(全站唯一 italic) */
```

```css
/* 門楣進場 keyframes(放 tokens.css) */
@keyframes lintel-carve {
  from { clip-path: inset(0 100% 0 0); }
  to   { clip-path: inset(0 0 0 0); }
}
@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; }
}
```
