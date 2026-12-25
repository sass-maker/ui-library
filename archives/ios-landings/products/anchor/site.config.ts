import type { SiteConfig } from "../../src/lib/types";
export type { Chapter, Faq, LegalSection, LegalPage, SiteConfig } from "../../src/lib/types";

export const site: SiteConfig = {
  name: "Anchor",
  url: "https://anchor.significanthobbies.com",
  tagline: "Plan the day. Protect the present. Learn what moved it.",
  headline: ["Plan the day.", "Learn what moved it."],
  lede: "A private day planner and focus timer for people moving between Mac, iPhone and Apple Watch who want to learn why the day they lived differed from the plan.",
  kicker: "Plan. Focus. Adapt.",
  summary: "A local-first day planner and focus timer for Mac, iPhone and Apple Watch that schedules the day, captures what pulled you away, and explains the gap between plan and reality.",
  status: "Invite-only TestFlight and notarized Mac beta",
  platforms: ["iPhone", "Mac", "Apple Watch"],
  themeColor: "#0b0b0c",
  mark: "/images/brand/anchor-mark-v29.png",
  socialImage: "/images/brand/anchor-social-v29.png",
  tokens: {
    paper: "#0b0b0c", field: "#151515", ink: "#f2f0ea", inkSoft: "#aaa8a2", inkFaint: "rgba(255,255,255,0.09)",
    accent: "#f2f0ea", accentDark: "#c7c4bd", accentSoft: "#c7c4bd", lanternA: "#f2f0ea", lanternB: "#e1ad4a", lanternC: "#e66a5c",
    blush: "#202020", inkOnDark: "#f2f0ea", inkOnAccent: "#111111"
  },
  sceneArtwork: { src: "/images/story/anchor-scene-v2.webp", alt: "A charcoal day folio with warm paper, a graphite bookmark and movable amber and coral schedule strips", width: 1536, height: 1024, caption: "Illustrative artwork · the plan can change, the record stays clear" },
  colorScheme: "dark",
  hero: { image: "/images/screens/today.webp", alt: "Anchor’s schedule showing a chronological day plan and the usual-week schedule action", caption: "Draw the day first: see open time, build the usual week, and keep today-only changes explicit.", width: 402, height: 874 },
  illustration: { src: "/images/brand/day-doodle.svg", alt: "A hand-drawn character arranging the day while distractions wait in a basket" },
  gallery: [
    { src: "/images/screens/today.webp", alt: "Anchor’s schedule showing the day plan", width: 402, height: 874 },
    { src: "/images/screens/session.webp", alt: "Anchor running a focus session", width: 400, height: 278 },
    { src: "/images/screens/resume-capture.webp", alt: "Anchor asking what pulled you away", width: 344, height: 400 },
    { src: "/images/screens/insights.webp", alt: "Anchor history comparing focus and interruptions", width: 400, height: 339 }
  ],
  applicationCategory: "ProductivityApplication",
  availability: "unreleased",
  macDownloadUrl: "https://anchor.significanthobbies.com/downloads/Anchor-1.0.dmg?build=74",
  macDownloadLabel: "Download notarized Mac beta",
  betaNote: "Build 39 is available as a notarized Mac beta. Bring timed events into Schedule from Apple Calendar, sync scheduled entries with Apple Reminders, and review your Three Things and checklist history by day.",
  tension: { statement: "A plan is only useful if it can survive reality.", title: "The gap is the useful part.", copy: "Anchor schedules the day, protects the current block, captures what changed, and gives that evidence back when you plan tomorrow." },
  chaptersKicker: "One daily loop",
  chaptersTitle: "Plan it. Live it. Learn.",
  chaptersLede: "Schedule the day, protect the current block, then review the difference without turning it into a score.",
  chapters: [
    { name: "Plan", title: "Draw the day in time.", copy: "Today brings your checklist, next scheduled block, and Three Things together. Set tomorrow’s priorities and revisit yesterday’s results. Open Schedule to plan blocks and edit your usual week.", image: "/images/screens/today.webp", alt: "Anchor’s schedule and usual-week action", width: 402, height: 874 },
    { name: "Focus", title: "Protect the current block.", copy: "Anchor offers the current or next scheduled block, keeps time from the wall clock, and makes interruption capture immediate.", image: "/images/screens/session.webp", alt: "Anchor focus session", width: 400, height: 278 },
    { name: "Capture", title: "Name what moved the day.", copy: "Coming back captures the interruption. “Nothing, just a break” stays one key away.", image: "/images/screens/resume-capture.webp", alt: "Anchor resume capture", width: 344, height: 400 },
    { name: "History", title: "Compare the plan with reality.", copy: "Browse dated activity and see trends across Three Things, checklist, schedule, habits, focus, and interruptions.", image: "/images/screens/insights.webp", alt: "Anchor history and interruption evidence", width: 400, height: 339 }
  ],
  fit: { kicker: "An honest fit", title: "A planner that takes divergence seriously.", yes: "Anchor fits if you want one place to schedule the day, focus on the present block, and learn why the plan changed.", no: "It is not a website blocker, a social productivity feed, or a moral score for how closely you followed a plan." },
  privacy: { kicker: "Private by construction", title: "Your notes sync through private iCloud.", copy: "Your planner, focus history, and distraction notes sync across your devices through your private iCloud database. Anchor stores distraction text in encrypted CloudKit fields. Tagging and summaries run on-device." },
  faqs: [
    { question: "Do I need an account?", answer: "Yes. Anchor uses your Apple Account. Sign in with Apple on iPhone and iPad, and use the same iCloud account on Mac and Apple Watch." },
    { question: "Is it on the App Store?", answer: "Not yet. This site will not show Apple’s App Store badge until a live apps.apple.com page exists." },
    { question: "Can I download the Mac app?", answer: "Yes. The Mac beta is Developer ID signed, hardened, notarized by Apple, and requires macOS 26 or later." },
    { question: "Which devices?", answer: "Mac, iPhone, and Apple Watch. The landing uses real captures from those apps." }
  ],
  founder: { quote: "I wanted the interruption filed before I had agreed to it.", credit: "— Sarthak Agrawal, creator of Anchor", note: "An independent app from Significant Hobbies." },
  closingTitle: ["Protect the present.", "Adapt tomorrow."],
  footerFinePrint: "A private day planner and focus timer, not a blocker. © 2026 Sarthak Agrawal.",
  capabilities: ["Today with Three Things, checklist, and the next block", "Schedule with one-off and recurring plans", "Focus with interruption capture", "Habits with patterns and replacements", "History with dated activity, analytics, and export"],
  boundaries: ["Apple Account required", "Private iCloud sync with encrypted note fields", "On-device tagging and summaries", "No app analytics or advertising SDK"],
  lastUpdated: "2026-12-25",
  legal: {
    privacy: { title: "Your data in private iCloud.", lede: "Anchor keeps a copy of your data on your device and syncs through your private iCloud database. The app uses no analytics or advertising SDK. This website has its own limited analytics described below.", sections: [
      { title: "What Anchor stores", body: "Anchor stores your priorities and completion history, checklists, one-off and recurring plans, habits, focus sessions, outcomes, and the distraction notes you capture." },
      { title: "On your device", body: "Anchor keeps a database on your device so you can work offline. Integration credentials and system permissions are managed on each device." },
      { title: "In your private iCloud", body: "Anchor uses your Apple Account and syncs planner and focus data through Apple CloudKit into your private database. Apple handles that copy under its terms. Use the same iCloud account across your devices to sync." },
      { title: "Google Calendar access", body: "When you connect Google, Anchor uses your Google account ID and email to identify the connection. It reads your calendar list (names, IDs and primary calendar) so you can choose calendars. For selected calendars it reads event IDs, titles, start and end times and cancellation status. Anchor uses timed events to show meetings in Today and Schedule, update moved events and avoid duplicates. Editing or removing a planner entry does not change Google Calendar." },
      { title: "Google data protection and retention", body: "Anchor connects to Google over HTTPS using OAuth with PKCE and keeps sign-in tokens in the device Keychain. Account details and calendar selections stay on the device. Disconnecting stops refreshes, removes the saved connection and requests revocation from Google. You can also revoke access in your Google Account. Imported entries remain until you delete them in Anchor." },
      { title: "Where Google data goes", body: "Anchor stores imported entries on your device. Apple processes entries synced through your private iCloud database. If you enable the hosted Anchor journal, Significant Hobbies processes imported planner entries to sync your journal. Entries may also be included in exports, planner sharing or tools you authorize. Anchor does not sell Google data or share it with advertisers." },
      { title: "Google data and AI", body: "Anchor uses local rules and Apple’s on-device Foundation Models for optional tagging and summaries. Model processing runs offline on your device. Anchor does not send Google Calendar data to Apple or other providers for AI processing or training. Anchor does not use raw or derived Google data to train or improve generalized models." },
      { title: "Limited Use", body: "Anchor’s use and transfer of raw and derived data received from Google Workspace APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements, and the Google Workspace API User Data and Developer Policy." },
      { title: "Apple Calendar", body: "If you allow access, Anchor reads timed events from the calendars you select on this device. Event titles, times and identifiers become part of your planner and can sync through your private iCloud database. Anchor does not change your calendars." },
      { title: "Apple Reminders", body: "If you enable sync, Anchor sends scheduled entries for today and the next seven days to your chosen Reminders list. Completion changes sync both ways. You can choose whether to include entry details. Anyone with access to a shared list can see the reminders on it." },
      { title: "Private notes", body: "Anchor stores distraction text and checklist notes in encrypted CloudKit fields in your private database. Anchor keeps those notes out of analytics, telemetry, and cloud-model requests." },
      { title: "App data use", body: "The app has no analytics, telemetry, crash-reporting SDK, advertising identifier, or cross-app tracking. Significant Hobbies does not sell Anchor data or use it for advertising." },
      { title: "This website", body: "The landing page does not access your Anchor data. App Health collects website page views and named clicks on the Mac download and beta-status links, with basic referral and campaign information. It does not receive plans, focus sessions, or distraction notes. Hosting requests include ordinary connection data." },
      { title: "Apple Intelligence", body: "Anchor uses Apple’s Foundation Models framework on your device to group goals, categorise distractions, and write optional summaries. Built-in rules handle tagging locally where Apple Intelligence is unavailable." },
      { title: "Developer MCP tool", body: "Anchor’s source repository includes an optional local MCP server. Your AI client’s privacy policy governs any data you choose to share with it." },
      { title: "Export", body: "You can export your history to Excel, CSV or JSON at any time. Exported files go wherever you save them, and are then yours to handle." },
      { title: "Deleting your data", body: "You can delete items in Anchor. To remove the private CloudKit copy, use the iCloud storage settings for your Apple Account. Contact hello@significanthobbies.com for help with your data." },
      { title: "Children", body: "Anchor is intended for people aged 13 and older." },
      { title: "Changes", body: "We post revisions to this page with an updated date." },
      { title: "Contact", body: "Questions: hello@significanthobbies.com." },
      { title: "Effective date", body: "Last updated 25 December 2026." }
    ]},
    support: { title: "Support, without a maze.", lede: "Email hello@significanthobbies.com and you’ll get a reply from the person who built it.", sections: [
      { title: "Does Anchor block apps or websites?", body: "No. Apple’s Screen Time blocking APIs exist only on iPhone and iPad — there is no macOS equivalent — so a blocker would work on half your devices and quietly fail on the rest. Anchor takes the other approach: capture the distraction in one keystroke and hand you back your goal. It also records honestly when a distraction won, which is what makes the analytics worth reading." },
      { title: "Why does resuming ask me a question?", body: "Because a pause is usually an interruption you would otherwise never log. Answering takes a few words, and declining with “Nothing — just a break” (or the Escape key) takes one keypress." },
      { title: "My timer kept counting while my Mac was asleep. Is that a bug?", body: "No — that’s deliberate. Anchor measures elapsed time from the clock rather than by ticking, so a session stays accurate across sleep, quitting the app, and syncing between devices. Time you spend paused is always excluded." },
      { title: "My distractions are being categorised oddly.", body: "Tap the category icon on any item in Parked to correct it. A category you set by hand is locked, and will never be overwritten by the on-device model." },
      { title: "It says Apple Intelligence isn’t available.", body: "Apple Intelligence needs a supported device with the feature switched on in Settings, and the model may still be downloading. Anchor works fully without it — grouping falls back to built-in rules, and the optional written summary is simply hidden rather than faked. Apple Watch never has it, so anything captured there is refined by your iPhone or Mac once it syncs." },
      { title: "My devices aren’t syncing.", body: "Sync uses your own private iCloud database. Check that the same Apple Account is signed in on both devices and that iCloud Drive is on. If iCloud is unavailable, Anchor keeps working against a local database rather than refusing to start a timer." },
      { title: "How do I get my data out?", body: "History → Export gives you an Excel workbook, CSV or JSON. Exports stay on your device until you choose where to save or share them." },
      { title: "Reporting a bug", body: "Email what you did, what you expected, and what happened, plus your OS version. Please don’t include your distraction notes unless they’re relevant — they’re your business." }
    ]},
    terms: { title: "Simple beta terms.", lede: "Pre-release software for personal evaluation.", sections: [
      { title: "Beta software", body: "Features may change. Keep anything you cannot lose somewhere else." },
      { title: "Changes", body: "Last updated 17 August 2026." }
    ]},
    accessibility: { title: "Access is part of the experience.", lede: "Native Apple accessibility, not a separate mode.", sections: [
      { title: "Current support", body: "VoiceOver, Dynamic Type, and Reduce Motion are tested on the principal flows." }
    ]},
    testflight: { title: "Anchor for iPhone and Watch.", lede: "TestFlight access is limited to existing internal testers.", testing: "The notarized Mac beta is available directly from this site.", notIncluded: "Public TestFlight enrollment and the App Store listing are pending.", sections: [] }
  },
  requiredHomeCopy: [],
  prohibitedClaims: ["available on the app store"]
};
export const links = {
  home: `${site.url}/`, privacy: `${site.url}/privacy/`, support: `${site.url}/support/`,
  terms: `${site.url}/terms/`, accessibility: `${site.url}/accessibility/`, testflight: `${site.url}/testflight/`
};
