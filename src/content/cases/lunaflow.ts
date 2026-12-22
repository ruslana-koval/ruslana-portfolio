import type { CaseStudy } from "@/content/cases/types";

const IMAGES = "/images/lunaflow";

export const LUNAFLOW: CaseStudy = {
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
      src: `${IMAGES}/hero.jpg`,
      alt: "LunaFlow dashboard on a laptop: a greeting from Luna, courses in progress, tasks for the week and the student's profile.",
      width: 2288,
      height: 1520,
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
          src: `${IMAGES}/interview-board.jpg`,
          alt: "Research board with interview goals, scripts and rows of colour-coded sticky notes with answers.",
          width: 1200,
          height: 1202,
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
        src: `${IMAGES}/wireframes.jpg`,
        alt: "First wireframes of the AI planner: connecting a calendar and analysing the schedule, with a black cat as the assistant.",
        width: 1105,
        height: 1080,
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
};
