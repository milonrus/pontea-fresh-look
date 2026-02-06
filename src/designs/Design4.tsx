import { ContactStrip, ConversionActions } from '../components/SharedBlocks';
import { examFacts, metrics, pricing, processSteps, testimonials } from '../content';

export function Design4() {
  return (
    <main className="font-body-4 bg-[#f5f7ff] text-[#0d1225]">
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-8">
        <header className="mb-8 grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="font-display-4 text-4xl uppercase tracking-tight text-[#00288C]">Pontea School</p>
            <p className="mt-1 text-sm uppercase tracking-[0.24em] text-[#3754a8]">Online prep for architecture entrance exams</p>
          </div>
          <p className="w-fit border-2 border-[#00288C] bg-[#00288C] px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white">
            Open 2025/2026
          </p>
        </header>

        <section className="grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
          <article className="animate-rise border-4 border-[#00288C] bg-white p-7 shadow-[12px_12px_0_0_#00288C]">
            <h1 className="font-display-4 text-5xl uppercase leading-[0.9] sm:text-7xl">
              ARCHED
              <br />
              TIL-A
              <br />
              ADMISSION
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed">
              We cover the entire official curriculum and coach students from any starting level into a test-ready state.
            </p>
            <div className="mt-6">
              <ConversionActions
                primaryClass="bg-[#00288C] text-white border-2 border-[#00288C]"
                secondaryClass="border-2 border-[#00288C] text-[#00288C]"
              />
            </div>
          </article>

          <aside className="animate-rise-delayed grid gap-4">
            {metrics.map((metric) => (
              <article key={metric.label} className="border-4 border-[#00288C] bg-[#dbe4ff] p-4 shadow-[8px_8px_0_0_#00288C]">
                <p className="font-display-4 text-5xl leading-none text-[#00288C]">{metric.value}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#29408a]">{metric.label}</p>
              </article>
            ))}
          </aside>
        </section>

        <section className="mt-10 border-4 border-[#00288C] bg-white p-6 shadow-[12px_12px_0_0_#00288C]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display-4 text-4xl uppercase">Exam Format</h2>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#29408a]">
              {examFacts.questions} / {examFacts.duration}
            </p>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {examFacts.subjects.map((subject) => (
              <div
                key={subject}
                className="border-2 border-[#00288C] bg-[#f5f7ff] px-4 py-3 text-center text-sm font-bold uppercase tracking-[0.12em]"
              >
                {subject}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-display-4 text-4xl uppercase">Process</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {processSteps.map((step, index) => (
              <article key={step.title} className="border-4 border-[#00288C] bg-white p-5 shadow-[8px_8px_0_0_#00288C]">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#29408a]">{index + 1}</p>
                <h3 className="font-display-4 mt-2 text-2xl uppercase">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed">{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-4 lg:grid-cols-3">
          {testimonials.map((item) => (
            <figure key={item.name} className="border-4 border-[#00288C] bg-[#dbe4ff] p-5 shadow-[8px_8px_0_0_#00288C]">
              <blockquote className="text-sm font-semibold leading-relaxed">“{item.quote}”</blockquote>
              <figcaption className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-[#29408a]">
                {item.name} · {item.result}
              </figcaption>
            </figure>
          ))}
        </section>

        <section className="mt-10 border-4 border-[#00288C] bg-[#00288C] p-6 text-white shadow-[12px_12px_0_0_#7f97de]">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display-4 text-4xl uppercase">Pricing</h2>
            <p className="text-xs uppercase tracking-[0.2em] text-blue-200">3-4 month installments via Klarna / PayPal Pay Later</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {pricing.map((tier) => (
              <article
                key={tier.name}
                className={`border-2 p-5 ${
                  tier.recommended
                    ? 'border-white bg-white text-[#00288C]'
                    : 'border-blue-200 bg-[#2446ad] text-white'
                }`}
              >
                <p className="text-xs font-bold uppercase tracking-[0.2em]">{tier.name}</p>
                <p className="font-display-4 mt-2 text-4xl uppercase">{tier.price}</p>
                <p className={`mt-3 text-sm ${tier.recommended ? 'text-[#213f94]' : 'text-blue-100'}`}>{tier.note}</p>
              </article>
            ))}
          </div>
        </section>

        <footer className="mt-10 border-4 border-[#00288C] bg-white p-7 shadow-[12px_12px_0_0_#00288C]">
          <h2 className="font-display-4 text-4xl uppercase">Start with a free diagnostic</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed">
            Book a consultation and build your ARCHED or TIL-A admission strategy for the 2025/2026 cycle.
          </p>
          <ConversionActions
            className="mt-6"
            primaryClass="bg-[#00288C] text-white border-2 border-[#00288C]"
            secondaryClass="border-2 border-[#00288C] text-[#00288C]"
          />
          <ContactStrip className="mt-6" itemClass="border-2 border-[#00288C] px-4 py-2 text-xs font-semibold uppercase" />
        </footer>
      </div>
    </main>
  );
}
