function App() {
  return (
    <div className="min-h-screen bg-stone-50 text-slate-900 antialiased">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-emerald-800 via-green-700 to-stone-800 text-white">
        {/* soft decorative shapes */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-24 -left-16 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />
          <div className="absolute -bottom-28 -right-10 h-80 w-80 rounded-full bg-stone-300/20 blur-3xl" />
        </div>
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24 md:py-28">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-300" />
              New cohort — Limited seats
            </span>
            <span className="inline-flex items-center rounded-full bg-emerald-400/20 px-2.5 py-1 text-xs font-semibold text-emerald-50 ring-1 ring-inset ring-emerald-300/40">
              Only 50 students
            </span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Unlock Your Future with AI!
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/90 sm:text-lg">
            Be one of 50 students selected for a hands-on AI learning program
            that integrates AI into your current education and builds
            future‑ready skills.
          </p>

          <div className="mt-8 flex flex-col items-stretch gap-3 sm:mt-10 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#apply"
              className="inline-flex w-full items-center justify-center rounded-lg bg-white px-5 py-3 text-sm font-semibold text-emerald-800 shadow-sm transition hover:bg-emerald-50 hover:shadow md:text-base sm:w-auto"
            >
              Apply Now
            </a>
            <a
              href="#about"
              className="inline-flex w-full items-center justify-center rounded-lg border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20 md:text-base sm:w-auto"
            >
              Learn more
            </a>
          </div>
        </div>
        {/* angled edge */}
        <div className="h-10 w-full bg-gradient-to-t from-stone-50 to-transparent" />
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl px-6 py-10 sm:py-14">
        <div className="grid items-start gap-8 md:grid-cols-3">
          <div className="md:col-span-1">
            <h2 className="text-2xl font-bold text-emerald-800">
              What’s This About?
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              We’re selecting 50 motivated students to join a unique program
              that blends fundamentals with real-world practice.
            </p>
          </div>
          <div className="md:col-span-2">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-emerald-200/70 bg-white p-5 shadow-sm sm:p-6">
                <div className="text-emerald-700">🚀</div>
                <h3 className="mt-3 text-lg font-semibold">
                  Hands-on, future‑ready
                </h3>
                <p className="mt-2 text-slate-600">
                  Integrate AI into your studies with guided sprints, projects
                  and tool practice.
                </p>
              </div>
              <div className="rounded-2xl border border-stone-200/70 bg-white p-5 shadow-sm sm:p-6">
                <div className="text-stone-700">🎯</div>
                <h3 className="mt-3 text-lg font-semibold">
                  Built for motivated learners
                </h3>
                <p className="mt-2 text-slate-600">
                  Focused seats keep mentorship personal and outcomes strong.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What You'll Learn */}
      <section className="relative mx-auto max-w-6xl px-6 py-10 sm:py-14">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.12),transparent_60%)]" />
        <h2 className="text-2xl font-bold text-emerald-800">
          What You’ll Learn
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-emerald-200/70 bg-white p-5 shadow-sm sm:p-6">
            <h3 className="text-base font-semibold text-slate-800">
              Foundations of AI & Machine Learning
            </h3>
            <ul className="mt-3 space-y-2 text-slate-700">
              <li className="flex items-start gap-2">
                <span>✅</span>
                <span>Core concepts, terminology, and responsible AI</span>
              </li>
              <li className="flex items-start gap-2">
                <span>✅</span>
                <span>How models are built, trained, and evaluated</span>
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border border-emerald-200/70 bg-white p-5 shadow-sm sm:p-6">
            <h3 className="text-base font-semibold text-slate-800">
              Creating with Generative AI
            </h3>
            <ul className="mt-3 space-y-2 text-slate-700">
              <li className="flex items-start gap-2">
                <span>✅</span>
                <span>Text, image, audio and video generation</span>
              </li>
              <li className="flex items-start gap-2">
                <span>✅</span>
                <span>Prompting, iteration and storytelling</span>
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border border-emerald-200/70 bg-white p-5 shadow-sm sm:p-6">
            <h3 className="text-base font-semibold text-slate-800">
              Real‑world Tools & Workflows
            </h3>
            <ul className="mt-3 space-y-2 text-slate-700">
              <li className="flex items-start gap-2">
                <span>✅</span>
                <span>Tooling used by teams and creators</span>
              </li>
              <li className="flex items-start gap-2">
                <span>✅</span>
                <span>Build a portfolio with guided mini‑projects</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Hands-On Training */}
      <section className="mx-auto max-w-6xl px-6 py-10 sm:py-14">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-emerald-200/70 bg-white p-5 shadow-sm sm:p-6">
            <h3 className="text-xl font-bold text-slate-900">
              Hands-On Training
            </h3>
            <p className="mt-2 text-slate-700">
              Work on real projects, collaborate with peers, and gain practical
              experience to build your confidence and skills.
            </p>
          </div>
          <div className="rounded-2xl border border-stone-200/70 bg-white p-5 shadow-sm sm:p-6">
            <h3 className="text-xl font-bold text-slate-900">Get Certified</h3>
            <p className="mt-2 text-slate-700">
              All selected students receive an official Certificate of
              Completion after the training.
            </p>
          </div>
        </div>
      </section>

      {/* Why Fill the Form */}
      <section className="relative mx-auto max-w-6xl px-6 py-10 sm:py-14">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom_left,rgba(120,53,15,0.08),transparent_60%)]" />
        <div className="rounded-2xl border border-emerald-200/70 bg-white p-6 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900">
            Why Fill the Form?
          </h3>
          <p className="mt-2 max-w-3xl text-slate-700">
            This form is an assessment of your current skills and interests. It
            helps us understand how we can support your growth through this
            program.
          </p>
        </div>
      </section>

      {/* Apply CTA */}
      <section
        id="apply"
        className="relative mx-auto max-w-6xl px-6 pb-16 pt-4 sm:pb-24"
      >
        <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-800 via-green-700 to-stone-800 p-1 shadow-lg">
          <div className="rounded-2xl bg-white/90 p-6 sm:p-8">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center sm:gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800 sm:text-sm">
                  Apply Now – Limited Seats
                </p>
                <h4 className="mt-1 text-xl font-extrabold text-slate-900 sm:text-2xl">
                  Only 50 Students Selected
                </h4>
                <p className="mt-2 max-w-2xl text-slate-700">
                  Let’s shape your future with AI.
                </p>
              </div>
              <a
                href="https://gurukul-assessment.netlify.app"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center rounded-lg bg-emerald-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 sm:w-auto"
              >
                Fill Assessment Form
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-stone-200/70 bg-white/80 py-6 text-center text-sm text-slate-600">
        <p>©{new Date().getFullYear()} Gurukul</p>
      </footer>
    </div>
  );
}

export default App;
