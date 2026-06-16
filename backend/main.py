from typing import Optional

import httpx
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="Prophet Life API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

OVERVIEW = {
    "title": "رحمة للعالمين",
    "lead": "رحلة هادئة ومقصودة عبر سيرة النبي محمد ﷺ، تبرز لحظات الرحمة والصبر والثبات على الحق، وتوضح كيف قاد بالعدل والتواضع.",
    "highlights": [
        "وُلد في مكة المكرمة عام 570 ميلاديًا في قبيلة قريش العريقة",
        "بدأ الوحي في غار حراء عند سن الأربعين بأول آيات سورة العلق",
        "أقام مجتمع المدينة على العدل والتكافل بين المهاجرين والأنصار",
        "جسّد الرحمة والتواضع وحسن التوكل على الله تعالى",
    ],
}

TIMELINE = [
    {
        "year": "570",
        "place": "مكة",
        "title": "مولد النبي",
        "detail": "وُلد يتيم الأب، ونشأ في بيت يقدّر الأمانة والصدق، وتكفّلته حليمة السعدية في رضاعته.",
    },
    {
        "year": "610",
        "place": "غار حراء",
        "title": "بداية الوحي",
        "detail": "نزول أول آيات سورة العلق عن طريق جبريل عليه السلام، إيذانًا ببدء الرسالة.",
    },
    {
        "year": "613",
        "place": "مكة",
        "title": "الدعوة الجهرية",
        "detail": "أعلن النبي ﷺ الدعوة إلى التوحيد وتحمل الأذى بصبر وثبات.",
    },
    {
        "year": "622",
        "place": "مكة إلى المدينة",
        "title": "الهجرة",
        "detail": "انتقل مع أصحابه إلى المدينة المنورة، وأسس مجتمعًا قائمًا على العدل والمؤاخاة.",
    },
    {
        "year": "630",
        "place": "مكة",
        "title": "فتح مكة",
        "detail": "دخلها متواضعًا عافياً عمّن أساء، وطهر الكعبة من الأصنام.",
    },
    {
        "year": "632",
        "place": "المدينة",
        "title": "خطبة الوداع",
        "detail": "أوصى بالتمسك بالقرآن والسنة، وأكد على الحقوق والمساواة قبل أن يلقى ربه.",
    },
]

TEACHINGS = [
    {
        "title": "الرحمة والشفقة",
        "ayah": "وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ (الأنبياء: 107)",
        "action": "انشر الرحمة لكل الخلق: الناس، والحيوانات، والبيئة.",
    },
    {
        "title": "التوكل على الله",
        "ayah": "وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ (الطلاق: 3)",
        "action": "خذ بالأسباب بحكمة ثم سلّم النتائج لله بقلب مطمئن.",
    },
    {
        "title": "العدل والاستقامة",
        "ayah": "يَا أَيُّهَا الَّذِينَ آمَنُوا كُونُوا قَوَّامِينَ بِالْقِسْطِ شُهَدَاءَ لِلَّهِ (النساء: 135)",
        "action": "تمسّك بالصدق واحمِ حقوق الناس وكن منصفًا دائمًا.",
    },
]

RESOURCES = [
    {
        "title": "مدخل إلى السيرة",
        "type": "مقال",
        "link": "https://www.al-islam.org",
        "description": "عرض موجز للسيرة النبوية مع إحالات إلى المصادر المبكرة.",
    },
    {
        "title": "آيات قرآنية عن النبي",
        "type": "قرآن",
        "link": "https://quran.com",
        "description": "آيات مختارة تبرز مهمة النبي ﷺ وسماته.",
    },
    {
        "title": "مراجع صحيحة في السيرة",
        "type": "كتاب",
        "link": "https://sunnah.com",
        "description": "أحاديث صحيحة عن المحطات الكبرى في السيرة.",
    },
]

FAMILY = {
    "wives": [
        "خديجة بنت خويلد",
        "سودة بنت زمعة",
        "عائشة بنت أبي بكر",
        "حفصة بنت عمر",
        "زينب بنت خزيمة",
        "أم سلمة",
        "زينب بنت جحش",
        "جويرية بنت الحارث",
        "أم حبيبة",
        "صفية بنت حيي",
        "ميمونة بنت الحارث",
    ],
    "sons": ["القاسم", "عبد الله", "إبراهيم"],
    "daughters": ["زينب", "رقية", "أم كلثوم", "فاطمة"],
}

BATTLES = [
    {"name": "بدر", "year": "2 هـ", "note": "أول معركة فاصلة وانتصار للمسلمين."},
    {"name": "أحد", "year": "3 هـ", "note": "معركة الصبر والثبات بعد الابتلاء."},
    {"name": "الخندق", "year": "5 هـ", "note": "تحصين المدينة بالخندق ودفع الأحزاب."},
    {"name": "خيبر", "year": "7 هـ", "note": "فتح حصون خيبر وتأكيد الوفاء بالعهود."},
    {"name": "حنين", "year": "8 هـ",
        "note": "تذكير بأن النصر من عند الله لا بكثرة العدد."},
    {"name": "تبوك", "year": "9 هـ",
        "note": "خروج في الحرّ وتثبيت الصف الداخلي ضد الإشاعات."},
]

ATTRIBUTES = [
    {"title": "الصدق والأمانة", "detail": "لقّبه قومه قبل البعثة بالصادق الأمين."},
    {"title": "الرحمة", "detail": "سلوكه مع الضعفاء والأيتام والأسرى كان رحيمًا رفيقًا."},
    {"title": "العدل", "detail": "يحكم بالحق ولا يحابي، ويأمر بالقسط ولو على نفسه."},
    {"title": "التواضع", "detail": "يعيش ببساطة ويجلس حيث ينتهي به المجلس."},
]

QUIZ = {
    "part1": {
        "question": "من هي الزوجة الثانية للنبي ﷺ؟",
        "answer": "سودة",
        "hint": "ذكرت بعد خديجة رضي الله عنها.",
    },
    "part2": {
        "question": "أي غزوة حُفِر فيها الخندق حول المدينة؟",
        "answer": "الخندق",
        "hint": "معروفة أيضًا بالأحزاب وكانت خطة دفاعية.",
    },
}

FAQS = [
    {
        "q": "متى وُلد النبي ﷺ وأين؟",
        "a": "وُلد في مكة المكرمة عام الفيل (حوالي 570 م) من بني هاشم من قريش.",
    },
    {
        "q": "ما أول ما نزل من القرآن؟",
        "a": "أول ما نزل خمس آيات من سورة العلق في غار حراء.",
    },
    {
        "q": "ما أهم معاني خطبة الوداع؟",
        "a": "التأكيد على حرمة الدماء والأموال، والمساواة، وحفظ الأمانة، والتمسك بالقرآن والسنة.",
    },
    {
        "q": "ما أبرز صفات النبي الأخلاقية؟",
        "a": "الصدق والأمانة والرحمة والعدل والتواضع؛ لُقِّب قبل البعثة بالصادق الأمين.",
    },
    {
        "q": "كم عدد زوجات النبي ﷺ؟",
        "a": "إحدى عشرة زوجة مذكورات في السيرة، منهن خديجة وعائشة وحفصة وأم سلمة وزينب بنت جحش وغيرهن.",
    },
    {
        "q": "ما الغزوة التي حُفِر فيها الخندق؟",
        "a": "غزوة الخندق (الأحزاب) في السنة الخامسة للهجرة كخطة دفاعية لحماية المدينة.",
    },
    {
        "q": "متى كانت الهجرة إلى المدينة؟",
        "a": "كانت في العام 622 م (السنة 1 هـ)، وشكّلت تحولًا في بناء المجتمع الإسلامي.",
    },
]


class AskRequest(BaseModel):
    question: str
    category: Optional[str] = None


def match_answer(question: str) -> dict:
    q_lower = question.strip().lower()

    stopwords = {"ما", "من", "في", "عن", "هل", "كم",
                 "متى", "أين", "ماهي", "ماهو", "ماهو", "هو"}

    def tokens(txt: str):
        return [w for w in txt.replace("؟", " ").split() if len(w) > 2 and w not in stopwords]

    # keyword helpers
    def contains(text: str):
        return text in q_lower

    if "خندق" in q_lower or "الأحزاب" in q_lower:
        return {
            "answer": "غزوة الخندق (الأحزاب) في السنة الخامسة للهجرة؛ حُفِر فيها خندق حول المدينة لحمايتها.",
            "source": "battles",
            "confidence": 0.9,
        }

    children_keywords = {
        "اولاد", "أولاد", "ابناء", "أبناء", "الأبناء", "الأولاد",
        "أبناء النبي", "اولاد النبي", "أولاد الرسول", "أبناء الرسول",
    }
    if any(kw in q_lower for kw in children_keywords):
        sons = "، ".join(FAMILY["sons"])
        daughters = "، ".join(FAMILY["daughters"])
        return {
            "answer": f"أبناء النبي ﷺ: {sons}. البنات: {daughters}.",
            "source": "family",
            "confidence": 0.82,
        }

    # Battles
    for b in BATTLES:
        if contains(b["name"].lower()) or contains("غزوة"):
            return {"answer": f"{b['name']} ({b['year']}): {b['note']}", "source": "battles", "confidence": 0.62}

    # Family
    for wife in FAMILY["wives"]:
        if contains(wife.split()[0].lower()):
            return {"answer": f"{wife} من زوجات النبي ﷺ المذكورات في السيرة.", "source": "family", "confidence": 0.6}
    for son in FAMILY["sons"]:
        if contains(son.lower()):
            return {"answer": f"{son} من أبناء النبي ﷺ وقد توفي في حياته.", "source": "family", "confidence": 0.55}
    for daughter in FAMILY["daughters"]:
        if contains(daughter.lower()):
            return {"answer": f"{daughter} من بنات النبي ﷺ.", "source": "family", "confidence": 0.55}

    # FAQs direct match with token overlap (at least 2 meaningful tokens)
    q_tokens = tokens(q_lower)
    for faq in FAQS:
        key_tokens = tokens(faq["q"].lower())
        overlap = [t for t in key_tokens if t in q_tokens]
        if len(overlap) >= 2:
            return {"answer": faq["a"], "source": "faq", "confidence": 0.7}

    # Specific: second wife question
    if contains("زوجة") and (contains("ثانية") or contains("الثانية")):
        return {"answer": "الزوجة الثانية للنبي ﷺ هي سودة بنت زمعة.", "source": "family", "confidence": 0.8}

    # Attributes
    for att in ATTRIBUTES:
        if contains(att["title"].split()[0].lower()) or contains("صفة"):
            return {"answer": f"{att['title']}: {att['detail']}", "source": "attributes", "confidence": 0.5}

    # Fallback
    return {
        "answer": "لم أجد إجابة دقيقة، لكن يمكنك مراجعة الخط الزمني والشمائل والمراجع الموثوقة لمزيد من التفاصيل.",
        "source": "fallback",
        "confidence": 0.3,
    }


async def search_duckduckgo(question: str) -> Optional[str]:
    """Call DuckDuckGo Instant Answer API and return brief text if available."""
    params = {
        "q": question,
        "format": "json",
        "no_html": 1,
        "skip_disambig": 1,
    }
    try:
        async with httpx.AsyncClient(timeout=8) as client:
            resp = await client.get("https://api.duckduckgo.com/", params=params)
            resp.raise_for_status()
            data = resp.json()
    except Exception:
        return None

    abstract = (data.get("AbstractText") or "").strip()
    if abstract:
        return abstract

    related = data.get("RelatedTopics") or []
    for item in related:
        if isinstance(item, dict):
            text = (item.get("Text") or "").strip()
            if text:
                return text
    return None


@app.get("/api/health")
def health():
    return {"status": "ok", "message": "واجهة السيرة جاهزة"}


@app.get("/api/overview")
def get_overview():
    return OVERVIEW


@app.get("/api/timeline")
def get_timeline():
    return {"items": TIMELINE}


@app.get("/api/teachings")
def get_teachings():
    return {"items": TEACHINGS}


@app.get("/api/resources")
def get_resources():
    return {"items": RESOURCES}


@app.get("/api/family")
def get_family():
    return FAMILY


@app.get("/api/battles")
def get_battles():
    return {"items": BATTLES}


@app.get("/api/attributes")
def get_attributes():
    return {"items": ATTRIBUTES}


@app.get("/api/quiz")
def get_quiz():
    return QUIZ


@app.get("/api/faq")
def get_faq():
    return {"items": FAQS}


@app.post("/api/ask")
async def ask(req: AskRequest):
    # 1) Try local curated knowledge first for accuracy
    answer = match_answer(req.question)
    if answer and answer.get("source") != "fallback":
        return {
            "question": req.question,
            "category": req.category,
            "answer": answer["answer"],
            "source": answer["source"],
            "confidence": answer["confidence"],
        }

    # 2) If no strong local hit, try DuckDuckGo as a secondary source
    search_answer = await search_duckduckgo(req.question)
    if search_answer:
        return {
            "question": req.question,
            "category": req.category,
            "answer": search_answer,
            "source": "duckduckgo",
            "confidence": 0.6,
        }

    # 3) Final fallback to local template
    return {
        "question": req.question,
        "category": req.category,
        "answer": answer["answer"],
        "source": answer["source"],
        "confidence": answer["confidence"],
    }
