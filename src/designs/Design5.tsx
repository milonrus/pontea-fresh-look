import { ContactStrip, ConversionActions } from '../components/SharedBlocks';
import { examFacts, metrics, pricing, processSteps, testimonials } from '../content';

export function Design5() {
  return (
    <main className="font-body-5 relative overflow-hidden bg-[#eef3ff] text-[#11182f]">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-[30rem] bg-[radial-gradient(ellipse_at_top,rgba(0,40,140,0.22),transparent_60%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.58),rgba(221,232,255,0.35),rgba(194,210,249,0.28))]" />
      </div>

      <div className="mx-auto max-w-6xl px-6 pb-20 pt-8">
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-[2rem] border border-white/70 bg-white/70 px-6 py-4 backdrop-blur-xl">
          <p className="font-display-5 text-2xl tracking-tight text-[#00288C]">Pontea School</p>
          <p className="rounded-full border border-[#00288C]/25 bg-[#00288C]/10 px-4 py-2 text-xs uppercase tracking-[0.18em] text-[#00288C]">
            Open enrollment for 2025/2026
          </p>
        </header>

        <section className="mt-10 grid gap-7 lg:grid-cols-[1.2fr_0.8fr]">
          <article className="animate-rise rounded-[2.5rem] border border-white/60 bg-white/75 p-8 backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[0.24em] text-[#3f63c0]">Architecture admission accelerator</p>
            <h1 className="font-display-5 mt-3 text-5xl leading-[0.93] sm:text-6xl">
              The clearest route to ARCHED and TIL-A admission.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#2f3550]">
              Pontea delivers complete preparation for all five tested subjects with adaptive coaching for every
              baseline, from beginner to advanced.
            </p>
            <ConversionActions
              className="mt-8"
              primaryClass="bg-[#00288C] text-white shadow-lg shadow-[#00288C]/30"
              secondaryClass="border border-[#00288C]/40 bg-white text-[#00288C]"
            />
          </article>

          <aside className="animate-rise-delayed rounded-[2.5rem] border border-white/60 bg-white/75 p-6 backdrop-blur-xl">
            <p className="font-display-5 text-3xl text-[#00288C]">Trusted outcomes</p>
            <div className="mt-5 space-y-4">
              {metrics.map((item) => (
                <div key={item.label} className="rounded-2xl bg-[#edf3ff] px-4 py-4">
                  <p className="font-display-5 text-4xl text-[#00288C]">{item.value}</p>
                  <p className="text-sm text-[#4c567a]">{item.label}</p>
                </div>
              ))}
            </div>
          </aside>
        </section>

        <section className="mt-10 rounded-[2.4rem] border border-white/60 bg-white/70 p-7 backdrop-blur-xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display-5 text-3xl">Exam Basics</h2>
            <p className="text-sm text-[#3f63c0]">
              {examFacts.questions} · {examFacts.duration}
            </p>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {examFacts.subjects.map((subject) => (
              <div key={subject} className="rounded-2xl border border-[#b9c9f5] bg-[#f7faff] px-4 py-4 text-center text-sm font-medium">
                {subject}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-display-5 text-4xl">Pathway</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {processSteps.map((step, index) => (
              <article
                key={step.title}
                className="rounded-[1.8rem] border border-white/60 bg-white/75 p-5 backdrop-blur-xl transition hover:-translate-y-1"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-[#3f63c0]">Phase {index + 1}</p>
                <h3 className="font-display-5 mt-2 text-2xl">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#3c4466]">{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-4 lg:grid-cols-3">
          {testimonials.map((item) => (
            <figure key={item.name} className="rounded-[1.8rem] border border-white/70 bg-white/80 p-6 backdrop-blur-xl">
              <blockquote className="text-sm leading-relaxed text-[#353d5f]">“{item.quote}”</blockquote>
              <figcaption className="mt-4 text-xs uppercase tracking-[0.18em] text-[#3f63c0]">
                {item.name} · {item.result}
              </figcaption>
            </figure>
          ))}
        </section>

        <section className="mt-10 rounded-[2.4rem] border border-[#d2def9] bg-gradient-to-br from-[#00288C] to-[#1f4bc0] p-7 text-white">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display-5 text-3xl">Choose your track</h2>
            <p className="text-sm text-blue-100">Installments: 3-4 months, Klarna / PayPal Pay Later</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {pricing.map((tier) => (
              <article
                key={tier.name}
                className={`rounded-3xl p-5 ${
                  tier.recommended ? 'bg-white text-[#00288C]' : 'bg-white/10 backdrop-blur-sm'
                }`}
              >
                <p className="text-xs uppercase tracking-[0.2em]">{tier.name}</p>
                <p className="font-display-5 mt-2 text-4xl">{tier.price}</p>
                <p className={`mt-3 text-sm ${tier.recommended ? 'text-[#27458f]' : 'text-blue-100'}`}>{tier.note}</p>
                {tier.recommended ? (
                  <p className="mt-4 inline-block rounded-full bg-[#00288C] px-3 py-1 text-xs uppercase tracking-[0.14em] text-blue-100">
                    Recommended
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </section>

        <footer className="mt-10 rounded-[2.4rem] border border-white/60 bg-white/70 p-7 backdrop-blur-xl">
          <h2 className="font-display-5 text-3xl">Claim your free diagnostic now</h2>
          <p className="mt-2 max-w-2xl text-sm text-[#364066]">
            Diagnostic sign-ups and consultation bookings are open. Build your plan now for the 2025/2026 entrance season.
          </p>
          <ConversionActions
            className="mt-6"
            primaryClass="bg-[#00288C] text-white"
            secondaryClass="border border-[#00288C]/40 bg-white text-[#00288C]"
          />
          <ContactStrip
            className="mt-6"
            itemClass="rounded-full border border-[#c8d5f7] bg-[#eef3ff] px-4 py-2 text-[#00288C]"
          />
        </footer>
      </div>
    </main>
  );
}
