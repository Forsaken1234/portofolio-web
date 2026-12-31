import Payslips from "./Payslips";
import type { ReactNode } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import AlphaDemo from "./AlphaDemo";
import { Chapter, ChapterBar } from "./Chapters";
import CountUp from "./CountUp";
import "@fontsource-variable/rubik";
import "@fontsource-variable/signika";
import Compare from "./Compare";
import Decisions from "./Decisions";
import WasteCost from "./WasteCost";
import Forecast from "./Forecast";
import { GITHUB } from "./Layout";
import Listings from "./Listings";
import Picture from "./Picture";
import Results from "./Results";
import Spec from "./Spec";
import Stage from "./Stage";
import Strip from "./Strip";
import { alphaSpec, ardellSpec, boothSpec, jiftSpec, malwareSpec, tsaitungSpec } from "./specs";

const tsaitungChapters = ["Buy", "Price", "Deliver", "Compare"];
// From the company's own website.
const tsaitungCompany: [number, string, string][] = [
  [100, "", "partner farms"],
  [1000, "", "restaurant customers"],
  [98.98, "%", "delivered on time"],
  [6, "", "metropolitan areas"],
];
const tsaitungNumbers = [
  ["200+", "merged changes"],
  ["1,000+", "products priced by the service I built"],
  ["70%", "less effort setting prices by hand, staff told us"],
  ["80%", "of common order problems solved without support, users told us"],
];
const toolChanges = [
  ["Change it", "Buyers can edit and delete order lines."],
  ["Say why", "Buyers can add a note when they change an amount."],
  ["See the reasoning", "Each calculated price shows the reasoning behind it."],
  ["Trace it", "Buyers can open any required amount to see where it comes from."],
];

const problems = [
  {
    title: "The cost of waste was too low",
    body: [
      "Part of every delivery is trimmed off or thrown away, so the real cost per kilo is higher than the price paid. My first version added the waste rate on top of the price. That understates it.",
      "If 20% of a NT$50 kilo is lost, the 80% that’s left has to carry the full price: 50 ÷ 0.8 is NT$62.50, not NT$60. I corrected the sum in July 2025, then found the old one in a second place in October. A calculation this important should live in one place.",
    ],
  },
  {
    title: "Zero is not the same as empty",
    body: [
      "An empty price means nobody has set one. A price of zero means it’s free. The price tables mixed up the two, and it took me several fixes between August and November 2025 to sort out.",
      "Now, rows with a zero or missing price are dropped before an upload, so they can’t replace a real price.",
    ],
  },
  {
    title: "Reporting late deliveries automatically",
    body: [
      "I made the driver app compare each arrival with the restaurant’s delivery window. If the driver is late or early, it opens a ticket for the operations team, so nobody has to write one.",
      "It allows ten minutes either side. It also ignores early arrivals when the goods are left at an agreed spot instead of handed over.",
    ],
  },
];

const driver = [
  { src: "driver-1", alt: "Driver’s list of stops with delivery times, box counts and what each stop needs", cap: "See the day’s stops in order" },
  { src: "driver-2", alt: "One stop with a guide and delivery note, each with a ticked box above an I’ve arrived button", cap: "Tick off the instructions before arriving" },
  { src: "driver-3", alt: "Photo step showing an arrival photo and a signed form above a Complete button", cap: "Add photos as proof, then finish" },
];

const booth = [
  { src: "booth-1", alt: "Template screen offering a three-photo strip or a four-photo grid", cap: "Choose a layout" },
  { src: "booth-2", alt: "Camera screen with timer, effect and capture controls above three photo slots", cap: "Take photos, and delete any one to retake it" },
  { src: "booth-3", alt: "Frame screen showing the finished photo strip above a row of frame colours", cap: "Pick a frame and download" },
];

function About({ title, tech, children }: { title: string; tech: string; children: ReactNode }) {
  return (
    <div className="about">
      <h2>{title}</h2>
      <div>
        <p>{children}</p>
        <p className="meta">{tech}</p>
      </div>
    </div>
  );
}

function Facts({ items }: { items: [string, string][] }) {
  return (
    <>
      <dl className="facts">
        {items.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <p className="jump"><a href="#spec">Go to the full specification</a></p>
    </>
  );
}

const alphaChapters = ["Hire", "Train", "Schedule", "Pay", "Listen"];
// From the company's own website.
const alphaCompany: [number, string, string][] = [
  [5, "+", "major brands"],
  [50, "+", "stores"],
  [18, "", "new stores in 2026"],
  [3, "", "stores overseas"],
  [673634, "", "members"],
];
const alphaNumbers = [
  ["3 days", "less work on payroll each month, by our estimate"],
  ["80%", "less work checking overtime, by our estimate"],
  ["60%+", "less HR time assigning, tracking and chasing training, by our estimate"],
  ["22,000+", "guest survey replies in the first 10 weeks"],
];

const alphaBest = [
  {
    title: "A new HR system, and its payroll engine",
    what: "I led its development and wrote most of the code that turns shifts, clock-ins, leave, insurance, tax and bonuses into pay for more than 700 staff. Before it runs, checks list missing or wrong data, so HR can fix it before payday.",
    hard: "One rule can affect many others. So I built a tool that works out a past month with the old code and the new, and compares 20 amounts for every person.",
  },
  {
    title: "A training platform, taken live",
    what: "A colleague started it in July. I took it on in August, and it went live on 30 November: courses, exams, assignments, reminders and progress for the whole company. HR now spends over 60% less time assigning, tracking and chasing training.",
    hard: "A video can’t be skipped to the end, and an exam can’t be opened early. The server decides, not the page.",
  },
  {
    title: "Overtime, from the shop floor to the payslip",
    what: "Store managers confirm each day’s hours. At the end of the cycle, each store sends one approval, and payroll reads the approved hours.",
    hard: "It has to stay correct when a shift changes later, someone works at another store, or the approval service is down. The monthly legal limit is checked too.",
  },
  {
    title: "Rules HR can change without a developer",
    what: "Attendance, overtime and bonus rules used to be fixed in the code. HR can now set 21 of them for each person.",
    hard: "A setting can be stricter than the law, but never looser. I ran three months of bonuses with the old code and the new, and every amount matched.",
  },
  {
    title: "From interview to signed contract",
    what: "When an interview is approved in Lark, the contract is made from its details, HR reviews it, and the signing link is emailed. Anyone who hasn’t signed gets a reminder. More than 500 contracts were sent in about three months.",
    hard: "HR can countersign many contracts at once. The system finds the seal boxes on each PDF and stamps the right seal, and one bad file doesn’t stop the rest.",
  },
  {
    title: "Surveys that show who joined",
    what: "54 restaurants across 5 brands use the survey platform. I built the screens where a store reads its results and sees who joined afterwards. About 50% of non-members who answered later became members.",
    hard: "Someone may join days later. Their first answer still counts as a non-member’s, so the joining rate stays honest.",
  },
];

function Company({ name, figures, note, children }: { name: string; figures: [number, string, string][]; note: string; children: ReactNode }) {
  return (
    <section className="company">
      <i className="badge" />
      <h2>About {name}</h2>
      <blockquote>{children}</blockquote>
      <dl>
        {figures.map(([n, unit, what]) => (
          <div key={what}>
            <dt>{what}</dt>
            <dd><CountUp to={n} />{unit && <small>{unit}</small>}</dd>
          </div>
        ))}
      </dl>
      <p>{note}</p>
    </section>
  );
}

export function Alpha() {
  return (
    <article className="case branded alpha">
      <div className="wrap">
        <header className="open">
          <div>
            <h1>Software for a restaurant group</h1>
            <p className="lead">
              Alpha Dining Group runs restaurants in Taiwan, with more than 700 staff. I work on
              the systems that hire, train, schedule and pay them, and hear from their guests.
            </p>
          </div>
          <div className="logo" role="img" aria-label="Alpha Dining Group logo">
            <i className="mark" />
            <i className="wordmark" />
            <p lang="zh-Hant" aria-hidden="true">阿爾法餐飲集團</p>
          </div>
          <dl className="size">
            {alphaNumbers.map(([n, what]) => (
              <div key={what}>
                <dt>{what}</dt>
                <dd>{n}</dd>
              </div>
            ))}
          </dl>
        </header>

        <Company name="Alpha" figures={alphaCompany} note="The company’s own words and figures, from its website.">
          Ahead of the times, shaping a new landscape of Asian dining
        </Company>

        <Facts items={[
          ["My role", "Associate full-stack engineer. I led the development of the HR system"],
          ["When", "March 2026 to now"],
          ["Built with", "TypeScript, Next.js, Python, FastAPI, PostgreSQL"],
        ]} />

        <section className="feature proudest">
          <h2 className="big">What I’m proudest of</h2>
          <div className="problems four">
            {alphaBest.map(({ title, what, hard }) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{what}</p>
                <p><strong>The hard part.</strong> {hard}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="feature">
          <h2 className="big">The system, part by part</h2>
          <p className="note">
            These are the real screens with invented data. I translated the labels from Chinese for this page. “Try it”
            opens a small sketch I made of the same idea.
          </p>
        </section>

        <div className="chapters">
        <ChapterBar names={alphaChapters} />
        <Chapter name="Hire" title="Contracts signed online" tech="Next.js, FastAPI, PostgreSQL, Google Calendar. Built with teammates." text={<p>
          New staff get their contract as a link and sign it online. I built the first
            version of the link to Lark: an approved interview becomes a contract, goes to HR for review, and is emailed
            to the new hire. I also added reminders, countersigning in batches and a history for each contract. I also added video call links to interview invitations.
        </p>}>
          <Stage title="Contracts" demo={<AlphaDemo only="Contracts" />} views={[
            { label: "One contract", name: "alpha-contract", w: 1980, h: 928, alt: "Kelly Wang’s contract, with its history: created, emailed, signed, countersigned", caption: "One contract, with each step and when it happened." },
            { label: "All contracts", name: "alpha-contracts", w: 2280, h: 650, alt: "List of contracts for new staff, with who has signed and who hasn’t", caption: "HR’s list, showing who has signed and who hasn’t." },
          ]} />
        </Chapter>

        <Chapter name="Train" title="Training that shows who needs help" tech="Next.js, FastAPI, PostgreSQL, Google Cloud Storage. I built most of it." text={<p>
          HR builds courses from videos, documents and quizzes, and assigns them to people or whole departments.
            One screen shows how far each person has got, who is late and by how many days, and exports it to Excel. A
            video counts only after 95% of it has been watched. Reminders skip anyone who has finished.
        </p>}>
          <Stage title="Training" demo={<AlphaDemo only="Training" />} views={[
            { label: "What staff see", name: "alpha-courses", w: 2128, h: 1250, alt: "One person’s three courses: service, food safety, and workplace safety. One is six days overdue.", caption: "One person’s courses. One is late, and one is under way." },
            { label: "What HR sees", name: "alpha-training", w: 2280, h: 1040, alt: "Training completion for seven parts of the company, from 22% to 71%, lowest first", caption: "The same training across the whole group. Whoever needs help most comes first." },
          ]} />
        </Chapter>

        <Chapter name="Schedule" title="Planning shifts around people" tech="Next.js, FastAPI, PostgreSQL, Lark. Built with teammates." text={<p>
          Staff mark the days they can work and the days they want off, and managers see this while they plan. A clash
            gives a warning but doesn’t block them, because they may have already talked about it. Leave and overtime
            are approved in Lark, the company’s chat app.
        </p>}>
          <Stage title="Shifts" demo={<AlphaDemo only="Shifts" />} views={[
            { label: "Real screen", name: "alpha-shifts", w: 2164, h: 984, alt: "Shift planner for one store, with the front of house and kitchen teams and their shifts for eight days", caption: "One store’s planner, with each person’s hours and days off beside their name." },
          ]} />
        </Chapter>

        <Chapter name="Pay" title="A payslip people can check" tech="Next.js, FastAPI, PostgreSQL, Lark. I designed and built it." text={<p>
          The old payslip showed only amounts, so nobody could see how a deduction was worked out. I redesigned it: each
          insurance deduction now shows its sum, and overtime shows the hours and pay at each rate. Payslips arrive in
          Lark, the company’s chat app, or by email if Lark can’t reach someone. HR can preview any payslip before it’s
          sent, or export them as encrypted PDFs.
        </p>}>
          <Payslips />
          <section className="side payday">
          <div className="prose">
            <h3>When a report looks right but isn’t</h3>
            <p>
              Here’s a made-up example. Kelly moves from Riverside to Harbour, and nobody records it. Riverside keeps
              paying for her, and its report still looks normal. Nothing on the screen says a fact is missing.
            </p>
            <p>
              That’s why cost reports use the store saved with each payslip. A move entered late can’t quietly change a
              past month.
            </p>
            <p>
              This chart is my own idea for showing what a report doesn’t know. Whether marks like these really help
              people is what I’d like to study next.
            </p>
          </div>
          <AlphaDemo only="Payroll" />
        </section>
        </Chapter>

        <Chapter name="Listen" title="Hearing from guests" tech="Next.js, FastAPI, PostgreSQL, LINE. Built with teammates." text={<p>
          Guests scan a code in the restaurant, answer a few questions and get a coupon in LINE. I added questions
            that depend on earlier answers, analysis screens, and coupon settings and QR codes for each store. I also built
            the page that shows which guests became members after a survey.
        </p>}>
          <Stage title="Surveys" demo={<AlphaDemo only="Surveys" />} views={[
            { label: "Real screen", name: "alpha-survey", w: 1960, h: 1544, alt: "Answers to three questions: an average of 4.1 stars, the favourite dish, and whether guests would come back", caption: "What the store sees after 46 replies." },
          ]} />
        </Chapter>
        </div>

        <section className="feature">
          <About title="What changed" tech="The time saved is our own estimate, not a timed study.">
            Monthly payroll takes about three days less. Checking overtime used to take about a day, one record at a
            time, and now takes about 80% less work. HR spends over 60% less time assigning, tracking and chasing training. Missing rest days are caught before shifts are published. A move entered late can’t change a past month’s
            costs. A guest is no longer promised a coupon the nightly check knows can’t be sent.
          </About>
        </section>
        <section className="feature wonder">
          <h2>The question it left me with</h2>
          <p className="big">When a payslip shows its own sums, do people really check it, or just trust it more?</p>
          <p>The payslip now shows how a deduction was worked out. I don’t know yet whether that helps someone spot a mistake.</p>
        </section>
        <Spec {...alphaSpec} />
      </div>
    </article>
  );
}

export function Tsaitung() {
  return (
      <article className="case branded tsaitung">
        <div className="wrap">
          <header className="open">
            <div>
              <h1>Software for a fresh produce supplier</h1>
              <p className="lead">
                Tsaitung (菜蟲農食) supplies fresh produce to restaurants. I joined as an intern in 2024, became a
                junior full-stack engineer in 2025, and worked on the tools its staff use every day.
              </p>
            </div>
            <div className="logo" role="img" aria-label="Tsaitung logo">
              <i className="mark" />
              <b lang="zh-Hant">菜蟲農食</b>
              <p>Tsaitung</p>
            </div>
            <dl className="size">
              {tsaitungNumbers.map(([n, what]) => (
                <div key={what}>
                  <dt>{what}</dt>
                  <dd>{n}</dd>
                </div>
              ))}
            </dl>
          </header>

          <Company name="Tsaitung" figures={tsaitungCompany} note="The company’s own words and figures, from its website. I translated them.">
            <span lang="zh-Hant">從產地到餐桌的完美銜接</span>
            <small>From the farm to the table, without a gap</small>
          </Company>

          <Facts items={[
            ["My role", "Front-end intern, then junior full-stack engineer"],
            ["When", "July 2024 to February 2026"],
            ["Built with", "TypeScript, Next.js, Python, FastAPI, MongoDB"],
          ]} />

          <div className="split">
            <div className="prose">
              <h2>The buyer often knows more than the data</h2>
              <p>
                Fresh produce spoils quickly. Buy too much and it’s thrown away; buy too little and a restaurant goes
                without. An experienced buyer may know about a storm or a poor harvest before the numbers show it.
              </p>
              <p>
                Between May 2025 and January 2026, we gave staff more ways to question a number, change it and say why.
              </p>
            </div>
            <ol className="timeline">
              {toolChanges.map(([when, what]) => (
                <li key={when}>
                  <span>{when}</span>
                  <p>{what}</p>
                </li>
              ))}
            </ol>
          </div>

          <section className="feature proudest">
            <h2 className="big">Three problems I worked through</h2>
            <div className="problems">
              {problems.map((p) => (
                <div key={p.title}>
                  <h3>{p.title}</h3>
                  {p.body.map((t) => <p key={t}>{t}</p>)}
                </div>
              ))}
            </div>
          </section>

          <section className="feature">
            <h2 className="big">A vegetable’s journey, step by step</h2>
            <p className="note">
              These are the real screens with invented data. I translated the labels from Chinese for this page. “Try it”
              opens something small I made about the same decision.
            </p>
          </section>

          <div className="chapters">
          <ChapterBar names={tsaitungChapters} />
          <Chapter name="Buy" title="Suggested orders, decided by the buyer" tech="Next.js, TypeScript, React Query. Built with teammates." text={<p>
              The system compares what’s needed with what’s in stock or arriving, then suggests how much to buy from
              each supplier. The buyer can enter a different amount and leave a note to explain it.
            </p>}>
            <Stage title="Buying" demo={<Decisions />} views={[
              { label: "Real screen", name: "ts-purchasing", w: 2880, h: 1920, alt: "Purchasing table with cabbage opened to show three suppliers, their costs with waste included, and editable amounts", caption: "Cabbage opened to show its suppliers. The buyer can change any amount." },
            ]} />
          </Chapter>

          <Chapter name="Price" title="Prices for 1,000 products" tech="FastAPI, MongoDB, Next.js, Google Sheets" text={<p>
              I built this screen and the service behind it. It prices more than 1,000 products. Anything priced below cost rises to the top in orange or red. Purple marks a
              price that someone set by hand.
            </p>}>
            <Stage title="Pricing" demo={<WasteCost />} views={[
              { label: "Close-up", name: "ts-prices", w: 1484, h: 968, alt: "Close-up of the price table. Tomato is orange and broccoli is red because each costs more than it sells for", caption: "Tomato and broccoli cost more than they sell for, so they move to the top." },
              { label: "Whole screen", name: "ts-pricing", w: 3360, h: 1700, alt: "Price table with two items priced below cost highlighted at the top, and cabbage opened to show its three products", caption: "Two items priced below cost, moved to the top." },
            ]} />
          </Chapter>

          <Chapter name="Deliver" title="The driver app" tech="React, Vite, TypeScript, Mantine. Designed by me, built with teammates." text={<p>
              I designed this app from start to finish. It suggests a route, but drivers can choose their own. They tick off a stop’s instructions before marking it as
              reached, then add photos as proof. If a delivery is early or late, the app can open a ticket for the
              operations team.
            </p>}>
            <div className="phones">
              {driver.map((d) => (
                <figure key={d.src}>
                  <Picture name={d.src} alt={d.alt} w={780} h={1600} sizes="(max-width: 860px) 60vw, 22vw" phone />
                  <figcaption>{d.cap}</figcaption>
                </figure>
              ))}
            </div>
          </Chapter>

          <Chapter name="Compare" title="Comparing sales between two periods" tech="Next.js, TypeScript, Recharts, Flask" text={<p>
              Managers can compare any two periods to see which customers are growing, which are ordering less and
              which have stopped, then export the figures.
            </p>}>
            <div className="both">
              <Stage title="Comparing" views={[{ label: "Overview", name: "ts-overview", w: 2720, h: 1800, alt: "Business overview with totals, top customers and top products", caption: "Totals, top customers and top products." }]} />
              <Stage title="Comparing" views={[{ label: "Trends", name: "ts-trends", w: 2720, h: 1800, alt: "Revenue and order charts by week, split by customer group", caption: "Sales and orders by week, split by customer group." }]} />
            </div>
          </Chapter>
          </div>

          <section className="feature">
            <About title="What changed" tech="Restaurant ordering app: Next.js, TypeScript">
              Staff told us they spend about 70% less effort setting prices by hand. Restaurants can report a problem
              with a photo, and going by their feedback, they solve about 80% of the common ones without contacting
              support. These figures come from what users told us, not from a timed study.
            </About>
          </section>
          <section className="feature wonder">
            <h2>The question it left me with</h2>
            <p className="big">When a buyer knows more than the data, how should the screen listen?</p>
            <p>Buyers can change an amount and say why. I’d like to know when they trust the suggestion, when they don’t, and whether their notes could improve the next one.</p>
          </section>
          <Spec {...tsaitungSpec} />
        </div>
      </article>
  );
}

/** The top of a smaller project's page: what it is, a way in, a picture of it and four true numbers. */
function Opening({ title, lead, open, code, more, numbers, children }: {
  title: string; lead: ReactNode; open?: [string, string]; code: string; more?: [string, string]; numbers: string[][]; children: ReactNode;
}) {
  return (
    <header className="open">
      <div>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        <p className="actions">
          {open && <a className="view" href={open[1]}>{open[0]} <FiArrowUpRight aria-hidden="true" /></a>}
          <a className={open ? "button quiet" : "view"} href={code}>See the code{!open && <> <FiArrowUpRight aria-hidden="true" /></>}</a>
          {more && <a className="button quiet" href={more[1]}>{more[0]}</a>}
        </p>
      </div>
      <div className="piece" aria-hidden="true">{children}</div>
      <dl className="size">
        {numbers.map(([n, what]) => (
          <div key={what}>
            <dt>{what}</dt>
            <dd>{n}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}

function Lessons({ title, items }: { title: string; items: string[][] }) {
  return (
    <section className="feature proudest">
      <h2 className="big">{title}</h2>
      <div className={items.length === 4 ? "problems four" : "problems"}>
        {items.map(([k, v]) => (
          <div key={k}>
            <h3>{k}</h3>
            <p>{v}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const PIECE = "(max-width: 860px) 88vw, 36vw";
const boothChapters = ["Snap", "Try", "Fix"];

export function Photobooth() {
  return (
    <article className="case branded booth">
      <div className="wrap">
        <Opening
          title="A photo booth 21,000 people visited"
          lead="PhotoboothCS turns a phone or laptop into a photo booth. Choose a layout, take the photos, pick a frame and save the strip. There’s no app to install."
          open={["Try PhotoboothCS", "https://photoboothcs.vercel.app/"]}
          code={`${GITHUB}/photobox-web`}
          numbers={[
            ["21,000+", "visitors in its first month"],
            ["3", "screens, from layout to download"],
            ["8", "photo effects"],
            ["0", "photos uploaded. They stay in the browser"],
          ]}
        >
          <Picture name="booth-2" alt="" w={780} h={1600} sizes="(max-width: 860px) 40vw, 17vw" phone first />
          <Picture name="booth-3" alt="" w={780} h={1600} sizes="(max-width: 860px) 40vw, 17vw" phone first />
        </Opening>
        <Facts items={[
          ["My part", "Camera, photo capture and image download"],
          ["Team", "Me and one collaborator, who led most of the visual design"],
          ["Built with", "React, TypeScript, Material UI, 2025"],
        ]} />

        <div className="chapters">
          <ChapterBar names={boothChapters} />
          <Chapter name="Snap" title="Three screens, start to finish" tech="React, Material UI, the browser’s camera" text={<p>
              Visitors choose a strip or a grid, take each photo with a countdown, then pick a frame. Any photo can be
              deleted and taken again.
            </p>}>
            <div className="phones">
              {booth.map((b) => (
                <figure key={b.src}>
                  <Picture name={b.src} alt={b.alt} w={780} h={1600} sizes="(max-width: 860px) 60vw, 22vw" phone />
                  <figcaption>{b.cap}</figcaption>
                </figure>
              ))}
            </div>
          </Chapter>
          <Chapter name="Try" title="Fill a strip yourself" tech="A small copy I made for this page" text={<p>
              Take three photos, press one to take it again, then change the frame colour. This one uses drawings, so
              it won’t ask for your camera.
            </p>}>
            <Strip />
          </Chapter>
          <Chapter name="Fix" title="Two things we made simpler" tech="HTML canvas, CSS" text={<p>
              One keeps the camera in the right shape. The other takes away a page.
            </p>}>
            <div className="problems two">
              <div>
                <h3>The camera on iPhones</h3>
                <p>
                  On iPhones, the camera preview didn’t keep the landscape shape the photo strip needed. I first tried
                  rotating the video to force it into landscape, then replaced that with a fixed 16:9 frame that
                  behaves the same on every screen.
                </p>
              </div>
              <div>
                <h3>One page fewer</h3>
                <p>
                  Downloading used to have its own page. My collaborator moved it onto the frame screen, so people now
                  save the strip where they finish designing it.
                </p>
              </div>
            </div>
          </Chapter>
        </div>
        <Spec {...boothSpec} />
      </div>
    </article>
  );
}

const malwareChapters = ["Fool", "Test", "Doubt"];

export function Malware() {
  return (
    <article className="case branded attack">
      <div className="wrap">
        <Opening
          title="Fooling a malware classifier"
          lead="A malware file can be turned into a grayscale image and sorted by how it looks. I wanted to know how easily a network that does this can be misled."
          code={`${GITHUB}/Adversarial-Attack-and-Defense-`}
          more={["Related: detecting DDoS traffic", `${GITHUB}/ddos-attack`]}
          numbers={[
            ["33 of 40", "images right before the attack"],
            ["4 of 40", "right after it, with the same network"],
            ["10%", "is the most any pixel was changed"],
            ["400", "images, from 20 malware families"],
          ]}
        >
          <figure><img src="/work/malware-before.png" width="364" height="364" alt="" /><figcaption>Read as family 12, correct</figcaption></figure>
          <figure><img src="/work/malware-after.png" width="364" height="364" alt="" /><figcaption>Read as family 4, wrong</figcaption></figure>
        </Opening>
        <Facts items={[
          ["Study", "Machine learning security, 2025"],
          ["Images", "360 to train the network, 40 to test it"],
          ["Built with", "Python, TensorFlow, scikit-learn"],
        ]} />

        <div className="chapters">
          <ChapterBar names={malwareChapters} />
          <Chapter name="Fool" title="Same picture, different answer" tech="Fast gradient sign method, TensorFlow" text={<p>
              Drag the line. The right side has been attacked: every pixel moved by at most 10% of the full range from
              black to white. The changes aren’t random. They’re worked out from the network itself, so each one pushes
              it towards a mistake.
            </p>}>
            <Compare />
          </Chapter>
          <Chapter name="Test" title="Four tests, 40 images each" tech="Coloured squares are right answers. They show the count, not which images." text={<p>
              I attacked the network in two ways: changing the images it’s tested on, and mislabelling images it learns
              from. Then I tried to make it stronger.
            </p>}>
            <Results />
          </Chapter>
          <Chapter name="Doubt" title="What this doesn’t show" tech="The limits of a small study" text={<p>
              One big result is clear, but three questions are still open.
            </p>}>
            <div className="problems">
              <div>
                <h3>Whether retraining helped</h3>
                <p>I scored the retrained network on normal images only. It still has to face the attack before I can call it a defence.</p>
              </div>
              <div>
                <h3>How much is luck</h3>
                <p>With 40 test images, one image is 2.5%. Small gaps, such as 33 against 31, could come from chance. The fall to 4 is too large for that.</p>
              </div>
              <div>
                <h3>Whether real malware could do it</h3>
                <p>I changed the image, not the program. Changing a working file in the same way, without breaking it, is a harder problem.</p>
              </div>
            </div>
          </Chapter>
        </div>
        <section className="feature wonder">
          <h2>The question it left me with</h2>
          <p className="big">When a model is wrong and nothing looks wrong, how should a screen warn people?</p>
          <p>The two pictures look the same to us, but the model gave different answers. A person seeing only the answer would have no reason to doubt it.</p>
        </section>
        <Spec {...malwareSpec} />
      </div>
    </article>
  );
}

const jiftChapters = ["Track", "Estimate", "Save", "Plan"];

export function Jift() {
  return (
    <article className="case branded jift">
      <div className="wrap">
        <Opening
          title="A household finance app"
          lead="JIFT records what a household earns and spends, shows where the money went, and estimates next month."
          open={["Open JIFT", "https://jiftt.vercel.app/"]}
          code={`${GITHUB}/smart-productivity`}
          numbers={[
            ["A", "the grade for this university project"],
            ["6 months", "of records behind each estimate"],
            ["80%", "of income spent, and it warns you"],
            ["0", "prediction servers. It learns in the browser"],
          ]}
        >
          <Picture name="jift-landing" alt="" w={1684} h={1300} sizes={PIECE} first />
        </Opening>
        <Facts items={[
          ["Project", "University special project, graded A"],
          ["My part", "I led a small team, and built the budget tracker, charts, alerts and predictions"],
          ["Built with", "Next.js, Convex, TensorFlow.js, 2024"],
        ]} />

        <Lessons title="How it estimates next month" items={[
          ["1. Add up", "Records are added up by month: income, and spending in each category."],
          ["2. Make examples", "Every six months in a row become one example. The month after is the answer to learn."],
          ["3. Train", "Small neural networks learn from those examples in the browser: one for income, and one for each category."],
          ["4. Estimate", "The latest six months go in, and next month comes out."],
        ]} />

        <div className="chapters">
          <ChapterBar names={jiftChapters} />
          <Chapter name="Track" title="Where the money went" tech="Next.js, Convex, Chart.js. The figures shown are sample data." text={<p>
              Spending is added up by week, month and year. A period is flagged when spending passes 80% of income, or
              when one category, such as food, takes more than a set share.
            </p>}>
            <Stage title="Tracking" views={[
              { label: "By week", name: "jift", w: 1684, h: 1300, alt: "JIFT dashboard with an expense form, high-spending alerts and a chart of weekly income and expenses", caption: "Add an expense, and see which weeks went over." },
              { label: "By month", name: "jift-monthly", w: 1684, h: 1300, alt: "Line chart and table of monthly income and expenses from January 2024 to June 2025", caption: "Eighteen months of income and spending." },
            ]} />
          </Chapter>
          <Chapter name="Estimate" title="What next month may cost" tech="TensorFlow.js. The figures shown are sample data." text={<p>
              It estimates next month’s income and each kind of spending. Press “Try it” and drag a month to see how the
              past changes the estimate.
            </p>}>
            <Stage title="Estimating" demo={<Forecast />} views={[
              { label: "Real screen", name: "jift-predict", w: 1684, h: 1300, alt: "Next month’s predicted income, total expenses and expenses by category", caption: "Income first, then each kind of spending." },
            ]} />
          </Chapter>
          <Chapter name="Save" title="The rest of the year" tech="Convex, Chakra UI. The figures shown are sample data." text={<p>
              Set a savings target for the year. JIFT works out how much to save each month, and warns when the target is
              at risk. Ask for advice, and an AI assistant suggests where to cut back.
            </p>}>
            <Stage title="Saving" views={[
              { label: "Real screen", name: "jift-savings", w: 1684, h: 1300, alt: "Savings target screen with the amount still needed, a monthly suggestion and a warning", caption: "What’s still needed, and what that means each month." },
            ]} />
          </Chapter>
          <Chapter name="Plan" title="Keeping track of what to do" tech="React Table, Convex. The tasks shown are sample data." text={<p>
              Money jobs, such as comparing electricity plans, sit in a task list beside the budget. Each task has a
              status, a label and a priority, and the list can be searched, filtered and sorted.
            </p>}>
            <Stage title="Planning" views={[
              { label: "Real screen", name: "jift-tasks", w: 1684, h: 1300, alt: "Task list with a form for new tasks, and seven sample tasks showing status and priority", caption: "Tasks with a status, a label and a priority." },
            ]} />
          </Chapter>
        </div>

        <Lessons title="Where it falls short" items={[
          ["It warns too often", "On the “By week” screen above, it flags at least seven weeks of one year. A warning that’s nearly always on is easy to ignore."],
          ["It learns from very little", "Seven months of records give it a single example. A new household gets no estimate at all, which is when help would be most useful."],
          ["It never says how sure it is", "It shows one figure, whether it learned from one example or thirty. A likely range would tell people how far to trust it. The AI advice has the same problem: it always sounds certain."],
        ]} />
        <Spec {...jiftSpec} />
      </div>
    </article>
  );
}

const ardellChapters = ["Search", "List", "Ask"];

export function Ardell() {
  return (
    <article className="case branded ardell">
      <div className="wrap">
        <Opening
          title="A property listings website"
          lead="On Ardell Estate, people list a home with photos, and visitors search for one to rent or buy."
          code="https://github.com/Christopheryu29/mern-realEstate-web"
          numbers={[
            ["Up to 6", "photos for each home"],
            ["5", "filters, plus sorting by price or date"],
            ["2", "ways to sign in: email or Google"],
            ["1", "server for the pages, accounts and homes"],
          ]}
        >
          <Picture name="ardell-listing" alt="" w={1684} h={1300} sizes={PIECE} first />
        </Opening>
        <Facts items={[
          ["Project", "Personal project, 2024"],
          ["Covers", "Website, server, database, accounts and photo uploads"],
          ["Built with", "React, Node.js, Express, MongoDB"],
        ]} />

        <div className="chapters">
          <ChapterBar names={ardellChapters} />
          <Chapter name="Search" title="Finding a home" tech="React, Express, MongoDB. All homes shown are invented." text={<p>
              Visitors choose rent or sale, tick what they need, and sort by price or date. Every choice goes into the
              page address, so a search can be saved or sent to someone else.
            </p>}>
            <Stage title="Searching" demo={<Listings />} views={[
              { label: "Real screen", name: "ardell-search", w: 1684, h: 1300, alt: "Search page with filters on the left and four homes with photos and prices", caption: "“Try it” has the same filters, with six sample homes." },
            ]} />
          </Chapter>
          <Chapter name="List" title="Putting a home on the site" tech="Firebase Storage, Express" text={<p>
              An owner fills in one form and adds up to six photos. The first one becomes the cover.
            </p>}>
            <Stage title="Listing" views={[
              { label: "Real screen", name: "ardell-create", w: 1684, h: 1300, alt: "Form for a new listing with name, description, address, price and photos", caption: "One form for the details, the price and the photos." },
            ]} />
          </Chapter>
          <Chapter name="Ask" title="Writing to the owner" tech="JSON Web Tokens, bcrypt" text={<p>
              A signed-in visitor can write to the owner from the home’s page. The server checks that only the owner can
              change or delete a listing.
            </p>}>
            <Stage title="Asking" views={[
              { label: "Real screen", name: "ardell-listing", w: 1684, h: 1300, alt: "Page for a brick house to rent, with a message box to contact the owner", caption: "The home’s own page, with a message box at the bottom." },
            ]} />
          </Chapter>
        </div>

        <Lessons title="Where it falls short" items={[
          ["Bedrooms are lost", "The form asks for them, but I left them out of the database. Homes on the site showed “undefined bed”. The sample homes above include the number, so you see the page as I meant it."],
          ["Editing reports a false error", "The change is saved, but a misspelled name in the server code makes it answer with an error. One test of the edit form would have caught it."],
          ["Messages leave the website", "Writing to an owner opens an email app, so the site keeps no record and shows the owner’s address. A message inbox would solve both."],
        ]} />
        <Spec {...ardellSpec} />
      </div>
    </article>
  );
}
