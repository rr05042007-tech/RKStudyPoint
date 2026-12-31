import React, { useState } from 'react';
import {
  BookOpenCheck,
  Sparkles,
  HelpCircle,
  ChevronDown,
  CheckCircle2,
  Landmark,
  Clock,
  Lightbulb,
  Layers,
} from 'lucide-react';

const STUDY_GUIDES = [
  {
    badge: 'Class 8th & 9th Foundation',
    title: 'Concept Clarity & NCERT Foundation Building',
    points: [
      'Maintain a separate quick-revision notebook for key formulas, definitions, and diagrams from every chapter.',
      'Practice solving NCERT in-text and back-exercise questions independently before checking solutions.',
      'Use RKStudypoint chapter summaries for structured weekly revision before school unit tests.',
    ],
  },
  {
    badge: 'Class 10th Board Preparation',
    title: 'High-Scoring Board Exam Strategy',
    points: [
      'Practice Science derivations, chemical equations, and Mathematics proofs step-by-step in writing.',
      'Solve at least the last 5 years of Previous-Year Question Papers (PYQs) under timed exam conditions.',
      'Highlight core keywords and headings in both English and Hindi medium answers to maximize marks.',
    ],
  },
  {
    badge: 'Class 11th & 12th Streams',
    title: 'Science, Commerce & Arts Deep Revision',
    points: [
      'Dedicate at least one hour daily to numerical problem-solving in Physics, Chemistry, and Accountancy.',
      'Review companion handmade PDF notes immediately after watching topic-wise video lectures.',
      'Follow official board marking schemes by structuring long-form answers with clear bullet points.',
    ],
  },
];

const BOARD_GUIDES = [
  {
    board: 'CBSE & NCERT Curriculum',
    tag: 'National Board',
    summary:
      'Focuses on competency-based questions, case-study passages, and NCERT exemplar problems. Reading every line of NCERT textbooks alongside concise formula sheets is essential for 90%+ scores.',
  },
  {
    board: 'RBSE (Rajasthan Board)',
    tag: 'State Board • Hindi & English',
    summary:
      'Follows NCERT-aligned textbooks with direct theory and numerical questions from chapter exercises. Solving the last 5 years of RBSE Ajmer board papers gives a clear pattern of repeated questions.',
  },
  {
    board: 'UP, Bihar, MP & State Boards',
    tag: 'State Boards',
    summary:
      'Emphasizes thorough written answers, neat labeled diagrams, and strong command over regional-language or English terminology. Chapter-wise handmade notes help condense lengthy textbooks into fast revision sheets.',
  },
  {
    board: 'CISCE (ICSE & ISC) & NIOS',
    tag: 'National & Open Boards',
    summary:
      'Requires analytical depth in English Literature, Science practical concepts, and structured step-marking in Mathematics and Commerce. Topic-wise video lectures paired with PDF summaries speed up revision.',
  },
];

const SUBJECT_TIPS = [
  {
    subject: 'Mathematics & Applied Maths',
    tip: 'Write down all theorems, trigonometric identities, and calculus formulas on a single sheet per chapter. Solve 15 mixed problems daily without looking at the solution.',
  },
  {
    subject: 'Physics & Chemistry',
    tip: 'Separate derivations, named organic reactions, and SI units into quick-reference tables. Always draw neat, pencil-labeled ray and circuit diagrams.',
  },
  {
    subject: 'Biology & Science',
    tip: 'Memorize NCERT flowcharts, biological cycles, and labeled diagrams—nearly 30–40% of board questions test diagram interpretation and exact NCERT keywords.',
  },
  {
    subject: 'Accountancy, Economics & Business',
    tip: 'Practice balance-sheet adjustments and journal formats with proper narration. In Economics and Business Studies, present answers with clear headings and diagrams.',
  },
  {
    subject: 'History, Political Science & Geography',
    tip: 'Create timeline charts for historical events, memorize key Constitutional Articles, and practice map-pointing questions from previous board papers.',
  },
  {
    subject: 'English & Hindi Literature',
    tip: 'Note chapter themes, character sketches, and poetic devices in bullet points. Practice unseen comprehension and formal letter formats within strict time limits.',
  },
];

const EXAM_TIMELINE = [
  {
    phase: '3 Months Before Exams',
    title: 'Complete First Reading & Short Notes',
    detail:
      'Finish all syllabus chapters, watch video lectures for difficult topics, and organize chapter-wise PDF notes.',
  },
  {
    phase: '1–2 Months Before Exams',
    title: 'Solve Previous-Year Papers (PYQs)',
    detail:
      'Attempt full-length 3-hour board question papers from 2022–2026 to identify weak chapters and improve writing speed.',
  },
  {
    phase: 'Final 15 Days',
    title: 'Rapid Formula & Keyword Revision',
    detail:
      'Avoid starting brand-new topics. Revise highlighted handmade notes, diagrams, and high-weightage chapters twice.',
  },
];

const FAQS = [
  {
    q: 'Are all Class 8 to 12 study notes and papers on RKStudypoint completely free?',
    a: 'Yes. RKStudypoint is an open-access educational portal where students from CBSE, RBSE, ICSE, and all Indian state boards can read chapter notes, previous-year question papers, and video lectures for free.',
  },
  {
    q: 'Can students or teachers contribute their own handmade notes to RKStudypoint?',
    a: 'Yes! Click the "Upload Handmade Notes" button in the top navigation bar to upload a PDF file directly from your device or share a curated YouTube video lecture link to help fellow students.',
  },
  {
    q: 'Which education boards and study mediums are supported on this portal?',
    a: 'RKStudypoint supports CBSE, CISCE (ICSE/ISC), NIOS, Rajasthan Board (RBSE), UP Board, Bihar Board, MP Board, Maharashtra Board, and all other Indian state boards in both English and Hindi mediums.',
  },
  {
    q: 'How can I find year-wise Previous-Year Question Papers (PYQs) for board exams?',
    a: 'Select your Class and Board in the filter bar, then switch to the "Previous-Year Papers (PYQs)" tab. You can filter papers by exam year and read them directly inside the built-in browser viewer.',
  },
  {
    q: 'How do I filter subjects for Class 11th and 12th Science, Commerce, or Arts?',
    a: 'When you click "11th" or "12th" in the Class filter, a Stream bar automatically appears with Science, Commerce, and Arts options—narrowing down the Subject dropdown to your exact stream.',
  },
  {
    q: 'Can I watch video lectures and read chapter notes together?',
    a: 'Yes. Switch to the "Video Lectures" tab to play topic-wise video lessons inside the portal, and whenever a PDF note is linked to that lecture, a companion PDF banner appears right below the video player.',
  },
  {
    q: 'What should I do if I notice an incorrect or duplicate PDF uploaded on the site?',
    a: 'You can report any content issue directly to our team using the developer email and phone details listed in the footer at the bottom of the page, and we will review and remove it promptly.',
  },
];

export default function StudyGuidesSection() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="mt-14 pt-10 border-t border-slate-200 dark:border-slate-800 space-y-12">
      {/* 1. Section Intro */}
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-800/60 px-3 py-1 rounded-full mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Smart Study Guides & Exam Resources</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
          Strengthen Your School & Board Exam Preparation with RKStudypoint
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
          RKStudypoint is built with a clear mission: to give every student from Class 8th to 12th—across every Indian state board and medium—instant access to structured handmade notes, previous-year board question papers, and concept-focused video lectures in one unified library.
        </p>
      </div>

      {/* 2. Class-Wise Preparation Roadmaps */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {STUDY_GUIDES.map((guide) => (
          <div
            key={guide.title}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-2xs flex flex-col justify-between transition-colors"
          >
            <div>
              <span className="inline-block text-[11px] font-bold bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 px-2.5 py-0.5 rounded-md mb-2.5">
                {guide.badge}
              </span>
              <h3 className="font-bold text-slate-900 dark:text-white text-base mb-3 flex items-center gap-2">
                <BookOpenCheck className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                <span>{guide.title}</span>
              </h3>
              <ul className="space-y-2">
                {guide.points.map((pt, idx) => (
                  <li
                    key={idx}
                    className="text-xs text-slate-600 dark:text-slate-400 flex items-start gap-2 leading-relaxed"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* 3. Board-Wise Exam Pattern & Syllabus Overview */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Landmark className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <h3 className="font-extrabold text-slate-900 dark:text-white text-base sm:text-lg">
            Board-Wise Study & Exam Pattern Overview
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {BOARD_GUIDES.map((item) => (
            <div
              key={item.board}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-2 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                  {item.board}
                </h4>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0">
                  {item.tag}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Subject-Wise Revision Tips */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-amber-500" />
          <h3 className="font-extrabold text-slate-900 dark:text-white text-base sm:text-lg">
            Subject-Wise Quick Revision Tips (Classes 8th–12th)
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SUBJECT_TIPS.map((item) => (
            <div
              key={item.subject}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-1.5 transition-colors"
            >
              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-sm">
                <Layers className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                <span>{item.subject}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {item.tip}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 5. 3-Step Board Exam Countdown Plan */}
      <div className="bg-indigo-50/70 dark:bg-indigo-950/30 rounded-2xl border border-indigo-100 dark:border-indigo-900/50 p-5 sm:p-7 space-y-4">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <h3 className="font-extrabold text-slate-900 dark:text-white text-base sm:text-lg">
            3-Phase Board Exam Revision Timeline
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {EXAM_TIMELINE.map((step, index) => (
            <div
              key={step.phase}
              className="bg-white dark:bg-slate-900 rounded-xl border border-indigo-100 dark:border-slate-800 p-4 space-y-1.5"
            >
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Phase 0{index + 1} • {step.phase}
              </span>
              <h4 className="font-bold text-slate-900 dark:text-white text-sm">{step.title}</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 6. Student FAQs Accordion */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-7 transition-colors">
        <div className="flex items-center gap-2 mb-4">
          <HelpCircle className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <h3 className="font-extrabold text-slate-900 dark:text-white text-base sm:text-lg">
            Frequently Asked Questions (FAQs)
          </h3>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="py-3.5 first:pt-0 last:pb-0">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-3 text-left font-bold text-xs sm:text-sm text-slate-900 dark:text-slate-100 hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 text-indigo-600 dark:text-indigo-400' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
