
export type Lang = "ka" | "en" | "ja";

export const LANGS: { code: Lang; label: string }[] = [
  { code: "ka", label: "KA" },
  { code: "en", label: "EN" },
  { code: "ja", label: "JA" },
];

export const ASSOCIATION_NAME: Record<Lang, string> = {
  ka: "Georgia–Japan Research Association",
  en: "Georgia–Japan Research Association",
  ja: "Georgia–Japan Research Association",
};

type Dict = {
  nav: {
    home: string;
    articles: string;
    research: string;
    programs: string;
    events: string;
    about: string;
    students: string;
    contact: string;
  };
  hero: { title: string; mission: string };
  articles: { title: string; empty: string };
  research: { title: string; body: string; button: string };
  programs: { title: string; body: string; empty: string };
  events: { title: string; body: string; empty: string };
  about: { title: string; body: string };
  students: { title: string; body: string };
  contact: { title: string; empty: string };
};

export const translations: Record<Lang, Dict> = {
  en: {
    nav: {
      home: "Home",
      articles: "Articles",
      research: "Research",
      programs: "Programs",
      events: "Events",
      about: "About",
      students: "For Students",
      contact: "Contact",
    },
    hero: {
      title: "Georgia–Japan Research Association",
      mission:
        "The Georgia–Japan Research Association promotes research on Japan’s history, culture, politics, economy, and society. It fosters academic, scientific, educational, and cultural cooperation between Georgia and Japan and supports students and young researchers.",
    },
    articles: {
      title: "Journal Articles",
      empty: "Articles will be published here soon.",
    },
    research: {
      title: "Research resources",
      body: "Explore academic publications and reliable sources about Japan and Georgia.",
      button: "Explore publications",
    },
    programs: {
      title: "Programs",
      body: "Discover the association’s academic, educational, and cultural programs and learn how to participate.",
      empty: "Program information will be published here soon.",
    },
    events: {
      title: "Events",
      body: "Find information about the association’s upcoming and past events, including dates, locations, and details.",
      empty: "Event information will be published here soon.",
    },
    about: {
      title: "About the Association",
      body: "The aim of the association is to deepen research between Georgia and Japan.",
    },
    students: {
      title: "For Students and Young Researchers",
      body: "The association supports students and young researchers working on Japan-related topics.",
    },
    contact: {
      title: "Contact",
      empty: "Contact details will be added soon.",
    },
  },

  ka: {
    nav: {
      home: "მთავარი",
      articles: "სტატიები",
      research: "კვლევა",
      programs: "პროგრამები",
      events: "ივენთები",
      about: "ჩვენ შესახებ",
      students: "სტუდენტებისთვის",
      contact: "კონტაქტი",
    },
    hero: {
      title: "Georgia–Japan Research Association",
      mission:
        "ასოციაცია ხელს უწყობს იაპონიის ისტორიის, კულტურის, პოლიტიკის, ეკონომიკისა და საზოგადოების კვლევას. იგი ავითარებს საქართველოსა და იაპონიას შორის აკადემიურ, სამეცნიერო, საგანმანათლებლო და კულტურულ თანამშრომლობას, ასევე მხარს უჭერს სტუდენტებსა და ახალგაზრდა მკვლევრებს.",
    },
    articles: {
      title: "სამეცნიერო სტატიები",
      empty: "სტატიები მალე გამოქვეყნდება.",
    },
    research: {
      title: "კვლევითი რესურსები",
      body: "აღმოაჩინეთ სამეცნიერო პუბლიკაციები და სანდო წყაროები იაპონიისა და საქართველოს შესახებ.",
      button: "პუბლიკაციების ნახვა",
    },
    programs: {
      title: "პროგრამები",
      body: "გაეცანით ასოციაციის აკადემიურ, საგანმანათლებლო და კულტურულ პროგრამებს და მონაწილეობის შესაძლებლობებს.",
      empty: "პროგრამების შესახებ ინფორმაცია მალე გამოქვეყნდება.",
    },
    events: {
      title: "ივენთები",
      body: "იხილეთ ასოციაციის დაგეგმილი და ჩატარებული ღონისძიებები, მათი თარიღები, ადგილმდებარეობა და დეტალები.",
      empty: "ღონისძიებების შესახებ ინფორმაცია მალე გამოქვეყნდება.",
    },
    about: {
      title: "ასოციაციის შესახებ",
      body: "ასოციაციის მიზანია საქართველოსა და იაპონიას შორის კვლევითი თანამშრომლობის გაღრმავება.",
    },
    students: {
      title: "სტუდენტებისა და ახალგაზრდა მკვლევრებისთვის",
      body: "ასოციაცია მხარს უჭერს სტუდენტებსა და ახალგაზრდა მკვლევრებს, რომლებიც იაპონიასთან დაკავშირებულ საკითხებს იკვლევენ.",
    },
    contact: {
      title: "კონტაქტი",
      empty: "საკონტაქტო ინფორმაცია ვებგვერდს მალე დაემატება.",
    },
  },

  ja: {
    nav: {
      home: "ホーム",
      articles: "論文",
      research: "研究",
      programs: "プログラム",
      events: "イベント",
      about: "協会について",
      students: "学生・若手研究者の方へ",
      contact: "お問い合わせ",
    },
    hero: {
      title: "Georgia–Japan Research Association",
      mission:
        "本協会は、日本の歴史、文化、政治、経済、社会に関する研究を促進します。ジョージアと日本の間の学術的、科学的、教育的、文化的な協力を深め、学生や若手研究者を支援しています。",
    },
    articles: {
      title: "学術誌の論文",
      empty: "論文は近日中に公開されます。",
    },
    research: {
      title: "研究資料",
      body: "日本とジョージアに関する学術論文や信頼できる資料をご覧ください。",
      button: "論文を見る",
    },
    programs: {
      title: "プログラム",
      body: "協会の学術、教育、文化プログラムや参加方法をご紹介します。",
      empty: "プログラムの情報は近日中に公開されます。",
    },
    events: {
      title: "イベント",
      body: "協会の今後および過去のイベントについて、日程、場所、詳細をご覧いただけます。",
      empty: "イベント情報は近日中に公開されます。",
    },
    about: {
      title: "協会について",
      body: "本協会の目的は、ジョージアと日本の間の研究を深めることです。",
    },
    students: {
      title: "学生・若手研究者の方へ",
      body: "本協会は、日本に関するテーマに取り組む学生や若手研究者を支援しています。",
    },
    contact: {
      title: "お問い合わせ",
      empty: "連絡先は近日中に追加されます。",
    },
  },
};

