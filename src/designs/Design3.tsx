import { ContactStrip, ConversionActions } from '../components/SharedBlocks';
import { examFacts, metrics, pricing, processSteps, testimonials } from '../content';

export function Design3() {
  return (
    <main className="font-body-3 relative overflow-hidden bg-[#f2efe7] text-[#222013]">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_10%,rgba(0,40,140,0.18),transparent_35%),radial-gradient(circle_at_90%_80%,rgba(33,156,140,0.15),transparent_25%)]" />
      <div className="mx-auto max-w-6xl px-6 pb-20 pt-8">
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border-2 border-[#1f2b5f] bg-[#fffaf0] px-5 py-4 shadow-[8px_8px_0px_0px_rgba(0,40,140,0.28)]">
          <p className="font-display-3 text-2xl leading-none">Pontea School</p>
          <p className="rounded-full border border-[#1f2b5f] bg-[#e8edff] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#00288C]">
            Enrollment Open 2025/2026
          </p>
        </header>

        <section className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <article className="animate-rise rounded-[2rem] border-2 border-[#1f2b5f] bg-[#fffaf0] p-7 shadow-[10px_10px_0px_0px_rgba(0,40,140,0.3)]">
            <p className="text-xs uppercase tracking-[0.2em] text-[#00288C]">Online architecture exam prep</p>
            <h1 className="font-display-3 mt-4 text-5xl leading-[0.95] sm:text-6xl">
              Get exam-ready for <span className="text-[#00288C]">ARCHED</span> and <span className="text-[#00288C]">TIL-A</span>.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#3b3727]">
              Our program covers the full official curriculum and supports beginners through advanced students with one
              clear objective: admission.
            </p>
            <ConversionActions
              className="mt-7"
              primaryClass="bg-[#00288C] text-white"
              secondaryClass="border border-[#00288C] bg-white text-[#00288C]"
            />
          </article>

          <aside className="animate-rise-delayed rounded-[2rem] border-2 border-[#1f2b5f] bg-[#fffaf0] p-6 shadow-[10px_10px_0px_0px_rgba(0,40,140,0.24)]">
            <p className="font-display-3 text-3xl text-[#00288C]">Proof in numbers</p>
            <div className="mt-5 space-y-4">
              {metrics.map((item) => (
                <div key={item.label} className="rounded-2xl border border-[#c5cdf3] bg-[#e8edff] px-4 py-3">
                  <p className="font-display-3 text-3xl leading-none text-[#00288C]">{item.value}</p>
                  <p className="mt-1 text-sm text-[#44402b]">{item.label}</p>
                </div>
              ))}
            </div>
          </aside>
        </section>

        <section className="mt-12 rounded-[2rem] border-2 border-[#1f2b5f] bg-[#fffaf0] p-7 shadow-[10px_10px_0px_0px_rgba(0,40,140,0.24)]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display-3 text-3xl">Exam basics you must master</h2>
            <p className="rounded-full bg-[#e8edff] px-4 py-2 text-sm font-semibold text-[#00288C]">
              {examFacts.questions} · {examFacts.duration}
            </p>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {examFacts.subjects.map((subject) => (
              <div
                key={subject}
                className="rounded-2xl border border-[#1f2b5f] bg-[#fff] px-4 py-4 text-center text-sm font-semibold"
              >
                {subject}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="font-display-3 text-4xl">How Pontea works</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {processSteps.map((step, index) => (
              <article
                key={step.title}
                className="rounded-[1.6rem] border-2 border-[#1f2b5f] bg-[#fffaf0] p-5 shadow-[8px_8px_0px_0px_rgba(0,40,140,0.24)]"
              >
                <p className="font-display-3 text-sm uppercase tracking-[0.2em] text-[#00288C]">Step {index + 1}</p>
                <h3 className="mt-2 text-2xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#3b3727]">{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12 grid gap-4 lg:grid-cols-3">
          {testimonials.map((item) => (
            <figure
              key={item.name}
              className="rounded-[1.8rem] border-2 border-[#1f2b5f] bg-[#fffaf0] p-5 shadow-[8px_8px_0px_0px_rgba(0,40,140,0.22)]"
            >
              <blockquote className="text-sm leading-relaxed text-[#3f3a2c]">“{item.quote}”</blockquote>
              <figcaption className="mt-4 text-xs uppercase tracking-[0.2em] text-[#00288C]">
                {item.name} · {item.result}
              </figcaption>
            </figure>
          ))}
        </section>

        <section className="mt-12 rounded-[2rem] border-2 border-[#1f2b5f] bg-[#fffaf0] p-7 shadow-[10px_10px_0px_0px_rgba(0,40,140,0.24)]">
          <h2 className="font-display-3 text-3xl">Program options</h2>
          <p className="mt-2 text-sm text-[#3f3a2c]">Installments available over 3-4 months with Klarna / PayPal Pay Later.</p>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {pricing.map((tier) => (
              <article
                key={tier.name}
                className={`rounded-2xl border p-5 ${
                  tier.recommended
                    ? 'border-[#00288C] bg-[#00288C] text-white'
                    : 'border-[#c5cdf3] bg-white text-[#232114]'
                }`}
              >
                <p className="text-xs uppercase tracking-[0.2em]">{tier.name}</p>
                <p className="font-display-3 mt-3 text-4xl">{tier.price}</p>
                <p className={`mt-3 text-sm ${tier.recommended ? 'text-blue-100' : 'text-[#4b4635]'}`}>{tier.note}</p>
                {tier.recommended ? (
                  <p className="mt-4 inline-block rounded-full bg-white/20 px-3 py-1 text-xs uppercase tracking-[0.14em]">
                    Recommended
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </section>

        <footer className="mt-12 rounded-[2rem] border-2 border-[#1f2b5f] bg-[#fffaf0] p-7 shadow-[10px_10px_0px_0px_rgba(0,40,140,0.24)]">
          <h2 className="font-display-3 text-3xl">Ready for your admission year?</h2>
          <p className="mt-2 max-w-2xl text-[#3d3829]">
            Start with a free diagnostic and book your consultation. The earlier you start, the stronger your score path.
          </p>
          <ConversionActions
            className="mt-6"
            primaryClass="bg-[#00288C] text-white"
            secondaryClass="border border-[#00288C] text-[#00288C]"
          />
          <ContactStrip
            className="mt-6"
            itemClass="rounded-full border border-[#c5cdf3] bg-[#e8edff] px-4 py-2 text-[#00288C]"
          />
        </footer>
      </div>
    </main>
  );
}
