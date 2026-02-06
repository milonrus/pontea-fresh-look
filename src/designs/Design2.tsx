import { ContactStrip, ConversionActions } from '../components/SharedBlocks';
import { examFacts, metrics, pricing, processSteps, testimonials } from '../content';

export function Design2() {
  return (
    <main className="font-body-2 relative overflow-hidden bg-[#030616] text-slate-100">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-44 top-20 h-96 w-96 rounded-full bg-[#00288C]/45 blur-3xl" />
        <div className="absolute right-0 top-72 h-80 w-80 rounded-full bg-cyan-400/25 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.12),transparent_30%),radial-gradient(circle_at_80%_80%,rgba(255,255,255,0.08),transparent_25%)]" />
      </div>

      <div className="mx-auto max-w-6xl px-6 pb-20 pt-10">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <p className="font-display-2 text-xl uppercase tracking-[0.32em] text-cyan-200">Pontea School</p>
          <p className="rounded-full border border-cyan-300/40 bg-cyan-200/10 px-5 py-2 text-xs tracking-[0.24em] text-cyan-100">
            Open Enrollment 2025/2026
          </p>
        </header>

        <section className="mt-14 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="animate-rise">
            <h1 className="font-display-2 text-5xl leading-[0.9] sm:text-6xl">
              Crack <span className="text-cyan-300">ARCHED</span> + <span className="text-cyan-300">TIL-A</span> with a system,
              not luck.
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-slate-300">
              Pontea trains every exam domain end-to-end: logic, architecture history, drawing, math, and physics.
              Whether you start behind or ahead, the curriculum adapts and pushes toward admission.
            </p>
            <ConversionActions
              className="mt-8"
              primaryClass="bg-cyan-300 text-[#03112f] shadow-xl shadow-cyan-400/35"
              secondaryClass="border border-cyan-200/70 text-cyan-100"
            />
          </div>
          <div className="animate-rise-delayed grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {metrics.map((item) => (
              <article
                key={item.label}
                className="rounded-3xl border border-cyan-200/20 bg-white/5 p-5 backdrop-blur-md"
              >
                <p className="font-display-2 text-4xl text-cyan-300">{item.value}</p>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-400">{item.label}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-[2rem] border border-cyan-200/20 bg-white/5 p-6 backdrop-blur-md">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display-2 text-3xl text-cyan-200">Exam Core</h2>
            <p className="text-sm text-slate-300">
              {examFacts.questions} · {examFacts.duration}
            </p>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {examFacts.subjects.map((subject) => (
              <div
                key={subject}
                className="rounded-2xl border border-cyan-200/20 bg-[#0a1537] px-4 py-4 text-center text-sm font-semibold text-cyan-100"
              >
                {subject}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 grid gap-4 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <article key={step.title} className="group rounded-3xl border border-cyan-200/20 bg-white/5 p-5 backdrop-blur-md">
              <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">0{index + 1}</p>
              <h3 className="font-display-2 mt-2 text-2xl">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{step.description}</p>
              <div className="mt-4 h-1 w-0 rounded-full bg-cyan-300 transition-all duration-500 group-hover:w-full" />
            </article>
          ))}
        </section>

        <section className="mt-14 grid gap-5 lg:grid-cols-3">
          {testimonials.map((item) => (
            <figure key={item.name} className="rounded-3xl border border-cyan-200/20 bg-[#0a1537] p-6">
              <blockquote className="text-sm leading-relaxed text-slate-200">“{item.quote}”</blockquote>
              <figcaption className="mt-5 text-xs uppercase tracking-[0.2em] text-cyan-300">
                {item.name} · {item.result}
              </figcaption>
            </figure>
          ))}
        </section>

        <section className="mt-14 rounded-[2rem] border border-cyan-200/20 bg-white/5 p-6 backdrop-blur-lg">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display-2 text-3xl">Programs</h2>
            <p className="text-sm text-slate-300">Installments: 3-4 months with Klarna / PayPal Pay Later</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {pricing.map((tier) => (
              <article
                key={tier.name}
                className={`rounded-3xl border p-5 ${
                  tier.recommended
                    ? 'border-cyan-200 bg-cyan-200 text-[#041741]'
                    : 'border-cyan-200/20 bg-[#0a1537] text-slate-100'
                }`}
              >
                <p className="text-sm uppercase tracking-[0.2em]">{tier.name}</p>
                <p className="font-display-2 mt-3 text-4xl">{tier.price}</p>
                <p className={`mt-3 text-sm ${tier.recommended ? 'text-[#18326f]' : 'text-slate-300'}`}>{tier.note}</p>
                {tier.recommended ? (
                  <p className="mt-4 inline-block rounded-full bg-[#00288C] px-3 py-1 text-xs uppercase tracking-[0.16em] text-cyan-100">
                    Recommended
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </section>

        <footer className="mt-14 rounded-[2rem] border border-cyan-200/20 bg-[#061239] p-7">
          <h2 className="font-display-2 text-3xl text-cyan-200">Reserve your diagnostic and map your admission route</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            The 2025/2026 cycle is open. Start with a free diagnostic, then lock a consultation to build your exact plan.
          </p>
          <ConversionActions
            className="mt-6"
            primaryClass="bg-cyan-300 text-[#041741]"
            secondaryClass="border border-cyan-200/70 text-cyan-200"
          />
          <ContactStrip
            className="mt-6"
            itemClass="rounded-full border border-cyan-200/30 bg-cyan-100/10 px-4 py-2 text-cyan-100"
          />
        </footer>
      </div>
    </main>
  );
}
