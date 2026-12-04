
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
  programs: {
    title: string; body: string; empty: string;
    studentTitle: string; studentBody: string; researchTitle: string; researchBody: string;
    cultureTitle: string; cultureBody: string; howTitle: string; howBody: string;
    availabilityNote: string; contactLink: string;
  };
  events: {
    title: string; body: string; empty: string; upcomingTitle: string; upcomingBody: string;
    noDates: string; pastTitle: string; pastBody: string; archiveNote: string;
    detailsTitle: string; detailsBody: string;
  };
  about: { title: string; body: string };
  students: { title: string; body: string; exchangeTitle: string; exchangeBody: string; campTitle: string; campBody: string; opportunityNote: string };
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
      title: "Exchange Programs",
      body: "Explore potential academic and cultural exchange directions connecting Georgia and Japan. This page introduces areas for future cooperation; specific opportunities will be announced when confirmed.",
      empty: "Specific calls and application dates will be published here when available.",
      studentTitle: "Student mobility",
      studentBody: "Information about possible study visits, short-term exchanges, summer schools and opportunities to experience academic life in Georgia or Japan.",
      researchTitle: "Research and academic cooperation",
      researchBody: "Opportunities to connect students, early-career researchers and academic institutions for joint projects, lectures, workshops and knowledge sharing.",
      cultureTitle: "Language and cultural exchange",
      cultureBody: "Activities that encourage Georgian and Japanese language learning, intercultural dialogue and a deeper understanding of each society.",
      howTitle: "How to express your interest",
      howBody: "If you are interested in exchange opportunities, contact the association. When a specific program is announced, its eligibility, host institution, funding conditions, required documents and application deadline will be listed here.",
      availabilityNote: "No active exchange-program call or application deadline has been announced on this page yet.",
      contactLink: "Contact the association",
    },
    events: {
      title: "Events",
      body: "Follow the association's academic and cultural activities in Georgia, Japan and online. Event announcements will include the subject, date, format, venue and participation details.",
      empty: "Event information will be published here when dates and details are confirmed.",
      upcomingTitle: "Upcoming events",
      upcomingBody: "Find announcements for forthcoming conferences, seminars, public lectures, workshops and meetings, together with registration and participation information.",
      noDates: "There are currently no confirmed event dates published.",
      pastTitle: "Past events",
      pastBody: "A record of completed conferences, seminars, lectures and other activities, with short descriptions and available materials or photo galleries.",
      archiveNote: "The event archive will be updated after activities take place.",
      detailsTitle: "What each announcement will include",
      detailsBody: "Event title and description • date and time • venue or online format • speakers and organizers • language • registration instructions and contact details."
    },
    about: {
      title: "About the Association",
      body: "The aim of the association is to deepen research between Georgia and Japan.",
    },
    students: {
      title: "For Students and Young Researchers",
      body: "The association supports students and young researchers working on Japan-related topics.",
      exchangeTitle: "Student exchange programs",
      exchangeBody: "Discover opportunities for academic exchange between Georgia and Japan, including short-term study visits, university partnerships, language learning and cultural immersion. Confirmed calls, eligibility criteria and application dates will be announced when available.",
      campTitle: "Educational and cultural camps",
      campBody: "Take part in future themed camps featuring Japanese and Georgian language practice, workshops, cultural activities, teamwork and meetings with students from both countries. Details will be published once each camp is confirmed.",
      opportunityNote: "These opportunities are being developed. No active application or registration period has been announced yet.",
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
      events: "ღონისძიებები",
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
      title: "გაცვლითი პროგრამები",
      body: "გაეცანით საქართველოსა და იაპონიას შორის აკადემიური და კულტურული გაცვლის შესაძლო მიმართულებებს. გვერდი წარმოგიდგენთ სამომავლო თანამშრომლობის სფეროებს; კონკრეტული შესაძლებლობები დადასტურების შემდეგ გამოქვეყნდება.",
      empty: "კონკრეტული პროგრამების კონკურსები და განაცხადების ვადები აქ გამოქვეყნდება მათი არსებობის შემთხვევაში.",
      studentTitle: "სტუდენტთა გაცვლა",
      studentBody: "ინფორმაცია შესაძლო სასწავლო ვიზიტების, მოკლევადიანი გაცვლითი პროგრამების, საზაფხულო სკოლებისა და საქართველოში ან იაპონიაში აკადემიური გარემოს გაცნობის შესაძლებლობების შესახებ.",
      researchTitle: "კვლევითი და აკადემიური თანამშრომლობა",
      researchBody: "სტუდენტების, ახალგაზრდა მკვლევრებისა და აკადემიური დაწესებულებების დაკავშირება ერთობლივი პროექტების, ლექციების, სემინარებისა და ცოდნის გაზიარების მიზნით.",
      cultureTitle: "ენობრივი და კულტურული გაცვლა",
      cultureBody: "აქტივობები, რომლებიც ხელს შეუწყობს ქართული და იაპონური ენების შესწავლას, კულტურათაშორის დიალოგსა და ორივე ქვეყნის საზოგადოების უკეთ გაცნობას.",
      howTitle: "როგორ გამოხატოთ ინტერესი",
      howBody: "თუ გაცვლითი შესაძლებლობები გაინტერესებთ, დაუკავშირდით ასოციაციას. კონკრეტული პროგრამის გამოცხადებისას აქ განთავსდება მონაწილეობის პირობები, მასპინძელი დაწესებულება, დაფინანსების პირობები, საჭირო დოკუმენტები და განაცხადის წარდგენის ბოლო ვადა.",
      availabilityNote: "ამ ეტაპზე გვერდზე აქტიური გაცვლითი პროგრამის კონკურსი ან განაცხადის მიღების ვადა გამოცხადებული არ არის.",
      contactLink: "დაუკავშირდით ასოციაციას",
    },
    events: {
      title: "ივენთები",
      body: "თვალი ადევნეთ ასოციაციის აკადემიურ და კულტურულ ღონისძიებებს საქართველოში, იაპონიასა და ონლაინ სივრცეში. თითოეული განცხადება მოიცავს თემას, თარიღს, ფორმატს, ადგილმდებარეობასა და მონაწილეობის პირობებს.",
      empty: "ღონისძიებების შესახებ ინფორმაცია გამოქვეყნდება თარიღებისა და დეტალების დადასტურების შემდეგ.",
      upcomingTitle: "დაგეგმილი ღონისძიებები",
      upcomingBody: "აქ განთავსდება ინფორმაცია დაგეგმილი კონფერენციების, სემინარების, საჯარო ლექციების, სამუშაო შეხვედრებისა და სხვა ღონისძიებების შესახებ, რეგისტრაციისა და მონაწილეობის პირობებთან ერთად.",
      noDates: "ამჟამად დადასტურებული ღონისძიების თარიღები გამოქვეყნებული არ არის.",
      pastTitle: "ჩატარებული ღონისძიებები",
      pastBody: "აქ თავმოყრილი იქნება ჩატარებული კონფერენციების, სემინარების, ლექციებისა და სხვა აქტივობების მოკლე აღწერები, ხელმისაწვდომი მასალები და ფოტოგალერეები.",
      archiveNote: "ღონისძიებების არქივი განახლდება ღონისძიებების ჩატარების შემდეგ.",
      detailsTitle: "რა ინფორმაცია განთავსდება თითოეულ განცხადებაში",
      detailsBody: "ღონისძიების დასახელება და აღწერა • თარიღი და დრო • ადგილი ან ონლაინ ფორმატი • მომხსენებლები და ორგანიზატორები • სამუშაო ენა • რეგისტრაციის წესი და საკონტაქტო ინფორმაცია."
    },
    about: {
      title: "ასოციაციის შესახებ",
      body: "ასოციაციის მიზანია საქართველოსა და იაპონიას შორის კვლევითი თანამშრომლობის გაღრმავება.",
    },
    students: {
      title: "სტუდენტებისა და ახალგაზრდა მკვლევრებისთვის",
      body: "ასოციაცია მხარს უჭერს სტუდენტებსა და ახალგაზრდა მკვლევრებს, რომლებიც იაპონიასთან დაკავშირებულ საკითხებს იკვლევენ.",
      exchangeTitle: "სტუდენტთა გაცვლითი პროგრამები",
      exchangeBody: "გაეცანით საქართველოსა და იაპონიას შორის აკადემიური გაცვლის შესაძლებლობებს: მოკლევადიან სასწავლო ვიზიტებს, უნივერსიტეტებს შორის თანამშრომლობას, ენის შესწავლასა და კულტურულ გამოცდილებას. დადასტურებული პროგრამების პირობები, მონაწილეობის კრიტერიუმები და განაცხადების ვადები გამოქვეყნდება მათი გამოცხადების შემდეგ.",
      campTitle: "საგანმანათლებლო და კულტურული ბანაკები",
      campBody: "დაგეგმილი ბანაკები გააერთიანებს ქართულ და იაპონურ ენებში პრაქტიკას, შემოქმედებით და საგანმანათლებლო ვორქშოფებს, კულტურულ აქტივობებს, გუნდურ მუშაობასა და ორივე ქვეყნის სტუდენტებთან ურთიერთობას.",
      opportunityNote: "ეს შესაძლებლობები განვითარების პროცესშია. ამ ეტაპზე განაცხადებისა და რეგისტრაციის მიღების აქტიური ვადა გამოცხადებული არ არის.",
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
      title: "交換プログラム",
      body: "ジョージアと日本を結ぶ学術・文化交流の可能性をご紹介します。このページでは今後の協力分野を案内し、具体的な募集情報は確定後に掲載します。",
      empty: "具体的な募集や応募期間は、利用可能になり次第こちらに掲載します。",
      studentTitle: "学生交流",
      studentBody: "短期留学、交流訪問、サマースクール、ジョージアまたは日本の大学で学ぶ機会に関する情報を掲載します。",
      researchTitle: "研究・学術協力",
      researchBody: "共同研究、講義、ワークショップ、知識共有を通じて、学生、若手研究者、学術機関をつなぐ機会を紹介します。",
      cultureTitle: "言語・文化交流",
      cultureBody: "ジョージア語と日本語の学習、異文化対話、両国社会への理解を深める活動を紹介します。",
      howTitle: "参加への関心を伝えるには",
      howBody: "交流の機会に関心がある方は協会までご連絡ください。プログラムが決定した際には、応募資格、受入機関、資金条件、必要書類、締切を掲載します。",
      availabilityNote: "現在、このページでは募集中の交換プログラムや応募締切は発表されていません。",
      contactLink: "協会に問い合わせる",
    },
    events: {
      title: "イベント",
      body: "ジョージア、日本、オンラインで開催される協会の学術・文化イベントをご案内します。各告知にはテーマ、日時、形式、会場、参加方法を掲載します。",
      empty: "日程と詳細が確定した後、イベント情報をこちらに掲載します。",
      upcomingTitle: "今後のイベント",
      upcomingBody: "今後開催される会議、セミナー、公開講義、ワークショップ、交流会の告知と登録・参加方法を掲載します。",
      noDates: "現在、確定したイベント日程は掲載されていません。",
      pastTitle: "過去のイベント",
      pastBody: "開催済みの会議、セミナー、講義などの概要、利用可能な資料や写真を掲載します。",
      archiveNote: "イベント終了後、アーカイブを更新します。",
      detailsTitle: "各イベント告知に掲載する情報",
      detailsBody: "イベント名・概要 • 日時 • 会場またはオンライン形式 • 登壇者・主催者 • 使用言語 • 登録方法・連絡先。"
    },
    about: {
      title: "協会について",
      body: "本協会の目的は、ジョージアと日本の間の研究を深めることです。",
    },
    students: {
      title: "学生・若手研究者の方へ",
      body: "本協会は、日本に関するテーマに取り組む学生や若手研究者を支援しています。",
      exchangeTitle: "学生交換プログラム",
      exchangeBody: "ジョージアと日本の学術交流の機会として、短期留学、大学間連携、語学学習、文化体験などを紹介します。募集条件、応募資格、申請期間は、内容が確定次第掲載します。",
      campTitle: "教育・文化キャンプ",
      campBody: "今後開催予定のキャンプでは、ジョージア語・日本語の練習、ワークショップ、文化活動、チームワーク、両国の学生との交流などを予定しています。詳細は確定後に掲載します。",
      opportunityNote: "これらの機会は現在準備中です。現時点で募集中の申請・登録期間はありません。",
    },
    contact: {
      title: "お問い合わせ",
      empty: "連絡先は近日中に追加されます。",
    },
  },
};

