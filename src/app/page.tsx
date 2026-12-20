import Link from "next/link";
import { ArrowRight, Building2, Check, ListOrdered, Mail } from "lucide-react";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import HeroAccordion from "@/components/HeroAccordion";

const STATS = [
  {
    value: "30%",
    label: "of audits foundation doctors start are ever completed",
    source: "Cai et al., UK junior doctors' experience of clinical audit, BJMP 2009",
    href: "https://www.bjmp.org/content/uk-junior-doctors-experience-clinical-audit-foundation-programme",
  },
  {
    value: "69%",
    label:
      "of medical students want to do more research, and the barrier they name most often is simply not knowing what is available",
    source: "SMART study, 1,774 students across 40 UK medical schools, BMC Medical Education 2023",
    href: "https://doi.org/10.1186/s12909-023-04881-2",
  },
  {
    value: "19",
    unit: "students",
    label:
      "were paired with audit supervisors in a UK pilot, which improved confidence and got projects disseminated locally and nationally",
    source: "Kumar et al., Clinical Audit Platform for Students, Postgraduate Medical Journal 2021",
    href: "https://doi.org/10.1136/postgradmedj-2020-138426",
  },
];

// Each point is something the product does today (board shows department and hospital only, the
// poster's dashboard ranks applicants with reasons, status is the poster's call, and the poster's
// email is only revealed to an accepted applicant).
const POSTER_POINTS = [
  {
    icon: Building2,
    title: "Department, not you",
    body: "Your post shows your department and hospital. Never your name, photo or GMC number.",
  },
  {
    icon: ListOrdered,
    title: "A ranked shortlist",
    body: "Applicants are ranked by how well they fit what you asked for, with the reasons shown.",
  },
  {
    icon: Check,
    title: "You decide",
    body: "Shortlist, accept or decline each applicant. Hitch never picks for you.",
  },
  {
    icon: Mail,
    title: "Email only when you accept",
    body: "An applicant gets your email only after you accept them.",
  },
];

// A made-up audit shown the way the marketplace shows a match: ticks for what is met, red for a
// missing requirement, grey for a missing nice-to-have. No percentage, because any figure here would be invented.
const MATCH_EXAMPLE = {
  title: "Re-audit: VTE risk assessment completed within a day of admission",
  department: "General Surgery",
  checks: [
    { label: "Excel", met: true, required: true },
    { label: "Statistics", met: true, required: true },
    { label: "Available 2\u20135h/week", met: true, required: false },
    { label: "Led an audit before", met: false, required: false },
  ],
  shortlist: [
    { name: "Applicant A", has: [true, true, true, true] },
    { name: "Applicant B", has: [true, true, true, false] },
    { name: "Applicant C", has: [true, false, true, false] },
  ],
};

function ExampleTag() {
  return (
    <span className="rounded-badges border border-smoke px-2 text-label font-[600] text-fog">Example</span>
  );
}

// Same marks as the board: a tick for met, a red cross only when a *required* item is missing, and a
// grey circle for a missing nice-to-have. Red for every gap put a cross right above "Every
// requirement met". Colour is never the only signal; each mark has a screen-reader word.
function Mark({ met, required }: { met: boolean; required: boolean }) {
  const tone = met ? "text-pulse-green" : required ? "text-coral-red" : "text-ash";
  return (
    <span className={`w-4 shrink-0 text-center ${tone}`}>
      <span aria-hidden="true">{met ? "\u2713" : required ? "\u2715" : "\u25cb"}</span>
      <span className="sr-only">{met ? "Has:" : required ? "Missing (required):" : "Not yet:"}</span>
    </span>
  );
}

const checkTone = (met: boolean, required: boolean) =>
  met ? "text-mist" : required ? "text-coral-red" : "text-ash";

export default function Home() {
  return (
    // Sections are a flex column so the poster block can sit directly under the hero on phones
    // (order-*), where it used to be three and a half screens down. From md up the order is the
    // source order.
    <main id="main" className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col px-6 pb-16 pt-8 md:pb-24 md:pt-16">
      {/* Headline across the full width, then the paragraph and actions beside the example tiles.
          Side by side, the tiles left the H1 a 448px column and it broke into five lines at 1280. */}
      <section className="order-1 lg:grid lg:grid-cols-[minmax(0,1fr)_540px] lg:items-center lg:gap-x-16 lg:gap-y-10 xl:grid-cols-[minmax(0,1fr)_600px]">
        <Reveal className="lg:col-span-full">
          <h1 className="text-balance text-[36px] leading-[1.15] tracking-[-0.3px] font-serif font-normal text-paper sm:text-heading-lg">
            Get your QIP, audit, or research project actually done.
          </h1>
        </Reveal>
        <div>
          <Reveal delay={0.06}>
            <p className="mt-4 max-w-[30rem] text-body text-mist lg:mt-0 lg:text-body-lg lg:leading-[1.45]">
              A structured way for hospitals and consultants to find willing, matched student and
              trainee help, and for students and foundation doctors to find real opportunities,
              not just whoever they happen to know.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-6 flex flex-wrap items-center gap-2 sm:gap-3 lg:mt-8">
              <Button
                href="/marketplace"
                size="lg"
                className="w-full sm:w-auto"
                iconTrailing={<ArrowRight size={16} />}
              >
                Browse opportunities
              </Button>
              <Link
                href="/marketplace/post"
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-buttons border border-graphite px-5 text-[14px] font-[510] text-mist transition-colors hover:border-smoke hover:text-paper sm:w-auto"
              >
                Post an opportunity
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.16}>
            <Link
              href="/demo"
              className="mt-1 inline-flex min-h-[44px] items-center gap-1 text-[14px] font-[510] text-mist underline hover:text-paper lg:mt-2"
            >
              Not ready to sign in? See a demo <ArrowRight size={13} />
            </Link>
            <p className="mt-3 flex max-w-[30rem] items-baseline gap-2 text-[14px] text-fog">
              <span aria-hidden="true" className="inline-block size-2 shrink-0 translate-y-[-1px] rounded-full bg-smoke" />
              Hitch hasn&apos;t launched yet. The board shows example projects so you can see how it
              works.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.22} className="mt-4 lg:mt-0 lg:justify-self-end">
          <HeroAccordion />
        </Reveal>
      </section>

      <section className="order-3 mt-16 md:order-2 md:mt-24">
        <Reveal>
          <h2 className="text-subheading font-serif font-normal text-paper">How it works</h2>
          <p className="mt-6 flex items-baseline gap-[14px] rounded-[14px] bg-carbon px-[18px] py-[14px] text-body-sm text-fog shadow-subtle">
            <span className="whitespace-nowrap text-[14px] font-[510] text-acid-lime">Step 1</span>
            <span>
              <span className="font-[510] text-paper">Post.</span> A consultant, registrar or QI team lists what the
              task needs, the time it takes and a deadline.
            </span>
          </p>
        </Reveal>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-cards bg-carbon p-7 shadow-subtle">
              <div className="flex items-center justify-between text-[14px] text-ash">
                <span>
                  <span className="font-[510] text-acid-lime">Step 2</span>
                  <span className="ml-3">What an applicant sees</span>
                </span>
                <ExampleTag />
              </div>
              <span className="mt-4 inline-flex items-center gap-[6px] rounded-badges bg-[#05808f14] px-[10px] py-[2px] text-caption font-[600] text-[#0a6c78]">
                <span aria-hidden="true" className="size-[6px] rounded-full bg-[#0a6c78]" />
                Audit
              </span>
              <h3 className="mt-3 text-balance text-[19px] font-[510] leading-[1.35] text-paper">{MATCH_EXAMPLE.title}</h3>
              <p className="text-body-sm text-fog">{MATCH_EXAMPLE.department}</p>
              <h4 className="mt-5 text-body-sm font-[510] text-paper">How this lines up with your profile</h4>
              <p className="mt-1 text-[14px] text-ash">A guide, not a gate. You can apply regardless.</p>
              <ul className="mt-2">
                {MATCH_EXAMPLE.checks.map((c) => (
                  <li
                    key={c.label}
                    className="flex items-baseline gap-[10px] border-t-[0.5px] border-graphite py-2 text-body-sm first:border-t-0"
                  >
                    <Mark met={c.met} required={c.required} />
                    <span className={checkTone(c.met, c.required)}>{c.label}</span>
                    {c.required && (
                      <span className="ml-auto shrink-0 rounded-badges bg-[#efe8dc] px-2 text-[13px] font-[510] text-paper">
                        Required
                      </span>
                    )}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-body-sm font-[510] text-pulse-green">Every requirement met</p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="h-full rounded-cards bg-carbon p-7 shadow-subtle">
              <div className="flex items-center justify-between text-[14px] text-ash">
                <span>
                  <span className="font-[510] text-acid-lime">Step 3</span>
                  <span className="ml-3">What the poster sees</span>
                </span>
                <ExampleTag />
              </div>
              <h4 className="mt-4 text-body-sm font-[510] text-paper">Your shortlist for this audit</h4>
              <p className="mt-1 text-[14px] text-ash">Ranked by fit. You choose who to work with.</p>
              <ol className="mt-4 grid gap-3">
                {MATCH_EXAMPLE.shortlist.map((a, i) => (
                  <li
                    key={a.name}
                    className={`flex gap-[14px] rounded-[14px] border p-4 ${
                      i === 0 ? "border-pulse-green/40 bg-pulse-green/[0.06]" : "border-graphite"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`flex size-7 shrink-0 items-center justify-center rounded-full text-[14px] font-[600] ${
                        i === 0 ? "bg-pulse-green text-white" : "bg-black/[0.06] text-paper"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <div className="flex-1">
                      <p className="font-[510] text-paper">{a.name}</p>
                      <ul className="mt-1 grid gap-x-4 gap-y-1 sm:grid-cols-2">
                        {MATCH_EXAMPLE.checks.map((c, j) => (
                          <li key={c.label} className="flex items-baseline gap-[6px] text-[14px]">
                            <Mark met={a.has[j]} required={c.required} />
                            <span className={checkTone(a.has[j], c.required)}>{c.label}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="order-2 mt-16 rounded-cards bg-carbon p-6 shadow-subtle sm:p-9 md:order-3 md:mt-24">
        <Reveal>
          <h2 className="text-subheading font-serif font-normal text-paper">Got a project that needs help?</h2>
          <p className="mt-2 max-w-[62ch] text-body-sm text-fog">
            For a doctor, a QI lead or a team with a QIP, audit or research task that is stalling.
            Posting is quick, and you stay in control.
          </p>
        </Reveal>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {POSTER_POINTS.map((pt, i) => (
            <li key={pt.title}>
              <Reveal delay={i * 0.06}>
                <pt.icon size={22} strokeWidth={1.7} aria-hidden="true" className="text-acid-lime" />
                <h3 className="mt-3 text-[16px] font-[510] text-paper">{pt.title}</h3>
                <p className="mt-[6px] text-body-sm text-fog">{pt.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button href="/marketplace/post" size="lg">
            Post an opportunity
          </Button>
          <Button href="/demo" variant="secondary" size="lg">
            See a demo
          </Button>
        </div>
        <p className="mt-4 text-[14px] text-ash">Sign-in is limited to NHS and university email addresses.</p>
        <div className="mt-6 border-t border-graphite pt-5">
          <p className="text-body font-[510] text-paper">Run QI or audit for a department or trust?</p>
          <p className="mt-1 text-body-sm text-fog">We&apos;re looking for teams to try Hitch with before launch.</p>
          <Link
            href="/contact?topic=qi"
            className="inline-flex min-h-[44px] items-center gap-1 text-[15px] font-[510] text-acid-lime hover:underline"
          >
            Talk to us about a pilot <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      <section className="order-4 mt-16 md:mt-24">
        <Reveal>
          <h2 className="text-subheading font-serif font-normal text-paper">Why this exists</h2>
        </Reveal>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="h-full rounded-cards bg-carbon p-6 shadow-subtle">
                <p className="text-heading-sm font-serif font-normal text-paper">
                  {s.value}
                  {s.unit && <span className="ml-2 font-sans text-body-sm font-[510] text-fog">{s.unit}</span>}
                </p>
                <p className="mt-2 text-body-sm text-mist">{s.label}</p>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex min-h-[44px] items-center text-[14px] text-ash underline decoration-smoke underline-offset-2 transition-colors hover:text-fog"
                >
                  {s.source}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="order-5 mt-16 flex flex-wrap items-center justify-between gap-4 rounded-cards bg-carbon px-6 py-4 shadow-subtle">
        <Reveal>
          <p className="text-body font-[510] text-paper">Looking for a project to join?</p>
        </Reveal>
        <Button href="/marketplace" size="lg" iconTrailing={<ArrowRight size={16} />}>
          Browse opportunities
        </Button>
      </section>
    </main>
  );
}
