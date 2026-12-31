import type { ComponentProps } from "react";
import type Spec from "./Spec";

type Data = ComponentProps<typeof Spec>;

// Alpha's systems are private: features only, no staff data, figures, addresses or incidents.
export const alphaSpec: Data = {
  caption: "Four systems, each with its own service and database, built with the same tools.",
  diagram: [
    [
      ["Contracts", "For new staff and HR"],
      ["Training", "For staff and HR"],
      ["Shifts and payroll", "For store staff, managers and HR"],
      ["Surveys", "For guests and head office"],
    ],
    [["Python services", "FastAPI, one for each system"], ["Queues and schedules", "Emails, reminders and nightly checks"]],
    [
      ["PostgreSQL", "Main database"],
      ["Google Cloud", "Hosting, files, and BigQuery for reports"],
      ["Lark and LINE", "Sign-in, approvals and messages"],
    ],
  ],
  engineering: [
    ["Pay that adds up", [
      "Money is worked out in exact decimals. One shared rule rounds it, so the screen, payslip and export always agree",
      "People who change job type, take leave or resign mid-month are paid for each part separately",
      "Pay settings keep their start date, so a raise in November can’t change October",
      "HR confirms staff details, bank accounts and nationality, which are then locked. Pay is worked out from the copy they confirmed, so a late change can’t slip in",
    ]],
    ["Two people at once", [
      "Records are locked while they change, so two managers can’t overwrite each other",
      "Approval requests are locked at the one point every path passes through, so a store never gets two for the same thing",
      "Replacing a live survey happens in one step, so guests never find none, or two",
    ]],
    ["When other services fail", [
      "Emails and reminders are claimed before sending, so a retry can’t send them twice",
      "If a coupon is switched off in another system, a nightly check stops the survey offering it. If the check itself fails, nothing changes, so an outage can’t remove every reward",
      "One failed item is set aside, and the rest of the batch still goes through",
      "If a message can’t be delivered in Lark, HR is told, or it goes by email instead",
    ]],
    ["Rules turned into software", [
      "Rest days, the monthly overtime limit, income tax and insurance follow Taiwan’s rules",
      "Tax tables and limits are stored by year, so a new year needs new data, not new code",
      "HR can see why someone did or didn’t get a bonus, day by day",
    ]],
    ["Private data", [
      "Each person sees only the stores, people and files their role allows, and the server checks again before it saves",
      "Important changes record who made them and when",
      "Payslip files are exported as encrypted PDFs",
      "The server decides when a video is finished or an exam is open, so the page can’t be tricked",
    ]],
    ["Speed", [
      "Payslips load leave balances for everyone together, instead of asking the database once per person",
      "One payroll admin page went from 2,166 database requests to 37",
      "The training platform’s database tests went from 314 seconds to 119",
      "Large downloads are streamed, so they don’t fill the server’s memory",
    ]],
    ["Proof that it works", [
      "Tests run on every change before it can be released",
      "Training is tested on two databases, SQLite and PostgreSQL, because they sort and compare differently",
      "For risky rules, I break the code on purpose to check that a test fails",
      "Changes reach a test site before the live one",
    ]],
  ],
  rows: [
    ["Shifts", [
      "Staff mark the days they can work, want off or plan to take as leave",
      "Shifts can’t be published until everyone has their required rest days",
      "Managers plan shifts and see leave on the same grid",
      "Leave and overtime requests, approved in Lark",
      "Clock-in by phone, with a check on how accurate the location is",
      "Clock-in, overtime and shift rules set for each group of staff",
      "Changing a shift also updates its overtime",
      "Overtime found from clock-ins, then sent to managers and HR for approval",
      "Overtime import, with a preview before anything is saved",
    ]],
    ["Payroll", [
      "Base pay and allowances, kept as dated versions",
      "Labour and health insurance, pension, and income tax from the official tables",
      "Court-ordered deductions, and unused leave carried into the next year",
      "Insurance bills compared with payroll, person by person",
      "Checks before pay is calculated: missing insurance, open approvals and mistyped account details",
      "HR confirms each area in turn. It’s then locked, and unlocking needs a written reason",
      "Payslips record the attendance rules and store used to work them out",
      "Payslips delivered in Lark, or by email when Lark can’t reach someone",
      "Exports for payment and reports",
    ]],
    ["Training", [
      "Courses made from videos, documents and quizzes, with a final exam",
      "Assigned to people or departments, with a deadline, or open for anyone to take",
      "A department can be assigned with some of its teams left out",
      "Watching is tracked in order, so skipping to the end doesn’t count",
      "Progress, overdue courses and Excel export",
      "Reminders in Lark, and a notice to HR when one can’t be sent",
    ]],
    ["Surveys", [
      "Questions that depend on earlier answers",
      "Analysis by date, and search across answers",
      "Coupons chosen by brand and store, checked every night",
      "A QR code for each store",
      "Text answers searched across questions, with Excel export",
      "A past survey can be copied and reused",
    ]],
    ["Contracts", [
      "Contracts created from hiring approvals in Lark",
      "Signing for the company in batches, with the seals placed automatically",
      "A history of each contract, with reminders and resending",
      "Access to attachments set by role",
    ]],
    ["Technology", [
      "Front end: TypeScript, React, Next.js, Tailwind CSS, React Query",
      "Back end: Python, FastAPI, SQLAlchemy, PostgreSQL",
      "Delivery: Docker, GitHub Actions, Google Cloud Run, Cloud Tasks, BigQuery",
    ]],
  ],
};

// Facts taken from each project's code. Tsaitung's pricing formulas and margins are private, so they stay out.
export const tsaitungSpec: Data = {
  caption: "Three apps for three groups of people, sharing the same services.",
  diagram: [
    [
      ["Ordering app", "For restaurants. Next.js, Mantine"],
      ["Staff dashboard", "For buyers, pricing staff and managers. Next.js, Chakra UI"],
      ["Driver app", "For drivers, on a phone. React, Vite, Mantine"],
    ],
    [["Python services", "Flask for the main API, FastAPI for newer services such as pricing"]],
    [["MongoDB", "Main database"], ["Google Sheets", "Figures that staff already keep for pricing"]],
  ],
  rows: [
    ["Pricing", [
      "Brings in figures from Google Sheets for one day or a range of dates",
      "Sets prices for every product at once, or for one product",
      "Prices cut or packed products from the main product, by a percentage or a fixed amount",
      "Copies prices from one date to another",
      "Lists products whose price differs from the sheet by more than 10%",
      "Filters for missing costs, high waste, high margin and high volume",
      "Keeps a price history, pinned items, a calculator and CSV export",
    ]],
    ["Purchasing", [
      "Works out what’s short from orders, stock, deliveries on the way and a safety level",
      "Compares suppliers with the cost of waste included",
      "Lets buyers change any amount, add a supplier and leave a note",
      "Opens each required amount to show where it comes from",
      "Shows last week’s use beside today’s need",
    ]],
    ["Ordering", [
      "Places and edits orders by delivery date",
      "Saves payment cards, with a default card and card checks",
      "Shows past orders and a monthly summary",
      "Reports a problem with an order, with photos",
      "Works in Chinese and English",
    ]],
    ["Deliveries", [
      "Suggests a route, and lets drivers choose their own",
      "Lists the day’s stops with times and box counts",
      "Shows instructions that must be ticked before arrival",
      "Takes photos of the delivery and the signed form",
      "Records baskets to be returned",
      "Opens a ticket when a driver is over ten minutes early or late",
    ]],
    ["What I built", [
      "Most of the pricing service, and its screen",
      "Much of the purchasing screen",
      "Problem reports, order placing, card payments and records in the ordering app",
      "The design of the whole driver app, and its delivery steps, records and late-delivery tickets",
      "Sales comparison, from the API to the charts",
    ]],
    ["Quality checks", [
      "Code style, types and unit tests run automatically on changes",
      "An integration test covers the pricing service",
      "Data from the server is checked with Zod before it’s used",
    ]],
    ["Technology", [
      "Front end: TypeScript, React, Next.js, Vite, React Query, Zod, Chakra UI, Mantine, Recharts",
      "Back end: Python, FastAPI, Flask, MongoDB",
      "Delivery: Nx, Docker, GitHub Actions, Google Cloud, Sentry",
    ]],
  ],
};

export const jiftSpec: Data = {
  caption: "The predictions run on the visitor’s own computer, so there’s no separate prediction server.",
  diagram: [
    [
      ["Pages", "Budget, predictions, calendar, tasks and notes. Next.js, Chakra UI, Tailwind CSS"],
      ["Prediction models", "Trained in the browser. TensorFlow.js"],
    ],
    [
      ["Convex", "Database and live updates"],
      ["Clerk", "Sign-in"],
      ["EdgeStore", "Image files"],
    ],
  ],
  rows: [
    ["Money", [
      "Records income and spending with a category and date",
      "Adds them up by week, month and year, with line and bar charts",
      "Keeps household size and main living costs",
      "Sets a yearly savings target and works out how much to save each month",
    ]],
    ["Warning limits", [
      "All spending: 80% of income",
      "Housing: 30%. Taxes: 25%",
      "Food: 15%. Transport: 15%",
      "Healthcare, childcare and other needs: 10% each",
    ]],
    ["Prediction model", [
      "Input: six months of one figure, scaled between 0 and 1",
      "Two layers of 20 units, with 20% dropout after the first, then one output",
      "Up to 150 training rounds, stopping early when it no longer improves",
      "A fifth of the examples are held back to check it",
      "A separate model for income and for each spending category",
    ]],
    ["Advice", [
      "Sends income and spending to OpenAI when someone asks for advice",
      "Asks where they could spend less in each category, and shows the suggestions",
    ]],
    ["Planning", [
      "Calendar with all-day and weekly events",
      "Tasks with status, label and priority, plus search and filters",
      "To-do list and a Pomodoro timer",
    ]],
    ["Notes", [
      "Pages inside pages, with covers, icons and a public link",
      "Extended from an open-source notes app",
    ]],
    ["Data and privacy", [
      "Eight tables: notes, to-dos, events, expenses, tasks, household, finances and savings targets",
      "Income and spending records need a sign-in, and are stored against that person’s account",
    ]],
    ["Technology", [
      "TypeScript, React, Next.js 14, Chakra UI, Tailwind CSS, Framer Motion, Chart.js",
      "TensorFlow.js, Convex, Clerk, EdgeStore, Zod, Zustand, Vercel",
    ]],
  ],
};

export const malwareSpec: Data = {
  caption: "The data, network and settings behind each result.",
  diagram: [[
    ["Prepare", "400 images, resized to 512 × 512 in grayscale"],
    ["Train", "360 images, 10 rounds"],
    ["Attack", "Change the test images, or poison the training data"],
    ["Score", "Count right answers on 40 test images"],
  ]],
  rows: [
    ["Data", [
      "A dataset from my university course: 400 images from 20 malware families",
      "90% to train and 10% to test, with the same split every time",
      "Pixel values scaled between 0 and 1",
    ]],
    ["Network", [
      "Two convolution layers, with 32 and 64 filters of 3 × 3",
      "A 2 × 2 pooling step after each one",
      "A layer of 64 units, then one output for each family",
    ]],
    ["Attack 1: change the image", [
      "Fast gradient sign method, with a strength of 0.1",
      "Each pixel moves by up to 0.1 on a scale from 0 to 1",
      "Uses full knowledge of the network",
    ]],
    ["Attack 2: poison the training", [
      "36 extra images, 10% of the training set",
      "Copies of real images with random noise added",
      "All labelled as the same family",
    ]],
    ["Defence 1: learn from attacks", [
      "A new network trained on 360 normal and 360 attacked images",
      "28 of 40 right on normal images. Not yet tested against the attack",
    ]],
    ["Defence 2: noisy training", [
      "Random noise added to each training step, with 50% dropout, for 15 rounds",
      "Code only. I haven’t recorded a score for it",
    ]],
    ["Results", [
      "No attack: 33 of 40 (82.5%)",
      "Changed images: 4 of 40 (10%)",
      "Poisoned training: 31 of 40 (77.5%)",
      "Retrained, normal images: 28 of 40 (70%)",
    ]],
    ["Technology", ["Python, TensorFlow, Keras, OpenCV, scikit-learn, NumPy and Matplotlib, in Kaggle notebooks"]],
  ],
};

export const boothSpec: Data = {
  caption: "Everything from the camera to the finished picture happens in the browser.",
  diagram: [[
    ["Choose", "Three-photo strip or four-photo grid"],
    ["Take", "Live camera, with a timer and effects"],
    ["Frame", "Photos are cropped and drawn onto the frame"],
    ["Download", "One PNG image"],
  ]],
  rows: [
    ["Camera", [
      "Front camera, asking for 1920 × 1080 in a 16:9 shape",
      "Video only. The microphone is never used",
      "Mirror switch, which also applies to the saved photo",
      "A message explains what to do if the camera is blocked",
    ]],
    ["Taking photos", [
      "Countdown of 3, 5 or 10 seconds, then a white flash",
      "Any photo can be deleted and taken again",
      "Eight effects: black and white, vintage, blur, invert, bright, high contrast, vibrant and retro",
    ]],
    ["Frames", [
      "Six plain colours",
      "Seven patterned frames for each layout",
    ]],
    ["Finished picture", [
      "Photos are cropped from the centre so nobody is stretched",
      "Drawn at two or more times screen size, so it stays sharp",
      "Saved as a PNG",
    ]],
    ["Privacy", ["Photos stay in the browser and are never uploaded", "Visits are counted with Vercel Analytics"]],
    ["Technology", ["TypeScript, React 19, React Router, Material UI, styled-components, Framer Motion", "HTML canvas and the browser’s camera API", "Vercel for hosting and analytics"]],
  ],
};

export const ardellSpec: Data = {
  caption: "One server answers every request and also sends the finished pages.",
  diagram: [
    [["Website", "Pages, search and forms. React, Redux Toolkit, Tailwind CSS"]],
    [["Server", "Accounts, listings and permission checks. Node.js, Express"]],
    [
      ["MongoDB", "Accounts and listings"],
      ["Firebase Storage", "Photos, sent straight from the browser"],
      ["Google sign-in", "Through Firebase"],
    ],
  ],
  rows: [
    ["Searching", [
      "Searches by name",
      "Filters by rent, sale, offer, parking and furnished",
      "Sorts by price or by date, in either order",
      "Loads nine homes at a time",
      "Keeps the search in the page address, so it can be shared",
    ]],
    ["Listings", [
      "Up to six photos, and the first becomes the cover",
      "Address, description, price, discount, bathrooms, parking and furniture",
      "The owner can edit or delete a listing",
      "Anyone can copy a link to a home",
    ]],
    ["Accounts", [
      "Sign in with an email and password, or with Google",
      "Change name, email, password or picture, or delete the account",
      "The profile page lists the person’s own homes",
    ]],
    ["Safety", [
      "Passwords are scrambled with bcrypt before they’re saved",
      "A signed token in a cookie keeps people signed in",
      "The server checks who owns a listing before changing or deleting it",
    ]],
    ["Contacting an owner", [
      "Only signed-in visitors see the contact button",
      "The message opens in the visitor’s own email app",
    ]],
    ["Technology", [
      "Front end: JavaScript, React, Vite, React Router, Redux Toolkit, Tailwind CSS, Swiper",
      "Back end: Node.js, Express, MongoDB, Mongoose, JSON Web Tokens, bcrypt, Firebase",
    ]],
  ],
};
