
"use client";

import { useEffect, useState, type FormEvent } from "react";
import AccountAssistant from "@/components/AccountAssistant";
import {
  LANGS,
  ASSOCIATION_NAME,
  translations,
  type Lang,
} from "@/lib/translations";

type Section =
  | "home"
  | "articles"
  | "research"
  | "about"
  | "students"
  | "programs"
  | "events"
  | "contact";

interface PaperItem {
  id?: string;
  title: string;
  authors: string;
  year: string | number;
  abstract?: string;
  url?: string;
}

const copy = {
  en: {
    eyebrow: "Independent academic initiative",
    explore: "Explore the association",
    discover: "Discover research",
    intro: "A meeting point for ideas, scholarship and cultural understanding.",
    focus: "Research without borders",
    research: "Research & publications",
    researchBody: "Find scholarly work across trusted academic indexes and explore ideas shaping contemporary research.",
    exchange: "Academic exchange",
    exchangeBody: "Encouraging dialogue and collaboration between researchers, educators and institutions in Georgia and Japan.",
    next: "The next generation",
    nextBody: "Supporting students and emerging scholars as they develop their interests, research skills and international outlook.",
    discoverTitle: "Knowledge creates connection.",
    discoverBody: "We bring together curiosity about Japan, a commitment to research and the belief that academic exchange can build lasting bridges between societies.",
    searchTitle: "Explore academic research",
    searchBody: "Search publications indexed by OpenAlex, with Crossref as a supporting source.",
    searchPlaceholder: "Try Japanese foreign policy or Georgia Japan relations",
    search: "Search research",
    searching: "Searching…",
    searchingSource: "Searching academic indexes",
    source: "Indexed by OpenAlex / Crossref",
    noResults: "No publications found. Try a broader search term.",
    searchError: "We couldn't complete the search. Please try again.",
    minQuery: "Enter at least two characters.",
    summarize: "Generate AI overview",
    summarizing: "Preparing overview…",
    summaryTitle: "AI research overview",
    readSource: "View publication",
    aboutKicker: "Our purpose",
    studentsKicker: "A place to begin",
    contactKicker: "Start a conversation",
    contactBody: "Interested in research, academic cooperation or student opportunities? We welcome thoughtful enquiries and ideas.",
    emailLabel: "Email",
    facebookLabel: "Follow us on Facebook",
    phoneLabel: "Phone",
    comingSoon: "More information will be shared soon.",
    footer: "Research • Education • Cultural exchange",
    scroll: "Scroll to explore",
    researchPageNav: "Research",
    researchSectionTitle: "Research resources",
    researchSectionBody: "Explore academic publications and discover reliable sources about Japan, Georgia and international cooperation.",
    researchSectionLabel: "Academic library",
    eventsPreviewTitle: "Upcoming events",
    eventsPreviewBody: "Confirmed event dates and participation details will appear here as soon as they are announced.",
    eventsPreviewStatus: "No confirmed dates published yet",
    eventsPreviewAction: "View events",
    updatesPreviewTitle: "Research & publications",
    updatesPreviewBody: "Explore scholarly publications indexed by OpenAlex, with Crossref as a supporting source.",
    updatesPreviewAction: "Explore research",
    
  },
  ka: {
    eyebrow: "დამოუკიდებელი აკადემიური ინიციატივა",
    explore: "გაიცანით ასოციაცია",
    discover: "კვლევების გაცნობა",
    intro: "იდეების, მეცნიერებისა და კულტურათაშორისი ურთიერთგაგების სივრცე.",
    focus: "კვლევა საზღვრებს გარეშე",
    research: "კვლევა და პუბლიკაციები",
    researchBody: "მოძებნეთ სამეცნიერო ნაშრომები სანდო აკადემიურ ბაზებში და გაეცანით თანამედროვე კვლევების ძირითად მიმართულებებს.",
    exchange: "აკადემიური გაცვლა",
    exchangeBody: "საქართველოსა და იაპონიის მკვლევრებს, პედაგოგებსა და ინსტიტუტებს შორის დიალოგისა და თანამშრომლობის ხელშეწყობა.",
    next: "მომავალი თაობა",
    nextBody: "სტუდენტებისა და ახალგაზრდა მკვლევრების მხარდაჭერა მათი ინტერესების, კვლევითი უნარებისა და საერთაშორისო ხედვის განვითარებაში.",
    discoverTitle: "ცოდნა კავშირებს ქმნის.",
    discoverBody: "ჩვენ გვაერთიანებს იაპონიისადმი ინტერესი, კვლევისადმი ერთგულება და რწმენა, რომ აკადემიური გაცვლა საზოგადოებებს შორის მტკიცე კავშირებს ქმნის.",
    searchTitle: "მოძებნეთ სამეცნიერო კვლევები",
    searchBody: "მოძებნეთ OpenAlex-ში ინდექსირებული პუბლიკაციები. დამატებით წყაროდ გამოიყენება Crossref.",
    searchPlaceholder: "მაგალითად, იაპონიის საგარეო პოლიტიკა",
    search: "სამეცნიერო ნაშრომების ძიება",
    searching: "მიმდინარეობს ძიება…",
    searchingSource: "აკადემიურ ბაზებში ძიება",
    source: "OpenAlex / Crossref",
    noResults: "პუბლიკაციები ვერ მოიძებნა. სცადეთ უფრო ზოგადი საძიებო სიტყვა.",
    searchError: "ძიება ვერ შესრულდა. გთხოვთ, სცადოთ ხელახლა.",
    minQuery: "შეიყვანეთ მინიმუმ ორი სიმბოლო.",
    summarize: "AI მიმოხილვის შექმნა",
    summarizing: "მიმოხილვა მზადდება…",
    summaryTitle: "კვლევის AI-მიმოხილვა",
    readSource: "პუბლიკაციის ნახვა",
    aboutKicker: "ჩვენი მიზანი",
    studentsKicker: "პირველი ნაბიჯი",
    contactKicker: "დავიწყოთ საუბარი",
    contactBody: "გაინტერესებთ კვლევა, აკადემიური თანამშრომლობა ან სტუდენტებისთვის განკუთვნილი შესაძლებლობები? სიამოვნებით გავეცნობით თქვენს შეკითხვებსა და იდეებს.",
    emailLabel: "ელფოსტა",
    facebookLabel: "Facebook-ზე გვიპოვეთ",
    phoneLabel: "ტელეფონი",
    comingSoon: "დამატებითი ინფორმაცია მალე გამოქვეყნდება.",
    footer: "კვლევა • განათლება • კულტურული გაცვლა",
    scroll: "დაათვალიერეთ საიტი",
    researchPageNav: "კვლევა",
    researchSectionTitle: "კვლევითი რესურსები",
    researchSectionBody: "აღმოაჩინეთ სამეცნიერო პუბლიკაციები და სანდო წყაროები იაპონიის, საქართველოსა და საერთაშორისო თანამშრომლობის შესახებ.",
    researchSectionLabel: "სამეცნიერო ბიბლიოთეკა",
    eventsPreviewTitle: "მომავალი ღონისძიებები",
    eventsPreviewBody: "დადასტურებული ღონისძიებების თარიღები და მონაწილეობის დეტალები აქ გამოქვეყნდება მათი გამოცხადებისთანავე.",
    eventsPreviewStatus: "ამ ეტაპზე დადასტურებული თარიღები გამოქვეყნებული არ არის",
    eventsPreviewAction: "ღონისძიებების ნახვა",
    updatesPreviewTitle: "კვლევა და პუბლიკაციები",
    updatesPreviewBody: "მოძებნეთ OpenAlex-ში ინდექსირებული სამეცნიერო პუბლიკაციები; დამატებით წყაროდ გამოიყენება Crossref.",
    updatesPreviewAction: "კვლევის ნახვა"
    
  },
  ja: {
    eyebrow: "独立した学術イニシアチブ",
    explore: "協会について",
    discover: "研究を探す",
    intro: "知識、学術研究、文化理解をつなぐ場。",
    focus: "国境を越える研究",
    research: "研究・出版物",
    researchBody: "信頼できる学術データベースから研究論文を検索し、現代の研究動向を探ります。",
    exchange: "学術交流",
    exchangeBody: "ジョージアと日本の研究者、教育者、機関の間の対話と協力を促進します。",
    next: "次世代の研究者",
    nextBody: "学生や若手研究者の関心、研究スキル、国際的な視野の発展を支援します。",
    discoverTitle: "知識が人々をつなぐ。",
    discoverBody: "日本への関心、研究への献身、そして学術交流が社会の間に永続的な架け橋を築くという信念を共有しています。",
    searchTitle: "学術研究を探す",
    searchBody: "OpenAlexに収録された出版物を検索します。Crossrefも補助的な情報源として利用します。",
    searchPlaceholder: "例：日本の外交政策",
    search: "研究を検索",
    searching: "検索中…",
    searchingSource: "学術データベースを検索中",
    source: "OpenAlex / Crossref",
    noResults: "出版物が見つかりません。検索語を広げてお試しください。",
    searchError: "検索を完了できませんでした。もう一度お試しください。",
    minQuery: "2文字以上を入力してください。",
    summarize: "AI概要を作成",
    summarizing: "概要を作成中…",
    summaryTitle: "AI研究概要",
    readSource: "出版物を見る",
    aboutKicker: "私たちの目的",
    studentsKicker: "ここから始めましょう",
    contactKicker: "お問い合わせ",
    contactBody: "研究、学術協力、学生向けの機会にご関心がありますか。ご質問やアイデアをお待ちしています。",
    emailLabel: "メール",
    facebookLabel: "Facebookをフォロー",
    phoneLabel: "電話",
    comingSoon: "詳細は近日公開予定です。",
    footer: "研究 • 教育 • 文化交流",
    scroll: "詳しく見る",
    researchPageNav: "研究",
    researchSectionTitle: "研究資料",
    researchSectionBody: "日本、ジョージア、国際協力に関する学術論文や信頼できる資料をご覧ください。",
    researchSectionLabel: "学術ライブラリー",
    eventsPreviewTitle: "今後のイベント",
    eventsPreviewBody: "確定したイベントの日程と参加方法は、発表され次第こちらに掲載します。",
    eventsPreviewStatus: "現在、確定した日程は掲載されていません",
    eventsPreviewAction: "イベントを見る",
    updatesPreviewTitle: "研究・出版物",
    updatesPreviewBody: "OpenAlexに収録された学術出版物を検索できます。Crossrefも補助的な情報源として利用します。",
    updatesPreviewAction: "研究を見る"
    
  },
} as const;

const sectionIds: Section[] = [
  "home",
  "about",
  "articles",
  "research",
  "students",
  "programs",
  "events",
  "contact",
];

export default function Page() {
  const [lang, setLang] = useState<Lang>("en");
  const [section, setSection] = useState<Section>("home");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<PaperItem[]>([]);
  const [loadingSearch, setLoadingSearch] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);
  const [loadingSummary, setLoadingSummary] = useState(false);
  const [summaryError, setSummaryError] = useState<string | null>(null);

  const t = translations[lang];
  const c = copy[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const navigate = (id: Section) => {
    setSection(id);

    if (id === "articles" || id === "research") {
      window.setTimeout(() => {
        document
          .getElementById(
            id === "articles" ? "research-search" : "research-form"
          )
          ?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
      }, 0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSearch = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    const trimmed = query.trim();

    setSearchError(null);
    setSummary(null);
    setSummaryError(null);
    setHasSearched(true);

    if (trimmed.length < 2) {
      setSearchError(c.minQuery);
      setResults([]);
      return;
    }

    setLoadingSearch(true);

    try {
      const response = await fetch(
        `/api/search?q=${encodeURIComponent(trimmed)}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || c.searchError);
      }

      setResults(
        Array.isArray(data.results) ? data.results : []
      );
    } catch (error) {
      setSearchError(
        error instanceof Error
          ? error.message
          : c.searchError
      );
      setResults([]);
    } finally {
      setLoadingSearch(false);
    }
  };

  const handleSummarize = async (item: PaperItem) => {
    setSummaryError(null);
    setSummary(null);
    setLoadingSummary(true);

    try {
      const response = await fetch("/api/summarize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: item.title,
          authors: item.authors,
          year: item.year,
          abstract: item.abstract,
          language: lang,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || c.searchError);
      }

      setSummary(data.summary || "");
    } catch (error) {
      setSummaryError(
        error instanceof Error
          ? error.message
          : c.searchError
      );
    } finally {
      setLoadingSummary(false);
    }
  };

  return (
    <div className="site-shell">
      <header className="site-header">
        <a
          className="brand"
          href="#"
          onClick={(event) => {
            event.preventDefault();
            navigate("home");
          }}
        >
          <img
            className="brand-logo"
            src="/images/association-logo.jpg"
            alt="Georgia–Japan Research Association"
          />
          <span className="brand-name">
            {ASSOCIATION_NAME[lang]}
            <small>
              GEORGIA <b>×</b> JAPAN
            </small>
          </span>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          {sectionIds.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => navigate(id)}
              className={
                section === id
                  ? "nav-link active"
                  : "nav-link"
              }
            >
              {id === "research"
                ? c.researchPageNav
                : id === "programs"
                  ? (lang === "ka" ? "გაცვლითი პროგრამები" : lang === "ja" ? "交換プログラム" : "Exchange Programs")
                  : t.nav[id]}
            </button>
          ))}
        </nav>

        <div
          className="language-switch"
          aria-label="Choose language"
        >
          {LANGS.map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => setLang(item.code)}
              className={
                lang === item.code
                  ? "language active"
                  : "language"
              }
              aria-pressed={lang === item.code}
            >
              {item.label}
            </button>
          ))}
        </div>

        <AccountAssistant lang={lang} />
      </header>

      <main>
        {section === "home" && (
          <>
            <section className="hero">
              <div className="hero-copy">
                <div className="eyebrow">
                  <span className="eyebrow-line" />
                  {c.eyebrow}
                </div>

                <h1>
                  {t.hero.title}
                  <span className="hero-period">.</span>
                </h1>

                <p className="hero-lead">{c.intro}</p>
                <p className="hero-description">
                  {t.hero.mission}
                </p>

                <div className="hero-actions">
                  <button
                    className="button button-dark"
                    onClick={() => navigate("about")}
                  >
                    {c.explore}
                    <span>↗</span>
                  </button>

                  <button
                    className="button button-quiet"
                    onClick={() => navigate("articles")}
                  >
                    {c.discover}
                    <span>→</span>
                  </button>
                </div>

                <div className="hero-footnote">
                  <span className="red-dot" />
                  {c.scroll}
                </div>
              </div>

              <div className="hero-postcard-wall" aria-label="Georgia and Japan in photographs">
                <figure className="hero-postcard hero-postcard-main">
                  <img src="https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?auto=format&fit=crop&w=1200&q=90" alt="Historic Japanese pagoda and temple architecture in Kyoto" />
                  <figcaption>JAPAN <span>日本</span></figcaption>
                </figure>
                <figure className="hero-postcard hero-postcard-side">
                  <img src="https://d3w13n53foase7.cloudfront.net/medium_the-bethlehem-churches-at-the-foot-of-narikala-fortress-in-tbilisi-iejq_image.jpg" alt="Historic Bethlehem churches beside Narikala Fortress in Old Tbilisi, Georgia" loading="eager" />
                  <figcaption>GEORGIA <span>საქართველო</span></figcaption>
                </figure>
                <div className="hero-postcard-note">RESEARCH · CULTURE · CONNECTION</div>
              </div>

              <div className="hero-bottom">
                <span>TBILISI</span>
                <span className="bottom-rule" />
                <span>TOKYO</span>
                <span className="bottom-note">
                  ACADEMIC · CULTURAL · INTERNATIONAL
                </span>
              </div>
            </section>

            <section className="intro-section section-wrap">
              <div className="section-index">
                01 <span>—</span> {c.focus}
              </div>

              <div className="intro-content">
                <h2>{c.discoverTitle}</h2>
                <p>{c.discoverBody}</p>
              </div>
            </section>

            <section className="journey-section section-wrap">
              <div className="journey-heading">
                <div><span className="mini-label">GEORGIA × JAPAN</span><h2>{lang === "ka" ? "ორი კულტურა — საერთო ხედვა" : lang === "ja" ? "二つの文化、ひとつの視点" : "Two cultures. One shared perspective."}</h2></div>
                <p>{lang === "ka" ? "აღმოაჩინე აკადემიური კავშირები, ტრადიციები და ახალი შესაძლებლობები." : lang === "ja" ? "学術的なつながり、伝統、そして新しい可能性を発見してください。" : "Explore the academic connections, traditions and new possibilities linking Georgia and Japan."}</p>
              </div>
              <div className="journey-cards">
                <button className="journey-card journey-card-japan" onClick={() => navigate("about")}>
                  <img src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1100&q=90" alt="Historic Kyoto street and traditional Japanese architecture" loading="lazy" />
                  <span className="journey-card-label">01 / JAPAN</span><strong>{lang === "ka" ? "იაპონური კულტურა" : lang === "ja" ? "日本文化" : "Japanese culture"}</strong><i>↗</i>
                </button>
                <button className="journey-card journey-card-georgia" onClick={() => navigate("about")}>
                  <img src="https://static.wixstatic.com/media/86ae7d_6db67ad3fe604893a48520cf19b778a2~mv2.jpg/v1/fill/w_980%2Ch_1225%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/86ae7d_6db67ad3fe604893a48520cf19b778a2~mv2.jpg" alt="Ananuri historic fortress and church in Georgia" loading="lazy" />
                  <span className="journey-card-label">02 / GEORGIA</span><strong>{lang === "ka" ? "ქართული მემკვიდრეობა" : lang === "ja" ? "ジョージアの遺産" : "Georgian heritage"}</strong><i>↗</i>
                </button>
                <button className="journey-card journey-card-academic" onClick={() => navigate("research")}>
                  <img src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1100&q=90" alt="Academic library and research books" loading="lazy" />
                  <span className="journey-card-label">03 / RESEARCH</span><strong>{lang === "ka" ? "კვლევა და ცოდნა" : lang === "ja" ? "研究と知識" : "Research & knowledge"}</strong><i>↗</i>
                </button>
              </div>
            </section>

            <section className="feature-grid section-wrap">
              <article className="feature-card feature-card-dark">
                <span className="feature-number">01</span>
                <span className="feature-symbol">⌕</span>
                <h3>{c.research}</h3>
                <p>{c.researchBody}</p>
                <button onClick={() => navigate("articles")}>
                  {c.discover} <span>↗</span>
                </button>
              </article>

              <article className="feature-card">
                <span className="feature-number">02</span>
                <span className="feature-symbol">↔</span>
                <h3>{c.exchange}</h3>
                <p>{c.exchangeBody}</p>
                <button onClick={() => navigate("programs")}>
                  {t.nav.programs} <span>↗</span>
                </button>
              </article>

              <article className="feature-card feature-card-red">
                <span className="feature-number">03</span>
                <span className="feature-symbol">✳</span>
                <h3>{c.next}</h3>
                <p>{c.nextBody}</p>
                <button onClick={() => navigate("students")}>
                  {t.nav.students} <span>↗</span>
                </button>
              </article>
            </section>

            <section className="home-next-section section-wrap">
              <div className="home-next-card home-events-card">
                <span className="mini-label">GEORGIA × JAPAN / EVENTS</span>
                <h2>{c.eventsPreviewTitle}</h2>
                <p>{c.eventsPreviewBody}</p>
                <span className="home-next-status">{c.eventsPreviewStatus}</span>
                <button className="home-next-link" onClick={() => navigate("events")}>
                  {c.eventsPreviewAction} <span>↗</span>
                </button>
              </div>
              <div className="home-next-card home-research-card">
                <span className="mini-label">ACADEMIC KNOWLEDGE</span>
                <h2>{c.updatesPreviewTitle}</h2>
                <p>{c.updatesPreviewBody}</p>
                <button className="home-next-link" onClick={() => navigate("articles")}>
                  {c.updatesPreviewAction} <span>↗</span>
                </button>
              </div>
            </section>
          </>
        )}

        {section === "articles" && (
          <section
            id="research-search"
            className="inner-page section-wrap"
          >
            <div className="page-kicker">
              02 / RESEARCH LIBRARY
            </div>

            <h1>
              {t.articles.title}
              <span className="hero-period">.</span>
            </h1>

            <p className="page-intro">{c.searchBody}</p>

            <div className="culture-gallery gallery-research" aria-label="Georgia and Japan cultural photography">
              <figure className="culture-photo culture-photo-japan">
                <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Kyoto_Fushimi_Inari-taisha_1.jpg" alt="Fushimi Inari-taisha shrine in Kyoto, Japan" loading="lazy" />
                <figcaption><span>01</span> JAPAN · CULTURE</figcaption>
              </figure>
              <figure className="culture-photo culture-photo-georgia">
                <img src="https://media.assettype.com/outlooktraveller/2024-01/a8c8a32f-861f-481d-a037-8ac11edabb41/shutterstock_280828427.jpg?auto=format%2Ccompress&dpr=1.0&fit=max&format=webp&w=801" alt="Historic skyline of Tbilisi and Narikala Fortress, Georgia" loading="lazy" />
                <figcaption><span>02</span> GEORGIA · HERITAGE</figcaption>
              </figure>
              <figure className="culture-photo culture-photo-bridge">
                <img src="https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=1100&q=85" alt="Cherry blossoms in Japan" loading="lazy" />
                <figcaption><span>03</span> SHARED HORIZONS</figcaption>
              </figure>
            </div>

            <div className="search-panel">
              <div className="search-panel-heading">
                <div>
                  <span className="mini-label">
                    {c.research}
                  </span>
                  <h2>{c.searchTitle}</h2>
                </div>
                <span className="source-pill">
                  {c.source}
                </span>
              </div>

              <form
                onSubmit={handleSearch}
                className="search-form"
              >
                <label
                  className="sr-only"
                  htmlFor="research-query"
                >
                  {c.searchTitle}
                </label>

                <input
                  id="research-query"
                  name="q"
                  value={query}
                  onChange={(event) =>
                    setQuery(event.target.value)
                  }
                  placeholder={c.searchPlaceholder}
                />

                <button
                  type="submit"
                  className="button button-dark"
                  disabled={loadingSearch}
                >
                  {loadingSearch
                    ? c.searching
                    : c.search}
                  <span>↗</span>
                </button>
              </form>

              {loadingSearch && (
                <div className="status-message">
                  <span className="loader" />
                  {c.searchingSource}
                </div>
              )}

              {searchError && (
                <div
                  className="status-message error"
                  role="alert"
                >
                  {searchError}
                </div>
              )}

              {!loadingSearch &&
                !searchError &&
                hasSearched &&
                results.length === 0 && (
                  <div className="status-message">
                    {c.noResults}
                  </div>
                )}
            </div>

            {results.length > 0 && (
              <div className="results-section">
                <div className="results-heading">
                  <span>
                    {results.length}{" "}
                    {lang === "ja"
                      ? "件の出版物"
                      : lang === "ka"
                        ? "მოძიებული პუბლიკაცია"
                        : "PUBLICATIONS FOUND"}
                  </span>
                  <span>OPEN ACADEMIC INDEXES</span>
                </div>

                {results.map((item, index) => (
                  <article
                    className="result-card"
                    key={
                      item.id ||
                      `${item.title}-${index}`
                    }
                  >
                    <span className="result-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="result-main">
                      <h3>{item.title}</h3>
                      <p>
                        {item.authors || "—"}{" "}
                        <span>·</span> {item.year || "—"}
                      </p>
                    </div>

                    {item.url && (
                      <a
                        className="result-link"
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {c.readSource} ↗
                      </a>
                    )}

                    <button
                      className="summary-button"
                      type="button"
                      onClick={() =>
                        handleSummarize(item)
                      }
                      disabled={loadingSummary}
                    >
                      {loadingSummary ? "…" : "AI"}
                    </button>
                  </article>
                ))}

                {summaryError && (
                  <div
                    className="status-message error"
                    role="alert"
                  >
                    {summaryError}
                  </div>
                )}

                {summary && (
                  <div className="summary-panel">
                    <span className="mini-label">
                      {c.summaryTitle}
                    </span>
                    <p>{summary}</p>
                  </div>
                )}

                <p className="results-note">
                  {c.summarize}: select the AI control beside a publication.
                </p>
              </div>
            )}
          </section>
        )}

        {section === "research" && (
          <section
            id="research-form"
            className="inner-page section-wrap"
          >
            <div className="page-kicker">
              03 / RESEARCH & PUBLICATIONS
            </div>
            <h1>
              {c.researchSectionTitle}
              <span className="hero-period">.</span>
            </h1>
            <p className="page-intro">{c.researchSectionBody}</p>

            <div className="culture-gallery gallery-library" aria-label="Georgia and Japan cultural photography">
              <figure className="culture-photo culture-photo-japan">
                <img src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1100&q=85" alt="Traditional Kyoto street in Japan" loading="lazy" />
                <figcaption><span>01</span> JAPAN · CULTURE</figcaption>
              </figure>
              <figure className="culture-photo culture-photo-georgia">
                <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Gergeti_Trinity_Church_in_Georgia.jpg" alt="Gergeti Trinity Church in Kazbegi, Georgia" loading="lazy" />
                <figcaption><span>02</span> GEORGIA · HERITAGE</figcaption>
              </figure>
              <figure className="culture-photo culture-photo-bridge">
                <img src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1100&q=85" alt="Academic library and research books" loading="lazy" />
                <figcaption><span>03</span> RESEARCH · LEARNING</figcaption>
              </figure>
            </div>
            <div className="research-highlight">
              <span className="research-highlight-mark">研究</span>
              <div>
                <span className="mini-label">{c.researchSectionLabel}</span>
                <h2>{c.searchTitle}</h2>
                <p>{c.searchBody}</p>
                <button className="button button-dark" onClick={() => navigate("articles")}>
                  {c.discover} <span>↗</span>
                </button>
              </div>
            </div>
          </section>
        )}

        {section === "events" && (
          <section className="inner-page section-wrap">
            <div className="page-kicker">04 / {t.nav.events}</div>
            <h1>{t.events.title}<span className="hero-period">.</span></h1>
            <p className="page-intro">{t.events.body}</p>

            <div className="culture-gallery gallery-events" aria-label="Georgia and Japan cultural photography">
              <figure className="culture-photo culture-photo-japan">
                <img src="https://cdn.prod.rexby.com/image/40f701c14c4d45258b3d064257697cb9?format=webp&height=1350&quality=80&width=1080" alt="Traditional Kyoto street beneath cherry blossoms, Japan" loading="lazy" />
                <figcaption><span>01</span> JAPAN · CULTURE</figcaption>
              </figure>
              <figure className="culture-photo culture-photo-georgia">
                <img src="https://places.georgia.travel/_next/image?q=75&url=https%3A%2F%2Fapi-places.georgia.travel%2Fstorage%2Fimages%2F970x620%2F6%2811%29.webp&w=3840" alt="Svaneti village and medieval towers beneath the Caucasus Mountains, Georgia" loading="lazy" />
                <figcaption><span>02</span> GEORGIA · HERITAGE</figcaption>
              </figure>
              <figure className="culture-photo culture-photo-bridge">
                <img src="https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=1100&q=85" alt="Traditional Kyoto streetscape, Japan" loading="lazy" />
                <figcaption><span>03</span> JAPAN · HERITAGE</figcaption>
              </figure>
            </div>
            <div className="information-grid">
              <article className="information-card information-card-featured">
                <span className="information-number">01</span>
                <span className="information-symbol">◷</span>
                <h2>{t.events.upcomingTitle}</h2>
                <p>{t.events.upcomingBody}</p>
                <span className="information-status">{t.events.noDates}</span>
              </article>
              <article className="information-card">
                <span className="information-number">02</span>
                <span className="information-symbol">記</span>
                <h2>{t.events.pastTitle}</h2>
                <p>{t.events.pastBody}</p>
                <span className="information-status">{t.events.archiveNote}</span>
              </article>
            </div>
            <div className="information-note">
              <span className="mini-label">{t.events.detailsTitle}</span>
              <p>{t.events.detailsBody}</p>
            </div>
          </section>
        )}

        {section === "programs" && (
          <section className="inner-page section-wrap">
            <div className="page-kicker">05 / {t.nav.programs}</div>
            <h1>{t.programs.title}<span className="hero-period">.</span></h1>
            <p className="page-intro">{t.programs.body}</p>

            <div className="culture-gallery gallery-programs" aria-label="Georgia and Japan cultural photography">
              <figure className="culture-photo culture-photo-japan">
                <img src="https://images.unsplash.com/photo-1513407030348-c983a97b98d8?auto=format&fit=crop&w=1100&q=85" alt="Traditional Kyoto street in Japan" loading="lazy" />
                <figcaption><span>01</span> JAPAN · CULTURE</figcaption>
              </figure>
              <figure className="culture-photo culture-photo-georgia">
                <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Tbilisi,_Old_Tbilisi_from_Narikala,_Georgia.jpg" alt="Old Tbilisi viewed from Narikala, Georgia" loading="lazy" />
                <figcaption><span>02</span> GEORGIA · HERITAGE</figcaption>
              </figure>
              <figure className="culture-photo culture-photo-bridge">
                <img src="https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1100&q=85" alt="Tokyo cityscape in Japan" loading="lazy" />
                <figcaption><span>03</span> SHARED HORIZONS</figcaption>
              </figure>
            </div>
            <div className="information-grid programs-grid">
              <article className="information-card information-card-featured">
                <span className="information-number">01</span>
                <span className="information-symbol">↔</span>
                <h2>{t.programs.studentTitle}</h2>
                <p>{t.programs.studentBody}</p>
              </article>
              <article className="information-card">
                <span className="information-number">02</span>
                <span className="information-symbol">学</span>
                <h2>{t.programs.researchTitle}</h2>
                <p>{t.programs.researchBody}</p>
              </article>
              <article className="information-card">
                <span className="information-number">03</span>
                <span className="information-symbol">文</span>
                <h2>{t.programs.cultureTitle}</h2>
                <p>{t.programs.cultureBody}</p>
              </article>
            </div>
            <div className="information-note">
              <span className="mini-label">{t.programs.howTitle}</span>
              <p>{t.programs.howBody}</p>
              <p className="information-status">{t.programs.availabilityNote}</p>
              <a className="information-contact" href="mailto:contact.gjajs@gmail.com">{t.programs.contactLink} ↗</a>
            </div>
          </section>
        )}

        {section === "about" && (
          <section className="inner-page section-wrap">
            <div className="page-kicker">
              06 / {c.aboutKicker}
            </div>

            <h1>
              {t.about.title}
              <span className="hero-period">.</span>
            </h1>


            <div className="culture-gallery gallery-about" aria-label="Georgia and Japan cultural photography">
              <figure className="culture-photo culture-photo-japan">
                <img src="https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?auto=format&fit=crop&w=1100&q=85" alt="Traditional Japanese pagoda and architecture" loading="lazy" />
                <figcaption><span>01</span> JAPAN · CULTURE</figcaption>
              </figure>
              <figure className="culture-photo culture-photo-georgia">
                <img src="https://www.viaggitribali.it/sites/default/files/images/2024/09/DSC_4668.jpg" alt="Historic Svaneti village and stone towers, Georgia" loading="lazy" />
                <figcaption><span>02</span> GEORGIA · HERITAGE</figcaption>
              </figure>
              <figure className="culture-photo culture-photo-bridge">
                <img src="https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=1100&q=85" alt="Japanese landscape and traditional countryside" loading="lazy" />
                <figcaption><span>03</span> JAPAN · NATURE</figcaption>
              </figure>
            </div>
            <div className="editorial-layout">
              <p className="editorial-lead">
                {c.discoverTitle}
              </p>

              <div>
                <p className="editorial-body">
                  {t.about.body}
                </p>
                <p className="editorial-body muted">
                  {t.hero.mission}
                </p>
              </div>
            </div>

            <div className="quote-band">
              <p>{c.discoverBody}</p>
              <i>GEORGIA × JAPAN</i>
            </div>
          </section>
        )}

        {section === "students" && (
          <section className="inner-page section-wrap">
            <div className="page-kicker">
              07 / {c.studentsKicker}
            </div>

            <h1>
              {t.students.title}
              <span className="hero-period">.</span>
            </h1>


            <div className="culture-gallery gallery-students" aria-label="Georgia and Japan cultural photography">
              <figure className="culture-photo culture-photo-japan">
                <img src="https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1100&q=85" alt="Tokyo city streets at dusk, Japan" loading="lazy" />
                <figcaption><span>01</span> JAPAN · CULTURE</figcaption>
              </figure>
              <figure className="culture-photo culture-photo-georgia">
                <img src="https://geotraveltours.com/uploads/post/og_svaneti-towers.webp" alt="Medieval Svaneti watchtower in the Caucasus Mountains, Georgia" loading="lazy" />
                <figcaption><span>02</span> GEORGIA · HERITAGE</figcaption>
              </figure>
              <figure className="culture-photo culture-photo-bridge">
                <img src="https://images.unsplash.com/photo-1455390582262-044c6de8a77c?auto=format&fit=crop&w=1100&q=85" alt="A researcher writing notes at a desk" loading="lazy" />
                <figcaption><span>03</span> RESEARCH · LEARNING</figcaption>
              </figure>
            </div>
            <div className="student-feature">
              <div className="student-mark">学</div>

              <div>
                <span className="mini-label">
                  {c.studentsKicker}
                </span>
                <p className="editorial-lead">
                  {t.students.body}
                </p>
                <p className="editorial-body muted">
                  {c.nextBody}
                </p>
              </div>
            </div>

            <div className="student-opportunities">
              <article className="student-opportunity">
                <span className="opportunity-number">01 / EXCHANGE</span>
                <h2>{t.students.exchangeTitle}</h2>
                <p>{t.students.exchangeBody}</p>
              </article>
              <article className="student-opportunity">
                <span className="opportunity-number">02 / CAMPS</span>
                <h2>{t.students.campTitle}</h2>
                <p>{t.students.campBody}</p>
              </article>
            </div>

            <div className="student-note">
              <span>INFO —</span>
              <p>{t.students.opportunityNote}</p>
            </div>
          </section>
        )}

        {section === "contact" && (
          <section className="inner-page section-wrap">
            <div className="page-kicker">
              08 / CONTACT
            </div>

            <h1>
              {t.contact.title}
              <span className="hero-period">.</span>
            </h1>


            <div className="culture-gallery gallery-contact" aria-label="Georgia and Japan cultural photography">
              <figure className="culture-photo culture-photo-japan">
                <img src="https://images.unsplash.com/photo-1492571350019-22de08371fd3?auto=format&fit=crop&w=1100&q=85" alt="Traditional Kyoto street in Japan" loading="lazy" />
                <figcaption><span>01</span> JAPAN · CULTURE</figcaption>
              </figure>
              <figure className="culture-photo culture-photo-georgia">
                <img src="https://www.pelago.com/img/products/GE-Georgia/old-tbilisi-tour-private-walking-tour-with-wine-tasting/7f52b186-c80d-4d76-a2de-138f9c05f0cb_old-tbilisi-tour-private-walking-tour-with-wine-tasting.jpg" alt="Old Tbilisi illuminated at dusk, Georgia" loading="lazy" />
                <figcaption><span>02</span> GEORGIA · HERITAGE</figcaption>
              </figure>
              <figure className="culture-photo culture-photo-bridge">
                <img src="https://www.gotokyo.org/en/see-and-do/images/img_2.jpg" alt="Tokyo Tower and the illuminated Tokyo skyline at night, Japan" loading="lazy" />
                <figcaption><span>03</span> JAPAN · HERITAGE</figcaption>
              </figure>
            </div>
            <div className="contact-panel">
              <span className="mini-label">
                {c.contactKicker}
              </span>

              <p className="editorial-lead">
                {c.contactBody}
              </p>

              <div className="contact-links">
                <a
                  className="contact-link"
                  href="mailto:contact.gjajs@gmail.com"
                >
                  <span
                    className="contact-link-icon"
                    aria-hidden="true"
                  >
                    ✉
                  </span>
                  <span>
                    <small>{c.emailLabel}</small>
                    <strong>
                      contact.gjajs@gmail.com
                    </strong>
                  </span>
                  <span
                    className="contact-link-arrow"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </a>

                <a
                  className="contact-link"
                  href="tel:+995551155720"
                >
                  <span
                    className="contact-link-icon"
                    aria-hidden="true"
                  >
                    ☎
                  </span>
                  <span>
                    <small>{c.phoneLabel}</small>
                    <strong>+995 551 15 57 20</strong>
                  </span>
                  <span
                    className="contact-link-arrow"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </a>

                <a
                  className="contact-link"
                  href="https://www.facebook.com/share/19vsWXkofA/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span
                    className="contact-link-icon"
                    aria-hidden="true"
                  >
                    f
                  </span>
                  <span>
                    <small>{c.facebookLabel}</small>
                    <strong>Facebook</strong>
                  </span>
                  <span
                    className="contact-link-arrow"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </a>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="site-footer">
        <a
          className="footer-brand"
          href="#"
          onClick={(event) => {
            event.preventDefault();
            navigate("home");
          }}
        >
          <img
            src="/images/association-logo.jpg"
            alt=""
          />
          {ASSOCIATION_NAME[lang]}
        </a>

        <span>{c.footer}</span>
        <span>© 2026 Georgia–Japan Research Association</span>
      </footer>
    </div>
  );
}
