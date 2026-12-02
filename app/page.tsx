import Link from "next/link";
import Image from "next/image";
import {
  Clock,
  Users,
  AlertCircle,
  Mail,
  Building2,
  Palette,
  Check,
  ChevronDown,
  Search,
  Calendar,
  Bell,
  type LucideIcon,
} from "lucide-react";

/* ============================================================================
   Landing page — "kids-school" aesthetic, built from a real reference theme's
   own palette and type system: amber #D18109 / cream #F6F1E4 / navy #25283E,
   Baloo Thambi 2 (headlines) + Amatic SC (chalk accents) + Roboto (body).
   Chunky navy outlines + offset "pressed-paper" shadows on cards & buttons.
============================================================================ */

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-[#25283E] font-ui antialiased">
      <Nav />
      <Hero />
      <TrustStrip />
      <ForBand />
      <Features />
      <ProductTour />
      <ParentComms />
      <ReminderShowcase />
      <HowItWorks />
      <Stats />
      <FAQ />
      <CTAStrip />
      <Footer />
    </main>
  );
}

/* -----------------------------------------------------------------------------
   Logo
----------------------------------------------------------------------------- */
// The logo file is the full lockup (mark + "ClassCadence" + "Learning
// System") baked into one image — rendered at its native aspect ratio
// rather than paired with separately-coded wordmark text.
const LOGO_ASPECT = 1831 / 1076;

function Glyph({ size = 28 }: { size?: number }) {
  return (
    <Image
      src="/logo.png"
      alt="ClassCadence"
      width={Math.round(size * LOGO_ASPECT)}
      height={size}
      priority
    />
  );
}

/* -----------------------------------------------------------------------------
   Nav
----------------------------------------------------------------------------- */
function Nav() {
  return (
    <header className="sticky top-0 z-30 border-b-[3px] border-[#25283E] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1160px] items-center justify-between px-6 py-3.5">
        <div className="flex items-center">
          <Glyph size={34} />
        </div>
        <nav className="hidden items-center gap-7 font-baloo text-[15px] font-semibold md:flex">
          <Link href="#features" className="hover:text-[#D18109]">
            Features
          </Link>
          <Link href="#how" className="hover:text-[#D18109]">
            How it works
          </Link>
          <Link href="/login" className="hover:text-[#D18109]">
            Sign in
          </Link>
          <Link
            href="/signup"
            className="inline-flex items-center rounded-full bg-[#D18109] px-5 py-2.5 text-[14px] font-bold text-white shadow-[0_4px_0_0_#A6690A] transition hover:translate-y-0.5 hover:shadow-[0_2px_0_0_#A6690A]"
          >
            Start free
          </Link>
        </nav>
        <Link
          href="/signup"
          className="inline-flex items-center rounded-full bg-[#D18109] px-4 py-2 font-baloo text-sm font-bold text-white shadow-[0_3px_0_0_#A6690A] md:hidden"
        >
          Start free
        </Link>
      </div>
    </header>
  );
}

/* -----------------------------------------------------------------------------
   Hero
----------------------------------------------------------------------------- */
function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#F6F1E4] pt-16 text-center md:pt-20">
      <div className="relative z-10 mx-auto max-w-[1160px] px-6">
        <p className="font-chalk text-[28px] leading-none text-[#A6690A]">
          Every center has a beat —
        </p>
        <h1 className="mx-auto mt-3 max-w-[18ch] font-baloo text-[44px] font-extrabold leading-[1.06] tracking-tight text-[#25283E] md:text-[72px]">
          The calm way to run a{" "}
          <span className="relative inline-block whitespace-nowrap text-[#A6690A]">
            learning center
            <svg
              viewBox="0 0 300 20"
              preserveAspectRatio="none"
              aria-hidden
              className="absolute inset-x-[-2%] bottom-[-0.14em] h-[0.3em] w-[104%]"
            >
              <path
                d="M2 14 Q 75 4 150 12 T 298 10"
                fill="none"
                stroke="#D18109"
                strokeWidth="7"
                strokeLinecap="round"
              />
            </svg>
          </span>
          .
        </h1>
        <p className="mx-auto mt-6 max-w-[640px] text-[18px] leading-[1.6] text-[#6B6F80] md:text-[20px]">
          Daily check-ins, automatic absence detection, and parent email
          reminders — all in one calm dashboard, ready the evening you sign
          up.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/signup"
            className="inline-flex items-center rounded-full bg-[#D18109] px-8 py-4 font-baloo text-[16px] font-bold text-white shadow-[0_6px_0_0_#A6690A] transition hover:translate-y-0.5 hover:shadow-[0_4px_0_0_#A6690A] active:translate-y-1.5 active:shadow-none"
          >
            Try ClassCadence free
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center rounded-full border-[2.5px] border-[#25283E] px-8 py-4 font-baloo text-[16px] font-bold text-[#25283E] transition hover:bg-[#25283E] hover:text-white"
          >
            Sign in
          </Link>
        </div>
        <p className="mt-5 text-[14px] font-medium text-[#6B6F80]">
          No credit card required · Cancel anytime
        </p>

        <HeroGlance />
      </div>

      <svg
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
        aria-hidden
        className="relative z-10 -mb-px block h-[56px] w-full"
      >
        <path
          d="M0,32 C240,64 480,0 720,24 C960,48 1200,8 1440,32 L1440,64 L0,64 Z"
          fill="#FFFFFF"
        />
      </svg>
    </section>
  );
}

/* -----------------------------------------------------------------------------
   Hero signature — "Today, at a glance" settling card
----------------------------------------------------------------------------- */
const GLANCE_ROWS: {
  initials: string;
  bg: string;
  name: string;
  slot: string;
  status: React.ReactNode;
  delay: string;
}[] = [
  {
    initials: "EJ",
    bg: "#D18109",
    name: "Ella Johnson",
    slot: "4:00 PM · Early Learning",
    status: (
      <span className="inline-flex items-center gap-1.5 text-[#3F9142]">
        <Check size={14} strokeWidth={3} /> Checked in
      </span>
    ),
    delay: "0.1s",
  },
  {
    initials: "HC",
    bg: "#3F9142",
    name: "Hao Chen",
    slot: "4:00 PM · Regular Class",
    status: (
      <span className="inline-flex items-center gap-1.5 text-[#3F9142]">
        <Check size={14} strokeWidth={3} /> Checked in
      </span>
    ),
    delay: "0.5s",
  },
  {
    initials: "OR",
    bg: "#25283E",
    name: "Olivia Reyes",
    slot: "4:30 PM · Early Learning",
    status: <span className="font-mono text-[#6B6F80]">00:04:12</span>,
    delay: "0.9s",
  },
];

function HeroGlance() {
  return (
    <div className="relative z-10 mx-auto mt-14 max-w-[560px] md:mt-16">
      <div className="-rotate-[1.2deg] rounded-[28px] border-[3px] border-[#25283E] bg-white text-left shadow-[8px_10px_0_0_#25283E]">
        <div className="flex items-center gap-2.5 rounded-t-[25px] border-b-[3px] border-[#25283E] bg-[#FBE8C6] px-5 py-4">
          <span className="font-baloo flex-1 text-[15px] font-bold">
            Today · Spring Valley West
          </span>
          <span className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#A6690A]">
            <span className="inline-block h-2 w-2 animate-[lp-breathe_2.4s_ease-in-out_infinite] rounded-full bg-[#D18109] motion-reduce:animate-none" />
            Live
          </span>
        </div>
        {GLANCE_ROWS.map((r, i) => (
          <div
            key={r.name}
            className={`flex items-center gap-3 px-5 py-3.5 opacity-0 [animation-fill-mode:forwards] animate-[lp-settle_0.5s_ease] motion-reduce:opacity-100 motion-reduce:animate-none ${
              i < GLANCE_ROWS.length - 1
                ? "border-b-2 border-dashed border-[#C2C2C9]"
                : ""
            }`}
            style={{ animationDelay: r.delay }}
          >
            <span
              className="font-baloo flex h-8 w-8 flex-none items-center justify-center rounded-full border-2 border-[#25283E] text-[12px] font-bold text-white"
              style={{ backgroundColor: r.bg }}
            >
              {r.initials}
            </span>
            <div className="min-w-0">
              <p className="font-baloo truncate text-[14px] font-semibold">
                {r.name}
              </p>
              <p className="text-[12px] text-[#6B6F80]">{r.slot}</p>
            </div>
            <span className="ml-auto flex-none text-[13px] font-bold">
              {r.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -----------------------------------------------------------------------------
   Trust strip
----------------------------------------------------------------------------- */
function TrustStrip() {
  return (
    <section className="bg-white">
      <div className="mx-auto flex max-w-[1160px] flex-col items-center justify-center gap-8 px-6 py-7 text-center md:flex-row md:gap-10 md:text-left">
        <TrustBlock
          label="Designed for"
          body="Worksheet-based learning · two-day weekly schedules"
        />
        <Divider />
        <TrustBlock label="Built with" body="COPPA-aware · FERPA-friendly" />
        <Divider />
        <TrustBlock label="Reminders" body="Parent email · in-app notifications" />
      </div>
    </section>
  );
}

function TrustBlock({ label, body }: { label: string; body: string }) {
  return (
    <div>
      <p className="font-chalk text-[20px] leading-none text-[#A6690A]">
        {label}
      </p>
      <p className="mt-1.5 text-[14px] font-medium">{body}</p>
    </div>
  );
}

function Divider() {
  return <div className="hidden h-10 w-[2px] rounded-full bg-[#C2C2C9] md:block" />;
}

/* -----------------------------------------------------------------------------
   Who it's for
----------------------------------------------------------------------------- */
const FOR_CHIPS: { label: string; sw: string }[] = [
  { label: "Tutoring & test prep", sw: "#D18109" },
  { label: "Music & art lessons", sw: "#3F9142" },
  { label: "Language schools", sw: "#D1500F" },
  { label: "STEM & coding clubs", sw: "#25283E" },
  { label: "Dance & movement studios", sw: "#D18109" },
  { label: "After-school enrichment", sw: "#3F9142" },
];

function ForBand() {
  return (
    <section className="bg-white pt-5 pb-11 text-center">
      <div className="mx-auto max-w-[1160px] px-6">
        <p className="mb-4 text-[14px] font-semibold text-[#6B6F80]">
          Built for any program that runs on a weekly rhythm —
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {FOR_CHIPS.map((c) => (
            <span
              key={c.label}
              className="font-baloo inline-flex items-center gap-2 rounded-full border-2 border-[#25283E] bg-white px-4 py-2 text-[13px] font-semibold"
            >
              <span
                className="inline-block h-2 w-2 flex-none rounded-full"
                style={{ backgroundColor: c.sw }}
              />
              {c.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -----------------------------------------------------------------------------
   Section heading helper
----------------------------------------------------------------------------- */
function SectionHead({
  eyebrow,
  title,
  body,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  body?: string;
}) {
  return (
    <div className="mx-auto mb-[3.25rem] max-w-[680px] text-center">
      {eyebrow ? (
        <p className="font-chalk mb-1 text-[26px] leading-none text-[#A6690A]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-baloo text-[32px] font-extrabold leading-[1.15] tracking-tight md:text-[46px]">
        {title}
      </h2>
      {body ? (
        <p className="mx-auto mt-4 max-w-[560px] text-[16px] leading-[1.6] text-[#6B6F80] md:text-[18px]">
          {body}
        </p>
      ) : null}
    </div>
  );
}

/* -----------------------------------------------------------------------------
   Features
----------------------------------------------------------------------------- */
function Features() {
  return (
    <section id="features" className="bg-[#F6F1E4] px-6 py-24 md:py-28">
      <div className="mx-auto max-w-[1160px]">
        <SectionHead
          eyebrow="Capabilities"
          title="Everything your center runs on, in one place."
          body="Built to replace the clipboard, the group text, and the spreadsheet — without replacing the human touch that keeps families coming back."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <FeatureCard
            Icon={Clock}
            tone="amber"
            title="One-tap check-in"
            body="Open Today, see who's expected, check students in with a single tap. A live timer counts the minutes they've been on-site. Check out the same way."
          />
          <FeatureCard
            Icon={Users}
            tone="green"
            title="Student-first records"
            body="Parent contact info lives directly on the student. No separate household table to maintain. Add a sibling in seconds — each carries their own enrollment, attendance, and notes."
          />
          <FeatureCard
            Icon={AlertCircle}
            tone="red"
            title="Automatic absence detection"
            body="When a session ends and a student never showed, the system marks them absent and notifies the parent — without anyone having to remember."
          />
          <FeatureCard
            Icon={Mail}
            tone="amber"
            title="Automatic parent email"
            body="Enrollment confirmations, day-of class reminders, absence alerts, and make-up offers. Each sent from your branded sender. Per-parent opt-out respected."
          />
          <FeatureCard
            Icon={Building2}
            tone="navy"
            title="Multi-location ready"
            body="Add a second center with its own hours, classrooms, and team. Each location keeps its own timezone and schedule. Tenant admins see everything; staff see just their own."
          />
          <FeatureCard
            Icon={Palette}
            tone="green"
            title="Your brand, end to end"
            body="Your logo, your primary color, your sender name and address. Parents see your center in every email and every page — never ours."
          />
        </div>
      </div>
    </section>
  );
}

type FeatureTone = "amber" | "green" | "red" | "navy";

const FEATURE_TONES: Record<FeatureTone, { bg: string; icon: string }> = {
  amber: { bg: "#FBE8C6", icon: "#A6690A" },
  green: { bg: "#E3F3E1", icon: "#3F9142" },
  red: { bg: "#FBE4D8", icon: "#D1500F" },
  navy: { bg: "#EEF0F6", icon: "#25283E" },
};

function FeatureCard({
  Icon,
  title,
  body,
  tone = "amber",
}: {
  Icon: LucideIcon;
  title: string;
  body: string;
  tone?: FeatureTone;
}) {
  const t = FEATURE_TONES[tone];
  return (
    <div className="group rounded-[22px] border-[2.5px] border-[#25283E] bg-white p-7 shadow-[5px_6px_0_0_#25283E] transition hover:-translate-x-[3px] hover:-translate-y-[3px] hover:shadow-[8px_9px_0_0_#25283E]">
      <div
        className="mb-4 flex h-12 w-12 items-center justify-center rounded-[14px] border-[2.5px] border-[#25283E]"
        style={{ backgroundColor: t.bg, color: t.icon }}
      >
        <Icon size={22} />
      </div>
      <h3 className="font-baloo mb-2 text-[18px] font-bold tracking-tight">
        {title}
      </h3>
      <p className="text-[14px] leading-[1.65] text-[#6B6F80]">{body}</p>
    </div>
  );
}

/* -----------------------------------------------------------------------------
   Product tour
----------------------------------------------------------------------------- */
function ProductTour() {
  return (
    <section className="px-6 py-24 md:py-28">
      <div className="mx-auto max-w-[1160px]">
        <SectionHead
          eyebrow="See it in action"
          title="One tool, every screen your front desk needs."
          body="Today, Schedule, Students, and Make-ups — all built around the same weekly rhythm, so nothing needs re-entering twice."
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <TourCard title="Today">
            <TourRow dot="#3F9142" label="Ella Johnson" trail="4:00 PM" />
            <TourRow dot="#3F9142" label="Hao Chen" trail="4:00 PM" />
            <TourRow dot="#D18109" label="Olivia Reyes" trail="00:04:12" />
          </TourCard>
          <TourCard title="Schedule">
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              {["Mon", "Wed"].map((day) => (
                <div key={day}>
                  <p className="font-baloo mb-1.5 text-center font-bold">
                    {day}
                  </p>
                  <div className="mb-1.5 rounded-[7px] border-[1.5px] border-[#D18109] px-1.5 py-1 text-center">
                    Math 2:00
                  </div>
                  <div className="rounded-[7px] border-[1.5px] border-[#3F9142] px-1.5 py-1 text-center">
                    Reading 2:30
                  </div>
                </div>
              ))}
            </div>
          </TourCard>
          <TourCard title="Students">
            <div className="mb-1 flex items-center gap-1.5 rounded-full border-[1.5px] border-[#C2C2C9] px-2.5 py-1.5 text-[11px] text-[#6B6F80]">
              <Search size={12} /> Search students…
            </div>
            <TourRow dot="#D18109" label="Ella J." trail="Grade 3" />
            <TourRow dot="#3F9142" label="Hao C." trail="Grade 5" />
          </TourCard>
          <TourCard title="Make-ups">
            <TourRow dot="#D1500F" label="Marcus T." pill="Offer" />
            <TourRow dot="#D1500F" label="Priya S." pill="Offer" />
          </TourCard>
        </div>
      </div>
    </section>
  );
}

function TourCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-[20px] border-[2.5px] border-[#25283E] bg-white shadow-[5px_6px_0_0_#25283E] transition hover:-translate-x-[3px] hover:-translate-y-[3px] hover:shadow-[8px_9px_0_0_#25283E]">
      <div className="font-baloo border-b-[2.5px] border-[#25283E] bg-[#F6F1E4] px-4 py-3 text-[13px] font-bold">
        {title}
      </div>
      <div className="flex min-h-[168px] flex-col justify-center gap-2 p-4">
        {children}
      </div>
    </div>
  );
}

function TourRow({
  dot,
  label,
  trail,
  pill,
}: {
  dot: string;
  label: string;
  trail?: string;
  pill?: string;
}) {
  return (
    <div className="flex items-center gap-2 rounded-[8px] border-[1.5px] border-[#C2C2C9] px-2.5 py-1.5 text-[12px]">
      <span
        className="h-[7px] w-[7px] flex-none rounded-full"
        style={{ backgroundColor: dot }}
      />
      {label}
      {trail ? (
        <span className="ml-auto text-[11px] text-[#6B6F80]">{trail}</span>
      ) : null}
      {pill ? (
        <span className="font-baloo ml-auto whitespace-nowrap rounded-full bg-[#D18109] px-2.5 py-0.5 text-[11px] font-bold text-white">
          {pill}
        </span>
      ) : null}
    </div>
  );
}

/* -----------------------------------------------------------------------------
   Parent communications
----------------------------------------------------------------------------- */
function ParentComms() {
  return (
    <section className="bg-[#F6F1E4] px-6 py-24 md:py-28">
      <div className="mx-auto grid max-w-[1160px] items-center gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <p className="font-chalk text-[26px] leading-none text-[#A6690A]">
            Stay in sync
          </p>
          <h2 className="font-baloo mt-2.5 text-[32px] font-extrabold leading-[1.15] tracking-tight md:text-[46px]">
            Parents stay informed. You stay focused.
          </h2>
          <p className="mt-[1.125rem] text-[16px] leading-[1.6] text-[#6B6F80] md:text-[18px]">
            Every reminder, absence alert, and make-up offer is sent
            automatically — branded as you. The same events surface in your
            in-app notifications, so you see at a glance what just happened.
          </p>
          <ul className="mt-7 space-y-3.5">
            <FeatureBullet>
              Day-of reminders go out each morning automatically
            </FeatureBullet>
            <FeatureBullet>
              Marked absent? Parent gets an email instantly, and you see it
              on your dashboard
            </FeatureBullet>
            <FeatureBullet>
              Make-up offers include a one-tap accept/decline link for
              parents
            </FeatureBullet>
            <FeatureBullet>
              Per-student email opt-out honored, no extra config
            </FeatureBullet>
          </ul>
        </div>

        <div className="flex flex-col gap-[1.125rem]">
          <EmailMockup />
          <BellMockup />
        </div>
      </div>
    </section>
  );
}

function FeatureBullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-[15px] font-medium leading-[1.55]">
      <span className="mt-0.5 flex h-[1.375rem] w-[1.375rem] flex-none items-center justify-center rounded-full border-2 border-[#3F9142] bg-[#E3F3E1] text-[#3F9142]">
        <Check size={12} strokeWidth={3} />
      </span>
      {children}
    </li>
  );
}

function EmailMockup() {
  return (
    <div className="overflow-hidden rounded-[20px] border-[2.5px] border-[#25283E] bg-white shadow-[6px_7px_0_0_#25283E]">
      <div className="p-5">
        <div className="mb-4 flex items-center gap-2.5">
          <div className="font-baloo flex h-9 w-9 items-center justify-center rounded-[12px] border-2 border-[#25283E] bg-[#FBE8C6] text-[15px] font-extrabold text-[#A6690A]">
            S
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-baloo truncate text-[14px] font-bold">
              Spring Valley Learning Center
            </p>
            <p className="truncate text-[11px] text-[#6B6F80]">
              noreply@svlearning.com → o.johnson@gmail.com
            </p>
          </div>
        </div>
        <p className="font-baloo mb-1.5 text-[16px] font-bold text-[#A6690A]">
          Reminder: Ella has class today
        </p>
        <p className="mb-3 text-[14px] leading-[1.6] text-[#3A3F5C]">
          Hi Olivia, just a reminder that <strong>Ella</strong> has class
          today.
        </p>
        <div className="mb-3 rounded-[14px] border-2 border-dashed border-[#C2C2C9] bg-[#F6F1E4] px-3 py-2.5">
          <p className="font-baloo text-[13px] font-bold">Monday, May 24</p>
          <p className="font-mono text-[12px] text-[#6B6F80]">
            4:00 PM – 4:30 PM
          </p>
          <p className="mt-0.5 text-[11px] text-[#6B6F80]">Early Learning</p>
        </div>
        <p className="text-[14px] text-[#3A3F5C]">
          See you there! — Spring Valley Learning Center
        </p>
      </div>
    </div>
  );
}

function BellMockup() {
  return (
    <div className="overflow-hidden rounded-[20px] border-[2.5px] border-[#25283E] bg-white shadow-[6px_7px_0_0_#25283E]">
      <div className="flex items-center gap-2.5 border-b-[2.5px] border-[#25283E] bg-[#F6F1E4] px-[1.125rem] py-3.5">
        <Bell size={16} className="text-[#25283E]" />
        <p className="font-baloo flex-1 text-[14px] font-bold">
          Notifications
        </p>
        <p className="text-[11px] text-[#6B6F80]">Just now</p>
      </div>
      <NotifRow
        title="Ella Johnson enrolled in Early Learning"
        sub="Mon 4:00 PM"
        time="2m ago"
        dot="#D18109"
      />
      <NotifRow
        title="Hao Chen marked absent"
        sub="Regular Class · 4:00 PM"
        time="14m ago"
        dot="#D1500F"
      />
      <NotifRow
        title="Make-up offer sent to Olivia"
        sub="Fri 5:00 PM — awaiting response"
        time="1h ago"
        dot="#3F9142"
      />
    </div>
  );
}

function NotifRow({
  title,
  sub,
  time,
  dot,
}: {
  title: string;
  sub: string;
  time: string;
  dot: string;
}) {
  return (
    <div className="flex items-start gap-2.5 border-b border-dashed border-[#C2C2C9] px-[1.125rem] py-3 last:border-b-0">
      <span
        className="mt-1.5 inline-block h-2 w-2 flex-none rounded-full"
        style={{ backgroundColor: dot }}
      />
      <div className="min-w-0 flex-1">
        <p className="text-[13px] font-medium leading-snug">{title}</p>
        <p className="mt-0.5 text-[11px] text-[#6B6F80]">{sub}</p>
      </div>
      <p className="flex-none whitespace-nowrap text-[10px] text-[#6B6F80]">
        {time}
      </p>
    </div>
  );
}

/* -----------------------------------------------------------------------------
   Reminder showcase
----------------------------------------------------------------------------- */
function ReminderShowcase() {
  return (
    <section className="px-6 py-24 md:py-28">
      <div className="mx-auto max-w-[1160px]">
        <SectionHead
          eyebrow="Every message, already written"
          title="Three emails you'll never type yourself."
          body="Each one fires on its own trigger, branded as your center, with no template to maintain."
        />
        <div className="grid gap-6 md:grid-cols-3">
          <ReminderCard
            tag="Day-of reminder"
            tagBg="#FBE8C6"
            tagColor="#A6690A"
            Icon={Calendar}
            subject="Ella has class today"
            body="Sent automatically each morning for every session that day, while the student is still expected."
            slot="Mon 4:00 PM · Early Learning"
          />
          <ReminderCard
            tag="Absence alert"
            tagBg="#FBE4D8"
            tagColor="#D1500F"
            Icon={AlertCircle}
            subject="Hao missed class today"
            body="Sent the moment a session ends with no check-in — the parent and your dashboard find out at the same time."
            slot="Regular Class · 4:00 PM"
          />
          <ReminderCard
            tag="Make-up offer"
            tagBg="#E3F3E1"
            tagColor="#3F9142"
            Icon={Check}
            subject="A make-up spot for Olivia"
            body="One-tap accept/decline link — the parent picks a session, and it lands straight on your Today page."
            slot="Fri 5:00 PM · open spot"
          />
        </div>
      </div>
    </section>
  );
}

function ReminderCard({
  tag,
  tagBg,
  tagColor,
  Icon,
  subject,
  body,
  slot,
}: {
  tag: string;
  tagBg: string;
  tagColor: string;
  Icon: LucideIcon;
  subject: string;
  body: string;
  slot: string;
}) {
  return (
    <div className="overflow-hidden rounded-[20px] border-[2.5px] border-[#25283E] bg-white shadow-[5px_6px_0_0_#25283E]">
      <div
        className="font-baloo flex items-center gap-2 border-b-[2.5px] border-[#25283E] px-4 py-2.5 text-[13px] font-bold"
        style={{ backgroundColor: tagBg, color: tagColor }}
      >
        <Icon size={15} /> {tag}
      </div>
      <div className="p-[1.125rem]">
        <p className="font-baloo mb-1.5 text-[15px] font-bold">{subject}</p>
        <p className="mb-3 text-[13px] leading-[1.6] text-[#3A3F5C]">
          {body}
        </p>
        <div className="rounded-[12px] border-2 border-dashed border-[#C2C2C9] bg-[#F6F1E4] px-3 py-2 text-[12px]">
          {slot}
        </div>
      </div>
    </div>
  );
}

/* -----------------------------------------------------------------------------
   How it works
----------------------------------------------------------------------------- */
function HowItWorks() {
  return (
    <section id="how" className="bg-[#F6F1E4] px-6 py-24 md:py-28">
      <div className="mx-auto max-w-[1160px]">
        <SectionHead eyebrow="How it works" title="Paper to digital, in one evening." />
        <div className="grid gap-5 md:grid-cols-3">
          <StepCard
            n={1}
            title="Set up your center"
            body="Add operating hours, classrooms, and weekly time slots. Upload your logo and pick your brand color. Invite your team."
          >
            <div className="flex w-full flex-col gap-2">
              <ScheduleRow dot="#D18109" time="2:00–2:30" label="Math" />
              <ScheduleRow dot="#3F9142" time="2:30–3:00" label="Reading" />
              <ScheduleRow dot="#D18109" time="3:00–3:30" label="Math" />
            </div>
          </StepCard>
          <StepCard
            n={2}
            title="Add your students"
            body="Enter each student once — parent contact info lives right on the record. Assign them to a classroom and time slot. Parents get a confirmation automatically."
          >
            <div className="w-full text-[13px] font-medium">
              {["Ella Johnson", "Hao Chen", "Olivia Reyes"].map((n, i) => (
                <div
                  key={n}
                  className={`flex items-center justify-between py-1.5 ${
                    i < 2 ? "border-b border-dashed border-[#C2C2C9]" : ""
                  }`}
                >
                  <span>{n}</span>
                  <span className="text-[11px] font-bold text-[#3F9142]">
                    Added
                  </span>
                </div>
              ))}
            </div>
          </StepCard>
          <StepCard
            n={3}
            title="Run calmer"
            body="The Today page opens to the next session. Check-ins are one tap. Reminders fire each morning. Make-ups never slip through the cracks."
          >
            <div className="flex items-center gap-2.5 rounded-[14px] border-[2.5px] border-[#25283E] bg-white px-[1.125rem] py-2.5 shadow-[4px_5px_0_0_#25283E]">
              <span className="inline-block h-2 w-2 animate-[lp-breathe_2.4s_ease-in-out_infinite] rounded-full bg-[#D18109] motion-reduce:animate-none" />
              <span className="font-baloo text-[18px] font-bold text-[#A6690A]">
                00:14:32
              </span>
            </div>
          </StepCard>
        </div>
      </div>
    </section>
  );
}

function ScheduleRow({
  dot,
  time,
  label,
}: {
  dot: string;
  time: string;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2.5 rounded-[12px] border-2 border-[#25283E] bg-white px-3 py-2 text-[13px] font-medium">
      <span
        className="h-2.5 w-2.5 flex-none rounded-[3px]"
        style={{ backgroundColor: dot }}
      />
      {time}
      <span className="text-[#6B6F80]">{label}</span>
    </div>
  );
}

function StepCard({
  n,
  title,
  body,
  children,
}: {
  n: number;
  title: string;
  body: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-[22px] border-[2.5px] border-[#25283E] bg-white shadow-[5px_6px_0_0_#25283E] transition hover:-translate-x-[3px] hover:-translate-y-[3px] hover:shadow-[8px_9px_0_0_#25283E]">
      <div className="p-[1.625rem] pb-5">
        <div className="font-baloo flex h-[2.125rem] w-[2.125rem] items-center justify-center rounded-full border-2 border-[#25283E] bg-[#D18109] text-[15px] font-extrabold text-white">
          {n}
        </div>
        <h3 className="font-baloo mt-3.5 text-[18px] font-bold tracking-tight">
          {title}
        </h3>
        <p className="mt-2 text-[14px] leading-[1.65] text-[#6B6F80]">
          {body}
        </p>
      </div>
      <div className="min-h-[120px] border-t-[2.5px] border-[#25283E] bg-[#F6F1E4] p-5">
        {children}
      </div>
    </div>
  );
}

/* -----------------------------------------------------------------------------
   Stats
----------------------------------------------------------------------------- */
function Stats() {
  return (
    <section className="bg-[#25283E] text-white">
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 md:grid-cols-3">
        <Stat figure="One tap" label="To check a student in. No paper, no clipboard." first />
        <Stat
          figure="Automatic"
          label="Absence detection — no admin has to remember."
        />
        <Stat figure="One evening" label="From signing up to the first real check-in." />
      </div>
    </section>
  );
}

function Stat({
  figure,
  label,
  first,
}: {
  figure: string;
  label: string;
  first?: boolean;
}) {
  return (
    <div
      className={`border-dashed border-white/25 px-7 py-[3.375rem] text-center md:border-l-2 ${
        first ? "md:border-l-0" : "border-t-2 md:border-t-0"
      } first:border-t-0`}
    >
      <p className="font-baloo text-[28px] font-extrabold text-[#D18109]">
        {figure}
      </p>
      <p className="mx-auto mt-2.5 max-w-[240px] text-[14px] leading-[1.6] text-white/80">
        {label}
      </p>
    </div>
  );
}

/* -----------------------------------------------------------------------------
   FAQ
----------------------------------------------------------------------------- */
const FAQS: { q: string; a: string }[] = [
  {
    q: "Do I need a credit card to start?",
    a: "No. Sign up and start running your center the same evening — a card is only needed if you decide to stay.",
  },
  {
    q: "Can it handle more than one location?",
    a: "Yes. Add a second center with its own hours, classrooms, and team. Tenant admins see everything; staff only see their own location.",
  },
  {
    q: "What if a parent doesn't want the emails?",
    a: "Each parent can opt out per student, right from their own settings — no extra configuration for you.",
  },
  {
    q: "Is my students' data handled responsibly?",
    a: "Built COPPA-aware and FERPA-friendly from day one — every student on the platform is a minor, so that's the baseline, not an add-on.",
  },
  {
    q: "Will it look like your product or mine?",
    a: "Yours. Your logo, your color, your sender name and address — on every page and every email parents see.",
  },
  {
    q: "How long does setup actually take?",
    a: "Most centers are live the same evening: add your hours and classrooms, add your students, and the first reminder goes out automatically the next morning.",
  },
];

function FAQ() {
  return (
    <section className="px-6 py-24 md:py-28">
      <div className="mx-auto max-w-[1160px]">
        <SectionHead eyebrow="Questions" title="Before you start." />
        <div className="mx-auto flex max-w-[760px] flex-col gap-3.5">
          {FAQS.map((item, i) => (
            <details
              key={item.q}
              className="group overflow-hidden rounded-[18px] border-[2.5px] border-[#25283E] bg-white"
              {...(i === 0 ? { open: true } : {})}
            >
              <summary className="font-baloo flex cursor-pointer list-none items-center justify-between gap-3 px-[1.375rem] py-[1.125rem] text-[16px] font-bold [&::-webkit-details-marker]:hidden">
                {item.q}
                <ChevronDown
                  size={18}
                  className="flex-none text-[#A6690A] transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="px-[1.375rem] pb-5 text-[14px] leading-[1.65] text-[#6B6F80]">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -----------------------------------------------------------------------------
   CTA strip
----------------------------------------------------------------------------- */
function CTAStrip() {
  return (
    <section className="bg-[#D18109] px-6 py-20 text-center text-white md:py-24">
      <div className="mx-auto max-w-[1000px]">
        <h2 className="font-baloo text-[32px] font-extrabold leading-[1.15] tracking-tight md:text-[46px]">
          Run your center calmer, starting tonight.
        </h2>
        <p className="mx-auto mt-4 max-w-[640px] text-[16px] leading-[1.6] text-white/90 md:text-[18px]">
          Set up your location, add your students, and welcome the first
          check-in — all in a single evening. Cancel any time.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/signup"
            className="font-baloo inline-flex items-center rounded-full bg-white px-8 py-4 text-[16px] font-bold text-[#A6690A] shadow-[0_6px_0_0_rgba(0,0,0,0.18)] transition hover:translate-y-0.5 hover:shadow-[0_4px_0_0_rgba(0,0,0,0.18)]"
          >
            Start free
          </Link>
          <Link
            href="/login"
            className="font-baloo inline-flex items-center rounded-full border-[2.5px] border-white/55 px-8 py-4 text-[16px] font-bold text-white transition hover:border-white hover:bg-white/10"
          >
            Sign in
          </Link>
        </div>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[14px] font-semibold text-white/90">
          <span className="inline-flex items-center gap-1.5">
            <Check size={14} strokeWidth={3} /> No credit card
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Check size={14} strokeWidth={3} /> Cancel anytime
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Check size={14} strokeWidth={3} /> COPPA-aware
          </span>
        </div>
      </div>
    </section>
  );
}

/* -----------------------------------------------------------------------------
   Footer
----------------------------------------------------------------------------- */
function Footer() {
  return (
    <footer className="border-t-4 border-[#D18109] bg-[#25283E] text-white">
      <div className="mx-auto max-w-[1160px] px-6 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            {/* The logo's navy wordmark has too little contrast directly on
                this navy footer, so it gets a light backing chip here only. */}
            <div className="mb-4 inline-flex items-center rounded-[10px] bg-white px-2.5 py-1.5">
              <Glyph size={22} />
            </div>
            <p className="max-w-xs text-[13px] leading-[1.65] text-white/70">
              The student-management platform for US supplemental learning
              centers. Daily check-ins, automatic absence detection, parent
              email reminders.
            </p>
          </div>
          <FooterCol
            title="Product"
            links={[
              ["Features", "#features"],
              ["How it works", "#how"],
              ["Sign in", "/login"],
              ["Start free", "/signup"],
            ]}
          />
          <FooterCol
            title="Get in touch"
            links={[["Contact", "mailto:hello@tryclasscadence.com"]]}
          />
        </div>
        <div className="mt-[3.25rem] flex flex-col items-center justify-between gap-3 border-t border-dashed border-white/25 pt-[1.375rem] text-[13px] text-white/65 md:flex-row">
          <p>© {new Date().getFullYear()} ClassCadence. All rights reserved.</p>
          <p>Made for centers, by people who&apos;ve worked the front desk.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: [string, string][];
}) {
  return (
    <div>
      <h4 className="font-baloo mb-3.5 text-[13px] font-bold text-[#D18109]">
        {title}
      </h4>
      <ul className="space-y-2.5">
        {links.map(([label, href]) => (
          <li key={label}>
            <Link href={href} className="text-[14px] text-white hover:text-[#D18109]">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
