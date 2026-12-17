export const profile = {
  name: "Vanessa",
  label: "Software Engineer · Founder, Avidevstudios",
  headline: ["I design, build", "and ship software."],
  intro:
    "Full-stack web apps, mobile-ready products and smart contracts, from the first sketch to production.",
  email: "avidevstudios@gmail.com",
  resumeUrl: "/resume.pdf",
  studioUrl: "https://avidevstudios.com",
  socials: [
    { label: "Email", href: "mailto:avidevstudios@gmail.com" },
    { label: "LinkedIn", href: "https://linkedin.com/in/avidevstudios" },
    { label: "GitHub", href: "https://github.com/avidevstudios" },
    { label: "X", href: "https://x.com/avidevstudios" },
  ],
  footerLinks: [
    { label: "Email", href: "mailto:avidevstudios@gmail.com" },
    { label: "GitHub", href: "https://github.com/avidevstudios" },
    { label: "LinkedIn", href: "https://linkedin.com/in/avidevstudios" },
    { label: "X", href: "https://x.com/avidevstudios" },
    { label: "dev.to", href: "https://dev.to/avidevstudios" },
  ],
};

//PROJECTS//
// summary: the one line shown on cards. description: the longer line on the details page.
// links: shown on cards and the details page, in order.
// status: small tag next to the title.
// stackMax: how many stack items a non-featured card shows (default 4). detailStack: a longer list for the details page.
export const projects = [
  {
    id: "bitkorra",
    featured: true,
    title: "BitKorra",
    summary: "A self-custody crypto wallet with on-chain escrow, swaps and creator payments.",
    description: "A self-custody crypto wallet with on-chain escrow, swaps and creator payments.",
    stack: ["Next.js", "TypeScript", "Solidity", "Rust"],
    links: [
      { label: "Live demo", href: "https://bitkorra.vercel.app" },
      { label: "GitHub", href: "https://github.com/avidevstudios/beryl-app" },
      { label: "Contracts", href: "https://github.com/avidevstudios/bitkorra-contracts" },
    ],
    // Promo video: paste a YouTube or Vimeo link, or a direct .mp4 URL here.
    // The video section only appears once this is set.
    video: "",
    image: "/images/bitkorra-wallet.webp",
    gallery: [
      "/images/bitkorra-swap.webp",
      "/images/bitkorra-p2p.webp",
      "/images/bitkorra-names.webp",
    ],
    phoneGallery: true,
    overview:
      "BitKorra is a wallet where the keys stay in your browser. One 12-word recovery phrase covers ETH and USDC on Sepolia, SOL on devnet and BTC on signet. You can send, swap, tip creators, buy paid posts and trade with other people for naira through an on-chain escrow. It runs on test networks only, and the contracts are not audited yet.",
    features: [
      "Send, swap, tip creators, buy paid posts, and trade with other people for naira through an on-chain escrow.",
      "One 12-word recovery phrase for ETH and USDC (Sepolia), SOL (devnet) and BTC (signet). Keys stay in the browser.",
      "Every payment needs a passkey or 6-digit PIN checked by the server, so a stolen session can't move money.",
      "Solidity (Foundry) and Rust (Anchor) contracts: escrow, tips, paid posts, .korra usernames and a Uniswap V2-style swap on Sepolia and Solana devnet.",
    ],
    metrics: ["1,500+ automated tests", "Test networks only", "Not audited yet"],
  },
  {
    id: "beryl",
    title: "Beryl",
    summary:
      "A social app with chats, calls, status and communities, sharing one codebase with BitKorra.",
    description:
      "A social app with chats, calls, status and communities, sharing one codebase with BitKorra.",
    stack: ["Next.js", "TypeScript", "MongoDB", "WebRTC"],
    links: [
      { label: "Live demo", href: "https://berylchat.vercel.app" },
      { label: "GitHub", href: "https://github.com/avidevstudios/beryl-app" },
    ],
    image: "/images/beryl-chat.webp",
    overview:
      "Beryl is a social app with chats, voice notes, calls, status updates, a video feed called Channels, and Communities. It shares one codebase with BitKorra but runs on its own site, so a bug in the social app can never reach anyone's wallet.",
  },
  {
    id: "fashion-platform",
    title: "Fashion Commerce & Booking",
    summary:
      "An online shop and styling-consultation booking site with Stripe payments, wallet refunds and a self-serve admin.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
    description:
      "Built a full e-commerce and consultation-booking platform with wallet refunds and an admin panel the client can manage without code changes.",
    links: [{ label: "Live demo", href: "https://favyatelier.com" }],
    image: "/images/fashion-platform.png",
    gallery: [
      "/images/fashion-shop.png",
      "/images/fashion-booking.png",
      "/images/fashion-admin.png",
      "/images/fashion-admin-product.png",
    ],
    overview:
      "This platform combines e-commerce with consultation booking for a fashion brand. Customers can shop products and book styling consultations in the same flow, with wallet-based refunds instead of manual processing. The client needed to manage products, bookings, and orders themselves without touching code. I built the admin panel around that requirement specifically, so day-to-day changes don't need developer involvement.",
    features: [
      "Product catalog and checkout",
      "Consultation booking flow",
      "Stripe payment integration",
      "Wallet-based refund system",
      "No-code admin panel for the client",
    ],
    metrics: ["E-commerce + Booking", "Stripe Payments", "Self-Serve Admin"],
    challenges: [
      "Tracking wallet balances accurately across orders, cancellations, and bookings",
      "Combining two different flows (shopping + booking) into one consistent UX",
      "Building an admin panel non-technical staff could safely operate",
    ],
    learned: [
      "Learned to design internal wallet logic that stays consistent under refunds and cancellations.",
      "Got better at building admin UIs for non-technical end users.",
    ],
  },
  {
    id: "delux-tech-gadget",
    title: "Delux Tech Gadget",
    summary:
      "An online gadget store with Flutterwave checkout, order tracking and a full admin panel.",
    description:
      "An online gadget store with Flutterwave checkout, order tracking and a full admin panel.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Flutterwave", "Clerk"],
    links: [
      { label: "Live demo", href: "https://deluxtechgadget.vercel.app" },
      { label: "GitHub", href: "https://github.com/avidevstudios/gadget-store" },
    ],
    image: "/images/delux-tech-gadget.webp",
    overview:
      "Delux Tech Gadget is an online store for phones, laptops, cameras and more. Customers pay with Flutterwave and can track an order by its reference without signing in. Staff manage products, orders and site content from a separate admin panel, and every new order sends a Telegram alert. The site opens in dark mode, with a switch for light mode.",
  },
  {
    id: "prodlabby",
    title: "ProdLabby",
    status: "Live",
    summary:
      "A free all-in-one app for small businesses: online booking with your own link, client CRM, tasks, QR codes and a digital card designer, installed as an app on the phone.",
    description:
      "A free all-in-one app for small businesses: online booking with your own link, client CRM, tasks, QR codes and a digital card designer, installed as an app on the phone.",
    stack: ["Go", "PostgreSQL", "Redis", "Next.js", "TypeScript", "Cloudflare"],
    stackMax: 6,
    detailStack: [
      "Go",
      "chi",
      "sqlc",
      "PostgreSQL",
      "Neon",
      "Redis",
      "Upstash",
      "Next.js",
      "TypeScript",
      "Cloudflare Workers",
      "Resend",
      "Web Push",
      "PWA",
    ],
    links: [{ label: "Visit", href: "https://prodlabby.com" }],
    image: "/images/prodlabby.webp",
    gallery: [
      "/images/prodlabby-tools.webp",
      "/images/prodlabby-themes.webp",
      "/images/prodlabby-home.webp",
      "/images/prodlabby-schedule.webp",
      "/images/prodlabby-booking.webp",
    ],
    phoneGallery: true,
    overview:
      "ProdLabby puts the daily admin of a small business in one app. The owner installs it on a phone or computer. Their customers book on a public web page, with no install and no account. It's live at prodlabby.com and free to use.",
    featuresTitle: "Key features",
    features: [
      "Booking pages with 6 themes and smart availability.",
      "Confirmation and reminder emails, with links to cancel or reschedule.",
      "A client CRM with tags, a timeline, follow-ups and birthdays, quick WhatsApp and email messages, a win-back list, and CSV import and export.",
      "Kanban tasks with drag and drop.",
      "QR codes for your link, menu or Wi-Fi.",
      "A digital card designer with a flip view, templates, fonts and colours, and a print-ready PDF.",
      "In-app and push notifications.",
      "Sign-in with Google or a code sent by email.",
    ],
    built: [
      "The API is written in Go and runs on Render. Session tokens are stored only as hashes, every request that changes data is checked for CSRF, and sign-in has rate limits and Cloudflare Turnstile.",
      "PostgreSQL on Neon holds the business data.",
      "Redis on Upstash holds the rate limit counters and other short-lived state.",
      "The web app is a Next.js PWA running on Cloudflare Workers.",
      "190+ tests cover the web app, and the API has its own tests.",
    ],
  },
  {
    id: "ai-resume-builder",
    title: "AI Resume Builder",
    summary:
      "Paste rough career notes and get back a clean, ATS-safe resume as a typeset PDF.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "Clerk", "PDFKit"],
    description:
      "Built a resume builder that turns pasted career notes into a structured, typeset resume, rewritten by an LLM into clean, ATS-safe bullets and exported as a styled PDF.",
    links: [{ label: "Live demo", href: "https://avi-ai-resume-builder.vercel.app" }],
    image: "/images/ai-resume-landing.png",
    gallery: ["/images/ai-resume-history.png"],
    overview:
      "Most resume builders make people manually format every line. This one takes the opposite approach. Paste in a rough LinkedIn export, an old resume, or just freeform notes, and an LLM extracts and rewrites the content into structured, ATS-optimized bullets, preserving every fact exactly as given while never inventing metrics. The result is stored in Postgres via Prisma, editable through a live preview, and exportable as a typeset PDF with a consistent color system shared between the web preview and the PDF itself.",
    features: [
      "Freeform text-to-structured-resume drafting via LLM",
      "Strict fact-preservation prompt, rewrites language, never invents details",
      "Live editor with instant preview",
      "Typeset PDF export with a matching visual identity",
      "Auth and per-user resume storage",
    ],
    metrics: ["LLM-Drafted Content", "PDF Export", "Full Auth + Storage"],
    challenges: [
      "Constraining the model to rewrite tone and structure without fabricating experience or metrics",
      "Keeping the PDF's visual design (color, type, layout) consistent with the in-browser preview",
      "Structuring resume data (experience, education, skills) relationally while keeping edits fast",
    ],
    learned: [
      "Learned to write system prompts that reliably separate 'rewriting' from 'inventing' for factual documents.",
      "Got hands-on with server-side PDF generation and its quirks inside a Next.js deployment.",
    ],
  },
  {
    id: "quartway",
    title: "Quartway",
    summary: "A courier and shipment tracking site built for a client.",
    description: "A courier and shipment tracking site built for a client.",
    stack: ["React", "Node.js"],
    links: [{ label: "Live demo", href: "https://quartway.com" }],
    image: "/images/quartway.webp",
  },
];
