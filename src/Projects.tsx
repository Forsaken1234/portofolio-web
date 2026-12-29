import type { ReactNode } from "react";
import Compare from "./Compare";
import Decisions from "./Decisions";
import Forecast from "./Forecast";
import { GITHUB } from "./Layout";
import Listings from "./Listings";
import Picture from "./Picture";
import Results from "./Results";
import Spec from "./Spec";
import { ardellSpec, boothSpec, jiftSpec, malwareSpec, tsaitungSpec } from "./specs";

const toolChanges = [
  ["May 2025", "Buyers can edit and delete order lines."],
  ["June 2025", "Buyers can add a note when they change an amount."],
  ["November 2025", "Each calculated price shows the reasoning behind it."],
  ["January 2026", "Buyers can open any required amount to see where it comes from."],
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

const PAIR = "(max-width: 860px) 736px, 43vw";

function Shot({ name, w, h, alt, sizes = "(max-width: 860px) 736px, 86vw" }: { name: string; w: number; h: number; alt: string; sizes?: string }) {
  return (
    <a href={`/work/${name}.jpg`} aria-label={`Open full-size image: ${alt}`}>
      <Picture name={name} w={w} h={h} alt={alt} sizes={sizes} />
    </a>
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

export function Tsaitung() {
  return (
      <article className="case tsaitung">
        <div className="wrap">
          <header>
            <h1 className="title">Software for a fresh produce supplier</h1>
            <p className="lead">
              Tsaitung (菜蟲農食) supplies fresh produce to restaurants. I joined as an intern in 2024, became a
              full-stack engineer in 2025, and worked on the tools its staff use every day. More than 200 of my changes were merged.
            </p>
            <p className="note">
              These are the real screens with invented data. I translated the labels from Chinese for this page.
            </p>
          </header>
          <Facts items={[
            ["My role", "Front-end intern, then full-stack engineer"],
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


          <section className="feature">
            <About title="Prices for 1,000 products" tech="FastAPI, MongoDB, Next.js, Google Sheets">
              I built this screen and the service behind it. It prices more than 1,000 products. Anything priced below cost rises to the top in orange or red. Purple marks a
              price that someone set by hand.
            </About>
            <div className="shots">
              <Shot name="ts-pricing" w={3360} h={1700} alt="Price table with two items priced below cost highlighted at the top, and cabbage opened to show its three products" />
            </div>
          </section>

          <section className="feature">
            <About title="Suggested orders, decided by the buyer" tech="Next.js, TypeScript, React Query. Built with teammates.">
              The system compares what’s needed with what’s in stock or arriving, then suggests how much to buy from
              each supplier. The buyer can enter a different amount and leave a note to explain it.
            </About>
            <div className="shots">
              <Shot name="ts-purchasing" w={2880} h={1920} alt="Purchasing table with cabbage opened to show three suppliers, their costs with waste included, and editable amounts" />
            </div>
          </section>

          <section className="feature">
            <About title="Try four buying decisions" tech="The numbers are invented, and nothing you choose is saved.">
              Sometimes the system shows only a number, and sometimes the sum behind it. See which one helps when a
              delivery is cancelled.
            </About>
            <Decisions />
          </section>

          <section className="feature">
            <About title="Comparing sales between two periods" tech="Next.js, TypeScript, Recharts, Flask">
              Managers can compare any two periods to see which customers are growing, which are ordering less and
              which have stopped, then export the figures.
            </About>
            <div className="shots pair">
              <Shot name="ts-overview" w={2720} h={1800} sizes="(max-width: 860px) 736px, 43vw" alt="Business overview with totals, top customers and top products" />
              <Shot name="ts-trends" w={2720} h={1800} sizes="(max-width: 860px) 736px, 43vw" alt="Revenue and order charts by week, split by customer group" />
            </div>
          </section>

          <section className="feature">
            <About title="The driver app" tech="React, Vite, TypeScript, Mantine. Built with teammates.">
              Drivers follow their route on a phone. They tick off a stop’s instructions before marking it as
              reached, then add photos as proof. If a delivery is early or late, the app can open a ticket for the
              operations team.
            </About>
            <div className="phones">
              {driver.map((d) => (
                <figure key={d.src}>
                  <Picture name={d.src} alt={d.alt} w={780} h={1600} sizes="(max-width: 860px) 60vw, 22vw" phone />
                  <figcaption>{d.cap}</figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section className="feature">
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
            <About title="What changed" tech="Restaurant ordering app: Next.js, TypeScript">
              Staff told us they spend about 70% less effort setting prices by hand. Restaurants can report a problem
              with a photo, and going by their feedback, they solve about 80% of the common ones without contacting
              support. These figures come from what users told us, not from a timed study.
            </About>
          </section>
          <Spec {...tsaitungSpec} />
        </div>
      </article>
  );
}

export function Photobooth() {
  return (
      <article className="case booth">
        <div className="wrap">
          <header>
            <p className="giant">21,000+</p>
            <h1 className="title">people visited our photo booth in its first month</h1>
          </header>
          <Facts items={[
            ["My part", "Camera, photo capture and image download"],
            ["Team", "Me and one collaborator, who led most of the visual design"],
            ["Built with", "React, TypeScript, Material UI, 2025"],
          ]} />
          <div className="phones">
            {booth.map((b) => (
              <figure key={b.src}>
                <Picture name={b.src} alt={b.alt} w={780} h={1600} sizes="(max-width: 860px) 60vw, 22vw" phone />
                <figcaption>{b.cap}</figcaption>
              </figure>
            ))}
          </div>
          <div className="split">
            <div className="prose">
              <h2>Fixing the camera on iPhones</h2>
              <p>
                On iPhones, the camera preview didn’t keep the landscape shape the photo strip needed. I first tried
                rotating the video to force it into landscape, then replaced that with a fixed 16:9 frame that
                behaves the same on every screen.
              </p>
            </div>
            <div className="prose">
              <h2>One page fewer</h2>
              <p>
                Downloading used to have its own page. My collaborator moved it onto the frame screen, so people now
                save the strip where they finish designing it. Photos are processed in the browser, not uploaded.
              </p>
            </div>
          </div>
          <p className="actions">
            <a className="button" href="https://photoboothcs.vercel.app/">Try PhotoboothCS</a>
            <a className="button quiet" href={`${GITHUB}/photobox-web`}>Photobooth code</a>
          </p>
          <Spec {...boothSpec} />
        </div>
      </article>
  );
}

export function Malware() {
  return (
    <article className="case attack">
      <div className="wrap">
        <header>
          <h1 className="title">Fooling a malware classifier</h1>
          <p className="lead">
            A malware file can be turned into a grayscale image and sorted by how it looks. I wanted to know how easily a
            network that does this can be misled.
          </p>
        </header>
        <Facts items={[
          ["Study", "Machine learning security, 2025"],
          ["Images", "400 from 20 malware families: 360 to train, 40 to test"],
          ["Built with", "Python, TensorFlow, scikit-learn"],
        ]} />

        <section className="feature side">
          <div className="prose">
            <h2 className="big">Same picture, different answer</h2>
            <p>
              Drag the line. The right side has been attacked: every pixel moved by at most 10% of the full range from
              black to white.
            </p>
            <p>
              The changes aren’t random. They’re worked out from the network itself, so each one pushes it towards a
              mistake. This is known as the fast gradient sign method.
            </p>
          </div>
          <Compare />
        </section>

        <section className="feature">
          <About title="Four tests, 40 images each" tech="Coloured squares are right answers. They show the count, not which images.">
            I attacked the network in two ways: changing the images it’s tested on, and mislabelling images it learns
            from. Then I tried to make it stronger.
          </About>
          <Results />
        </section>

        <section className="feature">
          <h2 className="big">What this doesn’t show</h2>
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
          <p className="actions">
            <a className="button quiet" href={`${GITHUB}/Adversarial-Attack-and-Defense-`}>Study code</a>
            <a className="button quiet" href={`${GITHUB}/ddos-attack`}>Related: detecting DDoS traffic</a>
          </p>
        </section>
          <Spec {...malwareSpec} />
      </div>
    </article>
  );
}

const steps = [
  ["Add up", "Records are added up by month: income, and spending in each category."],
  ["Make examples", "Every six months in a row become one example. The month after is the answer to learn."],
  ["Train", "Small neural networks learn from those examples in the browser: one for income, and one for each category."],
  ["Estimate", "The latest six months go in, and next month comes out."],
];

export function Jift() {
  return (
    <article className="case jift">
      <div className="wrap">
        <header>
          <h1 className="title">A household finance app</h1>
          <p className="lead">
            JIFT records what a household earns and spends, shows where the money went, and estimates next month.
          </p>
          <p className="actions">
            <a className="button" href="https://jiftt.vercel.app/">Open JIFT</a>
            <a className="button quiet" href={`${GITHUB}/smart-productivity`}>JIFT code</a>
          </p>
        </header>
        <Facts items={[
          ["Project", "University special project, graded A"],
          ["My part", "Budget tracker, summaries, predictions, calendar and tasks"],
          ["Built with", "Next.js, Convex, TensorFlow.js, 2024"],
        ]} />

        <section className="feature">
          <About title="Where the money went" tech="The figures shown are sample data.">
            Spending is added up by week, month and year. A period is flagged when spending passes 80% of income, or
            when one category, such as food, takes more than a set share.
          </About>
          <div className="shots">
            <Shot name="jift" w={1684} h={1300} alt="JIFT dashboard with an expense form, high-spending alerts and a chart of weekly income and expenses" />
            <Shot name="jift-monthly" w={1684} h={1300} alt="Line chart and table of monthly income and expenses from January 2024 to June 2025" />
          </div>
        </section>

        <section className="feature side">
          <div>
            <h2 className="big">How it estimates next month</h2>
            <ol className="timeline steps">
              {steps.map(([k, v]) => (
                <li key={k}>
                  <span>{k}</span>
                  <p>{v}</p>
                </li>
              ))}
            </ol>
          </div>
          <Forecast />
        </section>

        <section className="feature">
          <About title="Next month and the rest of the year" tech="Both screens use sample data.">
            The first screen estimates next month’s income and each kind of spending. The second takes a savings
            target for the year, works out how much to save each month, and warns when the target is at risk.
          </About>
          <div className="shots pair">
            <Shot name="jift-predict" w={1684} h={1300} sizes={PAIR} alt="Next month’s predicted income, total expenses and expenses by category" />
            <Shot name="jift-savings" w={1684} h={1300} sizes={PAIR} alt="Savings target screen with the amount still needed, a monthly suggestion and a warning" />
          </div>
        </section>

        <section className="feature">
          <About title="Keeping track of what to do" tech="React Table, Convex. The tasks shown are sample data.">
            Money jobs, such as comparing electricity plans, sit in a task list beside the budget. Each task has a
            status, a label and a priority, and the list can be searched, filtered and sorted.
          </About>
          <div className="shots">
            <Shot name="jift-tasks" w={1684} h={1300} alt="Task list with a form for new tasks, and seven sample tasks showing status and priority" />
          </div>
        </section>

        <section className="feature">
          <h2 className="big">Where it falls short</h2>
          <div className="problems">
            <div>
              <h3>It warns too often</h3>
              <p>In the first screen above, it flags at least seven weeks of one year. A warning that’s nearly always on is easy to ignore.</p>
            </div>
            <div>
              <h3>It learns from very little</h3>
              <p>Seven months of records give it a single example. A new household gets no estimate at all, which is when help would be most useful.</p>
            </div>
            <div>
              <h3>It never says how sure it is</h3>
              <p>It shows one figure, whether it learned from one example or thirty. A likely range would tell people how far to trust it.</p>
            </div>
          </div>
        </section>
        <Spec {...jiftSpec} />
      </div>
    </article>
  );
}

export function Ardell() {
  return (
    <article className="case ardell">
      <div className="wrap">
        <header>
          <h1 className="title">A property listings website</h1>
          <p className="lead">
            On Ardell Estate, people list a home with photos, and visitors search for one to rent or buy.
          </p>
          <p className="actions">
            <a className="button" href="https://github.com/Christopheryu29/mern-realEstate-web">Ardell code</a>
          </p>
        </header>
        <Facts items={[
          ["Project", "Personal project, 2024"],
          ["Covers", "Website, server, database, accounts and photo uploads"],
          ["Built with", "React, Node.js, Express, MongoDB"],
        ]} />

        <section className="feature">
          <About title="Finding a home" tech="React, Express, MongoDB. All homes shown are invented.">
            Visitors choose rent or sale, tick what they need, and sort by price or date. Every choice goes into the
            page address, so a search can be saved or sent to someone else.
          </About>
          <div className="shots">
            <Shot name="ardell-search" w={1684} h={1300} alt="Search page with filters on the left and four homes with photos and prices" />
          </div>
        </section>

        <section className="feature side">
          <div>
            <h2 className="big">Try the search</h2>
            <p className="lead">These are the same filters as on the website, with six sample homes.</p>
          </div>
          <Listings />
        </section>

        <section className="feature">
          <About title="Listing a home, and asking about one" tech="Firebase Storage, JSON Web Tokens">
            An owner fills in one form and adds up to six photos. A signed-in visitor can write to the owner from the
            home’s page. The server checks that only the owner can change or delete a listing.
          </About>
          <div className="shots pair">
            <Shot name="ardell-create" w={1684} h={1300} sizes={PAIR} alt="Form for a new listing with name, description, address, price and photos" />
            <Shot name="ardell-listing" w={1684} h={1300} sizes={PAIR} alt="Page for a brick house to rent, with a message box to contact the owner" />
          </div>
        </section>

        <section className="feature">
          <h2 className="big">Where it falls short</h2>
          <div className="problems">
            <div>
              <h3>Bedrooms are lost</h3>
              <p>The form asks for them, but I left them out of the database. Homes on the site showed “undefined bed”. The sample homes above include the number, so you see the page as I meant it.</p>
            </div>
            <div>
              <h3>Editing reports a false error</h3>
              <p>The change is saved, but a misspelled name in the server code makes it answer with an error. One test of the edit form would have caught it.</p>
            </div>
            <div>
              <h3>Messages leave the website</h3>
              <p>Writing to an owner opens an email app, so the site keeps no record and shows the owner’s address. A message inbox would solve both.</p>
            </div>
          </div>
        </section>
        <Spec {...ardellSpec} />
      </div>
    </article>
  );
}
