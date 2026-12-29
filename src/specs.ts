import type { Box } from "./Spec";

type Data = { caption: string; diagram: Box[][]; rows: [string, string[]][] };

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
      "The delivery steps, records and late-delivery tickets in the driver app",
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
