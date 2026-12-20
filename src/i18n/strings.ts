import type { Locale } from "@/i18n/locales";

/**
 * Interface strings.
 *
 * English is the source and defines the key set, so a missing Estonian string
 * is a type error rather than a blank label. Content — block briefs, item cues,
 * doctrinal notes — is not here; it lives beside the content it translates, in
 * src/content/et/.
 *
 * Military vocabulary follows Militerm, the Estonian Defence Forces
 * terminology base (sonaveeb.ee/ds/mil): "tuvastamine" for recognition,
 * "õppetükk" for a study block, "relvastus" for armament, "luure" for
 * reconnaissance.
 */
const en = {
  // Shell
  "nav.blocks": "Blocks",
  "nav.review": "Review",
  "nav.progress": "Progress",
  "nav.sources": "Sources",
  "nav.signIn": "Sign in",
  "nav.signOut": "Sign out",
  "shell.tagline": "Recognition Trainer",
  "shell.footerSources":
    "Open-source study material from public sources only. No restricted or classified content.",
  "shell.footerDoctrine": "Doctrinal framing: Grau & Bartles,",
  "shell.language": "Language",

  // Home
  "home.eyebrow": "Visual recognition · Basic training",
  "home.title": "Identify the equipment of the Russian Armed Forces.",
  "home.startFoundations": "Start with Foundations",
  "home.photoDrill": "Photo ID drill",
  "home.statBlocks": "Blocks",
  "home.statEntries": "Entries",
  "home.statDue": "Due today",
  "home.statStreak": "Streak",
  "home.continue": "Continue",
  "home.readyBlocks": "Ready blocks",
  "home.allBlocks": "All {count} blocks",

  "home.intro":
    "A foundations primer plus {count} subject blocks, one subject at a time. Every entry gives you the recognition cues, the main armament and range, and where the machine actually sits in the force structure. Doctrinal framing follows Grau & Bartles,",
  "home.modeFlashcards": "Flashcards",
  "home.modeFlashcardsBody":
    "Spaced repetition on photos and designations. Cards resurface exactly when you are about to forget them.",
  "home.modePhotoId": "Photo ID",
  "home.modePhotoIdBody":
    "One photograph, four designations. Distractors are pulled from visually similar equipment in the same block.",
  "home.modeStructure": "Structure placement",
  "home.modeStructureBody":
    "Given the machine, name the unit that fields it. Recognition without context is trivia.",
  "home.openDrill": "Open drill →",

  // Block index and block page
  "block.entries": "{count} entries",
  "block.inProgress": "Content in progress",
  "block.locked": "Locked",
  "block.brief": "Brief",
  "block.doctrineNote": "Doctrinal note",
  "block.flashcards": "Flashcards",
  "block.photoId": "Photo ID",
  "block.structureDrill": "Structure drill",
  "block.exam": "Block exam",
  "block.mastery": "Mastery",

  "block.blockNumber": "Block {n}",
  "block.noPhotograph": "No photograph",
  "item.recognitionCues": "Recognition cues",
  "item.forceStructure": "Force-structure placement",
  "item.armamentRange": "Armament and range",
  "item.employment": "Employment",
  "item.data": "Data",
  "item.status": "Status",
  // Item card
  "item.cues": "Recognition cues",
  "item.armament": "Armament",
  "item.range": "Range",
  "item.placement": "Where it sits",
  "item.crew": "Crew",
  "item.service": "Service",
  "item.credit": "Image",
  "item.next": "Next",
  "item.previous": "Previous",

  "prompt.designation": 'Which designation is also known as "{aka}"?',
  "prompt.placement": "Where is the {name} normally found?",
  "prompt.armament": "What is the main armament of the {name}?",
  "prompt.photo": "Identify this equipment.",

  // The photograph asks a different question in different blocks: a shoulder
  // board is not equipment, a rifle is not "equipment" in the sense the word
  // carries here, and Foundations shows a vehicle in order to ask which class
  // it belongs to rather than which vehicle it is.
  "prompt.photoCategory": "Which category does this belong to?",
  "prompt.photoRank": "Identify this rank.",
  "prompt.photoWeapon": "Identify this weapon.",
  "prompt.photoVessel": "Identify this vessel.",
  "prompt.photoAircraft": "Identify this aircraft.",
  "prompt.designationRank": 'Which rank is also known as "{aka}"?',
  "prompt.ammunition": "What ammunition does the {name} use?",
  "prompt.seniority": "Which of these is the most senior rank?",

  // Quiz
  "quiz.progress": "{current} / {total}",
  "quiz.examHeading": "Block exam · {block}",
  "quiz.examIntro":
    "Mixed recognition, armament and placement questions. {pass}% required to pass.",
  "quiz.scoreLine": "{score} / {total} correct",
  "quiz.failLine": "FAIL — {needed} correct required",
  "quiz.saving": "Saving…",
  "quiz.recognitionCard": "Recognition card",
  // Excellence badges
  "badge.title": "Excellence badge",
  "badge.frame": "Excellence badge — frame earned",
  "badge.rank": "Excellence badge — rank {rank} of {max}",
  "badge.howTo":
    "Pass a block exam without a single mistake to rise one rank. Each block counts once, so going back to clear a block you passed with a mistake advances you too.",
  "badge.complete": "Every block cleared without a mistake. There is no higher rank.",
  "badge.cleanExams": "Cleared without a mistake ({count})",
  "badge.remaining": "{count} blocks still to clear perfectly",

  // Shown full-screen the moment a flawless exam earns a rung: the badge
  // itself lives in the header, where it was appearing unnoticed.
  "badge.awardEyebrow": "Excellence badge",
  "badge.awardTitle": "Rank earned",
  "badge.awardFrameTitle": "Frame earned",
  "badge.awardDismiss": "Dismiss",

  // A precache pins a reader to the build they installed, so there has to be a
  // way to move on and a way to be told.
  "update.available": "A newer version is available.",
  "update.reload": "Update",

  // Offline library
  "offline.title": "Offline use",
  "offline.body":
    "Store the whole library on this device: every photograph and every page. Study then works with no connection at all.",
  "offline.unavailable": "Available once the page has been reloaded.",
  "offline.download": "Download the library",
  "offline.downloadSize": "Download the library · {size}",
  "offline.progress": "Downloading · {done} / {total}",
  "offline.ready": "Stored on this device",
  "offline.readySize": "Stored on this device · {size}",
  "offline.error":
    "The download did not finish. Try again — if it keeps stopping, the device may be out of room.",
  "offline.cancel": "Cancel",
  "offline.remove": "Remove",
  "offline.build": "Edition {build}",
  // Privacy
  "privacy.eyebrow": "Data",
  "privacy.title": "Privacy",
  "privacy.intro":
    "This app is a study tool. It stores what you have studied so it can schedule revision, and nothing else. There is no advertising, no analytics and no third-party tracking of any kind.",
  "privacy.withoutAccountTitle": "Without an account",
  "privacy.withoutAccountBody":
    "You can use everything here without signing in, including offline: download the library from the progress page and the app needs no connection at all. Your progress then never leaves your device — it is written to your browser's local storage under three keys:",
  "privacy.keyProgress": "what you have studied, graded and passed",
  "privacy.keyLocale": "whether you chose English or Estonian",
  "privacy.keyGate": "whether blocks unlock in order for you",
  "privacy.withoutAccountClear":
    "Clearing your browser's site data removes all of it. Nothing is sent to any server, so there is nothing for anyone to delete on your behalf.",
  "privacy.withAccountTitle": "With an account",
  "privacy.withAccountBody":
    "An account exists so your progress follows you between devices. Creating one stores your email address and a hashed password, and moves the progress above into a database. These are the tables and everything in them:",
  "privacy.tableUsers": "email address, hashed password, sign-in timestamps",
  "privacy.tableProfiles": "an optional display name",
  "privacy.tableReviews": "which cards you have reviewed, your grades and when each is next due",
  "privacy.tableDrills": "which items you have identified correctly, by question type",
  "privacy.tableBlocks": "mastery, best scores and whether each block exam is passed",
  "privacy.tableAttempts":
    "each exam and drill attempt: score, whether it passed, which items were missed",
  "privacy.tableStreaks": "study dates and streak length",
  "privacy.rls":
    "Every one of these tables has row-level security enabled, so the database itself refuses to return one person's rows to another.",
  "privacy.classTitle": "If you joined a class with a code",
  "privacy.classBody":
    "A seat code creates an ordinary account, with an address derived from the code rather than one of your own, and adds two rows that the instructor who issued the code can read:",
  "privacy.tableClassSeats": "your seat number and the name your instructor wrote against it",
  "privacy.tableClassProgress":
    "mastery, blocks passed, badge rank, streak and the day you last studied",
  "privacy.classLimit":
    "That summary is the whole of what an instructor can reach. Your answers, the items you keep missing and your sign-in times are not readable by them — no policy in the database grants it. The numbers are sent by your device when it has a connection, so studying offline keeps working and the roster catches up afterwards.",
  "privacy.cachedTitle": "Kept on the device while signed in",
  "privacy.cachedBody":
    "So that losing your connection does not read as an empty account, the last progress the server returned is also kept in local storage, under a fourth key. It is tied to your account and is erased when you sign out. Downloading the library for offline use stores the photographs and pages themselves in the browser's cache; that is study material, not personal data, and removing the download deletes it.",
  "privacy.whereTitle": "Where it is stored",
  "privacy.whereBody":
    "The database is hosted by Supabase in Ireland (eu-west-1), inside the EU. The site itself is served by Cloudflare, which processes the IP address of every request in order to deliver the page, as any web server must.",
  "privacy.thirdPartyTitle": "What else your browser contacts",
  "privacy.thirdPartyBody":
    "Nothing. Fonts, photographs and every other asset are served from this site, so no third party is contacted while you use the app — Google is not asked for the fonts, and browsing entries tells Wikimedia nothing about what you looked at.",
  "privacy.notCollectedTitle": "What is not collected",
  "privacy.notCollectedBody":
    "No analytics, no advertising, no cookies for tracking, no session recording, no fingerprinting, and nothing is sold or shared with anyone. Your email address is used to sign you in and for nothing else — the app sends no email at all.",
  "privacy.deleteTitle": "Deleting your data",
  "privacy.deleteBody":
    "Ask whoever gave you your account and it will be deleted, along with every row listed above. If you never made an account, clearing your browser's site data is the whole of it.",
  "privacy.rightsTitle": "Your rights",
  "privacy.rightsBody":
    "Under the GDPR you may ask what is held about you, ask for it to be corrected, ask for a copy, or ask for it to be erased. Ask the person who runs this deployment; the list above is the complete answer to the first question.",
  "privacy.seeSources": "Sources and licensing for the photographs and doctrinal material",
  "nav.privacy": "Privacy",
  "quiz.runAgain": "Run again",
  "quiz.backToBlocks": "Back to blocks",
  "quiz.correct": "Correct",
  "quiz.incorrect": "Not quite",
  "quiz.next": "Next question",
  "quiz.finish": "Finish",
  "quiz.result": "Exam result",
  "quiz.drillResult": "Drill result",
  "quiz.passed": "PASS — block complete",
  "quiz.strong": "Strong recognition",
  "quiz.needsWork": "Needs more repetition",
  "quiz.missed": "Missed items",
  "quiz.reviewCard": "Review card",
  "quiz.retry": "Try again",
  "quiz.saveFailed": "Your result could not be saved. Check your connection and try again.",
  "quiz.saveRetry": "Try saving again",
  "quiz.openCard": "Open the card for this item",
  "quiz.notForBlock": "This block has no structure drill",
  "quiz.notForBlockBody":
    "Every entry here shares the same few places in the force, so there is nothing to tell apart. Use the flashcards, the photo drill and the exam — the exam asks about seniority instead.",
  "quiz.notEnough": "Not enough content yet",
  "quiz.notEnoughBody": "This drill needs at least four comparable entries. Pick another block.",

  "exam.noneTitle": "No exam available for {block} yet",
  "exam.noneBody":
    "This block does not yet carry enough data to build questions from. Study the cards and drills in the meantime — the exam opens once the block is filled out.",
  "exam.backToBlock": "Back to the block",
  "exam.allBlocks": "All blocks",

  "drill.allBlocks": "all blocks",
  "drill.photoIdTitle": "Photo ID",
  "drill.photoIdSubtitle": "Identify the equipment from the photograph.",
  "drill.structureTitle": "Structure placement",
  "drill.structureSubtitle": "Name the unit that normally fields this equipment.",
  "drill.noCards": "No cards in this selection",
  "drill.noCardsBody": "Pick a block with published content to start a flashcard run.",
  "drill.deckComplete": "Deck complete",
  "drill.cardsGraded": "{count} cards graded",
  "drill.savedSynced": "Scheduling saved. Check the review queue for what is due next.",
  "drill.savedLocal":
    "Scheduling saved on this device. Sign in to sync it across devices — what you have already studied comes with you.",
  "drill.shuffleAgain": "Shuffle again",
  // Unlock gate
  "gate.lockedTitle": "This block is still locked",
  "gate.lockedBody":
    "Pass the {block} exam to open it. The blocks build on each other, so the order is the point.",
  "gate.lockedBodyGeneric": "Work through the earlier blocks to open this one.",
  "gate.openPrevious": "Go to {block}",
  "curriculum.inProgressHint": "Content in progress",
  "drill.cardImageAlt": "Recognition card",
  "drill.gradeAgain": "Again",
  "drill.gradeNext": "Next",
  "drill.recallHint":
    "Recall the designation, the armament, and the unit that fields it — then reveal.",

  "drill.reviewQueue": "Review queue",

  "gaps.title": "Still outstanding in this block",
  "gaps.cards": "Cards not yet recalled",
  "gaps.photo": "Not yet identified from a photograph",
  "gaps.placement": "Placement not yet answered correctly",
  "gaps.exam": "Block exam not yet passed",
  "gaps.open": "Open →",
  "gaps.complete": "Everything in this block is done.",

  // Progress and review
  "progress.title": "Progress",
  "progress.blocksPassed": "Blocks passed",
  "progress.overallMastery": "Overall mastery",
  "progress.dueToday": "Due today",
  "progress.streak": "Study streak",
  "review.title": "Review",
  "review.due": "{count} cards due",
  "review.none": "Nothing due right now. Come back tomorrow.",
  "review.start": "Start review",

  "progress.trainingRecord": "Training record",
  "progress.currentStreak": "Current streak",
  "progress.cardsDue": "Cards due",
  "progress.masteryByBlock": "Mastery by block",
  "progress.weakItems": "Weak items",
  "progress.examPassed": "EXAM PASSED",
  "progress.examPending": "EXAM PENDING",
  "review.retention": "Retention",
  "review.dueToday": "Due today",
  "review.nothingDue": "Nothing is due right now. Grade some new cards to build the queue.",
  "review.scheduled": "{count} cards scheduled for review.",
  "review.startRun": "Start review run",
  "review.photoInstead": "Photo ID instead",
  "notFound.body": "The route you requested does not exist in this trainer.",
  "notFound.goToBlocks": "Go to blocks",

  // Error boundary. Rendered inside the providers, so it can translate; if the
  // locale provider itself is what failed, the context default leaves it English.
  "error.title": "This page didn't load",
  "error.body": "Something went wrong. Try again or head back to the block index.",
  "error.tryAgain": "Try again",
  "error.goHome": "Go home",

  "local.onThisDevice": "On this device",
  "local.body":
    "Progress is saved in this browser. Sign in to sync it across devices — anything you have already studied comes with you.",

  // Auth
  "auth.account": "Account",
  "auth.signIn": "Sign in",
  "auth.createAccount": "Create an account",
  "auth.email": "Email",
  "auth.password": "Password",
  "auth.noAccount": "No account yet? Create one",
  "auth.haveAccount": "Already registered? Sign in instead",
  "auth.forgot": "Forgotten your password?",
  "auth.forgotAskInstructor":
    "Forgotten your password? Ask your instructor to set a new one — there is no reset email.",
  "auth.studyWithout": "keep studying without an account",
  "auth.resetHeading": "Reset your password",
  "auth.sendResetLink": "Send reset link",
  "auth.introSignIn":
    "Progress, spaced-repetition scheduling and exam results are stored against your account. Study content stays free to browse without one.",
  "auth.introForgot":
    "Enter the address you signed up with. We will send you a link to set a new password.",
  "auth.rememberedIt": "Remembered it? Back to sign in",
  "auth.youCanAlso": "You can also",
  "auth.toastCreated": "Account created",
  "auth.toastSignedIn": "Signed in",
  "auth.toastFailed": "Authentication failed",

  "about.transparency": "Transparency",
  "about.title": "Sources and licensing",
  "about.publicSources":
    "This trainer is built for enthusiasts and military personnel as basic-training material. It uses public sources only. Nothing here is restricted, classified or derived from non-public documents, and it never will be.",
  "about.doctrineIntro": "Doctrinal framing follows Lester W. Grau and Charles K. Bartles,",
  "about.doctrineRest":
    "(Foreign Military Studies Office), a publicly released study. Where an entry carries an employment note, that note reflects the framing in that work: the Russian force is fires-centric, and equipment is best understood by the role it plays inside an artillery-led battle.",
  "about.structureIntro":
    "The force-structure section draws on the same authors' two volumes: the 2017 study above for the Ground Forces, and for the Airborne Troops their",
  "about.structureRest":
    "(Akademia Wojsk L\u0105dowych, 2026), whose information is current to the end of 2024. Facts are taken from both; the wording is this site's own. Current orders of battle, district boundaries and newly raised branches are checked against open reporting, because they change faster than any book.",
  "about.photographs":
    "Photographs come from Wikimedia Commons and are reproduced here under their original licences, with the author and licence shown on each card and linked back to the Commons file page. Copies are served from this site rather than hotlinked, and are resized for web delivery; no other alteration is made. Where no freely licensed photograph of a vehicle exists, the card carries a side elevation drawn for this app instead, credited as a drawing rather than a photograph.",
  "about.placements":
    "Force-structure placements describe common, openly reported practice. Organisations change; treat placements as typical rather than absolute.",
  "about.imageCredits": "Image credits",
  "about.commons": "Commons",

  "auth.checkEmail": "Check your email",
  "auth.resetSent":
    "If an account exists for {email}, a password reset link is on its way. The link expires in one hour.",
  "auth.confirmSent":
    "A confirmation link has been sent to {email}. Open it to finish creating your account.",
  "auth.checkSpam":
    "Nothing in your inbox after a few minutes? Check the spam folder, then try again.",
  "auth.backToSignIn": "Back to sign in",
  "auth.linkInvalid": "This link is no longer valid",
  "auth.linkInvalidBody":
    "Reset links expire after an hour and can only be used once. Request a fresh one and open it from the same browser.",
  "auth.requestNewLink": "Request a new link",
  "auth.setNewPassword": "Set a new password",
  "auth.signedInAs": "Signed in as {email}. Choose a new password to finish.",
  "auth.newPassword": "New password",
  "auth.repeatPassword": "Repeat it",
  "auth.updatePassword": "Update password",
  "auth.checkingLink": "Checking your link…",
  "curriculum.eyebrow": "Curriculum",
  "curriculum.title": "Study blocks",
  "curriculum.intro":
    "Work one subject at a time. Each block opens with a brief, then recognition cards, then drills, and closes with a mixed exam. Pass the exam at 80% to unlock the next block.",
  "curriculum.inProgress": "In progress",
  "curriculum.lockedHint": "Pass the previous block to unlock",
  "progress.recentAttempts": "Recent attempts",
  "progress.noAttempts": "No drills or exams recorded yet.",
  "progress.progressiveUnlock": "Progressive unlock",
  "progress.progressiveUnlockBody":
    "Require each block exam to be passed before the next block opens.",
  "drill.tapToReveal": "Tap to reveal the designation",

  "auth.haveCode": "Given a seat code by an instructor?",
  // Joining a class
  "join.eyebrow": "Class",
  "join.title": "Join your class",
  "join.body":
    "Enter the seat code your instructor gave you. There is no email address and no password to remember.",
  "join.code": "Seat code",
  "join.codeHint": "Eight characters. Capitals and dashes do not matter.",
  "join.submit": "Join",
  "join.joining": "Joining…",
  "join.joinedTitle": "You are in",
  "join.alreadyIn": "You are already in a class",
  "join.seatLine": "{class} · seat {seat}",
  "join.startStudying": "Start studying",
  "join.malformed": "That code is not complete. Check every character.",
  "join.unknown": "No such code. Ask your instructor for the right one.",
  "join.closed":
    "That course has ended and its codes no longer work. Ask your instructor for a current one.",
  "join.taken": "That seat belongs to someone else. If the code is yours, sign out first.",
  "join.elsewhere": "You are already in another class. One account belongs to one seat.",
  "join.instructor": "An instructor account cannot take a seat on its own roster.",
  "join.failed": "Joining failed. Try again once you have a connection.",
  "join.noCode": "No code? You can also",

  // Instructor
  "nav.class": "Classes",
  "class.eyebrow": "Instructor",
  "class.title": "Classes",
  "class.signInTitle": "Sign in to see your classes",
  "class.signInBody": "The roster is tied to your instructor account.",
  "class.notInstructorTitle": "This account does not run a class",
  "class.notInstructorBody":
    "Instructor accounts are set up by hand. If you were given a seat code, join your class instead.",
  "class.goToJoin": "Join with a code",
  "class.closedClasses": "Closed",
  "class.endCourse": "End the course",
  "class.reopen": "Reopen",
  "class.closedBanner": "This course is closed. Its codes no longer work and no one else can join.",
  "class.delete": "Delete permanently",
  "class.deleteTitle": "Delete {class}?",
  "class.deleteBody":
    "This removes the class, its seats and its codes, and with them your view of these trainees' numbers. It cannot be undone.",
  "class.deleteKeeps":
    "It does not touch the trainees themselves. Their accounts stay, the study saved on their devices stays, and they simply stop belonging to a class.",
  "class.deleteConfirm": "Delete",
  "class.cancel": "Cancel",
  "class.yourClasses": "Your classes",
  "class.newName": "New class",
  "class.newSeats": "Seats",
  "class.create": "Create",
  "class.loading": "Loading the roster…",
  "class.seatsClaimed": "Seats in use: {claimed} / {total}",
  "class.printSheet": "Print the code sheet",
  "class.addSeats": "Add five seats",
  "class.seatName": "Trainee name",
  "class.seatNamePlaceholder": "Name (optional)",
  "class.neverStudied": "not started",
  "class.studiedToday": "studied today",
  "class.lastStudied": "studied {days} d ago",
  "class.lastSynced": "data {days} d old",
  "class.claimedNoData": "joined, nothing reported yet",
  "class.unclaimed": "free",
  "class.syncNote":
    "Numbers reach the roster when a trainee's device has a connection. A seat that has been studying with no connection shows its study day and how old the data is.",

  // Force structure
  "orbat.title": "Order of battle drill",
  "orbat.lead":
    "Put a missing sub-unit back where it belongs. Find the one unit that is not part of the formation at all. Read what the symbols say. Nothing here is above brigade level.",
  "orbat.back": "Back to the structure",
  "orbat.cta": "Drill the structure",
  "orbat.ctaHint":
    "Put the missing sub-unit back, find the one that does not belong, and read what the symbols say.",
  "orbat.promptMissing": "Which unit is missing?",
  "orbat.promptOutsider": "Which of these is not part of this formation?",
  "orbat.belongsTo": "Part of:",
  "orbat.promptName": "Which unit does this symbol show?",
  "orbat.promptEchelon": "What size is this unit?",
  "orbat.right": "That is the one.",
  "orbat.next": "Next",
  "orbat.again": "Go again",
  "orbat.score": "Right first time:",
  "nav.structure": "Structure",
  "structure.eyebrow": "Force structure",
  "structure.title": "The Russian force, top down",
  "structure.intro":
    "Start at the Armed Forces and work downwards: what the whole is made of, what each service and arm is made of, and then the ground chain of command one echelon at a time until it reaches the eight men in a single vehicle.",
  "structure.overviewHint":
    "Every level carries its unit symbol: the frame says whose it is, the icon says what arm, and the marks above say how big.",
  "structure.open": "Open the Armed Forces",
  "structure.partOf": "Part of",
  "structure.subordinate": "What it is made of",
  "structure.branches": "Arms and services in it",
  "structure.related": "Related formations",
  "structure.strength": "Strength",
  "structure.commander": "Commanded by",
  "structure.classification": "Russian classification",
  "structure.composition": "Contains",
  "structure.equipment": "Equipment fielded here",
  "structure.doctrineNote": "Doctrinal note",
  "structure.symbol": "Unit symbol",
  "structure.legend": "Reading the symbol",
  "structure.legendFrame":
    "The diamond frame marks a hostile unit, which is how this material is drawn.",
  "structure.legendIcon":
    "The icon inside names the arm: a crossed oval is mounted infantry, a plain oval is armour, a filled dot is artillery.",
  "structure.legendEchelon":
    "The marks above give the size: dots count squads and platoons, bars count companies to regiments, crosses count brigades to fronts.",
  "structure.below": "Below this level",
  "structure.levels": "{count} formations below this one",
  "structure.noChildren": "The bottom of this branch.",
  "structure.backToTop": "Back to the top of the structure",
  "category.obyedineniye": "Operational formation (obyedineniye)",
  "category.soyedineniye": "Formation (soyedineniye)",
  "category.chast": "Unit (chast)",
  "category.podrazdeleniye": "Subunit (podrazdeleniye)",
  "echelon.squad": "Squad",
  "echelon.platoon": "Platoon",
  "echelon.company": "Company",
  "echelon.battalion": "Battalion",
  "echelon.regiment": "Regiment",
  "echelon.brigade": "Brigade",
  "echelon.division": "Division",
  "echelon.corps": "Corps",
  "echelon.army": "Army",
  "echelon.front": "Front",
  "home.openStructure": "Open the structure →",
  "home.modeStructureTree": "Force structure",
  "home.modeStructureTreeBody":
    "The whole force from the top down to a single squad, with the unit symbol at every level.",

  // Misc
  "common.notFound": "Not found",
  "common.noSuchPage": "No such page",
  "common.backToBlocks": "Back to the block index",
} as const;

export type StringKey = keyof typeof en;

/**
 * Every key, for tests that have to walk them.
 *
 * Exported rather than listed a second time: the test file used to keep its own
 * hand-written array, which had drifted to 68 of 247 keys, so the check that
 * every English string has an Estonian one was quietly running on a quarter of
 * them. Same rule as the block count — nothing about the content gets counted
 * by hand.
 */
export const STRING_KEYS = Object.keys(en) as StringKey[];

const et: Record<StringKey, string> = {
  // Shell
  "nav.blocks": "Õppetükid",
  "nav.review": "Kordamine",
  "nav.progress": "Edenemine",
  "nav.sources": "Allikad",
  "nav.signIn": "Logi sisse",
  "nav.signOut": "Logi välja",
  "shell.tagline": "Tuvastamise treener",
  "shell.footerSources":
    "Avatud lähtekoodiga õppematerjal ainult avalikest allikatest. Ei sisalda piiratud ega salastatud teavet.",
  "shell.footerDoctrine": "Doktriini raamistik: Grau ja Bartles,",
  "shell.language": "Keel",

  // Home
  "home.eyebrow": "Visuaalne tuvastamine · Baasväljaõpe",
  "home.title": "Tunne ära Vene relvajõudude tehnika.",
  "home.startFoundations": "Alusta alustest",
  "home.photoDrill": "Fototuvastuse harjutus",
  "home.statBlocks": "Õppetükke",
  "home.statEntries": "Kirjeid",
  "home.statDue": "Täna korrata",
  "home.statStreak": "Järjestikku",
  "home.continue": "Jätka",
  "home.readyBlocks": "Valmis õppetükid",
  "home.allBlocks": "Kõik {count} õppetükki",

  "home.intro":
    "Aluste sissejuhatus ja {count} teemaplokki, üks teema korraga. Iga kirje annab tuvastustunnused, pearelvastuse ja laskekauguse ning selle, kus masin tegelikult lahingukorras asub. Doktriini raamistik järgib Grau ja Bartlesi teost",
  "home.modeFlashcards": "Sõnasedelid",
  "home.modeFlashcardsBody":
    "Hajutatud kordamine fotode ja tähistuste peal. Kaardid tulevad tagasi täpselt siis, kui oled neid unustamas.",
  "home.modePhotoId": "Fototuvastus",
  "home.modePhotoIdBody":
    "Üks foto, neli tähistust. Eksitajad võetakse sama õppetüki visuaalselt sarnasest tehnikast.",
  "home.modeStructure": "Koht koosseisus",
  "home.modeStructureBody":
    "Masin on antud — nimeta üksus, kes teda kasutab. Tuvastamine ilma kontekstita on tühi teadmine.",
  "home.openDrill": "Ava harjutus →",

  // Block index and block page
  "block.entries": "{count} kirjet",
  "block.inProgress": "Sisu koostamisel",
  "block.locked": "Lukus",
  "block.brief": "Ülevaade",
  "block.doctrineNote": "Doktriini märkus",
  "block.flashcards": "Sõnasedelid",
  "block.photoId": "Fototuvastus",
  "block.structureDrill": "Struktuuriharjutus",
  "block.exam": "Õppetüki eksam",
  "block.mastery": "Omandatus",

  "block.blockNumber": "Õppetükk {n}",
  "block.noPhotograph": "Fotot ei ole",
  "item.recognitionCues": "Tuvastustunnused",
  "item.forceStructure": "Koht lahingukorras",
  "item.armamentRange": "Relvastus ja laskekaugus",
  "item.employment": "Kasutus",
  "item.data": "Andmed",
  "item.status": "Seisund",
  // Item card
  "item.cues": "Tuvastustunnused",
  "item.armament": "Relvastus",
  "item.range": "Laskekaugus",
  "item.placement": "Koht koosseisus",
  "item.crew": "Meeskond",
  "item.service": "Kasutuses",
  "item.credit": "Pilt",
  "item.next": "Järgmine",
  "item.previous": "Eelmine",

  "prompt.designation": 'Millist tähistust tuntakse ka nime all "{aka}"?',
  "prompt.placement": "Kus {name} tavaliselt asub?",
  // The name cannot be inflected by the template, and Estonian wants the
  // genitive after "pearelvastus" — "Kordi", not "Kord". Naming the subject
  // first and asking after the dash keeps every designation in the nominative,
  // which is the one form the content can guarantee.
  "prompt.armament": "{name} — milline on pearelvastus?",
  "prompt.photo": "Tuvasta see tehnika.",

  "prompt.photoCategory": "Millisesse kategooriasse see kuulub?",
  "prompt.photoRank": "Tuvasta see auaste.",
  "prompt.photoWeapon": "Tuvasta see relv.",
  "prompt.photoVessel": "Tuvasta see alus.",
  "prompt.photoAircraft": "Tuvasta see õhusõiduk.",
  "prompt.designationRank": 'Millist auastet tuntakse ka nime all "{aka}"?',
  "prompt.ammunition": "Millist laskemoona {name} kasutab?",
  "prompt.seniority": "Milline neist on kõrgeim auaste?",

  // Quiz
  "quiz.progress": "{current} / {total}",
  "quiz.examHeading": "Õppetüki eksam · {block}",
  "quiz.examIntro":
    "Segatud tuvastus-, relvastus- ja koosseisuküsimused. Läbimiseks on vaja {pass}%.",
  "quiz.scoreLine": "{score} / {total} õigesti",
  "quiz.failLine": "EI LÄBINUD — vaja on {needed} õiget",
  "quiz.saving": "Salvestan…",
  "quiz.recognitionCard": "Tuvastuskaart",
  // Excellence badges
  "badge.title": "Meisterlikkuse märk",
  "badge.frame": "Meisterlikkuse märk — raam teenitud",
  "badge.rank": "Meisterlikkuse märk — aste {rank} / {max}",
  "badge.howTo":
    "Soorita õppetüki eksam ilma ühegi veata, et tõusta ühe astme võrra. Iga õppetükk loeb ühe korra, nii et ka tagasiminek varem veaga sooritatud õppetüki juurde viib sind edasi.",
  "badge.complete": "Kõik õppetükid sooritatud veatult. Kõrgemat astet ei ole.",
  "badge.cleanExams": "Veatult sooritatud ({count})",
  "badge.remaining": "{count} õppetükki veel veatult sooritada",

  "badge.awardEyebrow": "Meisterlikkuse märk",
  "badge.awardTitle": "Aste teenitud",
  "badge.awardFrameTitle": "Raam teenitud",
  "badge.awardDismiss": "Sulge",

  "update.available": "Saadaval on uuem versioon.",
  "update.reload": "Uuenda",

  "offline.title": "Kasutamine ilma ühenduseta",
  "offline.body":
    "Salvesta kogu materjal sellesse seadmesse: kõik fotod ja kõik lehed. Seejärel töötab õppimine ka täiesti ilma ühenduseta.",
  "offline.unavailable": "Saadaval pärast lehe uuesti laadimist.",
  "offline.download": "Laadi materjal alla",
  "offline.downloadSize": "Laadi materjal alla · {size}",
  "offline.progress": "Laadin alla · {done} / {total}",
  "offline.ready": "Seadmesse salvestatud",
  "offline.readySize": "Seadmesse salvestatud · {size}",
  "offline.error":
    "Allalaadimine jäi pooleli. Proovi uuesti — kui see kordub, võib seadmes ruumi puudu olla.",
  "offline.cancel": "Katkesta",
  "offline.remove": "Eemalda",
  "offline.build": "Väljaanne {build}",
  // Privacy
  "privacy.eyebrow": "Andmed",
  "privacy.title": "Privaatsus",
  "privacy.intro":
    "See rakendus on õppevahend. Ta salvestab selle, mida oled õppinud, et kordamist ajastada — ja mitte midagi muud. Reklaami, analüütikat ega kolmandate osapoolte jälgimist ei ole.",
  "privacy.withoutAccountTitle": "Ilma kontota",
  "privacy.withoutAccountBody":
    "Kõike siinset saab kasutada sisse logimata, ka ilma ühenduseta: laadi materjal edenemise lehel alla ja rakendus ei vaja võrku üldse. Sinu edenemine ei lahku siis kunagi sinu seadmest — see kirjutatakse brauseri kohalikku salvestusse kolme võtme alla:",
  "privacy.keyProgress": "mida oled õppinud, hinnanud ja sooritanud",
  "privacy.keyLocale": "kas valisid inglise või eesti keele",
  "privacy.keyGate": "kas õppetükid avanevad sinu jaoks järjekorras",
  "privacy.withoutAccountClear":
    "Brauseri saidiandmete kustutamine eemaldab selle kõik. Serverisse ei saadeta midagi, nii et kellelgi ei ole sinu eest midagi kustutada.",
  "privacy.withAccountTitle": "Kontoga",
  "privacy.withAccountBody":
    "Konto on olemas selleks, et edenemine liiguks sinuga seadmete vahel. Konto loomine salvestab sinu e-posti aadressi ja räsitud parooli ning viib ülaltoodud edenemise andmebaasi. Need on tabelid ja kõik, mis neis on:",
  "privacy.tableUsers": "e-posti aadress, räsitud parool, sisselogimiste ajatemplid",
  "privacy.tableProfiles": "valikuline kuvatav nimi",
  "privacy.tableReviews":
    "milliseid kaarte oled korranud, sinu hinnangud ja millal iga kaart uuesti tuleb",
  "privacy.tableDrills": "millised kirjed oled õigesti tuvastanud, küsimuse liigi kaupa",
  "privacy.tableBlocks": "valdamine, parimad tulemused ja kas õppetüki eksam on sooritatud",
  "privacy.tableAttempts":
    "iga eksami- ja harjutuskatse: tulemus, kas läbiti, millised kirjed jäid valeks",
  "privacy.tableStreaks": "õppimise kuupäevad ja seeria pikkus",
  "privacy.rls":
    "Igal neist tabelitest on reatasandi turve sisse lülitatud, nii et andmebaas ise keeldub ühe inimese ridu teisele tagastamast.",
  "privacy.classTitle": "Kui liitusid klassiga koodi abil",
  "privacy.classBody":
    "Liitumiskood loob tavalise konto, mille aadress tuletatakse koodist ega ole sinu oma ning lisab kaks rida, mida koodi väljastanud instruktor näeb:",
  "privacy.tableClassSeats": "sinu koha number ja nimi, mille instruktor sellele kirjutas",
  "privacy.tableClassProgress":
    "meisterlikkus, sooritatud õppetükid, märgi aste, seeria ja viimane õppepäev",
  "privacy.classLimit":
    "Rohkemat instruktor ei näe. Sinu vastused, korduvalt valesti vastatud objektid ja sisselogimise ajad ei ole talle loetavad — ükski andmebaasi reegel seda ei luba. Numbrid saadab sinu seade siis, kui ühendus on olemas, nii et ilma ühenduseta õppimine toimib edasi ja nimekiri jõuab hiljem järele.",
  "privacy.cachedTitle": "Mida hoitakse seadmes sisselogituna",
  "privacy.cachedBody":
    "Et ühenduse kadumine ei näeks välja nagu tühi konto, hoitakse serveri viimati tagastatud edenemist ka kohalikus salvestuses, neljanda võtme all. See on seotud sinu kontoga ja kustutatakse välja logides. Materjali allalaadimine salvestab fotod ja lehed brauseri vahemällu; see on õppevara, mitte isikuandmed. Allalaadimise eemaldamine kustutab selle.",
  "privacy.whereTitle": "Kus seda hoitakse",
  "privacy.whereBody":
    "Andmebaasi majutab Supabase Iirimaal (eu-west-1), Euroopa Liidus. Saiti ennast serveerib Cloudflare, kes töötleb iga päringu IP-aadressi, et lehte üldse edastada — nagu iga veebiserver peab.",
  "privacy.thirdPartyTitle": "Millega su brauser veel ühendust võtab",
  "privacy.thirdPartyBody":
    "Mitte midagi. Kirjatüübid, fotod ja kõik muu serveeritakse sellelt saidilt, nii et rakenduse kasutamise ajal ei võeta ühendust ühegi kolmanda osapoolega — kirjatüüpe ei küsita Google'ilt ja kirjete sirvimine ei ütle Wikimediale midagi selle kohta, mida sa vaatasid.",
  "privacy.notCollectedTitle": "Mida ei koguta",
  "privacy.notCollectedBody":
    "Analüütikat ei ole, reklaami ei ole, jälgimisküpsiseid ei ole, seansisalvestust ei ole, sõrmejälgede võtmist ei ole ja midagi ei müüda ega jagata kellegagi. Sinu e-posti aadressi kasutatakse sisselogimiseks ja mitte millekski muuks — rakendus ei saada ühtegi e-kirja.",
  "privacy.deleteTitle": "Oma andmete kustutamine",
  "privacy.deleteBody":
    "Küsi konto andjalt ja see kustutatakse koos kõigi ülalloetletud ridadega. Kui sa kunagi kontot ei teinud, on brauseri saidiandmete kustutamine kogu asi.",
  "privacy.rightsTitle": "Sinu õigused",
  "privacy.rightsBody":
    "GDPR-i alusel võid küsida, mida sinu kohta hoitakse, nõuda selle parandamist, küsida koopiat või nõuda kustutamist. Pöördu selle poole, kes seda paigaldust haldab; ülaltoodud loend on esimesele küsimusele täielik vastus.",
  "privacy.seeSources": "Fotode ja doktriinimaterjali allikad ning litsentsid",
  "nav.privacy": "Privaatsus",
  "quiz.runAgain": "Tee uuesti",
  "quiz.backToBlocks": "Tagasi õppetükkide juurde",
  "quiz.correct": "Õige",
  "quiz.incorrect": "Ei ole õige",
  "quiz.next": "Järgmine küsimus",
  "quiz.finish": "Lõpeta",
  "quiz.result": "Eksami tulemus",
  "quiz.drillResult": "Harjutuse tulemus",
  "quiz.passed": "LÄBITUD — õppetükk lõpetatud",
  "quiz.strong": "Tugev tuvastusoskus",
  "quiz.needsWork": "Vajab rohkem kordamist",
  "quiz.missed": "Valesti vastatud",
  "quiz.reviewCard": "Vaata kaarti",
  "quiz.retry": "Proovi uuesti",
  "quiz.saveFailed": "Tulemust ei õnnestunud salvestada. Kontrolli ühendust ja proovi uuesti.",
  "quiz.saveRetry": "Proovi uuesti salvestada",
  "quiz.openCard": "Ava selle kirje tuvastuskaart",
  "quiz.notForBlock": "Sellel õppetükil ei ole struktuuriharjutust",
  "quiz.notForBlockBody":
    "Kõik siinsed kirjed jagavad samu üksikuid kohti koosseisus, nii et eristada ei ole midagi. Kasuta sõnasedeleid, fototuvastust ja eksamit — eksam küsib selle asemel auastmete järjestuse kohta.",
  "quiz.notEnough": "Sisu ei ole veel piisavalt",
  "quiz.notEnoughBody":
    "See harjutus vajab vähemalt nelja võrreldavat kirjet. Vali mõni teine õppetükk.",

  "exam.noneTitle": "Õppetükile {block} ei ole veel eksamit",
  "exam.noneBody":
    "Sellel õppetükil ei ole veel piisavalt andmeid, millest küsimusi koostada. Õpi seni kaarte ja tee harjutusi — eksam avaneb, kui õppetükk on täidetud.",
  "exam.backToBlock": "Tagasi õppetüki juurde",
  "exam.allBlocks": "Kõik õppetükid",

  "drill.allBlocks": "kõik õppetükid",
  "drill.photoIdTitle": "Fototuvastus",
  "drill.photoIdSubtitle": "Tuvasta tehnika foto järgi.",
  "drill.structureTitle": "Koht koosseisus",
  "drill.structureSubtitle": "Nimeta üksus, kes seda tehnikat tavaliselt kasutab.",
  "drill.noCards": "Selles valikus ei ole kaarte",
  "drill.noCardsBody": "Vali õppetükk, millel on sisu olemas, et alustada sõnasedelite harjutust.",
  "drill.deckComplete": "Pakk läbitud",
  "drill.cardsGraded": "{count} kaarti hinnatud",
  "drill.savedSynced":
    "Ajastus salvestatud. Vaata kordamisjärjekorrast, mis on järgmisena vaja korrata.",
  "drill.savedLocal":
    "Ajastus salvestati sellesse seadmesse. Logi sisse, et seda seadmete vahel sünkroonida — juba õpitu tuleb sinuga kaasa.",
  "drill.shuffleAgain": "Sega uuesti",
  // Unlock gate
  "gate.lockedTitle": "See õppetükk on veel lukus",
  "gate.lockedBody":
    "Ava see, sooritades õppetüki {block} eksami. Õppetükid ehituvad üksteisele, seega on järjekord oluline.",
  "gate.lockedBodyGeneric": "Selle avamiseks tööta läbi eelnevad õppetükid.",
  "gate.openPrevious": "Ava {block}",
  "curriculum.inProgressHint": "Sisu on koostamisel",
  "drill.cardImageAlt": "Tuvastuskaart",
  "drill.gradeAgain": "Uuesti",
  "drill.gradeNext": "Edasi",
  "drill.recallHint":
    "Tuleta meelde tähistus, relvastus ja üksus, mis seda kasutab — seejärel ava vastus.",

  "drill.reviewQueue": "Kordamisjärjekord",

  "gaps.title": "Selles õppetükis on veel tegemata",
  "gaps.cards": "Kaardid, mida ei ole veel meelde jäetud",
  "gaps.photo": "Foto järgi veel tuvastamata",
  "gaps.placement": "Koht koosseisus veel õigesti vastamata",
  "gaps.exam": "Õppetüki eksam veel sooritamata",
  "gaps.open": "Ava →",
  "gaps.complete": "Selles õppetükis on kõik tehtud.",

  // Progress and review
  "progress.title": "Edenemine",
  "progress.blocksPassed": "Läbitud õppetükke",
  "progress.overallMastery": "Üldine omandatus",
  "progress.dueToday": "Täna korrata",
  "progress.streak": "Õppimise järjestikkus",
  "review.title": "Kordamine",
  "review.due": "{count} kaarti ootab kordamist",
  "review.none": "Praegu ei ole midagi korrata. Tule homme tagasi.",
  "review.start": "Alusta kordamist",

  "progress.trainingRecord": "Õppetulemused",
  "progress.currentStreak": "Praegune järjestikkus",
  "progress.cardsDue": "Kaarte korrata",
  "progress.masteryByBlock": "Omandatus õppetükkide kaupa",
  "progress.weakItems": "Nõrgad kirjed",
  "progress.examPassed": "EKSAM LÄBITUD",
  "progress.examPending": "EKSAM TEGEMATA",
  "review.retention": "Meeldejätmine",
  "review.dueToday": "Täna korrata",
  "review.nothingDue": "Praegu ei ole midagi korrata. Hinda uusi kaarte, et järjekord tekiks.",
  "review.scheduled": "{count} kaarti on kordamiseks planeeritud.",
  "review.startRun": "Alusta kordamist",
  "review.photoInstead": "Tee hoopis fototuvastust",
  "notFound.body": "Sellist marsruuti selles treeneris ei ole.",
  "notFound.goToBlocks": "Mine õppetükkide juurde",

  "error.title": "Leht ei laadinud",
  "error.body": "Midagi läks valesti. Proovi uuesti või mine tagasi õppetükkide nimekirja.",
  "error.tryAgain": "Proovi uuesti",
  "error.goHome": "Avalehele",

  "local.onThisDevice": "Selles seadmes",
  "local.body":
    "Edenemine salvestatakse sellesse brauserisse. Logi sisse, et seda seadmete vahel sünkroonida — kõik juba õpitu tuleb sinuga kaasa.",

  // Auth
  "auth.account": "Konto",
  "auth.signIn": "Logi sisse",
  "auth.createAccount": "Loo konto",
  "auth.email": "E-post",
  "auth.password": "Parool",
  "auth.noAccount": "Kontot veel ei ole? Loo see",
  "auth.haveAccount": "Juba registreeritud? Logi hoopis sisse",
  "auth.forgot": "Unustasid parooli?",
  "auth.forgotAskInstructor":
    "Unustasid parooli? Palu juhendajal uus määrata — parooli lähtestamise e-kirja ei saadeta.",
  "auth.studyWithout": "jätkata õppimist ilma kontota",
  "auth.resetHeading": "Taasta oma parool",
  "auth.sendResetLink": "Saada taastuslink",
  "auth.introSignIn":
    "Edenemine, kordamisgraafik ja eksamitulemused salvestatakse sinu konto alla. Õppematerjali saab sirvida ka ilma kontota.",
  "auth.introForgot":
    "Sisesta aadress, millega registreerusid. Saadame sulle lingi uue parooli määramiseks.",
  "auth.rememberedIt": "Tuli meelde? Tagasi sisselogimise juurde",
  "auth.youCanAlso": "Võid ka",
  "auth.toastCreated": "Konto loodud",
  "auth.toastSignedIn": "Sisse logitud",
  "auth.toastFailed": "Autentimine ebaõnnestus",

  "about.transparency": "Läbipaistvus",
  "about.title": "Allikad ja litsentsid",
  "about.publicSources":
    "See treener on mõeldud huvilistele ja kaitseväelastele baasväljaõppe materjalina. Kasutatakse ainult avalikke allikaid. Siin ei ole midagi piiratud ega salastatud ega mitteavalikest dokumentidest tuletatud ega tule ka edaspidi.",
  "about.doctrineIntro": "Doktriini raamistik järgib Lester W. Grau ja Charles K. Bartlesi teost",
  "about.doctrineRest":
    "(Foreign Military Studies Office), mis on avalikult välja antud uurimus. Kui kirje juures on kasutusmärkus, peegeldab see selle töö raamistikku: Vene relvajõud on tulekesksed ja tehnikat mõistab kõige paremini selle rolli kaudu suurtükiväekeskses lahingus.",
  "about.structureIntro":
    "J\u00f5ustruktuuri osa tugineb samade autorite kahele k\u00f6itele: eespool nimetatud 2017. aasta uurimusele maav\u00e4e osas ning \u00f5hudessantv\u00e4e osas nende teosele",
  "about.structureRest":
    "(Akademia Wojsk L\u0105dowych, 2026), mille andmed ulatuvad 2024. aasta l\u00f5puni. Faktid on v\u00f5etud m\u00f5lemast, s\u00f5nastus on selle saidi oma. Praegused lahingukoosseisud, ringkonnapiirid ja \u00e4sja loodud relvaliigid on kontrollitud avalike allikate vastu, sest need muutuvad kiiremini kui \u00fckski raamat.",
  "about.photographs":
    "Fotod pärinevad Wikimedia Commonsist ja on siin taasesitatud nende algsete litsentside alusel; autor ja litsents on näidatud igal kaardil ning viidatud tagasi Commonsi faililehele. Koopiaid serveeritakse sellelt saidilt, mitte ei laadita mujalt ja need on veebi jaoks vähendatud; muid muudatusi ei tehta. Kui sõidukist ei ole vaba litsentsiga fotot olemas, on kaardil selle asemel rakenduse jaoks joonistatud külgvaade, mis on märgitud joonisena, mitte fotona.",
  "about.placements":
    "Kirjeldatud kohad lahingukorras vastavad tavapärasele avalikult teadaolevale praktikale. Koosseisud muutuvad; käsitle neid tüüpiliste, mitte absoluutsetena.",
  "about.imageCredits": "Piltide autorid",
  "about.commons": "Commons",

  "auth.checkEmail": "Vaata oma e-posti",
  "auth.resetSent":
    "Kui aadressil {email} on konto olemas, on parooli lähtestamise link teel. Link aegub tunni aja pärast.",
  "auth.confirmSent":
    "Kinnituslink on saadetud aadressile {email}. Ava see, et konto loomine lõpetada.",
  "auth.checkSpam":
    "Kui mõne minuti pärast ei ole midagi saabunud, vaata rämpsposti kausta ja proovi siis uuesti.",
  "auth.backToSignIn": "Tagasi sisselogimise juurde",
  "auth.linkInvalid": "See link enam ei kehti",
  "auth.linkInvalidBody":
    "Lähtestuslingid aeguvad tunni aja pärast ja neid saab kasutada ainult üks kord. Küsi uus ja ava see samas brauseris.",
  "auth.requestNewLink": "Küsi uus link",
  "auth.setNewPassword": "Määra uus parool",
  "auth.signedInAs": "Sisse logitud kui {email}. Lõpetamiseks vali uus parool.",
  "auth.newPassword": "Uus parool",
  "auth.repeatPassword": "Korda seda",
  "auth.updatePassword": "Uuenda parool",
  "auth.checkingLink": "Kontrollin sinu linki…",
  "curriculum.eyebrow": "Õppekava",
  "curriculum.title": "Õppetükid",
  "curriculum.intro":
    "Tegele ühe teemaga korraga. Iga õppetükk algab ülevaatega, siis tulevad tuvastuskaardid, seejärel harjutused ja lõpetab segaeksam. Järgmise õppetüki avamiseks tuleb eksam sooritada 80% peale.",
  "curriculum.inProgress": "Koostamisel",
  "curriculum.lockedHint": "Avamiseks soorita eelmine õppetükk",
  "progress.recentAttempts": "Hiljutised katsed",
  "progress.noAttempts": "Harjutusi ega eksameid ei ole veel salvestatud.",
  "progress.progressiveUnlock": "Järkjärguline avamine",
  "progress.progressiveUnlockBody":
    "Nõua iga õppetüki eksami sooritamist, enne kui järgmine avaneb.",
  "drill.tapToReveal": "Puuduta tähistuse nägemiseks",

  "auth.haveCode": "Kas instruktor andis sulle liitumiskoodi?",
  // Klassiga liitumine
  "join.eyebrow": "Klass",
  "join.title": "Liitu oma klassiga",
  "join.body":
    "Sisesta kood, mille instruktor sulle andis. E-posti aadressi ega parooli meelde jätta ei ole vaja.",
  "join.code": "Liitumiskood",
  "join.codeHint": "Kaheksa märki. Suurtähed ja sidekriipsud ei loe.",
  "join.submit": "Liitu",
  "join.joining": "Liitun…",
  "join.joinedTitle": "Oled klassis",
  "join.alreadyIn": "Oled juba klassis",
  "join.seatLine": "{class} · koht {seat}",
  "join.startStudying": "Alusta õppimist",
  "join.malformed": "See kood ei ole terve. Kontrolli iga märki.",
  "join.unknown": "Sellist koodi ei ole. Küsi instruktorilt õige kood.",
  "join.closed":
    "See kursus on lõppenud ja selle koodid enam ei tööta. Küsi instruktorilt praegune kood.",
  "join.taken": "See koht kuulub kellelegi teisele. Kui kood on sinu oma, logi enne välja.",
  "join.elsewhere": "Oled juba teises klassis. Üks konto kuulub ühele kohale.",
  "join.instructor": "Instruktori konto ei saa oma nimekirjas kohta võtta.",
  "join.failed": "Liitumine ebaõnnestus. Proovi uuesti, kui ühendus on olemas.",
  "join.noCode": "Koodi ei ole? Võid ka",

  // Instruktor
  "nav.class": "Klassid",
  "class.eyebrow": "Instruktor",
  "class.title": "Klassid",
  "class.signInTitle": "Klasside nägemiseks logi sisse",
  "class.signInBody": "Nimekiri on seotud sinu instruktorikontoga.",
  "class.notInstructorTitle": "See konto klassi ei juhi",
  "class.notInstructorBody":
    "Instruktorikontod luuakse käsitsi. Kui sulle anti liitumiskood, liitu selle asemel oma klassiga.",
  "class.goToJoin": "Liitu koodiga",
  "class.closedClasses": "Lõpetatud",
  "class.endCourse": "Lõpeta kursus",
  "class.reopen": "Taasta",
  "class.closedBanner":
    "Kursus on lõpetatud. Selle koodid enam ei tööta ja keegi uus liituda ei saa.",
  "class.delete": "Kustuta jäädavalt",
  "class.deleteTitle": "Kas kustutada {class}?",
  "class.deleteBody":
    "See eemaldab klassi, selle kohad ja koodid ning koos nendega sinu vaate nende õppurite numbritele. Seda ei saa tagasi võtta.",
  "class.deleteKeeps":
    "Õppureid ennast see ei puuduta. Nende kontod jäävad alles, seadmesse salvestatud õppetöö jääb alles ja nad lihtsalt ei kuulu enam ühtegi klassi.",
  "class.deleteConfirm": "Kustuta",
  "class.cancel": "Loobu",
  "class.yourClasses": "Sinu klassid",
  "class.newName": "Uus klass",
  "class.newSeats": "Kohti",
  "class.create": "Loo",
  "class.loading": "Laen nimekirja…",
  "class.seatsClaimed": "Kohti kasutusel: {claimed} / {total}",
  "class.printSheet": "Prindi koodileht",
  "class.addSeats": "Lisa viis kohta",
  "class.seatName": "Õppuri nimi",
  "class.seatNamePlaceholder": "Nimi (valikuline)",
  "class.neverStudied": "alustamata",
  "class.studiedToday": "õppis täna",
  "class.lastStudied": "õppis {days} p tagasi",
  "class.lastSynced": "andmed {days} p vanad",
  "class.claimedNoData": "liitunud, andmeid veel ei ole",
  "class.unclaimed": "vaba",
  "class.syncNote":
    "Numbrid jõuavad nimekirja siis, kui õppuri seadmel on ühendus. Ilma ühenduseta õppinud koha juures on näha õppepäev ja andmete vanus.",

  // Force structure
  "orbat.title": "Lahingukoosseisu harjutus",
  "orbat.lead":
    "Pane puuduv allüksus oma kohale tagasi. Leia üksus mis koosseisu üldse ei kuulu. Loe välja mida sümbolid ütlevad. Midagi ei ole siin brigaadist kõrgemal.",
  "orbat.back": "Tagasi struktuuri juurde",
  "orbat.cta": "Harjuta struktuuri",
  "orbat.ctaHint":
    "Pane puuduv allüksus tagasi, leia see mis ei kuulu, ning loe välja mida sümbolid ütlevad.",
  "orbat.promptMissing": "Milline üksus on puudu?",
  "orbat.promptOutsider": "Milline neist ei kuulu sellesse koosseisu?",
  "orbat.belongsTo": "Kuulub:",
  "orbat.promptName": "Millist üksust see sümbol näitab?",
  "orbat.promptEchelon": "Kui suur see üksus on?",
  "orbat.right": "Just see.",
  "orbat.next": "Edasi",
  "orbat.again": "Uuesti",
  "orbat.score": "Esimesel katsel õigesti:",
  "nav.structure": "Struktuur",
  "structure.eyebrow": "Jõustruktuur",
  "structure.title": "Vene jõud ülalt alla",
  "structure.intro":
    "Alusta relvajõududest ja liigu allapoole: millest koosneb tervik, millest koosneb iga väeliik ja relvaliik ning seejärel maaväe käsuahel aste astme haaval kuni kaheksa meheni ühes lahingumasinas.",
  "structure.overviewHint":
    "Igal tasandil on oma üksuse sümbol: raam näitab kuuluvust, kujund relvaliiki ning märgid selle kohal suurust.",
  "structure.open": "Ava relvajõud",
  "structure.partOf": "Kuulub koosseisu",
  "structure.subordinate": "Millest koosneb",
  "structure.branches": "Väeliigid ja relvaliigid",
  "structure.related": "Seotud moodustised",
  "structure.strength": "Isikkoosseis",
  "structure.commander": "Ülem",
  "structure.classification": "Vene liigitus",
  "structure.composition": "Koosseis",
  "structure.equipment": "Siin kasutatav tehnika",
  "structure.doctrineNote": "Doktrinaalne kommentaar",
  "structure.symbol": "Üksuse sümbol",
  "structure.legend": "Sümboli lugemine",
  "structure.legendFrame": "Romb tähistab vastase üksust, nii on kogu see materjal joonistatud.",
  "structure.legendIcon":
    "Kujund raami sees näitab relvaliiki: ristiga ovaal on motolaskur, puhas ovaal on tank, täidetud punkt on suurtükivägi.",
  "structure.legendEchelon":
    "Märgid raami kohal näitavad suurust: punktid loevad jagusid ja rühmi, kriipsud kompaniidest rügementideni, ristid brigaadidest rinneteni.",
  "structure.below": "Allpool seda tasandit",
  "structure.levels": "{count} üksust allpool",
  "structure.noChildren": "Selle haru madalaim tasand.",
  "structure.backToTop": "Tagasi struktuuri algusesse",
  "category.obyedineniye": "Operatiivkoondis (obyedineniye)",
  "category.soyedineniye": "Väekoondis (soyedineniye)",
  "category.chast": "Väeosa (chast)",
  "category.podrazdeleniye": "Allüksus (podrazdeleniye)",
  "echelon.squad": "Jagu",
  "echelon.platoon": "Rühm",
  "echelon.company": "Kompanii",
  "echelon.battalion": "Pataljon",
  "echelon.regiment": "Rügement",
  "echelon.brigade": "Brigaad",
  "echelon.division": "Diviis",
  "echelon.corps": "Korpus",
  "echelon.army": "Armee",
  "echelon.front": "Rinne",
  "home.openStructure": "Ava struktuur →",
  "home.modeStructureTree": "Jõustruktuur",
  "home.modeStructureTreeBody":
    "Kogu jõustruktuur ülalt alla kuni ühe jaoni, igal tasandil oma üksuse sümbol.",

  // Misc
  "common.notFound": "Ei leitud",
  "common.noSuchPage": "Sellist lehte ei ole",
  "common.backToBlocks": "Tagasi õppetükkide nimekirja",
};

const STRINGS: Record<Locale, Record<StringKey, string>> = { en, et };

/**
 * Look up a string, substituting {named} placeholders.
 *
 * Falls back to English when a translation is absent, so a partially
 * translated locale degrades to a readable page rather than to blanks.
 */
export function translate(
  locale: Locale,
  key: StringKey,
  values?: Record<string, string | number>,
): string {
  const template = STRINGS[locale][key] || STRINGS.en[key];
  if (!values) return template;
  return template.replace(/\{(\w+)\}/g, (whole, name: string) =>
    name in values ? String(values[name]) : whole,
  );
}
