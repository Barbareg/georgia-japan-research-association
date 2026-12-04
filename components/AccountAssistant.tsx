"use client";

import { useEffect, useState, type FormEvent } from "react";
import { createClient, type Session } from "@supabase/supabase-js";
import type { Lang } from "@/lib/translations";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

type ChatMessage = { role: "user" | "assistant"; content: string };

const labels = {
  ka: {
    login: "შესვლა", signup: "რეგისტრაცია", logout: "გასვლა",
    welcome: "მოგესალმებით", email: "ელფოსტა", password: "პაროლი",
    create: "ანგარიშის შექმნა", enter: "შესვლა", switchToSignup: "ანგარიში არ გაქვთ? დარეგისტრირდით",
    switchToLogin: "უკვე გაქვთ ანგარიში? შედით", close: "დახურვა",
    config: "ავტორიზაციის ჩასართავად დაამატეთ Supabase-ის URL და anon key Vercel-ის Environment Variables-ში.",
    assistant: "AI ასისტენტი", assistantHint: "იკითხეთ კვლევის, იაპონიის ან საქართველოს შესახებ…",
    ask: "შეტყობინება…", send: "გაგზავნა", hello: "გამარჯობა! რით შემიძლია დაგეხმაროთ?",
    chatError: "პასუხის მიღება ვერ მოხერხდა. გადაამოწმეთ Gemini API key.",
    working: "პასუხს ვამზადებ…",
  },
  en: {
    login: "Log in", signup: "Create account", logout: "Log out",
    welcome: "Welcome", email: "Email", password: "Password",
    create: "Create account", enter: "Log in", switchToSignup: "New here? Create an account",
    switchToLogin: "Already registered? Log in", close: "Close",
    config: "To enable accounts, add your Supabase URL and anon key to Vercel Environment Variables.",
    assistant: "AI assistant", assistantHint: "Ask about research, Japan or Georgia…",
    ask: "Type a message…", send: "Send", hello: "Hello! How can I help you today?",
    chatError: "I couldn't get a response. Please check the Gemini API key.",
    working: "Thinking…",
  },
  ja: {
    login: "ログイン", signup: "アカウント作成", logout: "ログアウト",
    welcome: "ようこそ", email: "メールアドレス", password: "パスワード",
    create: "アカウント作成", enter: "ログイン", switchToSignup: "初めての方はこちら",
    switchToLogin: "アカウントをお持ちの方はこちら", close: "閉じる",
    config: "アカウント機能を有効にするには、Supabase URL と anon key を Vercel の環境変数に追加してください。",
    assistant: "AIアシスタント", assistantHint: "研究、日本、ジョージアについて質問してください…",
    ask: "メッセージを入力…", send: "送信", hello: "こんにちは。どのようなお手伝いができますか？",
    chatError: "回答を取得できませんでした。Gemini API キーを確認してください。",
    working: "考え中…",
  },
} as const;

export default function AccountAssistant({ lang }: { lang: Lang }) {
  const t = labels[lang];
  const [session, setSession] = useState<Session | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authBusy, setAuthBusy] = useState(false);
  const [authMessage, setAuthMessage] = useState("");
  const [authError, setAuthError] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [chatBusy, setChatBusy] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });
    return () => subscription.unsubscribe();
  }, []);

  const handleAuth = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAuthMessage("");
    setAuthError(false);
    if (!supabase) {
      setAuthMessage(t.config);
      setAuthError(true);
      return;
    }
    setAuthBusy(true);
    try {
      if (authMode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin },
        });
        if (error) throw error;
        setAuthMessage(data.session ? t.welcome : "Check your email to confirm your account.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        setAuthMessage(t.welcome);
        setAuthOpen(false);
      }
    } catch (error) {
      setAuthMessage(error instanceof Error ? error.message : "Authentication failed.");
      setAuthError(true);
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setSession(null);
  };

  const sendMessage = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = input.trim();
    if (!message || chatBusy) return;
    const nextMessages: ChatMessage[] = [...messages, { role: "user", content: message }];
    setMessages(nextMessages);
    setInput("");
    setChatBusy(true);
    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages, language: lang }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || t.chatError);
      setMessages([...nextMessages, { role: "assistant", content: data.reply }]);
    } catch (error) {
      setMessages([...nextMessages, { role: "assistant", content: error instanceof Error ? error.message : t.chatError }]);
    } finally {
      setChatBusy(false);
    }
  };

  return (
    <>
      <div className="account-actions">
        {session ? (
          <>
            <span className="account-button">{session.user.email}</span>
            <button className="account-button" type="button" onClick={handleLogout}>{t.logout}</button>
          </>
        ) : (
          <>
            <button className="account-button" type="button" onClick={() => { setAuthMode("login"); setAuthMessage(""); setAuthOpen(true); }}>{t.login}</button>
            <button className="account-button primary" type="button" onClick={() => { setAuthMode("signup"); setAuthMessage(""); setAuthOpen(true); }}>{t.signup}</button>
          </>
        )}
      </div>

      {authOpen && (
        <div className="auth-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setAuthOpen(false); }}>
          <section className="auth-dialog" role="dialog" aria-modal="true" aria-labelledby="auth-title">
            <button className="auth-close" type="button" aria-label={t.close} onClick={() => setAuthOpen(false)}>×</button>
            <span className="mini-label">GEORGIA × JAPAN</span>
            <h2 id="auth-title">{authMode === "signup" ? t.signup : t.login}</h2>
            <p>{t.welcome} — Georgia–Japan Research Association</p>
            <form className="auth-form" onSubmit={handleAuth}>
              <label>{t.email}<input type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} /></label>
              <label>{t.password}<input type="password" autoComplete={authMode === "signup" ? "new-password" : "current-password"} minLength={8} required value={password} onChange={(event) => setPassword(event.target.value)} /></label>
              {authMessage && <div className={authError ? "auth-message error" : "auth-message"} role="status">{authMessage}</div>}
              <button className="button button-dark" type="submit" disabled={authBusy}>{authBusy ? "…" : authMode === "signup" ? t.create : t.enter}</button>
            </form>
            <button className="auth-switch" type="button" onClick={() => { setAuthMode(authMode === "signup" ? "login" : "signup"); setAuthMessage(""); }}>
              {authMode === "signup" ? t.switchToLogin : t.switchToSignup}
            </button>
          </section>
        </div>
      )}

      {chatOpen && (
        <section className="assistant-panel" aria-label={t.assistant}>
          <div className="assistant-heading">
            <div><strong>{t.assistant}</strong><small>Georgia–Japan Research Association</small></div>
            <button type="button" aria-label={t.close} onClick={() => setChatOpen(false)}>×</button>
          </div>
          <div className="assistant-messages" aria-live="polite">
            {messages.length === 0 && <div className="assistant-message">{t.hello}</div>}
            {messages.map((item, index) => <div key={index} className={item.role === "user" ? "assistant-message user" : "assistant-message"}>{item.content}</div>)}
            {chatBusy && <div className="assistant-message">{t.working}</div>}
          </div>
          <form className="assistant-composer" onSubmit={sendMessage}>
            <input className="assistant-input" value={input} onChange={(event) => setInput(event.target.value)} placeholder={t.ask} aria-label={t.ask} />
            <button type="submit" disabled={chatBusy || !input.trim()} aria-label={t.send}>↑</button>
          </form>
        </section>
      )}
      <button className="assistant-launcher" type="button" aria-label={t.assistant} onClick={() => setChatOpen(!chatOpen)}><span className="assistant-launcher-icon">✦</span><span className="assistant-launcher-label">{lang === "ka" ? "ჰკითხე ასისტენტს" : lang === "ja" ? "AIに質問" : "Ask GJRA"}</span></button>
    </>
  );
}
