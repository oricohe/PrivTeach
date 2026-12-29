/* PrivTeach site copy. Inline math goes between backticks; ^{..} is superscript. */
window.I18N = {
  en: {
    nav: { overview: "Overview", how: "How it works", demo: "Live demo", platforms: "Platforms", downloads: "Downloads", join: "Join the waitlist", lang: "Language" },
    hero: {
      title: "Your private tutor, quietly by your side.",
      sub: "PrivTeach follows your work as you study. It notices when you hesitate or take a wrong turn, and steps in only as much as you allow.",
      primary: "Try the demo", secondary: "Join Early Access"
    },
    avail: { lyx: "Available now: LyX on Windows", overleaf: "Available now: Overleaf and Typst in Chrome", ipad: "iPad: GoodNotes and Notability" },
    demo: {
      title: "Try the hint levels.",
      line: "Three examples in the app’s own window. They play by themselves, and every button works. The writing and the answers are scripted.",
      app: {
        when: "When to show a hint",
        levels: {
          instant: [
            "Instant",
            "The hint pops up as soon as a mistake is found."
          ],
          delayed: [
            "Gives time",
            "First you get time to find the mistake yourself, and only then a hint pops up."
          ],
          end: [
            "At the end",
            "The hint waits until you move to another question or press “Done”."
          ]
        },
        screen: "Demo: a document with PrivTeach on top",
        doc: "Homework 6",
        qTitle: "Question 1",
        status: {
          writing: "The student is writing.",
          shownLater: "Here’s the hint for line 2. Try its buttons, or fix the line.",
          shown: "Line 2 is caught right away. Try the hint’s buttons, or fix the line.",
          time: "There’s a mistake on line 2. {n} seconds left to find it alone (sped up here).",
          quiet: "There’s a mistake on line 2, and PrivTeach stays quiet.",
          waits: "The hint is waiting. Press “Done” at the bottom of the document.",
          fixed: "Finished. “Done” checks the solution.",
          idle: "The pen stopped. Idle {t}",
          offer: "PrivTeach noticed the pause and offers a hint.",
          hinted: "A question, not the solution. Ask for another hint, or continue.",
          pressed: "The student pressed “Done”.",
          quietGood: "Every line is right, so PrivTeach stays quiet. “Done” checks it.",
          exerciseDone: "✓ Exercise complete",
          proofDone: "✓ Proof complete"
        },
        fix: "Fix line 2",
        replay: "Replay",
        badge: {
          mistake: "Hint",
          ok: "Great",
          idle: "Help"
        },
        lineNo: "Line 2",
        yourLine: "Your line",
        hintText: "What’s the last term when you expand $(x - 3)^2$?",
        inChat: "Ask in chat",
        clearer: "Clearer hint",
        close: "Close",
        settings: "Settings",
        minimize: "Minimize",
        done: "Done",
        recheck: "Done (check)",
        checking: "Checking…",
        giveHint: "Give me a hint",
        send: "Send",
        placeholder: "Ask about your solution…",
        empty: "You can ask about the solution you wrote, or get a hint for the next step.",
        you: "You",
        thinking: "Thinking…",
        stuck: "I’m stuck. Give me a small hint for the next step, without solving it.",
        clearerAnswer: "Write it as $(x - 3)(x - 3)$ and look only at the two numbers. What is $(-3)\\cdot(-3)$, and which sign does it have?",
        stuckWrong: "Before the next step, go back to line 2. What’s the last term when you expand $(x - 3)^2$?",
        stuckStart: "Expand the square first. Which three terms do you get?",
        stuckNext: "Collect the numbers, then divide everything by the common factor. What’s left?",
        stuckDone: "Put each $x$ back into line 1. Do you get $0$?",
        scripted: "The answers in this demo are written in advance. In the app, the tutor answers your question based on what you wrote.",
        checked: "Check complete",
        good: "Looks good! I didn’t find a mistake.",
        notYet: "Not yet",
        nothing: "There’s no solution to check yet. Write something and try again.",
        pick: "Pick an example",
        soon: "Preview: coming soon",
        examples: {
          mistake: "An early mistake",
          stuck: "Stuck on a proof",
          good: "All correct"
        },
        questions: {
          stuck: "Prove that every eigenvalue of a real symmetric matrix is real.",
          mistake: "Solve $2(x - 3)^2 - 8 = 0$.",
          good: "Find the inverse of $A = \\begin{pmatrix} 2 & 1 \\\\ 5 & 3 \\end{pmatrix}$ and check your answer."
        },
        yes: "Yes",
        no: "No",
        needHelp: "Need help?",
        offer: "Stuck? Want a hint?",
        goOn: "Continue the proof",
        proofHints: [
          "You have $Av = \\lambda v$. What happens if you take the conjugate transpose of both sides?",
          "$A$ is real and symmetric, so its conjugate transpose is $A$. So what is $\\bar{v}^{T}A$?"
        ],
        stuckGood: "You’re on the right track. Which part of the question is still open?",
        work: {
          wrong: [
            "$2(x - 3)^2 - 8 = 0$",
            "$2(x^2 - 6x - 9) - 8 = 0$",
            "$2x^2 - 12x - 26 = 0$",
            "$x^2 - 6x - 13 = 0$"
          ],
          right: [
            "$2(x - 3)^2 - 8 = 0$",
            "$2(x^2 - 6x + 9) - 8 = 0$",
            "$2x^2 - 12x + 10 = 0$",
            "$x^2 - 6x + 5 = 0$",
            "$(x - 1)(x - 5) = 0$",
            "$x = 1$ or $x = 5$"
          ],
          stuck: [
            "Let $Av = \\lambda v$, $v \\neq 0$.",
            "Then"
          ],
          proof: [
            "Let $Av = \\lambda v$, $v \\neq 0$.",
            "Then $\\bar{v}^{T}A = \\bar{\\lambda}\\bar{v}^{T}$",
            "$\\bar{v}^{T}Av = \\lambda \\bar{v}^{T}v = \\bar{\\lambda}\\bar{v}^{T}v$",
            "$(\\lambda - \\bar{\\lambda})\\lVert v\\rVert^2 = 0 \\;\\Rightarrow\\; \\lambda = \\bar{\\lambda}\\;\\;\\blacksquare$"
          ],
          good: [
            "$\\det A = 2\\cdot 3 - 1\\cdot 5 = 1$",
            "$A^{-1} = \\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix}$",
            "$A\\,A^{-1} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix} = I$"
          ]
        }
      }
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
      dl: "Download", now: "Available now", soon: "Coming soon", prev: "Previous", next: "Next",
      lyx: { t: "LyX on Windows", d: "A side panel next to your LyX document that nudges you while you write." },
      overleaf: { t: "Overleaf and Typst in Chrome", d: "One Chrome extension that works right inside your Overleaf or Typst project." },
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
      chrome: { t: "PrivTeach for Chrome", d: "A Chrome extension that works right inside your Overleaf or Typst project.", cta: "Download for Chrome",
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
      devices: [["LyX", "Windows", "lyx-windows", "lyx"], ["Overleaf", "Chrome", "overleaf-chrome", "overleaf"], ["Typst", "Chrome", "typst-chrome", "typst"], ["GoodNotes", "iPad · coming soon", "ipad-goodnotes", "goodnotes"], ["Notability", "iPad · coming soon", "ipad-notability", "notability"]],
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
    nav: { overview: "סקירה", how: "איך זה עובד", demo: "הדגמה חיה", platforms: "פלטפורמות", downloads: "הורדות", join: "לרשימת ההמתנה", lang: "שפה" },
    hero: {
      title: "המורה הפרטי שלך, בשקט לצד המסך.",
      sub: "PrivTeach עוקב אחרי העבודה שלך בזמן הלמידה. הוא מזהה היסוס או פנייה לא נכונה, ומתערב רק במידה שבחרת.",
      primary: "לנסות את ההדגמה", secondary: "להצטרף לגישה מוקדמת"
    },
    avail: { lyx: "זמין עכשיו: LyX ב-Windows", overleaf: "זמין עכשיו: Overleaf ו-Typst ב-Chrome", ipad: "iPad: GoodNotes ו-Notability" },
    demo: {
      title: "נסו את רמות הרמז.",
      line: "שלוש דוגמאות בחלון של האפליקציה עצמה. הן רצות לבד, וכל הכפתורים עובדים. הכתיבה והתשובות כתובות מראש.",
      app: {
        when: "מתי להראות רמז",
        levels: {
          instant: [
            "מיידי",
            "הרמז קופץ ברגע שנמצאה טעות."
          ],
          delayed: [
            "נותן זמן",
            "קודם מקבלים זמן לגלות את הטעות לבד, ורק אז קופץ רמז."
          ],
          end: [
            "בסוף",
            "הרמז מחכה עד שעוברים לשאלה אחרת או לוחצים על ״סיימתי״."
          ]
        },
        screen: "הדגמה: מסמך ומעליו PrivTeach",
        doc: "תרגיל בית 6",
        qTitle: "שאלה 1",
        status: {
          writing: "הסטודנט כותב.",
          shownLater: "הנה הרמז לשורה 2. נסו את הכפתורים שלו, או תקנו את השורה.",
          shown: "שורה 2 נתפסה מיד. נסו את כפתורי הרמז, או תקנו את השורה.",
          time: "יש טעות בשורה 2. נשארו {n} שניות לגלות אותה לבד (כאן זה מואץ).",
          quiet: "יש טעות בשורה 2, ו-PrivTeach שותק.",
          waits: "הרמז מחכה. לחצו על ״סיימתי״ בתחתית המסמך.",
          fixed: "גמור. ״סיימתי״ בודק את הפתרון.",
          idle: "העט נעצר. ללא פעילות {t}",
          offer: "PrivTeach שם לב להפסקה ומציע רמז.",
          hinted: "שאלה, לא פתרון. אפשר לבקש עוד רמז, או להמשיך.",
          pressed: "הסטודנט לחץ על ״סיימתי״.",
          quietGood: "כל השורות נכונות, אז PrivTeach שותק. ״סיימתי״ בודק את הפתרון.",
          exerciseDone: "✓ התרגיל הושלם",
          proofDone: "✓ ההוכחה הושלמה"
        },
        fix: "לתקן את שורה 2",
        replay: "הפעלה מחדש",
        badge: {
          mistake: "רמז",
          ok: "מצוין",
          idle: "עזרה"
        },
        lineNo: "שורה 2",
        yourLine: "השורה שלך",
        hintText: "מה האיבר האחרון כשפותחים את $(x - 3)^2$?",
        inChat: "שאל בצ'אט",
        clearer: "רמז ברור יותר",
        close: "סגור",
        settings: "הגדרות",
        minimize: "מזער",
        done: "סיימתי",
        recheck: "סיימתי (בדוק)",
        checking: "בודק…",
        giveHint: "תן לי רמז",
        send: "שלח",
        placeholder: "שאל שאלה על הפתרון…",
        empty: "אפשר לשאול על הפתרון שכתבת, או לבקש רמז לצעד הבא.",
        you: "אתה",
        thinking: "חושב…",
        stuck: "נתקעתי. תן לי רמז קטן לצעד הבא, בלי לפתור.",
        clearerAnswer: "אפשר לכתוב את זה כ-$(x - 3)(x - 3)$ ולהסתכל רק על שני המספרים. כמה זה $(-3)\\cdot(-3)$, ומה הסימן?",
        stuckWrong: "לפני הצעד הבא, כדאי לחזור לשורה 2. מה האיבר האחרון כשפותחים את $(x - 3)^2$?",
        stuckStart: "כדאי לפתוח קודם את הריבוע. אילו שלושה איברים מתקבלים?",
        stuckNext: "אפשר לכנס את המספרים ואז לחלק הכול בגורם המשותף. מה נשאר?",
        stuckDone: "אפשר להציב כל $x$ בחזרה בשורה 1. מתקבל $0$?",
        scripted: "התשובות בהדגמה הזו כתובות מראש. באפליקציה המורה עונה על השאלה שלך לפי מה שכתבת.",
        checked: "בדיקה הושלמה",
        good: "נראה טוב! לא מצאתי טעות.",
        notYet: "עוד לא",
        nothing: "אין עדיין פתרון לבדיקה. כתוב משהו ונסה שוב.",
        pick: "בחירת דוגמה",
        soon: "תצוגה מקדימה: בקרוב",
        examples: {
          mistake: "טעות בהתחלה",
          stuck: "תקועים בהוכחה",
          good: "הכול נכון"
        },
        questions: {
          stuck: "הוכיחו שכל ערך עצמי של מטריצה ממשית סימטרית הוא ממשי.",
          mistake: "פתרו את המשוואה $2(x - 3)^2 - 8 = 0$.",
          good: "מצאו את המטריצה ההופכית של $A = \\begin{pmatrix} 2 & 1 \\\\ 5 & 3 \\end{pmatrix}$ ובדקו את התשובה."
        },
        yes: "כן",
        no: "לא",
        needHelp: "צריך עזרה?",
        offer: "נתקעת? רוצה רמז?",
        goOn: "להמשיך את ההוכחה",
        proofHints: [
          "יש לך $Av = \\lambda v$. מה קורה אם לוקחים את הצמוד המשוחלף של שני האגפים?",
          "המטריצה $A$ ממשית וסימטרית, ולכן הצמוד המשוחלף שלה הוא $A$. אז מה זה $\\bar{v}^{T}A$?"
        ],
        stuckGood: "הכיוון שלך נכון. איזה חלק של השאלה עוד פתוח?",
        work: {
          wrong: [
            "$2(x - 3)^2 - 8 = 0$",
            "$2(x^2 - 6x - 9) - 8 = 0$",
            "$2x^2 - 12x - 26 = 0$",
            "$x^2 - 6x - 13 = 0$"
          ],
          right: [
            "$2(x - 3)^2 - 8 = 0$",
            "$2(x^2 - 6x + 9) - 8 = 0$",
            "$2x^2 - 12x + 10 = 0$",
            "$x^2 - 6x + 5 = 0$",
            "$(x - 1)(x - 5) = 0$",
            "$x = 1$ או $x = 5$"
          ],
          stuck: [
            "יהי $Av = \\lambda v$, $v \\neq 0$.",
            "אז"
          ],
          proof: [
            "יהי $Av = \\lambda v$, $v \\neq 0$.",
            "אז $\\bar{v}^{T}A = \\bar{\\lambda}\\bar{v}^{T}$",
            "$\\bar{v}^{T}Av = \\lambda \\bar{v}^{T}v = \\bar{\\lambda}\\bar{v}^{T}v$",
            "$(\\lambda - \\bar{\\lambda})\\lVert v\\rVert^2 = 0 \\;\\Rightarrow\\; \\lambda = \\bar{\\lambda}\\;\\;\\blacksquare$"
          ],
          good: [
            "$\\det A = 2\\cdot 3 - 1\\cdot 5 = 1$",
            "$A^{-1} = \\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix}$",
            "$A\\,A^{-1} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix} = I$"
          ]
        }
      }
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
      dl: "הורדה", now: "זמין עכשיו", soon: "בקרוב", prev: "הקודם", next: "הבא",
      lyx: { t: "LyX ב-Windows", d: "פאנל צד ליד מסמך ה-LyX שלך, שמכוון אותך תוך כדי כתיבה." },
      overleaf: { t: "Overleaf ו-Typst ב-Chrome", d: "תוסף אחד ל-Chrome, שעובד ישירות בתוך פרויקט ה-Overleaf או ה-Typst שלך." },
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
      chrome: { t: "PrivTeach ל-Chrome", d: "תוסף ל-Chrome שעובד ישירות בתוך פרויקט ה-Overleaf או ה-Typst שלך.", cta: "הורדה ל-Chrome",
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
      devices: [["LyX", "Windows", "lyx-windows", "lyx"], ["Overleaf", "Chrome", "overleaf-chrome", "overleaf"], ["Typst", "Chrome", "typst-chrome", "typst"], ["GoodNotes", "iPad · בקרוב", "ipad-goodnotes", "goodnotes"], ["Notability", "iPad · בקרוב", "ipad-notability", "notability"]],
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
