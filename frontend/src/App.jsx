import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  overview as localOverview,
  timeline as localTimeline,
  teachings as localTeachings,
  resources as localResources,
  family as localFamily,
  battles as localBattles,
  attributes as localAttributes,
  quizPart1 as localQuiz1,
  quizPart2 as localQuiz2,
  faqs as localFaqs,
} from "./data/sections.js";

const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000/api";

const fadeIn = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: "easeOut" },
  }),
};

function getOfflineAnswer(question, { faqs, battles, attributes, family }) {
  const q = question.toLowerCase();
  for (const f of faqs) {
    if (q.includes(f.q.split("؟")[0].toLowerCase().split(" ")[0])) return f.a;
  }
  for (const b of battles) {
    if (q.includes(b.name.toLowerCase()) || q.includes("غزوة"))
      return `${b.name} (${b.year}): ${b.note}`;
  }
  for (const a of attributes) {
    if (q.includes(a.title.split(" ")[0].toLowerCase()) || q.includes("صفة"))
      return `${a.title}: ${a.detail}`;
  }
  if (q.includes("زوج") || q.includes("زوجة"))
    return "زوجات النبي ﷺ مذكورات في قسم الأسرة.";
  if (q.includes("ابن") || q.includes("بنت"))
    return "الأبناء والبنات مذكورون في قسم الأسرة مع ملاحظات مختصرة.";
  return "لم أجد إجابة دقيقة في الوضع غير المتصل. جرّب الرجوع للخط الزمني أو المراجع.";
}

export default function App() {
  const [overview, setOverview] = useState(localOverview);
  const [timeline, setTimeline] = useState(localTimeline);
  const [teachings, setTeachings] = useState(localTeachings);
  const [resources, setResources] = useState(localResources);
  const [family, setFamily] = useState(localFamily);
  const [battles, setBattles] = useState(localBattles);
  const [attributes, setAttributes] = useState(localAttributes);
  const [quiz1, setQuiz1] = useState(localQuiz1);
  const [quiz2, setQuiz2] = useState(localQuiz2);
  const [faqs, setFaqs] = useState(localFaqs);
  const [askQuestion, setAskQuestion] = useState("");
  const [askAnswer, setAskAnswer] = useState("");
  const [askLoading, setAskLoading] = useState(false);
  const [askError, setAskError] = useState("");
  const [apiReady, setApiReady] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const [o, t, h, r] = await Promise.all([
          fetch(`${API_BASE}/overview`).then((res) => res.json()),
          fetch(`${API_BASE}/timeline`).then((res) => res.json()),
          fetch(`${API_BASE}/teachings`).then((res) => res.json()),
          fetch(`${API_BASE}/resources`).then((res) => res.json()),
        ]);
        setOverview(o);
        setTimeline(t.items || t);
        setTeachings(h.items || h);
        setResources(r.items || r);
        const [f, b, a, q, fq] = await Promise.all([
          fetch(`${API_BASE}/family`).then((res) => res.json()),
          fetch(`${API_BASE}/battles`).then((res) => res.json()),
          fetch(`${API_BASE}/attributes`).then((res) => res.json()),
          fetch(`${API_BASE}/quiz`).then((res) => res.json()),
          fetch(`${API_BASE}/faq`).then((res) => res.json()),
        ]);
        setFamily(f);
        setBattles(b.items || b);
        setAttributes(a.items || a);
        setQuiz1(q.part1 || localQuiz1);
        setQuiz2(q.part2 || localQuiz2);
        setFaqs(fq.items || fq);
        setApiReady(true);
      } catch (err) {
        console.warn("تعذر الوصول إلى الواجهة، سيتم استخدام المحتوى المحلي.");
      }
    };
    load();
  }, []);

  return (
    <div className="min-h-screen pb-24">
      <header className="sticky top-0 z-40 backdrop-blur-md bg-dusk/80 border-b border-white/5">
        <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold to-oasis flex items-center justify-center text-dusk font-bold shadow-lg">
              ﷺ
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-gold">
                السيرة
              </p>
              <p className="font-display font-semibold text-lg">
                رحلة النبي محمد ﷺ
              </p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm">
            <a href="#overview" className="hover:text-gold transition">
              نظرة عامة
            </a>
            <a href="#timeline" className="hover:text-gold transition">
              الخط الزمني
            </a>
            <a href="#teachings" className="hover:text-gold transition">
              التعاليم
            </a>
            <a href="#resources" className="hover:text-gold transition">
              المراجع
            </a>
            <a href="#family" className="hover:text-gold transition">
              الأسرة
            </a>
            <a href="#battles" className="hover:text-gold transition">
              الغزوات
            </a>
            <a href="#attributes" className="hover:text-gold transition">
              الشمائل
            </a>
            <a href="#quiz" className="hover:text-gold transition">
              أسئلة
            </a>
            <a href="#ask" className="hover:text-gold transition">
              اسأل
            </a>
          </div>
          <div className="text-xs text-gold">
            {apiReady ? "واجهة برمجية متاحة" : "بيانات محلية"}
          </div>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6 mt-8 space-y-14">
        <motion.section
          id="overview"
          className="section-shell"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeIn}
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
            <div className="flex-1 space-y-4">
              <p className="text-gold uppercase text-xs tracking-[0.3em]">
                الرحمة
              </p>
              <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight">
                النبي محمد ﷺ
              </h1>
              <p className="text-base leading-relaxed text-sand/80">
                {overview.lead}
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {overview.highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-white/5 border border-white/10"
                  >
                    <p className="text-sm text-sand/90">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="w-full md:w-80">
              <div className="glass-panel rounded-3xl p-6 shadow-glow border border-white/5">
                <p className="text-sm text-gold font-semibold mb-2">
                  تذكير قرآني
                </p>
                <p className="text-lg leading-relaxed text-sand/90">
                  ﴿وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ﴾ (القلم: 4)
                </p>
                <div className="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full w-10/12 bg-gradient-to-r from-gold to-oasis"></div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section
          id="timeline"
          className="section-shell space-y-6"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={fadeIn}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gold uppercase text-xs tracking-[0.3em]">
                محطات
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-semibold">
                الخط الزمني للسيرة
              </h2>
            </div>
            <span className="text-xs text-sand/60">خطوات موثوقة وقلب ثابت</span>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {timeline.map((item, idx) => (
              <motion.div
                key={item.year + item.title}
                className="p-5 rounded-2xl bg-white/5 border border-white/10 relative overflow-hidden"
                custom={idx * 0.12}
                variants={fadeIn}
              >
                <div className="absolute inset-0 opacity-10 bg-gradient-to-br from-oasis to-gold" />
                <div className="relative flex items-start justify-between">
                  <div>
                    <p className="text-gold text-xs uppercase tracking-wide">
                      {item.place}
                    </p>
                    <h3 className="font-display text-xl font-semibold">
                      {item.title}
                    </h3>
                    <p className="text-sm text-sand/80 mt-2 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-dusk border border-white/10 text-xs font-semibold">
                    {item.year}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="teachings"
          className="section-shell space-y-6"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={fadeIn}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gold uppercase text-xs tracking-[0.3em]">
                هداية
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-semibold">
                تعاليم جوهرية
              </h2>
            </div>
            <span className="text-xs text-sand/60">تأمل وطبّق</span>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {teachings.map((item, idx) => (
              <motion.div
                key={item.title}
                className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3"
                custom={idx * 0.1}
                variants={fadeIn}
              >
                <h3 className="font-display text-lg font-semibold text-gold">
                  {item.title}
                </h3>
                <p className="text-sm text-sand/80 leading-relaxed">
                  {item.ayah}
                </p>
                <p className="text-sm text-sand/90 font-semibold">
                  طبّقها: {item.action}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="resources"
          className="section-shell space-y-6"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={fadeIn}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gold uppercase text-xs tracking-[0.3em]">
                تابع التعلم
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-semibold">
                مراجع
              </h2>
            </div>
            <span className="text-xs text-sand/60">اطلب العلم بأدب</span>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {resources.map((item, idx) => (
              <motion.a
                href={item.link}
                target="_blank"
                rel="noreferrer"
                key={item.title}
                className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3 hover:border-gold transition"
                custom={idx * 0.08}
                variants={fadeIn}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold">
                    {item.title}
                  </h3>
                  <span className="text-xs px-2 py-1 rounded-full bg-gold/20 text-gold font-semibold">
                    {item.type}
                  </span>
                </div>
                <p className="text-sm text-sand/80 leading-relaxed">
                  {item.description}
                </p>
                <span className="text-xs text-gold">فتح المصدر ↗</span>
              </motion.a>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="family"
          className="section-shell space-y-6"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={fadeIn}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gold uppercase text-xs tracking-[0.3em]">
                بيت النبي
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-semibold">
                الأسرة الشريفة
              </h2>
            </div>
            <span className="text-xs text-sand/60">اقتدِ برفقه ورحمته</span>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3">
              <h3 className="font-display text-lg font-semibold text-gold">
                الزوجات
              </h3>
              <ul className="text-sm text-sand/80 space-y-1 list-disc list-inside">
                {family.wives.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </div>
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3">
              <h3 className="font-display text-lg font-semibold text-gold">
                الأبناء
              </h3>
              <ul className="text-sm text-sand/80 space-y-1 list-disc list-inside">
                {family.sons.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <p className="text-xs text-sand/60">توفوا في حياته ﷺ.</p>
            </div>
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3">
              <h3 className="font-display text-lg font-semibold text-gold">
                البنات
              </h3>
              <ul className="text-sm text-sand/80 space-y-1 list-disc list-inside">
                {family.daughters.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          </div>
        </motion.section>

        <motion.section
          id="battles"
          className="section-shell space-y-6"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={fadeIn}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gold uppercase text-xs tracking-[0.3em]">
                غزوات
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-semibold">
                مفاصل في السيرة
              </h2>
            </div>
            <span className="text-xs text-sand/60">نصر من الله وثبات</span>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {battles.map((b, idx) => (
              <motion.div
                key={b.name}
                className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2"
                custom={idx * 0.08}
                variants={fadeIn}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold">
                    {b.name}
                  </h3>
                  <span className="text-xs px-2 py-1 rounded-full bg-gold/20 text-gold font-semibold">
                    {b.year}
                  </span>
                </div>
                <p className="text-sm text-sand/80 leading-relaxed">{b.note}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="attributes"
          className="section-shell space-y-6"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={fadeIn}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gold uppercase text-xs tracking-[0.3em]">
                شمائل
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-semibold">
                صفات نبوية
              </h2>
            </div>
            <span className="text-xs text-sand/60">تخلّق بأخلاقه</span>
          </div>
          <div className="grid md:grid-cols-4 gap-4">
            {attributes.map((att, idx) => (
              <motion.div
                key={att.title}
                className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2"
                custom={idx * 0.08}
                variants={fadeIn}
              >
                <h3 className="font-display text-lg font-semibold text-gold">
                  {att.title}
                </h3>
                <p className="text-sm text-sand/80 leading-relaxed">
                  {att.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="quiz"
          className="section-shell space-y-6"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={fadeIn}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gold uppercase text-xs tracking-[0.3em]">
                اختبر معرفتك
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-semibold">
                أسئلة سريعة
              </h2>
            </div>
            <span className="text-xs text-sand/60">تدرب على التذكر</span>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {[quiz1, quiz2].map((q, idx) => (
              <motion.div
                key={q.question}
                className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3"
                custom={idx * 0.08}
                variants={fadeIn}
              >
                <p className="text-xs text-sand/60">سؤال {idx + 1}</p>
                <h3 className="font-display text-lg font-semibold">
                  {q.question}
                </h3>
                <p className="text-sm text-sand/70">تلميح: {q.hint}</p>
                <div className="text-sm font-semibold text-gold">
                  الإجابة: {q.answer}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="ask"
          className="section-shell space-y-6"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={fadeIn}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gold uppercase text-xs tracking-[0.3em]">
                تفاعل
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-semibold">
                اسأل وتلقَّ إجابة
              </h2>
            </div>
            <span className="text-xs text-sand/60">
              يعتمد على المعرفة المضمّنة
            </span>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-4">
              <label className="text-sm text-sand/70">
                اكتب سؤالك عن السيرة أو الشمائل:
              </label>
              <textarea
                className="w-full p-3 rounded-2xl bg-dusk border border-white/10 text-sm text-sand/90 focus:border-gold outline-none"
                rows={4}
                value={askQuestion}
                onChange={(e) => setAskQuestion(e.target.value)}
                placeholder="مثال: ما معنى خطبة الوداع؟"
              />
              <div className="flex items-center gap-3">
                <button
                  onClick={async () => {
                    if (!askQuestion.trim()) {
                      setAskError("اكتب سؤالاً أولًا.");
                      return;
                    }
                    setAskError("");
                    setAskLoading(true);
                    setAskAnswer("");
                    try {
                      const controller = new AbortController();
                      const timer = setTimeout(() => controller.abort(), 8000);
                      const res = await fetch(`${API_BASE}/ask`, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ question: askQuestion }),
                        signal: controller.signal,
                      });
                      clearTimeout(timer);
                      if (!res.ok) throw new Error("api");
                      const data = await res.json();
                      setAskAnswer(data.answer);
                    } catch (e) {
                      // Offline fallback using local FAQ and known data
                      const offline = getOfflineAnswer(askQuestion, {
                        faqs,
                        battles,
                        attributes,
                        family,
                      });
                      setAskAnswer(offline);
                      setAskError(
                        "تم استخدام الرد المحلي لعدم توفر الخادم أو بطء الاستجابة."
                      );
                    } finally {
                      setAskLoading(false);
                    }
                  }}
                  className="px-5 py-2 rounded-full bg-gradient-to-r from-gold to-oasis text-dusk font-semibold shadow-lg hover:shadow-xl transition disabled:opacity-60"
                  disabled={askLoading}
                >
                  {askLoading ? "...جارٍ البحث" : "أرسل السؤال"}
                </button>
                {askError && (
                  <span className="text-xs text-gold">{askError}</span>
                )}
              </div>
            </div>
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3 min-h-[180px]">
              <p className="text-xs text-sand/60">الإجابة</p>
              <div className="text-sm text-sand/90 leading-relaxed">
                {askAnswer || "ستظهر الإجابة هنا بعد إرسال السؤال."}
              </div>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {faqs.slice(0, 3).map((f, idx) => (
              <motion.div
                key={f.q}
                className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2"
                custom={idx * 0.08}
                variants={fadeIn}
              >
                <p className="text-xs text-sand/60">شائع</p>
                <h3 className="font-display text-md font-semibold">{f.q}</h3>
                <p className="text-sm text-sand/80 leading-relaxed">{f.a}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          className="section-shell flex flex-col md:flex-row items-center justify-between gap-6"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeIn}
        >
          <div>
            <p className="text-gold uppercase text-xs tracking-[0.3em]">تأمل</p>
            <h3 className="font-display text-2xl font-semibold mb-2">
              أرسل الصلاة والسلام
            </h3>
            <p className="text-sm text-sand/80 leading-relaxed max-w-xl">
              خصص لحظات هادئة للإكثار من الصلاة والسلام على النبي ﷺ وتجديد العزم
              على الاقتداء برحمته وعدله.
            </p>
          </div>
          <a
            href="https://www.youtube.com/watch?v=6_gYJhJkKKk"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 rounded-full bg-gradient-to-r from-gold to-oasis text-dusk font-semibold shadow-lg hover:shadow-xl transition"
          >
            استمع إلى صيغة صلاة
          </a>
        </motion.section>
      </main>
    </div>
  );
}
