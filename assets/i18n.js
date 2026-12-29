/* PrivTeach site copy. Inline math goes between backticks; ^{..} is superscript. */
window.I18N = {
  en: {
    nav: { overview: "Overview", why: "Why PrivTeach", how: "How it works", demo: "Live demo", platforms: "Platforms", downloads: "Downloads", join: "Join the waitlist", lang: "Language" },
    hero: {
      title: "Your private tutor, quietly by your side.",
      sub: "PrivTeach follows your work as you study. It notices when you hesitate or take a wrong turn, and steps in only as much as you allow.",
      primary: "See why it helps", secondary: "Join Early Access",
      alt: "A student’s workspace. The problem is on one side, handwritten work with a factoring slip is on the other, and PrivTeach offers a one-line hint at the edge.",
      doc: "Calculus 1, problem set 6", sheet: "Problem 3",
      q: "Find the extreme points of `f(x) = x^{3} − 6x^{2} + 9x`.",
      parts: ["Differentiate `f`.", "Solve `f'(x) = 0`.", "Classify each point."],
      hint: "Do the brackets give back `−4x`?"
    },
    avail: { lyx: "Available now: LyX on Windows", overleaf: "Available now: Overleaf in Chrome", ipad: "iPad: GoodNotes and Notability" },
    why: {
      title: "An AI that hands you the answer teaches you nothing.",
      sub: "Watch it for half a minute. Switch apps any time.",
      pause: "Pause", play: "Play", bot: "Gemini", botSub: "Another AI chatbot", nothing: "You learned nothing", ptTag: "Your next hint", alone: "Working alone",
      cap: [
        ["", "You’re stuck on the next step."],
        ["x", "Gemini hands you the whole answer. You copy it and learn nothing."],
        ["v", "PrivTeach gives you one hint instead."],
        ["v", "You find the next step yourself."],
        ["", "You work through the algebra."],
        ["x", "One sign flipped on line 2, so every line after it is wrong."],
        ["v", "PrivTeach points at line 2 right away."],
        ["v", "Fixed before you build on it."]
      ],
      pick: "Where you study",
      s: { lyx: "LyX · Windows", overleaf: "Overleaf · Chrome", ipad: "iPad · GoodNotes / Notability" },
      one: {
        t: "Stuck on homework",
        d: "You’ve started the integral and don’t know what comes next.",
        badLabel: "Pasting it into a chatbot",
        paste: "Solve `∫ x e^{2x} dx`",
        botHead: "Here’s the full solution:",
        badResult: "You copy the answer. Tomorrow’s exam looks just as hard.",
        goodLabel: "With PrivTeach",
        hint: "You have `u`, `du` and `dv`. What’s still missing?",
        goodResult: "You get one hint and find the next step yourself."
      },
      two: {
        t: "A slip on line 2",
        d: "One sign flips on line 2. Everything you write after it is built on that slip.",
        badLabel: "Working alone",
        note: "Lines 3 and 4 are wrong because of line 2. You find out only at the end.",
        badResult: "Ten minutes of work to throw away.",
        goodLabel: "With PrivTeach",
        hint: "Look at line 2 again. Which way does gravity point on your axis?",
        goodResult: "PrivTeach points at the line where it happened, before you build on it."
      },
      ipadRibbon: "Preview: coming soon"
    },
    demo: {
      title: "Try the hint levels.",
      line: "Three levels. Switch between them and see how PrivTeach reacts.",
      sub: "Set how much help you want, then pick a study moment. The session is scripted to show how each setting behaves.",
      dial: "How much should PrivTeach step in?", scenario: "What happens while you study?",
      modes: { silent: { name: "Silent Observer", text: "Critical errors and long stalls only" }, balanced: { name: "Balanced Guide", text: "A gentle nudge on wrong turns" }, active: { name: "Active Coach", text: "Check-ins at every step" } },
      scenarios: { wrong: { name: "Wrong direction", text: "A sign flips halfway through" }, stalled: { name: "Stalled for 90 seconds", text: "The page stops moving" }, track: { name: "On the right track", text: "Every line holds up" } },
      ball: { doc: "Physics 1, kinematics", q: "A ball is thrown straight up at `20 m/s` from a `15 m` roof. When does it hit the ground? Use `g = 10 m/s^{2}`, with up as positive." },
      integral: { doc: "Calculus 2, integration", q: "Evaluate the integral `∫ x e^{2x} dx` using integration by parts." },
      status: { writing: "Writing", idle: "Idle", wrong: "Sign mismatch noticed in line 2", track: "Nothing to flag", dismissed: "Dismissed. Quiet until the next signal." },
      why: {
        wrong: { silent: "Silent Observer waits until the final answer is impossible.", balanced: "Balanced Guide gives you one more line to catch it yourself.", active: "Active Coach checks in as soon as the line is finished." },
        stalled: { silent: "Silent Observer waits the full 90 seconds, then only offers.", balanced: "Balanced Guide asks a question after 45 seconds.", active: "Active Coach checks in after 20 seconds." },
        track: { silent: "Silent Observer leaves the screen completely clear.", balanced: "Balanced Guide rests at the edge and says nothing.", active: "Active Coach confirms the line with a small tick." }
      },
      hints: {
        wrong: {
          silent: ["Both times are negative. Can the ball land before it’s thrown?", "A sign changed between line 1 and line 2.", "Which way does gravity act on your axis?"],
          balanced: ["Look at line 2 again. Which way does gravity point on your axis?", "You took up as positive. What sign should the `t^{2}` term carry?", "Line 1 has the right sign. What changed when the numbers went in?"],
          active: ["Before line 3: do the signs in line 2 match line 1?", "The first two terms match. Look at the gravity term.", "Gravity pulls down, and up is positive. What does that do to `5t^{2}`?"]
        },
        stalled: {
          silent: ["Want a hint? No rush.", "You have `u`, `du` and `dv`. What’s still missing?", "To get `v`, integrate `e^{2x}`. What does the 2 do?"],
          balanced: ["You have `u`, `du` and `dv`. Which piece is missing?", "To get `v`, integrate `e^{2x}`. What does the 2 do?", "Differentiate `e^{2x}` and compare. Which factor needs to cancel?"],
          active: ["Good split. Next is `v`. How would you integrate `e^{2x}`?", "Differentiate `e^{2x}`. Which extra factor shows up?", "`v` needs a constant in front that cancels that factor. Which one?"]
        }
      },
      tick: "Line 4 checks out", first: "Give me a hint", deeper: "Give me a deeper hint",
      last: "That’s the deepest hint. The next line is yours.", dismiss: "Dismiss", replay: "Replay", reopen: "Show hint again", workspace: "Simulated workspace"
    },
    bento: {
      title: "Intelligence on your terms.",
      f0: { t: "Three hint levels", d: "You choose how much it steps in." },
      f1: { t: "Asks, never spoils", d: "A question that unlocks the next step." },
      f2: { t: "Reacts to your work", d: "A long pause, repeated deletes, a finished line." },
      f3: { t: "Sees only your study window", d: "Mail, messages and photos stay out." },
      c1: { t: "Calibrated intervention levels", d: "Choose how much gets through before you start. Every bar is a moment PrivTeach noticed. Only the ones above your line become a hint.", low: "Quieter", high: "More help", slider: "Intervention level", count: "{a} of {b} moments become a hint", note: "Example session" },
      c2: { t: "Socratic, never spoiling", d: "You get the question that unlocks the step, and your brain does the rest.", answer: "`t = 4.65 s`", q: "How high is the ball at the moment it lands?" },
      c3: { t: "Context-aware triggers", d: "PrivTeach responds to events in your work. It never interrupts on a schedule.", i0: "Repeated backspaces", i1: "A long pause", i2: "A finished line" },
      c4: { t: "A workspace scope you can see", d: "PrivTeach looks only at the study window you choose. Your other windows and personal tabs stay out of view.", active: "Physics notebook", scope: "In scope", hidden: "Not visible to PrivTeach", a0: "Mail", a1: "Messages", a2: "Photos" }
    },
    platforms: {
      title: "Works today where you already study.",
      sub: "Two ways to use PrivTeach right now, with iPad on the way.",
      now: "Available now", soon: "Coming soon", prev: "Previous", next: "Next",
      lyx: { t: "LyX on Windows", d: "A side panel next to your LyX document that nudges you while you write." },
      overleaf: { t: "Overleaf in Chrome", d: "A Chrome extension that works right inside your Overleaf project." },
      ipad: { t: "iPad: GoodNotes and Notability", d: "We’re building PrivTeach for your handwritten notes in GoodNotes and Notability. Join the waitlist to hear first when it’s ready." },
      ipadCta: "Tell me when iPad is ready",
      lyxHint: "Your fit decays too fast. Which term sets the damping?",
      overleafHint: "Your conclusion mentions damping. Where did you measure it?",
      ipadQ: "Sketch the height of the ball over time. Mark the highest point.",
      lyxAlt: "Laptop with PrivTeach beside a LyX document", overleafAlt: "Chrome window with an Overleaf project and a PrivTeach hint", ipadAlt: "iPad preview with a problem and handwritten notes side by side"
    },
    downloads: {
      title: "Downloads", how: "How to install",
      key: "PrivTeach needs a Kotama key. To get one, contact the PrivTeach team.",
      lyx: { t: "PrivTeach for LyX", d: "A side panel next to your LyX document that nudges you while you write.", cta: "Download for Windows (32 MB)",
        s1: "Move PrivTeach.exe from your downloads to a permanent place, such as the desktop. It’s one file, with nothing to extract.",
        s2: "Double-click PrivTeach.exe. If Windows warns about an unknown publisher, choose “More info”, then “Run anyway”.",
        s3: "The first time, connect LyX while it’s closed and paste your Kotama key.",
        s4: "Add an assignment with its PDF, open a document in LyX and press Start." },
      chrome: { t: "PrivTeach for Chrome", d: "A Chrome extension that works right inside your Overleaf project.", cta: "Download for Chrome",
        s1: "Extract the zip to a permanent place, then open chrome://extensions in Chrome.",
        s2: "Turn on Developer mode in the top corner.",
        s3: "Click “Load unpacked”.",
        s4: "Pick the privteach-extension folder that has manifest.json inside. Then open PrivTeach from the toolbar and paste your Kotama key under “Kotama.ai Agent Settings” and press Save Settings." }
    },
    wait: {
      title: "Be first to study with it.",
      sub: "Leave your name, Gmail and phone number. We’ll get in touch when your invite is ready.",
      privacy: "We use your name, email and phone only to contact you about PrivTeach. They’re never shown publicly or shared.",
      name: "Full name", namePh: "Your name",
      email: "Gmail address", ph: "you@gmail.com",
      phone: "Phone number", phonePh: "050-123-4567",
      pick: "What do you want to use?",
      devices: [["LyX", "Windows", "lyx-windows", "lyx"], ["Overleaf", "Chrome", "overleaf-chrome", "overleaf"], ["GoodNotes", "iPad · coming soon", "ipad-goodnotes", "goodnotes"], ["Notability", "iPad · coming soon", "ipad-notability", "notability"]],
      submit: "Join Early Access", sending: "Joining…",
      badName: "Enter your name.",
      badEmail: "Enter a full email address, like name@gmail.com.",
      badPhone: "Enter a phone number with at least 9 digits.",
      badPlatform: "Choose at least one option.",
      fail: "We couldn’t add you. Check your connection and try again.",
      notReady: "Sign-ups open very soon. Please try again later.",
      done: "You’re on the list", confirm: "We’ll write to {e}.", again: "Sign up someone else"
    }
  },

  he: {
    nav: { overview: "סקירה", why: "למה PrivTeach", how: "איך זה עובד", demo: "הדגמה חיה", platforms: "פלטפורמות", downloads: "הורדות", join: "לרשימת ההמתנה", lang: "שפה" },
    hero: {
      title: "המורה הפרטי שלך, בשקט לצד המסך.",
      sub: "PrivTeach עוקב אחרי העבודה שלך בזמן הלמידה. הוא מזהה היסוס או פנייה לא נכונה, ומתערב רק במידה שבחרת.",
      primary: "למה זה עוזר", secondary: "להצטרף לגישה מוקדמת",
      alt: "סביבת עבודה של סטודנט. בצד אחד התרגיל, בצד השני פתרון בכתב יד עם טעות בפירוק לגורמים, ובשולי המסך רמז של שורה אחת מ-PrivTeach.",
      doc: "חדו״א 1, גיליון תרגילים 6", sheet: "תרגיל 3",
      q: "מצאו את נקודות הקיצון של `f(x) = x^{3} − 6x^{2} + 9x`.",
      parts: ["גזרו את `f`.", "פתרו `f'(x) = 0`.", "סווגו כל נקודה."],
      hint: "פתיחת הסוגריים מחזירה `−4x`?"
    },
    avail: { lyx: "זמין עכשיו: LyX ב-Windows", overleaf: "זמין עכשיו: Overleaf ב-Chrome", ipad: "iPad: GoodNotes ו-Notability" },
    why: {
      title: "AI שנותן לך את התשובה לא מלמד אותך כלום.",
      sub: "צפו חצי דקה. אפשר להחליף אפליקציה בכל רגע.",
      pause: "השהיה", play: "הפעלה", bot: "Gemini", botSub: "צ׳אטבוט AI אחר", nothing: "לא למדת כלום", ptTag: "הרמז הבא שלך", alone: "לבד",
      cap: [
        ["", "נתקעת בצעד הבא."],
        ["x", "Gemini נותן את כל התשובה. מעתיקים ולא לומדים כלום."],
        ["v", "PrivTeach נותן רק רמז אחד."],
        ["v", "את הצעד הבא מוצאים לבד."],
        ["", "פותרים את האלגברה."],
        ["x", "סימן התהפך בשורה 2, אז כל שורה אחריה שגויה."],
        ["v", "PrivTeach מצביע על שורה 2 מיד."],
        ["v", "מתוקן לפני שממשיכים לבנות עליו."]
      ],
      pick: "איפה לומדים",
      s: { lyx: "LyX · Windows", overleaf: "Overleaf · Chrome", ipad: "iPad · GoodNotes / Notability" },
      one: {
        t: "תקועים בשיעורי הבית",
        d: "התחלת את האינטגרל ולא ברור מה הצעד הבא.",
        badLabel: "להדביק בצ׳אטבוט",
        paste: "תפתור `∫ x e^{2x} dx`",
        botHead: "הנה הפתרון המלא:",
        badResult: "מעתיקים את התשובה. המבחן מחר נראה קשה בדיוק כמו קודם.",
        goodLabel: "עם PrivTeach",
        hint: "יש לך `u`, `du` ו-`dv`. מה עוד חסר?",
        goodResult: "מקבלים רמז אחד ומוצאים את הצעד הבא לבד."
      },
      two: {
        t: "טעות בשורה 2",
        d: "סימן אחד מתהפך בשורה 2. כל מה שכותבים אחריה נשען על הטעות הזאת.",
        badLabel: "לבד",
        note: "שורות 3 ו-4 שגויות בגלל שורה 2. מגלים את זה רק בסוף.",
        badResult: "עשר דקות של עבודה לפח.",
        goodLabel: "עם PrivTeach",
        hint: "כדאי לחזור לשורה 2. לאיזה כיוון מצביעה הכבידה על הציר שלך?",
        goodResult: "PrivTeach מצביע על השורה שבה זה קרה, לפני שממשיכים לבנות עליה."
      },
      ipadRibbon: "תצוגה מקדימה: בקרוב"
    },
    demo: {
      title: "נסו את רמות הרמז.",
      line: "שלוש רמות. החליפו ביניהן וראו איך PrivTeach מגיב.",
      sub: "בוחרים כמה עזרה רוצים, ואז רגע אחד מתוך הלמידה. התרחיש כתוב מראש ומדגים איך כל רמה מתנהגת.",
      dial: "כמה PrivTeach צריך להתערב?", scenario: "מה קורה בזמן הלמידה?",
      modes: { silent: { name: "צופה שקט", text: "רק בטעות קריטית או בתקיעה ארוכה" }, balanced: { name: "מנחה מאוזן", text: "דחיפה עדינה בפנייה לא נכונה" }, active: { name: "מאמן צמוד", text: "בדיקה קצרה בכל שלב" } },
      scenarios: { wrong: { name: "הליכה לכיוון שגוי", text: "סימן מתהפך באמצע הדרך" }, stalled: { name: "תקיעה של 90 שניות", text: "הדף מפסיק להתקדם" }, track: { name: "התקדמות תקינה", text: "כל שורה נכונה" } },
      ball: { doc: "פיזיקה 1, קינמטיקה", q: "כדור נזרק ישר למעלה במהירות `20 m/s` מגג בגובה `15 m`. מתי הוא פוגע בקרקע? השתמשו ב-`g = 10 m/s^{2}`, כשהכיוון החיובי הוא למעלה." },
      integral: { doc: "חדו״א 2, אינטגרלים", q: "חשבו את האינטגרל `∫ x e^{2x} dx` בעזרת אינטגרציה בחלקים." },
      status: { writing: "בכתיבה", idle: "ללא פעילות", wrong: "זוהתה אי-התאמה בסימן בשורה 2", track: "אין על מה להעיר", dismissed: "הרמז נסגר. שקט עד האירוע הבא." },
      why: {
        wrong: { silent: "הצופה השקט מחכה עד שהתשובה הסופית בלתי אפשרית.", balanced: "המנחה המאוזן משאיר עוד שורה אחת לגלות את הטעות לבד.", active: "המאמן הצמוד בודק מיד כשהשורה מסתיימת." },
        stalled: { silent: "הצופה השקט מחכה 90 שניות מלאות, ואז רק מציע.", balanced: "המנחה המאוזן שואל שאלה אחרי 45 שניות.", active: "המאמן הצמוד בודק מה קורה אחרי 20 שניות." },
        track: { silent: "הצופה השקט משאיר את המסך נקי לגמרי.", balanced: "המנחה המאוזן נח בשולי המסך ולא אומר דבר.", active: "המאמן הצמוד מאשר את השורה בסימון קטן." }
      },
      hints: {
        wrong: {
          silent: ["שני הזמנים שליליים. הכדור יכול לנחות לפני שנזרק?", "סימן אחד השתנה בין שורה 1 לשורה 2.", "לאיזה כיוון פועלת הכבידה על הציר שלך?"],
          balanced: ["כדאי לחזור לשורה 2. לאיזה כיוון מצביעה הכבידה על הציר שלך?", "הכיוון החיובי הוא למעלה. איזה סימן צריך להיות לאיבר של `t^{2}`?", "בשורה 1 הסימן נכון. מה השתנה כשהצבת את המספרים?"],
          active: ["לפני שורה 3: הסימנים בשורה 2 תואמים לשורה 1?", "שני האיברים הראשונים תואמים. כדאי לבדוק את איבר הכבידה.", "הכבידה מושכת למטה, והחיובי הוא למעלה. מה זה עושה ל-`5t^{2}`?"]
        },
        stalled: {
          silent: ["רוצה רמז? אין לחץ.", "יש לך `u`, `du` ו-`dv`. מה עוד חסר?", "כדי למצוא את `v` צריך אינטגרל של `e^{2x}`. מה עושה ה-2?"],
          balanced: ["יש לך `u`, `du` ו-`dv`. איזה חלק חסר?", "כדי למצוא את `v` צריך אינטגרל של `e^{2x}`. מה עושה ה-2?", "אפשר לגזור את `e^{2x}` ולהשוות. איזה גורם צריך לבטל?"],
          active: ["חלוקה טובה. עכשיו `v`. איך עושים אינטגרל ל-`e^{2x}`?", "אפשר לגזור את `e^{2x}`. איזה גורם נוסף מופיע?", "לפני `v` חסר קבוע שמבטל את הגורם הזה. איזה?"]
        }
      },
      tick: "שורה 4 נכונה", first: "אשמח לרמז", deeper: "רמז עמוק יותר",
      last: "זה הרמז העמוק ביותר. השורה הבאה שלך.", dismiss: "סגירה", replay: "הפעלה מחדש", reopen: "להציג שוב את הרמז", workspace: "סביבת עבודה מדומה"
    },
    bento: {
      title: "בינה, בתנאים שלך.",
      f0: { t: "שלוש רמות רמז", d: "אתם בוחרים כמה הוא מתערב." },
      f1: { t: "שואל, לא מגלה", d: "שאלה שפותחת את הצעד הבא." },
      f2: { t: "מגיב לעבודה שלך", d: "הפסקה ארוכה, מחיקות חוזרות, שורה שהסתיימה." },
      f3: { t: "רואה רק את חלון הלימוד", d: "דואר, הודעות ותמונות נשארים בחוץ." },
      c1: { t: "רמות התערבות מכוילות", d: "עוד לפני שמתחילים ללמוד, בוחרים כמה יעבור. כל עמודה היא רגע ש-PrivTeach זיהה. רק מה שמעל הקו שלך הופך לרמז.", low: "יותר שקט", high: "יותר עזרה", slider: "רמת התערבות", count: "{a} מתוך {b} רגעים הופכים לרמז", note: "מפגש לדוגמה" },
      c2: { t: "שואל, לא מגלה", d: "מקבלים את השאלה שפותחת את השלב, והמוח שלך עושה את השאר.", answer: "`t = 4.65 s`", q: "באיזה גובה נמצא הכדור ברגע הנחיתה?" },
      c3: { t: "טריגרים לפי הקשר", d: "PrivTeach מגיב לאירועים בעבודה שלך, ואף פעם לא קופץ לפי לוח זמנים.", i0: "מחיקות חוזרות", i1: "הפסקה ארוכה", i2: "שורה שהסתיימה" },
      c4: { t: "גבולות ברורים לפרטיות", d: "PrivTeach רואה רק את חלון הלימוד שבחרת. שאר החלונות והלשוניות האישיות נשארים מחוץ לתמונה.", active: "מחברת פיזיקה", scope: "בטווח", hidden: "לא גלוי ל-PrivTeach", a0: "דואר", a1: "הודעות", a2: "תמונות" }
    },
    platforms: {
      title: "עובד כבר היום, איפה שלומדים.",
      sub: "שתי דרכים להשתמש ב-PrivTeach כבר עכשיו, ו-iPad בדרך.",
      now: "זמין עכשיו", soon: "בקרוב", prev: "הקודם", next: "הבא",
      lyx: { t: "LyX ב-Windows", d: "פאנל צד ליד מסמך ה-LyX שלך, שמכוון אותך תוך כדי כתיבה." },
      overleaf: { t: "Overleaf ב-Chrome", d: "תוסף ל-Chrome שעובד ישירות בתוך פרויקט ה-Overleaf שלך." },
      ipad: { t: "iPad: GoodNotes ו-Notability", d: "אנחנו בונים את PrivTeach לסיכומים בכתב יד ב-GoodNotes וב-Notability. הצטרפו לרשימת ההמתנה כדי לשמוע ראשונים כשהוא מוכן." },
      ipadCta: "לעדכן אותי כש-iPad מוכן",
      lyxHint: "ההתאמה דועכת מהר מדי. איזה איבר קובע את הריסון?",
      overleafHint: "המסקנה מזכירה ריסון. איפה מדדת אותו?",
      ipadQ: "שרטטו את גובה הכדור לאורך הזמן. סמנו את הנקודה הגבוהה ביותר.",
      lyxAlt: "מחשב נייד עם PrivTeach ליד מסמך LyX", overleafAlt: "חלון Chrome עם פרויקט Overleaf ורמז מ-PrivTeach", ipadAlt: "תצוגה מקדימה של iPad עם תרגיל וסיכום בכתב יד"
    },
    downloads: {
      title: "הורדות", how: "איך מתקינים",
      key: "כדי להשתמש ב-PrivTeach צריך מפתח Kotama. לקבלת מפתח, פנו לצוות PrivTeach.",
      lyx: { t: "PrivTeach ל-LyX", d: "פאנל צד ליד מסמך ה-LyX שלך, שמכוון אותך תוך כדי כתיבה.", cta: "הורדה ל-Windows (32 MB)",
        s1: "העבירו את PrivTeach.exe מתיקיית ההורדות למקום קבוע, למשל שולחן העבודה. זה קובץ אחד, ואין מה לחלץ.",
        s2: "לחצו פעמיים על PrivTeach.exe. אם Windows מזהיר מפני מפרסם לא מוכר, בחרו ״מידע נוסף״ ואז ״הפעל בכל זאת״.",
        s3: "בפעם הראשונה, חברו את LyX כשהוא סגור והדביקו את מפתח ה-Kotama.",
        s4: "הוסיפו מטלה עם ה-PDF שלה, פתחו מסמך ב-LyX ולחצו ״התחל״." },
      chrome: { t: "PrivTeach ל-Chrome", d: "תוסף ל-Chrome שעובד ישירות בתוך פרויקט ה-Overleaf שלך.", cta: "הורדה ל-Chrome",
        s1: "חלצו את ה-zip למקום קבוע, ואז פתחו את chrome://extensions בדפדפן Chrome.",
        s2: "הפעילו את Developer mode (מצב פיתוח) בפינה העליונה.",
        s3: "לחצו על Load unpacked (טעינת תוסף שלא נארז).",
        s4: "בחרו את התיקייה privteach-extension שבתוכה נמצא manifest.json. אחר כך פתחו את PrivTeach מסרגל הכלים הדביקו את מפתח ה-Kotama תחת Kotama.ai Agent Settings ולחצו Save Settings." }
    },
    wait: {
      title: "ללמוד איתו לפני כולם.",
      sub: "השאירו שם, Gmail ומספר טלפון. ניצור קשר כשההזמנה שלכם מוכנה.",
      privacy: "נשתמש בשם, באימייל ובטלפון רק כדי ליצור איתכם קשר לגבי PrivTeach. הם לא מוצגים בפומבי ולא מועברים לאף אחד.",
      name: "שם מלא", namePh: "השם שלך",
      email: "כתובת Gmail", ph: "you@gmail.com",
      phone: "מספר טלפון", phonePh: "050-123-4567",
      pick: "במה תרצו להשתמש?",
      devices: [["LyX", "Windows", "lyx-windows", "lyx"], ["Overleaf", "Chrome", "overleaf-chrome", "overleaf"], ["GoodNotes", "iPad · בקרוב", "ipad-goodnotes", "goodnotes"], ["Notability", "iPad · בקרוב", "ipad-notability", "notability"]],
      submit: "להצטרף לגישה מוקדמת", sending: "רושמים…",
      badName: "צריך למלא שם.",
      badEmail: "צריך כתובת אימייל מלאה, למשל name@gmail.com.",
      badPhone: "צריך מספר טלפון עם 9 ספרות לפחות.",
      badPlatform: "צריך לבחור לפחות אפשרות אחת.",
      fail: "לא הצלחנו לרשום אותך. כדאי לבדוק את החיבור ולנסות שוב.",
      notReady: "ההרשמה נפתחת ממש בקרוב. נסו שוב מאוחר יותר.",
      done: "נרשמת בהצלחה לרשימת ההמתנה", confirm: "נכתוב אל {e}.", again: "לרשום מישהו נוסף"
    }
  }
};
