# CIN Checker Assignment


> Conversation link : https://chatgpt.com/c/6b327826-fb94-83ec-a8cf-5467a917bae0
> Model : GPT-6 mini
> Created : Dec 28, 2026, 8:24 PM
> Updated : Dec 30, 2026, 1:40 PM
> Messages : 40

## You

**[1The project](https://careers.filesure.in/project)[2Send your work](https://careers.filesure.in/project/send)**

# CIN checker

Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

**Use AI. We expect it.** Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by **Thursday, 31 December at 11:59 pm India time**.

## The task: build a CIN checker

Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:

- Valid or not (and if not, exactly what is wrong)
- Company or LLP
- Listed or unlisted
- State
- Year of incorporation
- Company type (public, private, one-person company, government company, …)

Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

**How we assess the project.** AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

## What to send

1. **Live link to the page.** It must open for anyone, without signing in.
2. **Code repository.** A public GitHub link, with all your code pushed.
3. **Your full AI chats.** Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, **and also save each chat as a Markdown file (.md)** in a folder named **ai-chats** in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. **A video where you show us your project,** as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.

**Without the AI chats and the video, the project is not reviewed.**

## The video: show us your project, as you would in a live interview

Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:

- **What you built.** Open the page and use it, the way a customer would.
- **How the parts connect.** Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
- **The decisions you made.** What did you choose, and why? What did you decide against?
- **How you steered the AI.** What did you ask for, and where did you have to change its direction?
- **What the AI got wrong.** Show us a real example.
- **How you fixed it.** How did you notice, and what did you do?

**Talk to us, don’t read to us.** In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

**If you read from a script, we can’t take your project forward, because we can’t tell what you understand.**

## The next round: live, with your AI tools

If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

## What we look at

- **Does it work?** We’ll paste in tricky numbers.
- **Is it well designed?** Would a first-time visitor understand it and enjoy it?
- **How do you prompt?** Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
- **Do you understand what you built?** Can you explain it simply?

## ChatGPT

Ayusha, this is your **FileSure AI Builder Internship take-home assignment.** This is a really good opportunity because they're specifically evaluating how well you use AI tools, not just your coding skills.

You have to build and deploy a working **CIN Checker Web Application** within the deadline.

Let's break it down so we can build something that stands out.

## 1. What exactly do you need to build?

A professional website where users paste multiple Indian company CINs or LLPINs.

For example:

```text
L17110MH1973PLC019786
U72900MH2020PTC123456
AAA-1234
INVALID123
```

Your website should display results in a clean table.

| Information | Result |
|---|---|
| CIN | L17110MH1973PLC019786 |
| Validity | Valid |
| Entity | Company |
| Listing | Listed |
| State | Maharashtra |
| Incorporation year | 1973 |
| Company type | Public Limited Company |

The results must be calculated from the actual identifier format, not randomly generated.

## 2. Features we should implement

I'd recommend these features:

1. **Bulk CIN/LLPIN input:** Multiple numbers, one per line.
2. **Validation:** Identify valid and invalid formats.
3. **Error explanations:** Explain exactly which character or section is incorrect.
4. **Company information:** State, year, listing status and company type.
5. **LLPIN recognition:** Recognize LLP identification numbers separately.
6. **Copy results:** Copy individual results or all results.
7. **Download CSV:** Export the results.
8. **Sample data:** A button to try example CINs.
9. **Responsive design:** Works on mobile and desktop.
10. **Empty and error states:** Handle blank input, duplicates and large lists.

## 3. Technology stack

I recommend:

| Technology | Purpose |
|---|---|
| React.js | Frontend |
| JavaScript | Validation logic |
| Tailwind CSS | Styling |
| Lucide React | Icons |
| Vercel / Netlify | Deployment |
| GitHub | Public repository |

We can build this without a backend because CIN/LLPIN structural validation can happen directly in the browser.

One important distinction: a structurally valid CIN doesn't automatically prove that a company exists or that its current MCA status is active. We should communicate that clearly in the interface.

## 4. Design direction

I recommend a premium SaaS dashboard aesthetic, similar to modern financial and legal technology platforms.

<AsyncImageGroup query={["modern SaaS financial dashboard clean white navy blue data table UI","professional company verification dashboard web application interface","modern minimal enterprise SaaS dashboard input form results table"]} aspectRatio="5:4" layout="bento-four"/>

Think:
- White and light-grey background.
- Deep navy typography.
- Subtle blue accents.
- Clean result cards.
- Professional tables.
- Excellent spacing and typography.

It should look like a real product on filesure.in, not a college mini-project.

## 5. Submission checklist

<box border radius="lg" padding={3} gap={3}>
  <row align="center" justify="between">
    **Your deliverables**
    <badge color="warning">Deadline approaching</badge>
  </row>
  - [ ] Working CIN checker
  - [ ] Research CIN and LLPIN formats
  - [ ] Deploy publicly
  - [ ] Push complete code to GitHub
  - [ ] Create `ai-chats` folder
  - [ ] Export complete AI conversations as Markdown files
  - [ ] Add AI chat share links
  - [ ] Record project demonstration video (5–10 minutes)
  <divider color="subtle"/>
  **Deadline: 31 December 2026, 11:59 PM IST**
</box>

**Important:** They explicitly say that projects without AI chats and the demonstration video will not be reviewed. Don't leave these until the last minute.

## 6. How I suggest we approach this

We'll work in this order:

1. Research and understand CIN/LLPIN validation rules.
2. Build the complete application.
3. Test it with valid, invalid and tricky examples.
4. Improve the UI and mobile responsiveness.
5. Deploy it.
6. Prepare GitHub documentation and AI chat exports.
7. Practise explaining your actual technical decisions for the interview video.

**One thing I want to emphasize:** Don't just make a beautiful website. Their assessment gives 35 points to AI steering. We need to maintain the actual AI conversations, challenge incorrect AI suggestions, test the generated logic and document how we corrected mistakes.

**Let's build this as a real product, not just an internship assignment.**

## You

yes

## ChatGPT

Perfect! Let's start building your FileSure CIN Checker step by step.

**First, I need to know one thing:** Are you going to build this using VS Code with Cursor/Claude/ChatGPT assistance, or do you want to use another platform?

I recommend **VS Code + ChatGPT + GitHub + Vercel**. We'll build the complete application, test it, and deploy it before the deadline.

## You

okay

## ChatGPT

Great! We'll use **VS Code + ChatGPT + GitHub + Vercel**.

**Step 1:** Open VS Code on your laptop.

Do you already have a project folder created, or should we create a new one for the FileSure CIN Checker?

## You

**What to send**

1. **Live page**
2. **GitHub repository**
3. **AI chats**
4. **Video**

## ChatGPT

These are the **4 mandatory deliverables** you must submit to FileSure by **31 December 2026, 11:59 PM IST**.

Let's understand exactly what you need to submit.

## 1. Live page (deployed website)

<badge color="success">Required</badge>

- Your completed CIN Checker website.
- Hosted on Vercel or Netlify.
- Anyone should be able to open it without signing in.
- Test it on both mobile and laptop.

Example: `https://filesure-cin-checker.vercel.app`

## 2. GitHub repository

<badge color="success">Required</badge>

Create a public GitHub repository named:

`filesure-cin-checker`

It should contain:

```text
filesure-cin-checker/
│
├── src/
├── public/
├── ai-chats/
│   ├── chat-1.md
│   ├── chat-2.md
│
├── README.md
├── package.json
└── .gitignore
```

Include all your project code and documentation.

## 3. AI chats

<badge color="success">Required</badge>

This is especially important because AI steering carries 35 points.

You must:

- Save every AI conversation related to this assignment.
- Export complete conversations as Markdown (`.md`).
- Put the files inside the `ai-chats` folder.
- Include share links to your ChatGPT conversations.
- Check that your own prompts and messages are visible in the exported files.

**Important:** Don't ask ChatGPT to recreate your conversation. They want the original exported conversation.

## 4. Video demonstration

<badge color="success">Required</badge>

Record a 5-minute demonstration (maximum 10 minutes).

Show:

- Your live website.
- How CIN checking works.
- How invalid CINs are handled.
- How your application is structured.
- Which AI tools you used.
- One example where AI made a mistake and how you corrected it.

They want to see you explain your own project naturally, not read a prepared script.

---

## Your submission tracker

{@body const tasks = ["Build the CIN Checker","Deploy the live website","Create a public GitHub repository","Export all AI chats into Markdown","Add AI chat links to submission","Record the demonstration video","Test all four submission requirements"]}
{@body const [done,setDone] = DIL.useState([])}
<box border radius="lg" padding={3} gap={3}>
  <row align="center" justify="between">
    **Project completion**
    <title color="success" size="xl" tabularNums>{Math.round(done.length/tasks.length*100)}%</title>
  </row>
  <box background="surface-tertiary" radius="full" height="8px" clip>
    <box background="#16A34A" height="8px" radius="full" width={`${done.length/tasks.length*100}%`}/>
  </box>
  {#each tasks as task,i}
    <checkbox key={i} checked={done.includes(i)} onChange={v=>setDone(old=>v?[...old,i]:old.filter(x=>x!==i))}>{task}</checkbox>
  {/each}
  <text color="secondary" size="xs">{done.length} of {tasks.length} completed</text>
</box>

**My suggestion:** Let's finish the actual website first. Then we'll handle GitHub, AI chat exports and the video.

You don't need to submit four separate projects. All four deliverables are connected to the same CIN Checker project.

## You

cant we use full chatgpt or using plugins we make this

## ChatGPT

Yes, absolutely! ❤️ We can use **ChatGPT as our main AI development assistant** to build the entire FileSure CIN Checker.

You don't need to purchase Cursor or Claude. We can use ChatGPT for:
- Planning the application architecture.
- Researching CIN and LLPIN validation rules.
- Writing the complete React application.
- Designing the UI.
- Debugging errors.
- Testing tricky CIN examples.
- Preparing GitHub documentation.
- Deploying the application.
- Understanding and explaining your code.

**Plugins are optional.** We can also explore integrations if a particular external service would genuinely help, but we don't need plugins to build this application.

There is just one thing to understand: ChatGPT can write and review the code, but you'll need to run the project, connect GitHub and deploy it using your own accounts. I'll guide you through each step.

### Our workflow

<box border radius="lg" padding={3} gap={3}>
  <row align="center" gap={2}>
    <icon name="brain" color="#16A34A" size="xl"/>
    **ChatGPT** — planning, coding and debugging
  </row>
  <row align="center" gap={2}>
    <icon name="code" size="xl"/>
    **VS Code** — running the application
  </row>
  <row align="center" gap={2}>
    <icon name="github" size="xl"/>
    **GitHub** — storing code and AI chat exports
  </row>
  <row align="center" gap={2}>
    <icon name="cloud-upload" size="xl"/>
    **Vercel** — publishing the website
  </row>
  <row align="center" gap={2}>
    <icon name="video" size="xl"/>
    **Screen recording** — final demonstration
  </row>
</box>

One important thing: We'll preserve our actual ChatGPT conversations and export them into Markdown. This is essential for FileSure's AI assessment.

**Let's use ChatGPT as our primary AI tool and build the complete project together. No paid AI coding subscription required.**

First, do you have VS Code installed on your laptop?

## You

yes

## ChatGPT

Perfect! Let's start building. ❤️

### Step 1: Create your project

1. Open VS Code.
2. Open Terminal → New Terminal.
3. Copy and run these commands one by one:

```bash
npm create vite@latest filesure-cin-checker -- --template react
cd filesure-cin-checker
npm install
npm install lucide-react
npm run dev
```

4. Open the local URL shown in your terminal (usually `http://localhost:5173`).

You should see the default Vite React page.

### Step 2: Tell me what happens

Do you see the Vite React page in your browser?

- Yes, it opened.
- No, I'm getting an error.

We'll proceed with the complete application once the setup works.

## You

Need to install the following packages:
create-vite@9.4.2
Ok to proceed? (y)

## ChatGPT

Yes! Type **`y`** and press **Enter**.

This is normal. npm is asking permission to install the Vite project creator.

Wait for the installation to finish. If it asks more questions, send me a screenshot before proceeding.

## You

> npx
> cva filesure-cin-checker --template react

create-vite v9.4.2

│
◆  Which linter to use?
│  ● Oxlint
│  ○ ESLint
│  ↑/↓ to navigate • Enter: confirm
└

## ChatGPT

Select **ESLint** using your keyboard:

1. Press the **↓ (down arrow)** once.
2. ESLint should be highlighted.
3. Press **Enter**.

We choose ESLint because it's widely used and will help us catch JavaScript and React coding errors.

Send me the next screen!

## You

Add Vite DevTools?
│  ● No
│  ○ Yes

## ChatGPT

Select **No** and press **Enter**.

We don't need Vite DevTools for this project. Let's keep the setup simple. 😊

## You

Install with npm and start now?
│  ● Yes / ○ No
└

## ChatGPT

Select **Yes** and press **Enter**.

This will automatically install the project dependencies and start the setup. Wait until it finishes, then send me the terminal output.

## You

VITE v8.4.6  ready in 7011 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help

## ChatGPT

Excellent! 🎉 Your React project is running successfully.

<badge color="success">Setup successful</badge>

### Step 2: Open your project

1. Open `http://localhost:5173/` in Chrome.
2. In VS Code, open your `filesure-cin-checker` folder.
3. Open the integrated terminal.

Now stop the running Vite server by pressing `Ctrl + C`.

Run:

```bash
npm install lucide-react
```

This installs icons for our application.

### Step 3: Our application structure

We're going to build:

- Professional FileSure-inspired dashboard.
- Bulk CIN and LLPIN validator.
- Detailed validation errors.
- Company type and state identification.
- Searchable results.
- CSV export.
- Copy-to-clipboard.
- Mobile-responsive interface.

**One important technical decision:** We'll distinguish format validation from actual MCA company-record verification. We won't falsely claim that a CIN is registered or active just because its format is correct.

Tell me once `lucide-react` is installed. Then we'll start building the actual interface.

## You

i havent created folder

## ChatGPT

No problem! 😊 Vite has already created the project folder automatically.

Your folder should be named:

`filesure-cin-checker`

### Let's open it in VS Code

1. Open VS Code.
2. Click **File → Open Folder**.
3. Find the location where you ran the Vite command.
4. Select `filesure-cin-checker`.
5. Click **Select Folder**.

You should see files like:

<box border radius="lg" padding={3} gap={2}>
  <row align="center" gap={2}>
    <icon name="folder" color="#E5A33B"/> **filesure-cin-checker**
  </row>
  <box padding={{left:4}} gap={2}>
    <row align="center" gap={2}><icon name="folder"/> node_modules</row>
    <row align="center" gap={2}><icon name="folder"/> public</row>
    <row align="center" gap={2}><icon name="folder"/> src</row>
    <row align="center" gap={2}><icon name="file-code"/> package.json</row>
    <row align="center" gap={2}><icon name="file-code"/> index.html</row>
    <row align="center" gap={2}><icon name="file"/> vite.config.js</row>
  </box>
</box>

**Important:** Don't create another folder manually. Vite has already generated it.

Tell me once you can see the `src` folder in VS Code.

## You

yess done'

## ChatGPT

Perfect! ❤️ Now we'll start building the actual FileSure CIN Checker.

### Step 3: Install the icon library

In VS Code, open **Terminal → New Terminal** and run:

```bash
npm install lucide-react
```

Wait until installation completes.

### Step 4: Prepare the project

Open the `src` folder. You should see:

- `App.jsx`
- `App.css`
- `index.css`
- `main.jsx`

We'll use these files to build the application.

<badge color="success">Next: UI development</badge>

**Don't delete anything yet.** Tell me once `lucide-react` is installed, and I'll give you the complete first version of the FileSure interface.

## You

PS C:\Users\lenovo\filesure-cin-checker> npm install lucide-react

added 1 package, and audited 146 packages in 37s

31 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities
PS C:\Users\lenovo\filesure-cin-checker>

## ChatGPT

Amazing! <badge color="success">Installation successful</badge>

Now let's build the actual FileSure CIN Checker.

### Step 4: Replace the starter code

In VS Code:

1. Open `src`.
2. Click `App.jsx`.
3. Select all existing code (`Ctrl + A`).
4. Delete it.

Before I give you the complete application code, we'll use a proper structure so the project remains easy to maintain.

**Our first development milestone:**
- Premium FileSure-inspired interface.
- CIN and LLPIN bulk input.
- Validate button.
- Sample data button.
- Results dashboard.
- Error handling.

We'll implement the actual validation rules separately and test them with tricky examples rather than relying on AI-generated assumptions.

**One thing:** Keep your terminal open and don't stop or delete the project. I'll provide the code file by file.

## You

# Response annotations:

<response-annotations>
[{"id":"cd3075c8-84b4-49e3-88ec-f66e77a30cfb","text":"Delete it.","annotation":"done","source":{"bodyOffsets":{"startOffset":182,"endOffset":192},"messageId":"f15d047e-7c8a-4a48-a160-73d0d7fd6643","startOffset":182,"endOffset":192}}]
</response-annotations>

## My request:

## ChatGPT

Great! Since you've deleted the existing code in `App.jsx`, we're ready to add our first version.

But first, please confirm: **Have you deleted all the existing code inside `App.jsx` and saved the empty file?**

## You

how to save

## ChatGPT

In VS Code, saving is very easy!

1. Click inside your `App.jsx` file.
2. Press **Ctrl + S** on your keyboard.
3. That's it! Your file is saved.

You can also check the tab at the top. If there's a small white dot (●) beside `App.jsx`, it means changes aren't saved yet. Once saved, the dot disappears.

**Now tell me once it's saved.** 😊

## You

yes i did it already

## ChatGPT

Perfect! ❤️ Now let's build the actual application.

### Step 5: Add the CIN Checker interface

Open `src/App.jsx` and paste the complete code I'll provide next.

We'll build the first version with:
- FileSure branding
- Professional dashboard
- Bulk CIN/LLPIN input
- Validate and sample buttons
- Results table
- Validation status indicators
- Responsive layout

**Before we proceed:** Keep `App.css` and `index.css` untouched for now. We'll update them separately.

Let's make this a polished, production-style application rather than a basic college project.

## You

okay

## ChatGPT

Let's start the actual development! We'll build the application in small, manageable steps so you understand what you're creating and can explain it in your FileSure interview.

Our first milestone is the complete visual interface. After that, we'll connect the real CIN/LLPIN validation logic and test it.

## 1. Open `src/App.jsx`

Select all existing content and paste this code:

<CodeBlock language="jsx" editable>
import { useMemo, useState } from "react";
import {
  ShieldCheck, Building2, Search, Upload, Download,
  Copy, Trash2, CheckCircle2, AlertCircle, Info,
  FileText, Sparkles, ArrowRight, RotateCcw
} from "lucide-react";
import "./App.css";

const STATES = {
  AN: "Andaman and Nicobar Islands",
  AP: "Andhra Pradesh",
  AR: "Arunachal Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CH: "Chandigarh",
  CG: "Chhattisgarh",
  DD: "Dadra and Nagar Haveli and Daman and Diu",
  DL: "Delhi",
  DN: "Dadra and Nagar Haveli and Daman and Diu",
  GA: "Goa",
  GJ: "Gujarat",
  HR: "Haryana",
  HP: "Himachal Pradesh",
  JK: "Jammu and Kashmir",
  JH: "Jharkhand",
  KA: "Karnataka",
  KL: "Kerala",
  LA: "Ladakh",
  LD: "Lakshadweep",
  MP: "Madhya Pradesh",
  MH: "Maharashtra",
  MN: "Manipur",
  ML: "Meghalaya",
  MZ: "Mizoram",
  NL: "Nagaland",
  OD: "Odisha",
  OR: "Odisha (legacy code)",
  PB: "Punjab",
  PY: "Puducherry",
  RJ: "Rajasthan",
  SK: "Sikkim",
  TN: "Tamil Nadu",
  TS: "Telangana",
  TR: "Tripura",
  UP: "Uttar Pradesh",
  UK: "Uttarakhand",
  WB: "West Bengal"
};

const COMPANY_TYPES = {
  PLC: "Public Limited Company",
  PTC: "Private Limited Company",
  OPC: "One Person Company",
  GOI: "Union Government Company",
  SGC: "State Government Company",
  FLC: "Public Limited Foreign Company",
  FTC: "Private Limited Foreign Company",
  NPL: "Section 8 / Non-profit Company",
  GAP: "Guarantee and Association - Public",
  GAT: "Guarantee and Association - Private",
  ULL: "Unlimited Liability - Public",
  ULT: "Unlimited Liability - Private"
};

function validateIdentifier(raw) {
  const value = raw.trim().toUpperCase();

  if (/^[A-Z]{3}-\d{4}$/.test(value)) {
    return {
      input: raw,
      identifier: value,
      valid: true,
      entity: "LLP",
      listing: "Not applicable",
      state: "Not encoded in LLPIN",
      year: "Not encoded in LLPIN",
      companyType: "Limited Liability Partnership",
      industry: "Not encoded in LLPIN",
      registration: value,
      errors: [],
      note: "LLPIN format is valid. Registry existence has not been checked."
    };
  }

  if (value.length !== 21) {
    return {
      input: raw,
      identifier: value,
      valid: false,
      entity: "Unknown",
      errors: [
        `Incorrect length: expected 21 characters, received ${value.length}.`
      ]
    };
  }

  const errors = [];
  const warnings = [];

  const listingCode = value[0];
  const industryCode = value.slice(1, 6);
  const stateCode = value.slice(6, 8);
  const yearCode = value.slice(8, 12);
  const typeCode = value.slice(12, 15);
  const registrationCode = value.slice(15, 21);

  if (!["L", "U"].includes(listingCode)) {
    errors.push("Character 1 must be L (Listed) or U (Unlisted).");
  }

  if (!/^\d{5}$/.test(industryCode)) {
    errors.push("Characters 2–6 must contain a five-digit industry code.");
  }

  if (!STATES[stateCode]) {
    errors.push(`Characters 7–8 contain an unknown state code: ${stateCode}.`);
  }

  const year = Number(yearCode);
  if (!/^\d{4}$/.test(yearCode)) {
    errors.push("Characters 9–12 must contain a four-digit year.");
  } else if (year < 1850 || year > new Date().getFullYear()) {
    errors.push(`Incorporation year ${yearCode} is outside the supported range.`);
  }

  if (!/^[A-Z]{3}$/.test(typeCode)) {
    errors.push("Characters 13–15 must contain a three-letter company type code.");
  } else if (!COMPANY_TYPES[typeCode]) {
    warnings.push(`Company type code ${typeCode} is not in the supported code list.`);
  }

  if (!/^\d{6}$/.test(registrationCode)) {
    errors.push("Characters 16–21 must contain a six-digit registration number.");
  }

  const valid = errors.length === 0;

  return {
    input: raw,
    identifier: value,
    valid,
    entity: "Company",
    listing:
      listingCode === "L" ? "Listed" :
      listingCode === "U" ? "Unlisted" : "Unknown",
    state: STATES[stateCode] || "Unknown",
    year: /^\d{4}$/.test(yearCode) ? yearCode : "Unknown",
    companyType: COMPANY_TYPES[typeCode] || typeCode || "Unknown",
    industry: industryCode,
    registration: registrationCode,
    errors,
    warnings,
    note: valid
      ? "Structure is valid. MCA registry existence and current status have not been checked."
      : ""
  };
}

const SAMPLE_DATA = [
  "L17110MH1973PLC019786",
  "U72900MH2020PTC123456",
  "AAA-1234",
  "INVALID123",
  "U72900XX2020PTC123456"
];

function App() {
  const [input, setInput] = useState("");
  const [results, setResults] = useState([]);
  const [filter, setFilter] = useState("all");
  const [copied, setCopied] = useState(false);

  const validCount = results.filter(item => item.valid).length;
  const invalidCount = results.length - validCount;

  const filteredResults = useMemo(() => {
    if (filter === "valid") return results.filter(item => item.valid);
    if (filter === "invalid") return results.filter(item => !item.valid);
    return results;
  }, [results, filter]);

  function handleValidate() {
    const lines = input
      .split(/\r?\n/)
      .map(line => line.trim())
      .filter(Boolean);

    if (!lines.length) {
      setResults([]);
      return;
    }

    if (lines.length > 500) {
      alert("Please enter no more than 500 identifiers at a time.");
      return;
    }

    setResults(lines.map(validateIdentifier));
    setFilter("all");
  }

  function loadSamples() {
    setInput(SAMPLE_DATA.join("\n"));
    setResults([]);
  }

  function clearAll() {
    setInput("");
    setResults([]);
    setFilter("all");
  }

  async function copyResults() {
    const text = results.map(item =>
      `${item.identifier}: ${item.valid ? "Valid format" : "Invalid"}`
    ).join("\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert("Unable to copy. Please check browser clipboard permissions.");
    }
  }

  function downloadCSV() {
    const headers = [
      "Identifier", "Entity", "Validity", "Listing",
      "State", "Year", "Company Type", "Industry Code",
      "Registration Number", "Errors"
    ];

    const rows = results.map(item => [
      item.identifier,
      item.entity || "",
      item.valid ? "Valid format" : "Invalid",
      item.listing || "",
      item.state || "",
      item.year || "",
      item.companyType || "",
      item.industry || "",
      item.registration || "",
      (item.errors || []).join("; ")
    ]);

    const csv = [headers, ...rows]
      .map(row => row.map(value =>
        `"${String(value).replace(/"/g, '""')}"`
      ).join(","))
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "filesure-cin-results.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">
            <ShieldCheck size={23} />
          </div>
          <div>
            <div className="brand-name">FileSure<span>.</span></div>
            <div className="brand-caption">CORPORATE INTELLIGENCE</div>
          </div>
        </div>
        <div className="topbar-right">
          <span className="tool-label">FREE VALIDATION TOOL</span>
          <div className="secure-label">
            <ShieldCheck size={15} /> Browser-based
          </div>
        </div>
      </header>

      <main className="main-container">
        <div className="breadcrumb">
          <span>Tools</span><span>/</span><strong>CIN Checker</strong>
        </div>

        <section className="hero">
          <div className="hero-icon"><Building2 size={25} /></div>
          <div className="eyebrow">COMPANY IDENTIFICATION TOOL</div>
          <h1>Decode company identities.<br />
            <span>In seconds.</span>
          </h1>
          <p>
            Validate and decode Indian Corporate Identity Numbers
            (CINs) and LLP Identification Numbers (LLPINs) in bulk.
          </p>
          <div className="hero-features">
            <span><CheckCircle2 size={15} /> Bulk validation</span>
            <span><CheckCircle2 size={15} /> Instant decoding</span>
            <span><CheckCircle2 size={15} /> CSV export</span>
          </div>
        </section>

        <section className="workspace">
          <div className="section-heading">
            <div>
              <div className="section-kicker">GET STARTED</div>
              <h2>Check your identifiers</h2>
              <p>Enter one CIN or LLPIN per line.</p>
            </div>
            <button className="text-button" onClick={loadSamples}>
              <Sparkles size={16} /> Try sample data
            </button>
          </div>

          <div className="input-card">
            <div className="input-label-row">
              <label htmlFor="identifiers">CIN / LLPIN INPUT</label>
              <span>UP TO 500 ENTRIES</span>
            </div>

            <textarea
              id="identifiers"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={"Paste your CINs or LLPINs here...\n\nExample:\nL17110MH1973PLC019786\nAAA-1234"}
              spellCheck="false"
            />

            <div className="input-footer">
              <span>
                <FileText size={14} />
                {input.split(/\r?\n/).filter(x => x.trim()).length} identifiers entered
              </span>
              <button className="clear-button" onClick={clearAll}>
                <Trash2 size={14} /> Clear all
              </button>
            </div>

            <button
              className="validate-button"
              onClick={handleValidate}
              disabled={!input.trim()}
            >
              <Search size={18} /> Validate identifiers
              <ArrowRight size={17} />
            </button>
          </div>

          {results.length > 0 ? (
            <section className="results-section">
              <div className="results-heading">
                <div>
                  <div className="section-kicker">ANALYSIS COMPLETE</div>
                  <h2>Validation results</h2>
                  <p>{results.length} identifiers processed</p>
                </div>
                <div className="result-actions">
                  <button className="outline-button" onClick={copyResults}>
                    <Copy size={15} /> {copied ? "Copied!" : "Copy"}
                  </button>
                  <button className="outline-button" onClick={downloadCSV}>
                    <Download size={15} /> Export CSV
                  </button>
                </div>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <span>Total checked</span>
                  <strong>{results.length}</strong>
                  <FileText size={19} />
                </div>
                <div className="stat-card success-stat">
                  <span>Valid formats</span>
                  <strong>{validCount}</strong>
                  <CheckCircle2 size={19} />
                </div>
                <div className="stat-card error-stat">
                  <span>Invalid formats</span>
                  <strong>{invalidCount}</strong>
                  <AlertCircle size={19} />
                </div>
              </div>

              <div className="filter-row">
                <div className="filter-tabs">
                  {["all", "valid", "invalid"].map(item => (
                    <button
                      key={item}
                      className={filter === item ? "filter-active" : ""}
                      onClick={() => setFilter(item)}
                    >
                      {item === "all" ? "All results" :
                       item === "valid" ? `Valid (${validCount})` :
                       `Invalid (${invalidCount})`}
                    </button>
                  ))}
                </div>
                <button className="text-button" onClick={() => setResults([])}>
                  <RotateCcw size={15} /> Reset results
                </button>
              </div>

              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>IDENTIFIER</th>
                      <th>TYPE</th>
                      <th>STATUS</th>
                      <th>STATE</th>
                      <th>YEAR</th>
                      <th>COMPANY TYPE</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredResults.map((item, index) => (
                      <tr key={`${item.identifier}-${index}`}>
                        <td className="identifier-cell">
                          {item.identifier}
                          {item.errors?.length > 0 && (
                            <div className="error-detail">
                              {item.errors.map((error, i) => (
                                <div key={i}>{error}</div>
                              ))}
                            </div>
                          )}
                          {item.warnings?.map((warning, i) => (
                            <div className="warning-detail" key={i}>
                              {warning}
                            </div>
                          ))}
                        </td>
                        <td>{item.entity || "—"}</td>
                        <td>
                          <span className={`status-pill ${item.valid ? "valid-pill" : "invalid-pill"}`}>
                            {item.valid ? <CheckCircle2 size={13} /> : <AlertCircle size={13} />}
                            {item.valid ? "Valid format" : "Invalid"}
                          </span>
                        </td>
                        <td>{item.state || "—"}</td>
                        <td>{item.year || "—"}</td>
                        <td>{item.companyType || "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="disclaimer">
                <Info size={17} />
                <div>
                  <strong>Important verification note</strong>
                  <p>
                    This tool checks identifier structure and decodes
                    information contained in the identifier. It does not
                    confirm company existence, active status, or official
                    MCA registration records.
                  </p>
                </div>
              </div>
            </section>
          ) : (
            <div className="empty-state">
              <div className="empty-icon"><Upload size={23} /></div>
              <strong>Your results will appear here</strong>
              <p>Enter your identifiers above and select Validate.</p>
            </div>
          )}
        </section>

        <section className="info-section">
          <div className="section-kicker">UNDERSTAND THE FORMAT</div>
          <h2>What does a CIN tell you?</h2>
          <p className="info-description">
            A Corporate Identity Number contains 21 characters.
            Each section carries specific company information.
          </p>

          <div className="format-card">
            <div className="format-example">
              <span className="format-segment seg-one">L</span>
              <span className="format-segment seg-two">17110</span>
              <span className="format-segment seg-three">MH</span>
              <span className="format-segment seg-four">1973</span>
              <span className="format-segment seg-five">PLC</span>
              <span className="format-segment seg-six">019786</span>
            </div>
            <div className="format-legend">
              {[
                ["L", "Listing status"],
                ["17110", "Industry code"],
                ["MH", "State code"],
                ["1973", "Incorporation year"],
                ["PLC", "Company type"],
                ["019786", "ROC registration number"]
              ].map(([code, label]) => (
                <div className="legend-item" key={code}>
                  <strong>{code}</strong><span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer>
          <div className="footer-brand">FileSure<span>.</span></div>
          <p>Corporate information, made simpler.</p>
          <span className="footer-note">CIN & LLPIN STRUCTURAL CHECKER</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
</CodeBlock>

## 2. Open `src/App.css`

Delete its existing content and paste this styling:

<CodeBlock language="css" editable>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');

:root {
  font-family: 'DM Sans', sans-serif;
  color: #18263b;
  background: #f7f9fc;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  font-optical-sizing: auto;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-width: 320px;
}

button, textarea {
  font: inherit;
}

button {
  cursor: pointer;
}

.app {
  min-height: 100vh;
  background: #f7f9fc;
}

.topbar {
  height: 76px;
  background: #fff;
  border-bottom: 1px solid #e9edf3;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 7.5%;
}

.brand {
  display: flex;
  align-items: center;
  gap: 11px;
}

.brand-icon {
  height: 42px;
  width: 42px;
  display: grid;
  place-items: center;
  background: #eaf1ff;
  color: #315fbd;
  border-radius: 12px;
}

.brand-name {
  font-family: 'Manrope', sans-serif;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -1px;
  color: #172943;
}

.brand-name span, .footer-brand span {
  color: #4678d7;
}

.brand-caption {
  font-size: 9px;
  letter-spacing: 1.4px;
  font-weight: 700;
  color: #8591a5;
}

.topbar-right {
  display: flex;
  align-items: center;
  gap: 23px;
}

.tool-label, .input-label-row span {
  font-size: 10px;
  letter-spacing: 1px;
  font-weight: 700;
  color: #929db0;
}

.secure-label {
  display: flex;
  gap: 7px;
  align-items: center;
  color: #397b61;
  font-size: 12px;
  font-weight: 600;
}

.main-container {
  max-width: 1080px;
  margin: auto;
  padding: 25px 28px 0;
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 11px;
  font-size: 12px;
  color: #8b96a9;
}

.breadcrumb strong {
  color: #40516b;
}

.hero {
  text-align: center;
  padding: 55px 15px 43px;
}

.hero-icon {
  width: 53px;
  height: 53px;
  border-radius: 16px;
  margin: 0 auto 18px;
  display: grid;
  place-items: center;
  background: #eaf1ff;
  color: #386bc4;
}

.eyebrow, .section-kicker {
  font-size: 10px;
  letter-spacing: 1.6px;
  font-weight: 800;
  color: #6486c2;
}

.hero h1 {
  font-family: 'Manrope', sans-serif;
  font-size: clamp(35px, 5vw, 51px);
  line-height: 1.15;
  letter-spacing: -2.2px;
  color: #172943;
  margin: 17px 0;
}

.hero h1 span {
  color: #4679d5;
}

.hero > p {
  max-width: 570px;
  margin: auto;
  color: #718096;
  font-size: 15px;
  line-height: 1.8;
}

.hero-features {
  display: flex;
  justify-content: center;
  gap: 23px;
  flex-wrap: wrap;
  margin-top: 23px;
}

.hero-features span {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 11px;
  font-weight: 600;
  color: #53647c;
}

.hero-features svg {
  color: #3c9b76;
}

.workspace {
  background: #fff;
  border: 1px solid #e8edf4;
  border-radius: 17px;
  padding: 29px;
  box-shadow: 0 8px 35px rgba(31, 55, 91, .035);
}

.section-heading, .results-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
}

.section-heading h2, .results-heading h2,
.info-section h2 {
  font-family: 'Manrope', sans-serif;
  font-size: 22px;
  letter-spacing: -.6px;
  margin: 7px 0 5px;
  color: #1b2b44;
}

.section-heading p, .results-heading p {
  font-size: 12px;
  color: #8490a2;
  margin: 0;
}

.text-button {
  background: none;
  border: 0;
  color: #4775c7;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 12px;
  font-weight: 700;
  padding: 8px;
}

.text-button:hover {
  color: #214e9d;
}

.input-card {
  border: 1px solid #e5eaf1;
  border-radius: 12px;
  padding: 19px;
  margin-top: 24px;
  background: #fcfdff;
}

.input-label-row, .input-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.input-label-row label {
  color: #4d5d73;
  font-size: 10px;
  letter-spacing: 1px;
  font-weight: 800;
}

.input-card textarea {
  display: block;
  width: 100%;
  min-height: 175px;
  resize: vertical;
  border: 1px solid #e6ebf2;
  background: #fff;
  border-radius: 9px;
  padding: 16px;
  margin-top: 13px;
  outline: none;
  font-size: 13px;
  line-height: 1.9;
  color: #34465f;
  font-family: 'DM Sans', sans-serif;
}

.input-card textarea:focus {
  border-color: #7da2e3;
  box-shadow: 0 0 0 3px #eaf1ff;
}

.input-card textarea::placeholder {
  color: #aab4c2;
}

.input-footer {
  padding: 12px 0 17px;
}

.input-footer span, .clear-button {
  display: flex;
  align-items: center;
  gap: 7px;
  color: #8b97a9;
  font-size: 11px;
}

.clear-button {
  background: none;
  border: none;
}

.validate-button {
  width: 100%;
  min-height: 49px;
  border: 0;
  border-radius: 9px;
  background: #285bb5;
  color: white;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 11px;
  font-size: 13px;
  font-weight: 700;
  transition: background .2s, transform .2s;
}

.validate-button:hover:not(:disabled) {
  background: #1c468f;
  transform: translateY(-1px);
}

.validate-button:disabled {
  opacity: .45;
  cursor: not-allowed;
}

.empty-state {
  padding: 38px 10px 15px;
  text-align: center;
}

.empty-icon {
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  margin: auto auto 13px;
  border-radius: 14px;
  color: #7796cc;
  background: #f0f4fb;
}

.empty-state strong {
  font-size: 13px;
  color: #53647c;
}

.empty-state p {
  color: #98a3b3;
  font-size: 11px;
}

.results-section {
  margin-top: 34px;
  border-top: 1px solid #edf0f5;
  padding-top: 27px;
}

.result-actions {
  display: flex;
  gap: 8px;
}

.outline-button {
  border: 1px solid #e2e8f1;
  border-radius: 8px;
  background: #fff;
  padding: 9px 12px;
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 11px;
  font-weight: 600;
  color: #50627b;
}

.outline-button:hover {
  background: #f5f8fd;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin: 22px 0;
}

.stat-card {
  background: #f6f8fc;
  border: 1px solid #edf0f5;
  border-radius: 10px;
  padding: 16px;
  position: relative;
}

.stat-card span {
  display: block;
  color: #8290a3;
  font-size: 11px;
}

.stat-card strong {
  display: block;
  font-size: 26px;
  margin-top: 7px;
  color: #263954;
}

.stat-card > svg {
  position: absolute;
  right: 15px;
  top: 17px;
  color: #8ba0c2;
}

.success-stat > svg, .success-stat strong {
  color: #23966a;
}

.error-stat > svg, .error-stat strong {
  color: #d65d5d;
}

.filter-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 20px 0 12px;
}

.filter-tabs {
  display: flex;
  gap: 5px;
}

.filter-tabs button {
  background: none;
  border: 0;
  border-radius: 7px;
  padding: 9px 12px;
  color: #78869a;
  font-size: 11px;
  font-weight: 600;
}

.filter-tabs .filter-active {
  color: #315eaf;
  background: #edf3ff;
}

.table-wrap {
  overflow-x: auto;
  border: 1px solid #edf0f5;
  border-radius: 10px;
}

table {
  border-collapse: collapse;
  width: 100%;
  min-width: 720px;
  text-align: left;
}

thead {
  background: #f7f9fc;
}

th {
  padding: 13px 12px;
  color: #8390a2;
  font-size: 9px;
  letter-spacing: .7px;
  font-weight: 800;
  white-space: nowrap;
}

td {
  padding: 14px 12px;
  border-top: 1px solid #edf0f5;
  color: #57677e;
  font-size: 11px;
  vertical-align: top;
}

.identifier-cell {
  color: #293d59;
  font-weight: 700;
  min-width: 180px;
}

.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border-radius: 30px;
  padding: 5px 8px;
  font-size: 10px;
  font-weight: 700;
  white-space: nowrap;
}

.valid-pill {
  background: #eaf7f0;
  color: #21865e;
}

.invalid-pill {
  background: #fff0ef;
  color: #c54c4c;
}

.error-detail, .warning-detail {
  margin-top: 7px;
  font-size: 10px;
  line-height: 1.5;
  font-weight: 500;
  color: #c34d4d;
  max-width: 260px;
}

.warning-detail {
  color: #a06b22;
}

.disclaimer {
  margin-top: 17px;
  display: flex;
  align-items: flex-start;
  gap: 11px;
  padding: 14px;
  border-radius: 9px;
  background: #f2f6fd;
  color: #5070a4;
}

.disclaimer > svg {
  flex-shrink: 0;
}

.disclaimer strong {
  font-size: 11px;
}

.disclaimer p {
  font-size: 10px;
  line-height: 1.7;
  margin: 5px 0 0;
  color: #71829c;
}

.info-section {
  padding: 65px 10px 55px;
  text-align: center;
}

.info-section h2 {
  font-size: 26px;
  margin-top: 10px;
}

.info-description {
  font-size: 13px;
  line-height: 1.8;
  color: #8290a3;
  max-width: 530px;
  margin: auto;
}

.format-card {
  background: white;
  border: 1px solid #e8edf4;
  border-radius: 14px;
  padding: 26px;
  margin-top: 26px;
  box-shadow: 0 8px 35px rgba(31, 55, 91, .03);
}

.format-example {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 5px;
  margin-bottom: 26px;
}

.format-segment {
  padding: 13px 15px;
  border-radius: 7px;
  font-size: 17px;
  font-weight: 800;
  font-family: monospace;
}

.seg-one { background: #e9f1ff; color: #3567bd; }
.seg-two { background: #edf7f3; color: #36866b; }
.seg-three { background: #fff4e6; color: #bd8031; }
.seg-four { background: #f1edff; color: #7860bb; }
.seg-five { background: #ffeef0; color: #c15d6b; }
.seg-six { background: #edf1f6; color: #63738b; }

.format-legend {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 17px;
  text-align: left;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 9px;
}

.legend-item strong {
  color: #3c5d92;
  font-family: monospace;
  font-size: 12px;
  min-width: 42px;
}

.legend-item span {
  color: #78879a;
  font-size: 10px;
}

footer {
  border-top: 1px solid #e7ebf2;
  padding: 27px 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.footer-brand {
  font-family: 'Manrope', sans-serif;
  font-size: 19px;
  font-weight: 800;
}

footer p {
  font-size: 11px;
  color: #8b97a8;
}

.footer-note {
  font-size: 9px;
  letter-spacing: .8px;
  color: #a0aabb;
}

@media (max-width: 700px) {
  .topbar {
    height: 66px;
    padding: 0 17px;
  }

  .tool-label {
    display: none;
  }

  .main-container {
    padding: 20px 14px 0;
  }

  .hero {
    padding: 43px 4px 32px;
  }

  .hero h1 {
    font-size: 37px;
    letter-spacing: -1.5px;
  }

  .hero > p {
    font-size: 13px;
  }

  .hero-features {
    gap: 12px;
  }

  .hero-features span {
    font-size: 10px;
  }

  .workspace {
    padding: 19px 13px;
  }

  .section-heading {
    align-items: flex-start;
  }

  .section-heading h2, .results-heading h2 {
    font-size: 19px;
  }

  .section-heading > .text-button {
    font-size: 10px;
    white-space: nowrap;
  }

  .input-card {
    padding: 12px;
  }

  .stats-grid {
    gap: 7px;
  }

  .stat-card {
    padding: 11px 9px;
  }

  .stat-card strong {
    font-size: 22px;
  }

  .stat-card span {
    font-size: 9px;
  }

  .stat-card > svg {
    display: none;
  }

  .results-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .filter-row {
    align-items: flex-start;
    gap: 5px;
    flex-direction: column;
  }

  .result-actions {
    width: 100%;
  }

  .outline-button {
    flex: 1;
    justify-content: center;
  }

  .format-card {
    padding: 17px 10px;
  }

  .format-segment {
    padding: 10px 11px;
    font-size: 14px;
  }

  .format-legend {
    grid-template-columns: repeat(2, 1fr);
    gap: 15px 8px;
  }

  .legend-item {
    gap: 5px;
  }

  .legend-item span {
    font-size: 9px;
  }

  footer {
    flex-wrap: wrap;
  }

  footer p {
    order: 3;
    width: 100%;
    margin: 0;
  }
}
</CodeBlock>

## 3. Open `src/index.css`

Replace everything with this:

<CodeBlock language="css" editable>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  min-width: 320px;
  min-height: 100vh;
}

button, textarea {
  font-family: inherit;
}

button:focus-visible,
textarea:focus-visible {
  outline: 2px solid #4779d1;
  outline-offset: 3px;
}

::selection {
  background: #dce8ff;
  color: #172943;
}
</CodeBlock>

## 4. Save and run your project

Save all three files using `Ctrl + S`.

Then open your VS Code terminal and run:

```bash
npm run dev
```

Open:

<Link url="http://localhost:5173/" title="Open your local FileSure CIN Checker"/>

<badge color="success">First development milestone</badge>

## 5. Test these examples

Click **Try sample data** on your website. Then click **Validate identifiers**.

You should see:

| Identifier | Expected result |
|---|---|
| L17110MH1973PLC019786 | Valid format |
| U72900MH2020PTC123456 | Valid format |
| AAA-1234 | Valid LLPIN format |
| INVALID123 | Invalid |
| U72900XX2020PTC123456 | Invalid state code |

**Research note:** The CIN structure is based on the MCA's published metadata, which describes its 21-character components. The LLPIN example is also consistent with MCA filing documentation. <Cite refs={["turn394873search35","turn394873search40","turn675224search1"]}/>

Remember, this first version performs structural validation, not a live MCA database lookup. We'll improve the validation rules and test edge cases before deployment.

**Now send me a screenshot of your website after running it.** We'll review the design and fix any errors before moving forward.

## You

**FileSure.**

**CORPORATE INTELLIGENCE**

**FREE VALIDATION TOOL**

**Browser-based**

Tools/**CIN Checker**

**COMPANY IDENTIFICATION TOOL**

Decode company identities.
In seconds.
===========

Validate and decode Indian Corporate Identity Numbers (CINs) and LLP Identification Numbers (LLPINs) in bulk.

**Bulk validationInstant decodingCSV export**

**GET STARTED**

## Check your identifiers

Enter one CIN or LLPIN per line.

**Try sample data**

**CIN / LLPIN INPUTUP TO 500 ENTRIES**

5 identifiers enteredClear all

**Validate identifiers**

**ANALYSIS COMPLETE**

## Validation results

5 identifiers processed

**CopyExport CSV**

Total checked**5**

Valid formats**3**

Invalid formats**2**

**All resultsValid (3)Invalid (2)**

**Reset results**

| **IDENTIFIER**            | **TYPE**                                                   | **STATUS**       | **STATE**            | **YEAR**             | **COMPANY TYPE**              |                         |
| ------------------------- | ---------------------------------------------------------- | ---------------- | -------------------- | -------------------- | ----------------------------- | ----------------------- |
| **L17110MH1973PLC019786** | Company                                                    | **Valid format** | Maharashtra          | 1973                 | Public Limited Company        |                         |
| **U72900MH2020PTC123456** | Company                                                    | **Valid format** | Maharashtra          | 2020                 | Private Limited Company       |                         |
| **AAA-1234**              | LLP                                                        | **Valid format** | Not encoded in LLPIN | Not encoded in LLPIN | Limited Liability Partnership |                         |
| **INVALID123**            | **Incorrect length: expected 21 characters, received 10.** | Unknown          | **Invalid**          | —                    | —                             | —                       |
| **U72900XX2020PTC123456** | **Characters 7–8 contain an unknown state code: XX.**      | Company          | **Invalid**          | Unknown              | 2020                          | Private Limited Company |

**Important verification note**

This tool checks identifier structure and decodes information contained in the identifier. It does not confirm company existence, active status, or official MCA registration records.

**UNDERSTAND THE FORMAT**

## What does a CIN tell you?

A Corporate Identity Number contains 21 characters. Each section carries specific company information.

**L17110MH1973PLC019786**

**L**Listing status

**17110**Industry code

**MH**State code

**1973**Incorporation year

**PLC**Company type

**019786**ROC registration number

**FileSure.**

Corporate information, made simpler.

CIN & LLPIN STRUCTURAL CHECKER

## ChatGPT

Ayusha, excellent! 🎉 Your website is running, and the first version is displaying the results correctly.

The design structure is in place, and the sample test successfully identifies three structurally valid entries and two invalid entries.

But **we should not deploy this version yet.** I spotted some important things we need to improve before FileSure evaluates it.

### What we need to improve

1. **State codes:** Our current list is incomplete. For example, Telangana (`TS`) and some historical state codes need support. <Cite refs={["turn890574search37","turn890574search38"]}/>
2. **Company types:** We need to verify the ownership-code mapping against government documentation. <Cite refs={["turn955149search42","turn955149search43"]}/>
3. **Error explanations:** Make invalid entries easier to understand, with clear error messages.
4. **LLPIN:** Make sure we distinguish format validation from actual MCA registration verification.
5. **NIC codes:** Currently we check whether the industry section contains five digits, not whether it is an officially recognised NIC code.

The [MCA company data metadata](https://www.mcacdm.nic.in/docs/metadata.pdf) confirms the six-part CIN structure. The [official MCA CIN search](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html) is a useful reference for actual registry verification.

### Our next milestone

Let's improve the validation engine before spending more time on visual design.

**Please don't delete or replace any more code yet.** Your first version is working. We'll make targeted corrections so we don't accidentally break it.

## You

yess letsssss gooooooooo

## ChatGPT

LETS GOOOOOOO! 🚀🔥 We’re turning this into a proper internship submission, not just a basic college project.

First, we’ll fix the validation logic **without disturbing your working design**.

The official MCA data format confirms that a CIN has 21 characters: listing status, five-digit industry code, state code, incorporation year, company-type code and six-digit registration number. <Cite refs={["turn796560search24","turn796560search26"]}/>

### Step 1 — Let's fix the state and company-type codes

1. Open your project in VS Code.
2. Open `src` → `App.jsx`.
3. Press **Ctrl + F** and search for `const STATES`.
4. Select and copy the complete `STATES` section, from `const STATES = {` to its closing `};`.
5. Paste it here.

**Don't change or delete anything yet.** I'll give you the corrected replacement based on the MCA references, and then we'll test it before moving to the next improvement.

One step at a time. We're doing this properly. 💻

---

*Exported by GPT Exporter*

[danbenba.dev](https://danbenba.dev)