import { useEffect, useState } from 'react'

const translations = {
  en: {
    brand: 'Gurukul',
    nav: {
      about: 'About',
      apply: 'Apply',
    },
    badge: {
      newCohort: 'New cohort — Limited seats',
      only50: 'Only 50 students',
    },
    hero: {
      title: 'Unlock Your Future with AI!',
      desc:
        'Be one of 50 students selected for a hands-on AI learning program that integrates AI into your current education and builds future‑ready skills.',
    },
    cta: {
      apply: 'Apply Now',
      learnMore: 'Learn more',
    },
    about: {
      title: 'What’s This About?',
      desc:
        'We’re selecting 50 motivated students to join a unique program that blends fundamentals with real-world practice.',
      card1Title: 'Hands-on, future‑ready',
      card1Desc:
        'Integrate AI into your studies with guided sprints, projects and tool practice.',
      card2Title: 'Built for motivated learners',
      card2Desc:
        'Focused seats keep mentorship personal and outcomes strong.',
    },
    learn: {
      title: 'What You’ll Learn',
      card1Title: 'Foundations of AI & Machine Learning',
      card1Li1: 'Core concepts, terminology, and responsible AI',
      card1Li2: 'How models are built, trained, and evaluated',
      card2Title: 'Creating with Generative AI',
      card2Li1: 'Text, image, audio and video generation',
      card2Li2: 'Prompting, iteration and storytelling',
      card3Title: 'Real‑world Tools & Workflows',
      card3Li1: 'Tooling used by teams and creators',
      card3Li2: 'Build a portfolio with guided mini‑projects',
    },
    training: {
      title: 'Hands-On Training',
      desc:
        'Work on real projects, collaborate with peers, and gain practical experience to build your confidence and skills.',
    },
    cert: {
      title: 'Get Certified',
      desc:
        'All selected students receive an official Certificate of Completion after the training.',
    },
    why: {
      title: 'Why Fill the Form?',
      desc:
        'This form is an assessment of your current skills and interests. It helps us understand how we can support your growth through this program.',
    },
    applyCta: {
      badge: 'Apply Now – Limited Seats',
      title: 'Only 50 Students Selected',
      desc: 'Let’s shape your future with AI.',
      button: 'Fill Assessment Form',
    },
    footer: {
      brand: 'Gurukul',
    },
  },
  mr: {
    brand: 'गुरुकुल',
    nav: {
      about: 'माहिती',
      apply: 'अर्ज',
    },
    badge: {
      newCohort: 'नवीन बॅच — मर्यादित जागा',
      only50: 'फक्त ५० विद्यार्थी',
    },
    hero: {
      title: 'एआयसोबत तुमचे भविष्य उघडा!',
      desc:
        'तुमच्या शिक्षणात एआयची सांगड घालणाऱ्या आणि भविष्याभिमुख कौशल्ये विकसित करणाऱ्या practically आधारित कार्यक्रमासाठी निवडल्या जाणाऱ्या ५० विद्यार्थ्यांपैकी एक बना.',
    },
    cta: {
      apply: 'आत्ताच अर्ज करा',
      learnMore: 'अधिक जाणून घ्या',
    },
    about: {
      title: 'हा कार्यक्रम कशाबद्दल आहे?',
      desc:
        'मूलभूत संकल्पना आणि प्रत्यक्ष अंमलबजावणी यांची सांगड घालणाऱ्या या अनोख्या कार्यक्रमासाठी आम्ही ५० प्रेरित विद्यार्थ्यांची निवड करीत आहोत.',
      card1Title: 'प्रत्यक्ष अनुभवासह, भविष्य‑सुसज्ज',
      card1Desc:
        'मार्गदर्शित स्प्रिंट्स, प्रोजेक्ट्स आणि टूल प्रॅक्टिसद्वारे तुमच्या अभ्यासात एआयची सांगड घाला.',
      card2Title: 'प्रेरित शिकणाऱ्यांसाठी',
      card2Desc:
        'मर्यादित जागांमुळे मार्गदर्शन वैयक्तिक राहते आणि परिणाम प्रभावी होतात.',
    },
    learn: {
      title: 'तुम्ही काय शिकाल',
      card1Title: 'एआय आणि मशीन लर्निंगची पायाभूत माहिती',
      card1Li1: 'मूलभूत संकल्पना, शब्दावली आणि जबाबदार एआय',
      card1Li2: 'मॉडेल��स कसे बनवले, प्रशिक्षित आणि मूल्यमापन केले जातात',
      card2Title: 'जेनेरेटिव्ह एआयसह सर्जनशीलता',
      card2Li1: 'मजकूर, प्रतिमा, ध्वनी आणि व्हिडिओ निर्मिती',
      card2Li2: 'प्रॉम्प्टिंग, पुनरावृत्ती आणि स्टोरीटेलिंग',
      card3Title: 'प्रत्यक्ष जगातील टूल्स आणि कार्यप्रवाह',
      card3Li1: 'टीम्स आणि क्रिएटर्स वापरत असलेली साधने',
      card3Li2: 'मार्गदर्शित मिनी‑प्रोजेक्ट्सद्वारे पोर्टफोलिओ तयार करा',
    },
    training: {
      title: 'प्रत्यक्ष प्रशिक्षण',
      desc:
        'खऱ्या प्रोजेक्ट्सवर काम करा, सहकाऱ्यांसोबत सहयोग करा आणि कौशल्ये व आत्मविश्वास वाढवण्यासाठी प्रत्यक्ष अनुभव मिळवा.',
    },
    cert: {
      title: 'प्रमाणपत्र मिळवा',
      desc:
        'प्रशिक्षणानंतर निवडलेल्या सर्व विद्यार्थ्यांना अधिकृत पूर्णता प्रमाणपत्र दिले जाईल.',
    },
    why: {
      title: 'फॉर्म का भरावा?',
      desc:
        'हा फॉर्म तुमच्या सध्याच्या कौशल्ये आणि आवडीचे मूल्यमापन आहे. या कार्यक्रमाद्वारे आम्ही तुमच्या प्रगतीस कशी साथ देऊ शकतो हे समजण्यासाठी तो मदत करतो.',
    },
    applyCta: {
      badge: 'आत्ताच अर्ज करा — मर्यादित जागा',
      title: 'फक्त ५० विद्यार्थी निवडले जातील',
      desc: 'चला, एआयसह तुमचे भविष्य घडवूया.',
      button: 'मूल्यमापन फॉर्म भरा',
    },
    footer: {
      brand: 'गुरुकुल',
    },
  },
}

function App() {
  const [lang, setLang] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('lang') || 'en'
    }
    return 'en'
  })

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang
      localStorage.setItem('lang', lang)
    }
  }, [lang])

  const t = (key) => {
    const parts = key.split('.')
    let cur = translations[lang]
    for (const p of parts) {
      if (!cur || typeof cur !== 'object') return key
      cur = cur[p]
    }
    return cur ?? key
  }

  const year = new Date().getFullYear()

  return (
    <div className="min-h-screen bg-stone-50 text-slate-900 antialiased">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-stone-200/60 bg-white/70 backdrop-blur-md shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-6 py-3 sm:gap-6">
          <a href="#" className="text-lg font-extrabold tracking-tight text-orange-700">
            {t('brand')}
          </a>
          <nav className="hidden items-center gap-2 text-sm font-medium text-slate-700 sm:flex">
            <a href="#about" className="rounded-md px-3 py-1.5 transition hover:bg-orange-50 hover:text-orange-700">
              {t('nav.about')}
            </a>
            <a href="#apply" className="rounded-md px-3 py-1.5 transition hover:bg-orange-50 hover:text-orange-700">
              {t('nav.apply')}
            </a>
          </nav>
          <button
            type="button"
            onClick={() => setLang((l) => (l === 'en' ? 'mr' : 'en'))}
            className="inline-flex items-center justify-center rounded-md border border-orange-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-orange-700 shadow-sm ring-1 ring-orange-100 transition hover:bg-orange-50 hover:ring-orange-200"
            aria-label="Toggle language"
            aria-pressed={lang === 'mr'}
          >
            {lang === 'en' ? 'मराठी' : 'English'}
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-orange-50 via-amber-50 to-stone-50 text-slate-900">
        {/* soft decorative shapes */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-32 -left-28 h-96 w-96 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(251,146,60,0.35),transparent_65%)] blur-2xl" />
          <div className="absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.25),transparent_60%)] blur-2xl" />
          <div className="absolute left-1/2 top-1/3 h-60 w-60 -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.25),transparent_60%)] blur-2xl" />
        </div>
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24 md:py-28">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/70 px-3 py-1 text-xs font-medium text-orange-900 backdrop-blur">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-orange-400" />
              {t('badge.newCohort')}
            </span>
            <span className="inline-flex items-center rounded-full bg-orange-100 px-2.5 py-1 text-xs font-semibold text-orange-700 ring-1 ring-inset ring-orange-200">
              {t('badge.only50')}
            </span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            {t('hero.title')}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-700 sm:text-lg">
            {t('hero.desc')}
          </p>

          <div className="mt-8 flex flex-col items-stretch gap-3 sm:mt-10 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#apply"
              className="inline-flex w-full items-center justify-center rounded-lg bg-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-700 md:text-base sm:w-auto"
            >
              {t('cta.apply')}
            </a>
            <a
              href="#about"
              className="inline-flex w-full items-center justify-center rounded-lg border border-orange-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-orange-50 md:text-base sm:w-auto"
            >
              {t('cta.learnMore')}
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl px-6 py-10 sm:py-14">
        <div className="grid items-start gap-8 md:grid-cols-3">
          <div className="md:col-span-1">
            <h2 className="text-2xl font-bold text-orange-700">{t('about.title')}</h2>
            <p className="mt-2 text-sm text-slate-600">{t('about.desc')}</p>
          </div>
          <div className="md:col-span-2">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-orange-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="text-orange-600">🚀</div>
                <h3 className="mt-3 text-lg font-semibold">{t('about.card1Title')}</h3>
                <p className="mt-2 text-slate-600">{t('about.card1Desc')}</p>
              </div>
              <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="text-stone-700">🎯</div>
                <h3 className="mt-3 text-lg font-semibold">{t('about.card2Title')}</h3>
                <p className="mt-2 text-slate-600">{t('about.card2Desc')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What You'll Learn */}
      <section className="relative mx-auto max-w-6xl px-6 py-10 sm:py-14">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(249,115,22,0.12),transparent_60%)]" />
        <h2 className="text-2xl font-bold text-orange-700">{t('learn.title')}</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-orange-200 bg-white p-5 shadow-sm sm:p-6">
            <h3 className="text-base font-semibold text-slate-800">{t('learn.card1Title')}</h3>
            <ul className="mt-3 space-y-2 text-slate-700">
              <li className="flex items-start gap-2">
                <span>✅</span>
                <span>{t('learn.card1Li1')}</span>
              </li>
              <li className="flex items-start gap-2">
                <span>✅</span>
                <span>{t('learn.card1Li2')}</span>
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border border-orange-200 bg-white p-5 shadow-sm sm:p-6">
            <h3 className="text-base font-semibold text-slate-800">{t('learn.card2Title')}</h3>
            <ul className="mt-3 space-y-2 text-slate-700">
              <li className="flex items-start gap-2">
                <span>✅</span>
                <span>{t('learn.card2Li1')}</span>
              </li>
              <li className="flex items-start gap-2">
                <span>✅</span>
                <span>{t('learn.card2Li2')}</span>
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border border-orange-200 bg-white p-5 shadow-sm sm:p-6">
            <h3 className="text-base font-semibold text-slate-800">{t('learn.card3Title')}</h3>
            <ul className="mt-3 space-y-2 text-slate-700">
              <li className="flex items-start gap-2">
                <span>✅</span>
                <span>{t('learn.card3Li1')}</span>
              </li>
              <li className="flex items-start gap-2">
                <span>✅</span>
                <span>{t('learn.card3Li2')}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Hands-On Training */}
      <section className="mx-auto max-w-6xl px-6 py-10 sm:py-14">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-orange-200 bg-white p-5 shadow-sm sm:p-6">
            <h3 className="text-xl font-bold text-slate-900">{t('training.title')}</h3>
            <p className="mt-2 text-slate-700">{t('training.desc')}</p>
          </div>
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
            <h3 className="text-xl font-bold text-slate-900">{t('cert.title')}</h3>
            <p className="mt-2 text-slate-700">{t('cert.desc')}</p>
          </div>
        </div>
      </section>

      {/* Why Fill the Form */}
      <section className="relative mx-auto max-w-6xl px-6 py-10 sm:py-14">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom_left,rgba(234,88,12,0.08),transparent_60%)]" />
        <div className="rounded-2xl border border-orange-200 bg-white p-6 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900">{t('why.title')}</h3>
          <p className="mt-2 max-w-3xl text-slate-700">{t('why.desc')}</p>
        </div>
      </section>

      {/* Apply CTA */}
      <section id="apply" className="relative mx-auto max-w-6xl px-6 pb-16 pt-4 sm:pb-24">
        <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-orange-500 via-orange-400 to-amber-500 p-1 shadow-lg">
          <div className="rounded-2xl bg-white/90 p-6 sm:p-8">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center sm:gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-orange-700 sm:text-sm">
                  {t('applyCta.badge')}
                </p>
                <h4 className="mt-1 text-xl font-extrabold text-slate-900 sm:text-2xl">
                  {t('applyCta.title')}
                </h4>
                <p className="mt-2 max-w-2xl text-slate-700">{t('applyCta.desc')}</p>
              </div>
              <a
                href="https://gurukul-assessment.netlify.app"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center rounded-lg bg-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-700 sm:w-auto"
              >
                {t('applyCta.button')}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-stone-200/70 bg-white/80 py-6 text-center text-sm text-slate-600">
        <p>
          ©{year} {t('footer.brand')}
        </p>
      </footer>
    </div>
  )
}

export default App
