# Georgia–Japan Research Association

აკადემიური და კვლევითი პორტალი (`KA / EN / JA` მხარდაჭერით), რომელიც ეხმარება მომხმარებლებს საქართველო–იაპონიისა და კვლევითი თემების ირგვლივ სამეცნიერო წყაროების მოძიებაში.

## Live ბმული
https://georgia-japan-research-association.vercel.app

## კვლევა და ტექნიკური გზა
- **გამოკითხვის კონტექსტი:** ჩატარდა მოკლე Google Forms გამოკითხვა 4 რესპონდენტის მონაწილეობით, პერსონალური მონაცემების (სახელები, ელფოსტები) გარეშე.
- **ლოგიკა:** *განმეორებადი პრობლემა* (წყაროების/ბმულების ხელით შეგროვება — 2/4) $\rightarrow$ *მტკიცებულება* (4 პასუხი) $\rightarrow$ *მთავარი ფუნქცია* (სწრაფი ძიება ერთ სივრცეში — 2/4).
- **შერჩევის შეზღუდვა:** ეს არის მცირე და არარეპრეზენტაციული შერჩევა (4 რესპონდენტი) და მთელ ბაზარს არ წარმოადგენს.
- **ტექნიკური გზა:** არჩეულია **A გზა** — `Next.js` / `TypeScript` საიტი და სერვერული API/აგენტი (`Vercel`-ზე). სხვა გზები (`FastAPI`, `Streamlit`/`Gradio`, `n8n` webhook) და ცალკე SQL ბაზა ამ პროექტში გამოყენებული არ არის.

## მუშაობის ნაკადი (`INPUT -> PROCESS -> OUTPUT`)
- **INPUT:** მომხმარებელი ირჩევს ენას (`KA / EN / JA`) და შეჰყავს საძიებო სიტყვა/ფრაზა.
- **PROCESS:** სერვერული endpoint ამუშავებს მოთხოვნას და მიმართავს OpenAlex-ს (საჭიროებისას CrossRef fallback-ით).
- **OUTPUT:** მომხმარებელი იღებს შესაბამისი სამეცნიერო წყაროების/ნაშრომების ჩამონათვალს.

## მონაცემთა წყაროების შეფასება
- **OpenAlex** (`https://openalex.org/` | `https://docs.openalex.org/`) — ღია წვდომის სამეცნიერო ნაშრომებისა და ავტორების ბაზა. მიღებული მონაცემები რეალურია კონკრეტული წყაროსა და მოთხოვნის/დროის ფარგლებში, თუმცა დაფარვა შეიძლება იყოს შეზღუდული (მაგალითად, ქართულ/იაპონურ სპეციფიკურ კონტენტში ან სრულ ტექსტებზე).
- **CrossRef** (`https://www.crossref.org/`) — სამეცნიერო პუბლიკაციების მეტამონაცემების წყარო დამატებითი/fallback ძიებისთვის.
- სტატიკური dataset ფაილები რეპოზიტორიაში ატვირთული არ არის (გამოიყენება მხოლოდ ნებადართული ღია API წყაროები); სხვა ჩამოთვლილი dataset-ები და ღია API-ები ამ პროექტში გამოყენებული არ არის.

## AI API, ჰოსტინგი და უსაფრთხოება
- **Gemini API** (`https://ai.google.dev/gemini-api/docs/pricing`) — გამოიყენება მხოლოდ `server-side` გარემოს ცვლადით (`backend` მხარეს). უფასო კვოტა/გეგმა ულიმიტოს არ ნიშნავს; მოდელები, კვოტები, რეგიონი/ბილინგი და მონაცემთა დამუშავების პირობები დამოკიდებულია არჩეულ გეგმაზე. გასაღები არასოდეს ხვდება კოდში, GitHub-ზე, frontend-ში ან სქრინშოთებში.
- **Vercel** (`https://vercel.com/docs/domains`) — ჰოსტინგის პლატფორმა (`https://georgia-japan-research-association-henna.vercel.app`); გამოიყენება უფასო პლატფორმის მისამართი (არაკომერციული სასწავლო პროექტისთვის), საკუთარი დომენის გარეშე. `Cloudflare`, `GitHub Education` დომენი და სხვა AI პროვაიდერები ამ პროექტში არ გამოყენებულა.
- `.env` ფაილი რეპოზიტორიაში არ არის განთავსებული და პერსონალური მონაცემები შესაბამისი ნებართვის გარეშე არ ქვეყნდება.

## ტესტირება და რეალური სტატუსი
- **მუშა ფუნქციონალი:** ძიების ფუნქციონალი (`OpenAlex` / `CrossRef`) Production-ში მუშაობს.
- **დაფიქსირებული შეზღუდვა:** AI შემფასებელზე/შეჯამებაზე ტესტირებისას ფიქსირდება სერვერული შეცდომა — ეს ფუნქცია ამ ეტაპზე გამართული არ არის (წინასწარ ჩაწერილი პასუხების გარეშე; დამატებითი მოდელის `training` არ ჩატარებულა).
- საჭიროა Live ბმულის პირადი შემოწმება ინკოგნიტოში და ტელეფონზე, ასევე GitHub ფაილების საბოლოო გადამოწმება.

 ## ვებსაიტის მთავარი გვერდი

![Georgia-Japan Research Association](homepage-preview.png)


## User accounts and AI assistant

- **Authentication:** Supabase Auth provides email/password registration, login, email confirmation and logout. The Supabase JavaScript SDK manages the authenticated session and token refresh. Passwords are sent to Supabase Auth over HTTPS; this application does not store raw passwords or implement its own token format.
- **Required public configuration:** `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Add these in Vercel Project Settings → Environment Variables. These values identify the Supabase project; never put a Supabase service-role key in browser code.
- **AI assistant:** the floating assistant sends conversation messages to the server-side `/api/assistant` endpoint. The endpoint uses `GEMINI_API_KEY`, which must remain server-side and be configured in Vercel Environment Variables.
- **Google Forms:** the embedded Google Forms survey has been removed from the site. The Research section now directs visitors to the academic publications search.
- **Local setup:** copy `.env.example` to `.env.local` and fill in the values from your Supabase and Google AI Studio projects.
- **Note:** account registration becomes active only after the Supabase project and the two public environment variables are configured. Set the deployed site URL in Supabase Auth → URL Configuration and enable email confirmation as desired.
