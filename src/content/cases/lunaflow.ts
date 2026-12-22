import type { LunaFlowStudy } from "@/content/cases/types";

const IMAGES = "/images/lunaflow";
const VIDEOS = "/videos/lunaflow";

export const LUNAFLOW: LunaFlowStudy = {
  slug: "lunaflow",
  category: "Ed Platform",
  logo: { src: `${IMAGES}/logo.svg`, alt: "", width: 56, height: 56 },
  nav: [
    { id: "overview", label: "Overview" },
    { id: "research", label: "Research" },
    { id: "testing", label: "Testing" },
    { id: "solution", label: "Solution" },
  ],
  hero: {
    image: {
      src: `${VIDEOS}/hero-luna-dashboard-poster.jpg`,
      alt: "LunaFlow dashboard on a laptop: a greeting from Luna, courses in progress, tasks for the week and the student's profile.",
      width: 1600,
      height: 1176,
      video: {
        src: `${VIDEOS}/hero-luna-dashboard.mp4`,
        poster: `${VIDEOS}/hero-luna-dashboard-poster.jpg`,
      },
    },
    caption: "LunaFlow dashboard with Luna",
  },

  overview: {
    tag: "Ed Platform · SaaS · 2026",
    title: "LunaFlow",
    paragraphs: [
      "LunaFlow is a learning platform for online courses. It brings courses, lessons, homework, team messages and the schedule into one place, and Luna, an AI planner, helps students build a realistic study plan.",
      "I led the project from research to prototype: survey, persona, user flows, information architecture, the first version, a usability test in Maze and the final interface for web and mobile.",
    ],
    facts: [
      { label: "Role", value: "Product designer / end to end" },
      { label: "Timeline", value: "February – October 2026" },
      { label: "Platforms", value: "Web / Mobile" },
      {
        label: "Team",
        value:
          "Solo, with a product stakeholder: weekly Zoom reviews and written comments, followed by iterations on the feedback",
      },
      { label: "Tools", value: "Figma / Figma Make / Maze / Claude / ChatGPT" },
    ],
  },

  summary: {
    tag: "Summary",
    title: "In short",
    paragraphs: [
      "Students keep their learning in several places at once, so their plan drifts away from their real schedule. I designed one daily plan with an AI planner, tested the first version in Maze and reworked the screens where people hesitated most.",
    ],
    mascot: {
      image: {
        src: `${IMAGES}/luna-pointing.png`,
        alt: "Luna, a girl with cat ears and headphones, points down at the summary.",
        width: 880,
        height: 884,
      },
      greeting: "Hi! I'm Luna",
      message:
        "I'm LunaFlow's AI planner. Keep scrolling, I'll show you around.",
    },
    metrics: [
      { value: "100%", caption: "task success across all tasks, 0% drop-off" },
      { value: "9/10", caption: "average ease rating for the first task" },
      {
        value: "72.7%",
        caption: "misclicks on the study-days step, fixed in the final design",
      },
      {
        value: "95 s",
        caption: "average time to start the first lesson (13–176 s)",
      },
    ],
  },

  research: {
    intro: {
      tag: "Research",
      title: "From survey to persona",
      paragraphs: [
        "I started with interviews and a survey of 63 students to understand how people plan their learning and what gets in the way. From the answers I built the main persona, “Maryna, the structured achiever”, the insights and the Must-have user stories.",
      ],
    },
    steps: [
      "Interviews and survey",
      "Persona",
      "Insights and user stories",
      "User flows and IA",
    ],
    interviews: {
      board: {
        image: {
          src: `${VIDEOS}/interview-board-poster.jpg`,
          alt: "Research board with interview goals, scripts and rows of colour-coded sticky notes with answers.",
          width: 1280,
          height: 804,
          video: {
            src: `${VIDEOS}/interview-board.mp4`,
            poster: `${VIDEOS}/interview-board-poster.jpg`,
          },
        },
        tag: "Interview board",
      },
      tag: "Interviews",
      title: "Student interviews",
      text: "I asked students how they actually learn online: what motivates them, which content formats work and where things get hard. The interviews showed different learning styles and gave me hypotheses that I then checked with the survey.",
    },
    survey: {
      tag: "Survey",
      value: "63",
      unit: "respondents",
      text: "The survey checked the interview findings on a larger sample: when people study, how they track tasks and how many courses they take at once. These answers set the MVP priorities.",
      carousel: {
        label: "Survey results",
        previousLabel: "Previous chart",
        nextLabel: "Next chart",
      },
      charts: [
        {
          question: "When do you study?",
          note: "Multiple answers allowed",
          answers: [
            {
              label: "Evenings after work or classes",
              value: 42,
              color: "coral",
            },
            { label: "Weekends", value: 38, color: "purple" },
            { label: "During the day", value: 29, color: "light" },
            {
              label: "Mornings before work or classes",
              value: 18,
              color: "orange",
            },
            { label: "No answer", value: 2, color: "muted" },
          ],
        },
        {
          question: "What is your work schedule like?",
          answers: [
            {
              label: "Flexible: I plan my own time",
              value: 26,
              color: "light",
            },
            {
              label: "Constant chaos: circumstances decide",
              value: 19,
              color: "coral",
            },
            { label: "Fixed: work or classes", value: 16, color: "yellow" },
            { label: "No answer", value: 2, color: "muted" },
          ],
        },
        {
          question: "How do you plan your learning?",
          answers: [
            {
              label: "I plan ahead and know when I’ll sit down",
              value: 34,
              color: "purple",
            },
            {
              label: "Spontaneously, when I get time",
              value: 27,
              color: "light",
            },
            { label: "No answer", value: 2, color: "muted" },
          ],
        },
        {
          question: "How many courses at once?",
          answers: [
            { label: "One at a time", value: 34, color: "blue" },
            { label: "Two", value: 22, color: "yellow" },
            { label: "Three or more", value: 5, color: "coral" },
            { label: "No answer", value: 2, color: "muted" },
          ],
        },
        {
          question: "Where do you plan your study time?",
          unit: "%",
          answers: [
            { label: "In my head", value: 46, color: "coral" },
            { label: "Notebook", value: 20, color: "purple" },
            { label: "Calendar", value: 20, color: "light" },
            { label: "Notion", value: 7, color: "blue" },
            { label: "Other", value: 7, color: "muted" },
          ],
        },
      ],
    },
    personas: {
      label: "Personas",
      hint: "Tap a photo to switch persona",
      personas: [
        {
          id: "maryna",
          label: "Persona 01",
          name: "Maryna",
          role: "Structured achiever · 27",
          photo: {
            src: `${IMAGES}/persona-maryna.jpg`,
            alt: "",
            width: 900,
            height: 1103,
          },
          context: "Marketer → UI/UX, studies in the evening after work",
          statement:
            "“I want to open the platform and know right away what to do next, without searching and chaos.”",
          lists: [
            {
              title: "Pains",
              tone: "pain",
              items: [
                "Extra clicks and confusing UX",
                "Looking for materials in chats",
                "No calendar integration",
              ],
            },
            {
              title: "Goals",
              tone: "goal",
              items: [
                "A clear course structure: modules, lessons, tasks, deadlines",
                "Several courses in one system",
              ],
            },
            {
              title: "Motivation",
              tone: "neutral",
              items: [
                "A sense of control and progress",
                "Clear indicators: % completed, time per lesson",
                "Weekly summaries",
              ],
            },
            {
              title: "Behaviour",
              tone: "accent",
              items: [
                "Progress bars, checklists, calendar",
                "Studies in the evening after work",
                "Expects a welcome flow and a clear dashboard",
              ],
            },
          ],
        },
        {
          id: "oleksandr",
          label: "Persona 02",
          name: "Oleksandr",
          role: "Efficient pragmatist · 30",
          photo: {
            src: `${IMAGES}/persona-oleksandr.jpg`,
            alt: "",
            width: 498,
            height: 610,
          },
          context:
            "Works full time, has a family, studies in the evenings or on the commute",
          statement:
            "“I don’t have much time. If a lesson is simple and works even offline, I’ll finish it.”",
          lists: [
            {
              title: "Pains",
              tone: "pain",
              items: [
                "Constant lack of time",
                "Distractions from work, family and messages",
                "Unstable internet and technical hiccups",
              ],
            },
            {
              title: "Goals",
              tone: "goal",
              items: [
                "Learn in free time without overload",
                "Practical skills he can use right away",
                "Access to lessons offline and after the course ends",
              ],
            },
            {
              title: "Motivation",
              tone: "neutral",
              items: [
                "Short, clear lessons of 20–30 minutes",
                "Listening in the background, faster playback",
                "A simple interface that works on a weak connection",
              ],
            },
            {
              title: "Behaviour",
              tone: "accent",
              items: [
                "Studies in the evening or on the commute",
                "Uses PDF summaries as the main material",
                "Watches lessons at 1.5–2x",
                "Often pauses a course and comes back later",
              ],
            },
          ],
        },
        {
          id: "sofia",
          label: "Persona 03",
          name: "Sofia",
          role: "Gets lost along the way · 27",
          photo: {
            src: `${IMAGES}/persona-sofia.jpg`,
            alt: "",
            width: 499,
            height: 612,
          },
          context: "Marketer, growing her digital skills alongside work",
          statement:
            "“Learning has to be structured and practical. That’s the only way I feel I’m growing.”",
          lists: [
            {
              title: "Pains",
              tone: "pain",
              items: [
                "Dry content without practice or examples",
                "No mentor feedback, so her confidence drops",
                "Materials and chats scattered across different tools",
              ],
            },
            {
              title: "Goals",
              tone: "goal",
              items: [
                "Learn at her own pace, but with structure and deadlines",
                "Quality feedback to feel sure of her knowledge",
                "A clear progress bar to see her results",
              ],
            },
            {
              title: "Motivation",
              tone: "neutral",
              items: [
                "The course price: she doesn’t want to lose the investment",
                "Practical examples that work in real life",
                "Deadlines and group tasks",
              ],
            },
            {
              title: "Behaviour",
              tone: "accent",
              items: [
                "Watches recorded lectures when it suits her",
                "Does homework right after a lesson to keep the context",
                "Uses reminders and a calendar for live sessions",
                "Keeps notes and materials in one place",
              ],
            },
          ],
        },
        {
          id: "serhii",
          label: "Persona 04",
          name: "Serhii",
          role: "Career-driven · 29",
          photo: {
            src: `${IMAGES}/persona-serhii.jpg`,
            alt: "",
            width: 499,
            height: 612,
          },
          context: "Junior designer who wants to reach middle level fast",
          statement:
            "“Learning isn’t enough for me. I want a result I can show an employer.”",
          lists: [
            {
              title: "Pains",
              tone: "pain",
              items: [
                "Courses without certificates or cases don’t feel like progress",
                "Material without current examples feels dead",
              ],
            },
            {
              title: "Goals",
              tone: "goal",
              items: [
                "Practical skills he can show an employer",
                "Certificates for LinkedIn and his portfolio",
                "Real-world examples of the skills",
              ],
            },
            {
              title: "Motivation",
              tone: "neutral",
              items: [
                "Certificates and formal proof",
                "Practical results: projects and cases",
                "Applying knowledge at work right away",
              ],
            },
            {
              title: "Behaviour",
              tone: "accent",
              items: [
                "Chooses courses with certificates and real projects",
                "Keeps LinkedIn updated and shares achievements",
                "Values short PDF summaries as proof",
              ],
            },
          ],
        },
      ],
    },
    userStories: {
      tag: "MVP priorities",
      title: "User stories",
      text: "After interviews with the stakeholder and students, I wrote user stories and sorted them by epic and priority: Must, Should and Nice to have. That showed what the MVP can't work without and what can wait.",
      stories: {
        label: "6 of 80+ stories",
        items: [
          {
            tag: "Start",
            text: "As a student, I want a clear “Continue” or “Start course” button, so I always know what to do next.",
          },
          {
            tag: "Materials",
            text: "As a student, I want simple, structured access to all lectures, files and tasks, so I don’t waste time searching.",
          },
          {
            tag: "Calendar",
            text: "As a student, I want lessons and homework added to my calendar automatically, so I see my schedule day by day.",
          },
          {
            tag: "Deadlines",
            text: "As a student, I want a calendar and a task list with deadlines, so I can plan my time.",
          },
          {
            tag: "Progress",
            text: "As a student, I want to see progress for each course and overall, so I feel in control.",
          },
          {
            tag: "AI coach",
            text: "As a learner, I want an AI coach that sees my workload and progress and suggests next steps.",
          },
        ],
      },
      board: {
        image: {
          src: `${IMAGES}/user-stories-board.jpg`,
          alt: "User stories on yellow sticky notes, grouped by topic: the groups in view include course content and AI as a coach.",
          width: 944,
          height: 945,
        },
        tag: "User stories by priority",
      },
    },
  },

  insights: {
    tag: "Insights",
    title: "What I learned",
    stats: [
      {
        value: "63",
        text: "people answered the survey. Interviews added the context behind the numbers.",
        source: "Survey + interviews",
      },
      {
        value: "46%",
        lead: "Plan their study time in their heads.",
        text: "The problem isn't the content, it's the scattering.",
        source: "Survey · planning tools",
      },
      {
        value: "4",
        lead: "Places where learning lives:",
        text: "the platform, a calendar, notes, messengers. A plan that can't see the schedule doesn't get done.",
        source: "Interviews",
      },
      {
        value: "67%",
        lead: "They study in the evening.",
        text: "This is learning by a tired person.",
        source: "Survey · 42 of 63",
      },
    ],
    decisions: {
      tag: "What I decided",
      items: [
        {
          icon: "list",
          label: "Decision 01",
          title: "One daily plan instead of five apps",
          text: "Answers the 46% and the 4 places.",
        },
        {
          icon: "calendar-check",
          label: "Decision 02",
          title: "The planner syncs with your calendar",
          text: "A plan that can’t see the schedule doesn’t get done.",
        },
        {
          icon: "heart",
          label: "Decision 03",
          title: "Luna supports, she doesn’t police",
          text: "67% study in the evening, tired.",
        },
      ],
    },
  },

  firstVersion: {
    intro: {
      tag: "First version",
      title: "First version and five tasks for Maze",
      paragraphs: [
        "I built the first wireframes in Figma Make: it turns an idea into a clickable mock-up quickly, so the logic of the flow can be checked before any visual design.",
        "I tested the first version of the dashboard and course page in Maze with five tasks.",
      ],
      note: "Before the rebrand the product was called LunaHub, so the V1 screens still show the old name.",
    },
    wireframes: {
      image: {
        src: `${VIDEOS}/wireframes-figma-make-poster.jpg`,
        alt: "First wireframes of the AI planner: connecting a calendar and analysing the schedule, with a black cat as the assistant.",
        width: 1600,
        height: 900,
        video: {
          src: `${VIDEOS}/wireframes-figma-make.mp4`,
          poster: `${VIDEOS}/wireframes-figma-make-poster.jpg`,
        },
      },
      tag: "Wireframes · Figma Make",
    },
    tag: "Wireframes · Figma Make",
    title: "Flow first, style later",
    text: "A clickable Figma Make mock-up: dashboard, course page and AI planner without visual style yet. The goal was to test the logic itself: where the student starts, where she goes next and what gets in her way.",
    tasks: [
      "Start the first lesson",
      "Submit homework",
      "Let the AI planner analyse your schedule (Google)",
      "Connect a calendar",
      "Add a task",
    ],
  },

  testing: {
    intro: {
      tag: "Usability test",
      title: "Where the interface makes people hesitate",
      paragraphs: [
        "I tested the First version prototype in Maze with five tasks. The table shows the four core scenarios: starting the first lesson, submitting homework, setting up a study schedule and connecting Google Calendar.",
        "Besides task success, I looked at heatmaps, time on screen and misclicks: they show where the interface makes people hesitate, even when the task gets done in the end. The table averages each whole task; the cards below show the single screen where people hesitated most.",
      ],
    },
    results: {
      caption: "Usability test results by task",
      columns: {
        task: "Task",
        success: "Success",
        time: "Avg. time",
        misclicks: "Misclicks per task",
        observation: "What I saw",
      },
      rows: [
        {
          task: "Start the first lesson of the course",
          success: "100%",
          time: "95 s",
          misclicks: "22.2%",
          observation:
            "87 s on the dashboard, two different paths to the course",
        },
        {
          task: "Submit your homework",
          success: "100%",
          time: "17.5 s",
          misclicks: "55.6%",
          observation:
            "The homework form sits below the video, you have to scroll to it",
        },
        {
          task: "Tell us when it's convenient for you to study",
          success: "100%",
          time: "33.4 s",
          misclicks: "51.4%",
          observation: "An extra option distracts from “Next”",
        },
        {
          task: "Connect Google Calendar",
          success: "100%",
          time: "25.3 s",
          misclicks: "0%",
          observation: "3 of 4 went through the sidebar, not the banner",
        },
      ],
    },
    heatmaps: [
      {
        image: {
          src: `${IMAGES}/heatmap-first-lesson.jpg`,
          alt: "Heatmap of the first dashboard: clicks are spread over the sidebar, the schedule and the course list.",
          width: 948,
          height: 810,
        },
        tag: "Heatmap · task 1: start the first lesson",
      },
      {
        image: {
          src: `${IMAGES}/heatmap-study-days.jpg`,
          alt: "Heatmap of the study-days step: most clicks land on the extra “study more” option instead of the Next button.",
          width: 948,
          height: 810,
        },
        tag: "Heatmap · task 3: choosing study days",
      },
    ],
    findings: [
      {
        tone: "lilac",
        layout: "wide",
        tag: "72.7% misclicks on this step",
        title: "An extra option stole the main step",
        text: "Participants kept tapping “study more” days after the task was done. Now those days stay inactive until the switch is on.",
        art: [
          {
            image: {
              src: `${IMAGES}/snippet-study-days.png`,
              alt: "New study-days step: five days selected, the intensive days are greyed out while their switch is off.",
              width: 678,
              height: 636,
            },
            className: "top-12.25 left-1.75 w-56.5 rounded-2xl shadow-snippet",
          },
          {
            image: {
              src: `${IMAGES}/luna-tablet.png`,
              alt: "Luna thinking, with a tablet in her hand.",
              width: 420,
              height: 996,
            },
            className: "top-30 left-52.75 w-26.25",
          },
        ],
        sparks: ["top-7.5 -left-5 text-xl", "top-10 left-70 text-sm"],
      },
      {
        tone: "peach",
        layout: "small",
        tag: "50% misclicks on this screen",
        title: "Two roads to one lesson",
        text: "Half went through “My courses”, half through the sidebar. A “Continue learning” card now leads straight to the next lesson.",
        art: [
          {
            image: {
              src: `${IMAGES}/snippet-course-progress.png`,
              alt: "Course progress card with two courses.",
              width: 582,
              height: 382,
            },
            className: "top-3 left-7 w-48.5 rounded-xl",
          },
          {
            image: {
              src: `${IMAGES}/snippet-my-courses.png`,
              alt: "My Courses page with the item selected in the menu.",
              width: 714,
              height: 268,
            },
            className: "top-20.75 left-14.75 w-59.5 rounded-xl shadow-overlay",
          },
        ],
        hasCornerSpark: true,
      },
      {
        tone: "mint",
        layout: "small",
        tag: "55.6% misclicks on this screen",
        title: "Homework hid below the fold",
        text: "The form sat under the video. Now it sits right under the lesson, with the deadline always in view.",
        art: [
          {
            image: {
              src: `${IMAGES}/snippet-homework.png`,
              alt: "Homework card: awaiting the mentor's review, with the deadline and the time left.",
              width: 993,
              height: 398,
            },
            className: "top-3.5 -left-2.5 w-82.75",
          },
        ],
        sparks: ["top-39 left-18.75 text-lg"],
      },
      {
        tone: "butter",
        layout: "tall",
        tag: "1 of 4 used the banner",
        title: "Banners get ignored",
        text: "3 of 4 connected their calendar through the sidebar, not the banner. The banner now appears only until a calendar is connected.",
        hasHorizon: true,
        art: [
          {
            image: {
              src: `${IMAGES}/snippet-navigation.png`,
              alt: "Menu with the AI Planner item selected.",
              width: 867,
              height: 132,
            },
            className: "top-7 left-3.5 w-72.25 rounded-pill shadow-snippet",
          },
          {
            image: {
              src: `${IMAGES}/snippet-luna-banner.png`,
              alt: "Banner: Luna introduces herself as a personal AI planner.",
              width: 870,
              height: 276,
            },
            className: "top-21.25 left-3.5 w-72.5",
          },
          {
            image: {
              src: `${IMAGES}/luna-laptop.png`,
              alt: "Luna standing with a laptop under her arm.",
              width: 620,
              height: 1190,
            },
            className: "-bottom-2 left-17.5 w-43",
          },
        ],
        sparks: ["top-2.5 left-67.5 text-lg", "top-65 left-10 text-sm"],
      },
    ],
    takeaways: {
      tag: "What I took away",
      items: [
        {
          title: "The flow works; the friction is in the details.",
          text: "Every scenario was completed, so the architecture is right; the problems are in the hierarchy of specific screens.",
        },
        {
          title: "Words ≠ behaviour.",
          text: "4 of 4 said that setting up a schedule without a calendar was clear, but one wrote in an open answer that it was confusing at first. Behavioural data weighs more.",
        },
        {
          title: "Next iteration.",
          text: "Fix the 3 screens with 50% misclicks or more and repeat the test with 8–10 participants.",
        },
      ],
    },
  },

  solution: {
    intro: {
      tag: "Solutions",
      title: "What changed after the test",
      paragraphs: [
        "There was no second round of testing, so the result here is the set of decisions I made from the first test's data and carried into the final design.",
      ],
    },
    labels: { before: "Before", after: "After" },
    changes: [
      {
        topic: "Entering a course",
        before: {
          image: {
            src: `${IMAGES}/change-course-before.jpg`,
            alt: "First version: a day calendar with one lesson card in a time slot, outlined in red.",
            width: 625,
            height: 555,
          },
          title: "No clear way into a lesson",
          text: "Lessons lived in a day calendar, and the way in was a card in a time slot.",
        },
        after: {
          image: {
            src: `${IMAGES}/change-course-after.jpg`,
            alt: "Final design: Continue Viewing lessons and My tasks with a Start lesson button, both outlined.",
            width: 625,
            height: 555,
          },
          title: "Continue where you stopped",
          text: "“Continue viewing” and “My tasks” come with Start lesson and Continue buttons.",
        },
      },
      {
        topic: "Homework",
        before: {
          image: {
            src: `${IMAGES}/change-homework-before.jpg`,
            alt: "First version: a lesson page with the homework form at the very bottom, outlined in red.",
            width: 625,
            height: 555,
          },
          title: "Homework below the fold",
          text: "The first screen showed the video and materials. The form sat at the very bottom.",
        },
        after: {
          image: {
            src: `${IMAGES}/change-homework-after.jpg`,
            alt: "Final design: Luna's “Submit your homework” card with the deadline at the top of the lesson, outlined.",
            width: 625,
            height: 555,
          },
          title: "The deadline comes first",
          text: "Luna’s card shows the homework deadline right away, and the form moved up.",
        },
      },
      {
        topic: "AI planner",
        before: {
          image: {
            src: `${IMAGES}/change-planner-before.jpg`,
            alt: "First version: the intensive-days option between the main choice and the Next button, outlined in red.",
            width: 625,
            height: 555,
          },
          title: "An extra option took the clicks",
          text: "Intensive days sat under the main choice and pulled attention away from Next.",
        },
        after: {
          image: {
            src: `${IMAGES}/change-planner-after.jpg`,
            alt: "Final design: intensive days greyed out under a switch, with a plan summary below, outlined.",
            width: 625,
            height: 555,
          },
          title: "Optional stays optional",
          text: "Intensive days unlock with the switch, and a live plan summary sits above Next.",
        },
      },
      {
        topic: "Google Calendar",
        before: {
          image: {
            src: `${IMAGES}/change-calendar-before.jpg`,
            alt: "First version: the planner item in the side menu and the dashboard banner, both outlined in red.",
            width: 625,
            height: 555,
          },
          title: "Planner hidden in the side menu",
          text: "A dashboard banner was the main way in, and testers looked past it.",
        },
        after: {
          image: {
            src: `${IMAGES}/change-calendar-after.jpg`,
            alt: "Final design: AI Planner in the top navigation and buttons to connect Google or Apple Calendar, both outlined.",
            width: 625,
            height: 555,
          },
          title: "Planner in the top navigation",
          text: "Luna offers Google or Apple Calendar, or starting without one.",
        },
      },
    ],
  },

  interface: {
    intro: {
      tag: "Interface",
      title: "Everything around the daily plan",
      paragraphs: [
        "The final interface is built around the daily plan: the dashboard shows what to study today, and the AI planner spreads lessons and homework across the week.",
        "Separate screens cover the lesson, the course programme, homework review, onboarding and plan optimisation.",
      ],
    },
    screens: [
      {
        image: {
          src: `${IMAGES}/screen-dashboard.jpg`,
          alt: "Dashboard with a greeting from Luna, lessons to continue, tasks for the week and course progress.",
          width: 1365,
          height: 1020,
        },
        tag: "Dashboard",
        title: "Start where you left off",
        text: "The calendar of lesson cards gave way to “Continue viewing” and “My tasks” with explicit buttons: Start lesson, Continue, Resubmit. Answers finding 01: half of the participants took the long way into a course.",
      },
      {
        image: {
          src: `${IMAGES}/screen-planner.jpg`,
          alt: "AI planner: a month calendar with lessons and events, progress to the goal and unplanned tasks.",
          width: 1365,
          height: 1020,
        },
        tag: "AI planner",
        title: "One plan, synced with your calendar",
        text: "The month view brings lessons, homework and Google Calendar events together. Luna offers to schedule unplanned tasks in one click, and the progress card shows whether you are behind.",
      },
      {
        image: {
          src: `${IMAGES}/screen-lesson.jpg`,
          alt: "Lesson page with the video, its description, the lesson plan and a homework card with the deadline.",
          width: 1365,
          height: 1020,
        },
        tag: "Lesson",
        title: "Homework right under the lesson",
        text: "The homework block moved up under the description, and Luna’s card keeps the deadline and time left in view. Answers finding 02: 55.6% misclicks while looking for the form.",
      },
      {
        image: {
          src: `${IMAGES}/screen-onboarding.jpg`,
          alt: "Onboarding step “Which days do you study?” with the intensive days switched off and a plan summary above Next.",
          width: 1365,
          height: 1020,
        },
        tag: "Onboarding",
        title: "Extra options stay secondary",
        text: "Intensive days stay available but inactive until the switch is on, and a live plan summary sits above Next. Answers finding 03: 72.7% misclicks on this step.",
      },
    ],
  },

  showcase: {
    image: {
      src: `${IMAGES}/planner-laptop.jpg`,
      alt: "Two hands hold a laptop with the calendar connection screen of the AI planner. Luna stands on one of the palms.",
      width: 2268,
      height: 1276,
      video: {
        src: `${VIDEOS}/ai-planner-calendar.mp4`,
        poster: `${VIDEOS}/ai-planner-calendar-poster.jpg`,
        screen: {
          x: 26.72,
          y: 17.51,
          width: 46.38,
          height: 53.93,
          radius: "1.6% 1.6% 0 0 / 2.5% 2.5% 0 0",
          crop: { x: 0.47, y: 3.08, width: 98.77, height: 94.09 },
        },
      },
    },
    caption: "AI planner: connect a calendar",
  },

  character: {
    tag: "LunaFlow character",
    greeting: "Meet",
    name: "Luna",
    lead: "Not decorative stickers: each state is a support scenario for a specific trigger. Luna changes along with the student.",
    story:
        "Students study in the evening and at night, when people are most tired, and a cat sees best in the dark. That is where Luna comes from: the course’s night guide, also in a hoodie, with coffee and a laptop. Not a perfect mentor from above, but someone right next to you.",
    colors: [
      { value: "#765FEF", isDark: true },
      { value: "#E1CCFF", isDark: false },
      { value: "#202124", isDark: true },
    ],
    triggers: ["Login time", "Progress", "Deadline", "Break"],
    triggersLabel: "What makes Luna appear",
    triggerPrefix: "Trigger:",
    whenLabel: "When Luna appears",
    carousel: {
      label: "Luna's states",
      previousLabel: "Previous state",
      nextLabel: "Next state",
    },
    states: [
      {
        id: "morning",
        tone: "butter",
        title: "Morning",
        subtitle: "shares the plan for the day",
        trigger: "Login time",
        when: "When the student opens the app in the morning",
        image: {
          src: `${IMAGES}/luna-state-morning.png`,
          alt: "Luna in headphones writes on a tablet.",
          width: 342,
          height: 900,
        },
      },
      {
        id: "evening",
        tone: "lilac",
        title: "Evening after work",
        subtitle: "supports instead of pushing",
        trigger: "Login time",
        when: "When the student opens the app after a working day",
        image: {
          src: `${IMAGES}/luna-state-evening.png`,
          alt: "Luna wrapped in a checked blanket with a mug in her hands.",
          width: 416,
          height: 900,
        },
      },
      {
        id: "lesson",
        tone: "sky",
        title: "Long lesson",
        subtitle: "reminds you to take a break",
        trigger: "Break",
        when: "When the student has been in one lesson for a long time",
        image: {
          src: `${IMAGES}/luna-state-lesson.png`,
          alt: "Luna checks the watch on her wrist.",
          width: 456,
          height: 900,
        },
      },
      {
        id: "deadline",
        tone: "peach",
        title: "Before a deadline",
        subtitle: "breaks the task into steps",
        trigger: "Deadline",
        when: "When the homework deadline is getting close",
        image: {
          src: `${IMAGES}/luna-state-deadline.png`,
          alt: "Luna thinks, looking up from her tablet.",
          width: 379,
          height: 900,
        },
      },
      {
        id: "streak",
        tone: "mint",
        title: "Streak completed",
        subtitle: "celebrates with the student",
        trigger: "Progress",
        when: "When the student completes a streak of study days",
        image: {
          src: `${IMAGES}/luna-state-streak.png`,
          alt: "Luna stands relaxed with a tablet under her arm.",
          width: 469,
          height: 900,
        },
      },
    ],
  },

  scene: {
    image: {
      src: `${IMAGES}/evening-study.jpg`,
      alt: "Late evening in an office: Luna hugs a student who is working on a laptop.",
      width: 1452,
      height: 909,
    },
    caption: "Evening study, Luna beside you",
  },

  designSystem: {
    intro: {
      tag: "Design system",
      title: "Built once, works everywhere",
      paragraphs: [
        "Colour tokens, typography, radii and buttons live in one system: one set for the web and a separate mobile set in Apple's Liquid Glass style, visually consistent with each other.",
        "I moved the tested flow into a token-based design system: colours, typography, spacing and radii are Figma variables, with no hard-coded values. Every component takes its values from the tokens, so one change updates the whole product. I built the system together with the AI assistant Claude.",
      ],
    },
    typeface: {
      eyebrow: "LunaFlow · design system",
      title: "TYPOGRAPHY &",
      titleAccent: "COLOURS",
      name: "SF Pro",
      weightsTitle: "Weight",
      weights: [
        { label: "Bold", value: 700 },
        { label: "Semibold", value: 600 },
        { label: "Medium", value: 500 },
        { label: "Regular", value: 400 },
      ],
      glyphs: [
        "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
        "abcdefghijklmnopqrstuvwxyz",
        "АБВГҐДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЬЮЯ",
        "1234567890.,:;?! / ABCabc123…",
      ],
      description:
        "SF Pro is Apple's system typeface with clear shapes and open letterforms. It stays readable even at small interface sizes and fully supports Cyrillic.",
      specimen: "Aa",
    },
    swatches: [
      { name: "ink/800", value: "#202124", isDark: true },
      { name: "neutral/950", value: "#171717", isDark: true },
      { name: "violet/200 · Luna", value: "#E1CCFF", isDark: false },
      { name: "neutral/25", value: "#F8F8F8", isDark: false },
      { name: "violet/500 · Brand", value: "#765FEF", isDark: true },
    ],
    library: {
      image: {
        src: `${VIDEOS}/library-tokens-components-poster.jpg`,
        alt: "The LunaFlow library in Figma: boards with foundations, components, icons and the mobile UI kit.",
        width: 1280,
        height: 804,
        video: {
          src: `${VIDEOS}/library-tokens-components.mp4`,
          poster: `${VIDEOS}/library-tokens-components-poster.jpg`,
        },
      },
      caption: "Library: tokens and components",
      tag: "Library",
      title: "From tokens to components",
      text: "Variables come first, then components that use them: buttons, fields, cards, the calendar and Luna's states. The library has 80 component sets with their own properties and states, and the variables include light and dark themes and UA/EN text.",
    },
  },

  mobile: {
    intro: {
      tag: "Mobile",
      title: "Key flows in your pocket",
      paragraphs: [
        "The key flows are adapted for mobile. Here: the weekly planner and the moment Luna confirms the updated plan.",
      ],
    },
    tall: {
      src: `${IMAGES}/mobile-lesson.jpg`,
      alt: "Phone with a lesson page: homework deadline, video and description.",
      width: 966,
      height: 1302,
    },
    wide: {
      src: `${VIDEOS}/tile-accent-poster.jpg`,
      alt: "Phone seen from the side: Luna says “All planned! Now let's take it one day at a time.”",
      width: 1600,
      height: 1190,
      video: {
        src: `${VIDEOS}/tile-accent.mp4`,
        poster: `${VIDEOS}/tile-accent-poster.jpg`,
      },
    },
    small: [
      {
        image: {
          src: `${IMAGES}/mobile-week.jpg`,
          alt: "Weekly planner on a phone: Luna offers to schedule unplanned tasks in one click.",
          width: 699,
          height: 945,
        },
        tag: "Mobile planner: week",
      },
      {
        image: {
          src: `${IMAGES}/mobile-course.jpg`,
          alt: "Hand holding a phone with the list of lessons in a course.",
          width: 699,
          height: 951,
        },
        tag: "Plan updated: Luna confirms",
      },
    ],
  },

  tools: {
    tag: "Tools",
    title: "What I used",
    logos: [
      {
        src: `${IMAGES}/tool-claude.svg`,
        alt: "Claude",
        width: 92,
        height: 20,
      },
      {
        src: `${IMAGES}/tool-maze.svg`,
        alt: "Maze",
        width: 110,
        height: 16,
      },
      {
        src: `${IMAGES}/tool-github.svg`,
        alt: "GitHub",
        width: 114,
        height: 33,
      },
      {
        src: `${IMAGES}/tool-figma.svg`,
        alt: "Figma",
        width: 110,
        height: 41,
      },
      {
        src: `${IMAGES}/tool-chatgpt.svg`,
        alt: "ChatGPT",
        width: 127,
        height: 29,
      },
      {
        src: `${IMAGES}/tool-vercel.svg`,
        alt: "Vercel",
        width: 103,
        height: 21,
      },
    ],
  },

  otherProjects: {
    tag: "Other projects",
    title: "See more",
    slugs: ["courtspace", "the-coat", "sono", "estateon"],
  },
};
