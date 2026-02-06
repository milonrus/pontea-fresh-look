import { ContactStrip, ConversionActions } from '../components/SharedBlocks';
import { brand, contact, examFacts, metrics, pricing, processSteps, testimonials } from '../content';

const accentFrames = ['border-[#AFC2FF] bg-[#EEF3FF]', 'border-[#C7EBDD] bg-[#EFF9F4]', 'border-[#F7D9B8] bg-[#FFF5EA]'];
const subjectAccents = ['bg-[#EAF0FF]', 'bg-[#ECF8F2]', 'bg-[#FFF2E8]', 'bg-[#EEF3FF]', 'bg-[#FDF7E9]'];
const tierBenefits: Record<string, string[]> = {
  'Study Guide': ['Curriculum roadmap by week', 'Practice pack with answer logic', 'Study method handbook'],
  'Full Course': ['Live strategy sessions + replays', 'Personal feedback and score reviews', 'Timed mock exam simulations'],
  VIP: ['Priority mentor support', 'Intensive weakness-repair sessions', 'High-frequency progress check-ins'],
};
const tierOutcome: Record<string, string> = {
  'Study Guide': 'Best for disciplined self-starters who want structure.',
  'Full Course': 'Best for students who want full support and faster score growth.',
  VIP: 'Best for high-pressure timelines and maximum accountability.',
};
const comparisonRows = [
  {
    feature: 'Personalized weekly roadmap',
    values: { 'Study Guide': 'Included', 'Full Course': 'Included', VIP: 'Included' },
  },
  {
    feature: 'Tutor feedback on progress',
    values: { 'Study Guide': 'Not included', 'Full Course': 'Weekly', VIP: 'Priority + extra reviews' },
  },
  {
    feature: 'Mock simulations',
    values: { 'Study Guide': '2 full mocks', 'Full Course': '6 full mocks', VIP: '10 full mocks + debrief' },
  },
  {
    feature: '1:1 strategy sessions',
    values: { 'Study Guide': 'Not included', 'Full Course': '2 sessions', VIP: '5 sessions' },
  },
  {
    feature: 'Support response time',
    values: { 'Study Guide': '48h', 'Full Course': '24h', VIP: 'Same day' },
  },
];

const getInstallmentText = (price: string) => {
  const amount = Number(price.replace(/[^\d]/g, ''));
  if (!amount) return null;
  return `or about €${Math.round(amount / 4)}/month for 4 months`;
};

export function Design1() {
  return (
    <main className="font-body-1 relative overflow-hidden bg-[linear-gradient(140deg,#f8fbff_0%,#f6f8fe_45%,#fff8f2_100%)] text-slate-900">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(0,40,140,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,40,140,0.08)_1px,transparent_1px)] bg-[size:44px_44px]" />
      <div className="pointer-events-none absolute left-[-8rem] top-20 -z-10 h-72 w-72 rounded-full bg-[#00288C]/10 blur-3xl" />
      <div className="pointer-events-none absolute right-[-7rem] top-[32rem] -z-10 h-72 w-72 rounded-full bg-[#f8a463]/20 blur-3xl" />
      <div className="mx-auto max-w-6xl px-6 pb-20 pt-8">
        <header className="mb-14 flex items-center justify-between border-b border-slate-300 pb-5">
          <p className="font-display-1 text-2xl tracking-tight" style={{ color: brand }}>
            Pontea School
          </p>
          <p className="rounded-full border border-[#b8c7f4] bg-[#eaf0ff] px-4 py-2 text-xs uppercase tracking-[0.2em] text-[#2f4999]">
            Open Enrollment 2025/2026
          </p>
        </header>

        <section className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="animate-rise">
            <p className="mb-3 text-xs uppercase tracking-[0.24em] text-slate-600">
              Online preparation for architecture admission exams
            </p>
            <h1 className="font-display-1 max-w-3xl text-5xl leading-[0.95] sm:text-6xl">
              Build your admission strategy for <span style={{ color: brand }}>ARCHED</span> and{' '}
              <span style={{ color: brand }}>TIL-A</span>.
            </h1>
            <p className="mt-7 max-w-2xl text-lg text-slate-700">
              Pontea prepares students from any starting level with a full-curriculum method designed to convert effort
              into acceptance letters.
            </p>
            <ConversionActions
              className="mt-8"
              primaryClass="bg-[#00288C] text-white shadow-xl shadow-[#00288C]/35"
              secondaryClass="border border-[#00288C] text-[#00288C] bg-white"
            />
          </div>

          <aside className="animate-rise-delayed rounded-3xl border border-slate-300 bg-white/95 p-6 shadow-xl shadow-slate-200">
            <p className="font-display-1 text-xl">Outcomes that earn trust</p>
            <div className="mt-6 space-y-4">
              {metrics.map((item, index) => (
                <div key={item.label} className={`rounded-2xl border px-4 py-3 ${accentFrames[index % accentFrames.length]}`}>
                  <p className="font-display-1 text-3xl text-[#00288C]">{item.value}</p>
                  <p className="text-sm text-slate-600">{item.label}</p>
                </div>
              ))}
            </div>
          </aside>
        </section>

        <section className="mt-16 rounded-3xl border border-slate-300 bg-white/95 p-7">
          <h2 className="font-display-1 text-3xl">Exam Architecture Snapshot</h2>
          <p className="mt-2 max-w-2xl text-slate-600">
            {examFacts.questions} in {examFacts.duration}. Your score depends on five connected disciplines.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {examFacts.subjects.map((subject, index) => (
              <div
                key={subject}
                className={`rounded-2xl px-4 py-3 text-center text-sm font-semibold text-[#1f2a47] ${subjectAccents[index % subjectAccents.length]}`}
              >
                {subject}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="font-display-1 text-3xl">Your path from uncertainty to admission</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {processSteps.map((step, index) => (
              <article key={step.title} className="rounded-3xl border border-slate-300 bg-white/95 p-6">
                <p className="font-display-1 text-sm uppercase tracking-[0.22em] text-[#00288C]">Step {index + 1}</p>
                <div className={`mt-2 h-1.5 w-12 rounded-full ${['bg-[#8EA8F5]', 'bg-[#8ECFB5]', 'bg-[#F7B07A]', 'bg-[#D0B277]'][index % 4]}`} />
                <h3 className="mt-3 font-display-1 text-2xl">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="font-display-1 text-3xl">Students who made it</h2>
          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            {testimonials.map((item, index) => (
              <figure
                key={item.name}
                className={`rounded-3xl border p-6 ${['border-[#bcd0ff] bg-[#f2f6ff]', 'border-[#c8eadf] bg-[#f1fbf6]', 'border-[#f2d8bf] bg-[#fff7ef]'][index % 3]}`}
              >
                <blockquote className="text-sm leading-relaxed text-slate-700">“{item.quote}”</blockquote>
                <figcaption className="mt-4 text-xs uppercase tracking-[0.16em] text-[#00288C]">
                  {item.name} · {item.result}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-3xl bg-[linear-gradient(130deg,#00288c_0%,#2146b6_68%,#00288c_100%)] p-7 text-white">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="inline-flex rounded-full border border-blue-200/70 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.18em] text-blue-100">
                Pricing Version 1
              </p>
              <h2 className="font-display-1 mt-3 text-3xl">Card spotlight with strongest value emphasis</h2>
              <p className="mt-2 max-w-2xl text-sm text-blue-100">
                A direct card layout with clear monthly framing, benefits, and single-click plan selection.
              </p>
            </div>
            <p className="rounded-2xl border border-blue-200/70 bg-white/10 px-4 py-3 text-sm text-blue-50">
              Limited monthly coaching capacity
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {pricing.map((tier) => (
              <article
                key={tier.name}
                className={`rounded-2xl border p-5 ${
                  tier.recommended
                    ? 'border-white bg-white text-[#00288C] shadow-xl shadow-[#001f6f]/35'
                    : 'border-blue-200 bg-[#173da8]'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm uppercase tracking-[0.2em]">{tier.name}</p>
                  {tier.recommended ? (
                    <p className="rounded-full bg-[#00288C] px-3 py-1 text-xs uppercase tracking-[0.16em] text-white">
                      Best Value
                    </p>
                  ) : null}
                </div>
                <p className="font-display-1 mt-3 text-4xl">{tier.price}</p>
                {getInstallmentText(tier.price) ? (
                  <p className={`mt-1 text-xs ${tier.recommended ? 'text-[#2f4da8]' : 'text-blue-200'}`}>
                    {getInstallmentText(tier.price)}
                  </p>
                ) : null}
                <p className={`mt-3 text-sm ${tier.recommended ? 'text-[#1f3a88]' : 'text-blue-100'}`}>{tier.note}</p>
                <ul className={`mt-4 space-y-2 text-sm ${tier.recommended ? 'text-[#22448f]' : 'text-blue-100'}`}>
                  {(tierBenefits[tier.name] ?? []).map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2">
                      <span className={`${tier.recommended ? 'text-[#00288C]' : 'text-blue-200'}`}>•</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={`mailto:${contact.email}?subject=${encodeURIComponent(`Enrollment request - ${tier.name}`)}`}
                  className={`mt-5 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5 ${
                    tier.recommended
                      ? 'bg-[#00288C] text-white shadow-lg shadow-[#00288C]/25'
                      : 'border border-blue-100 bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  Choose {tier.name}
                </a>
                <p className={`mt-2 text-center text-xs ${tier.recommended ? 'text-[#3556a8]' : 'text-blue-200'}`}>
                  Response within 24 hours
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-3xl border border-[#c7d5fb] bg-white/95 p-7">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="inline-flex rounded-full border border-[#c7d5fb] bg-[#edf2ff] px-3 py-1 text-xs uppercase tracking-[0.18em] text-[#2f4999]">
                Pricing Version 2
              </p>
              <h2 className="font-display-1 mt-3 text-3xl text-[#10245d]">Comparison matrix for fast decision-making</h2>
            </div>
            <a
              href={`mailto:${contact.email}?subject=${encodeURIComponent('Enrollment consultation request')}`}
              className="inline-flex items-center justify-center rounded-full bg-[#00288C] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
            >
              Need help choosing?
            </a>
          </div>
          <div className="overflow-x-auto">
            <div className="min-w-[860px]">
              <div className="grid grid-cols-[1.3fr_repeat(3,minmax(0,1fr))] border-b border-[#d8e2ff]">
                <p className="p-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">What you get</p>
                {pricing.map((tier) => (
                  <div
                    key={`head-${tier.name}`}
                    className={`p-4 ${tier.recommended ? 'bg-[#edf2ff]' : 'bg-[#f8faff]'}`}
                  >
                    <p className="text-xs uppercase tracking-[0.16em] text-slate-500">{tier.name}</p>
                    <p className="font-display-1 mt-1 text-3xl text-[#00288C]">{tier.price}</p>
                    {tier.recommended ? (
                      <p className="mt-2 inline-flex rounded-full bg-[#00288C] px-2 py-1 text-[10px] uppercase tracking-[0.14em] text-white">
                        Most chosen
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
              {comparisonRows.map((row, rowIndex) => (
                <div
                  key={row.feature}
                  className={`grid grid-cols-[1.3fr_repeat(3,minmax(0,1fr))] ${
                    rowIndex % 2 === 0 ? 'bg-white' : 'bg-[#f7f9ff]'
                  }`}
                >
                  <p className="border-b border-[#e2e9ff] p-4 text-sm text-slate-700">{row.feature}</p>
                  {pricing.map((tier) => (
                    <p
                      key={`${row.feature}-${tier.name}`}
                      className={`border-b border-[#e2e9ff] p-4 text-sm ${
                        row.values[tier.name as keyof typeof row.values].toLowerCase().includes('not')
                          ? 'text-slate-500'
                          : 'font-medium text-[#163071]'
                      }`}
                    >
                      {row.values[tier.name as keyof typeof row.values]}
                    </p>
                  ))}
                </div>
              ))}
              <div className="grid grid-cols-[1.3fr_repeat(3,minmax(0,1fr))] gap-0 pt-2">
                <p className="p-4 text-xs uppercase tracking-[0.14em] text-slate-500">Installments</p>
                {pricing.map((tier) => (
                  <p key={`installment-${tier.name}`} className="p-4 text-sm text-[#2b468f]">
                    {getInstallmentText(tier.price)}
                  </p>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {pricing.map((tier) => (
              <a
                key={`matrix-cta-${tier.name}`}
                href={`mailto:${contact.email}?subject=${encodeURIComponent(`Enrollment request - ${tier.name}`)}`}
                className={`inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5 ${
                  tier.recommended
                    ? 'bg-[#00288C] text-white shadow-lg shadow-[#00288C]/25'
                    : 'border border-[#b7c8f9] bg-[#f2f6ff] text-[#00288C]'
                }`}
              >
                Start {tier.name}
              </a>
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-3xl border border-[#c7d5fb] bg-[linear-gradient(170deg,#ffffff_0%,#f2f6ff_80%)] p-7">
          <div className="mb-6">
            <p className="inline-flex rounded-full border border-[#c7d5fb] bg-white px-3 py-1 text-xs uppercase tracking-[0.18em] text-[#2f4999]">
              Pricing Version 3
            </p>
            <h2 className="font-display-1 mt-3 text-3xl text-[#10245d]">Commitment ladder with outcome-first framing</h2>
            <p className="mt-2 max-w-3xl text-sm text-slate-600">
              This version leads with expected outcome, then converts with a low-friction start: free diagnostic before any
              payment.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {pricing.map((tier, index) => (
              <article
                key={`ladder-${tier.name}`}
                className={`rounded-2xl border p-5 ${
                  tier.recommended
                    ? 'border-[#00288C] bg-[#00288C] text-white shadow-xl shadow-[#00288C]/25'
                    : 'border-[#cfe0ff] bg-white'
                }`}
              >
                <p className={`text-xs uppercase tracking-[0.18em] ${tier.recommended ? 'text-blue-100' : 'text-[#4464b8]'}`}>
                  Option {index + 1}
                </p>
                <h3 className={`font-display-1 mt-2 text-2xl ${tier.recommended ? 'text-white' : 'text-[#10245d]'}`}>
                  {tier.name}
                </h3>
                <p className={`mt-2 text-sm ${tier.recommended ? 'text-blue-100' : 'text-slate-600'}`}>{tierOutcome[tier.name]}</p>
                <div className={`mt-4 rounded-xl p-4 ${tier.recommended ? 'bg-white/10' : 'bg-[#eef3ff]'}`}>
                  <p className={`font-display-1 text-4xl ${tier.recommended ? 'text-white' : 'text-[#00288C]'}`}>{tier.price}</p>
                  <p className={`mt-1 text-xs ${tier.recommended ? 'text-blue-100' : 'text-[#3d5fb4]'}`}>
                    {getInstallmentText(tier.price)}
                  </p>
                </div>
                <ol className={`mt-4 space-y-2 text-sm ${tier.recommended ? 'text-blue-100' : 'text-slate-700'}`}>
                  <li>1. Free diagnostic call to validate fit</li>
                  <li>2. Receive exact preparation roadmap</li>
                  <li>3. Lock your seat for the current cycle</li>
                </ol>
                <a
                  href={`mailto:${contact.email}?subject=${encodeURIComponent(`Reserve seat - ${tier.name}`)}`}
                  className={`mt-5 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5 ${
                    tier.recommended
                      ? 'bg-white text-[#00288C] shadow-lg shadow-[#001f6f]/25'
                      : 'bg-[#00288C] text-white shadow-lg shadow-[#00288C]/20'
                  }`}
                >
                  Reserve {tier.name}
                </a>
              </article>
            ))}
          </div>
        </section>

        <footer className="mt-16 rounded-3xl border border-[#c7d5fb] bg-white/95 p-7">
          <h2 className="font-display-1 text-3xl">Take your first step today</h2>
          <p className="mt-2 max-w-2xl text-slate-600">
            Free diagnostic sessions are open now for the 2025/2026 cycle. Book now and receive your personalized plan.
          </p>
          <ConversionActions
            className="mt-6"
            primaryClass="bg-[#00288C] text-white"
            secondaryClass="bg-[#edf2ff] text-slate-900"
          />
          <ContactStrip className="mt-7" itemClass="rounded-full bg-[#edf2ff] px-4 py-2 text-slate-700" />
        </footer>
      </div>
    </main>
  );
}
