import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Code2,
  ShieldAlert,
  FileCheck2,
  X,
} from 'lucide-react';

// Update both team members' details and photo paths below
const CREATORS = [
  {
    name: 'Rohit Kumar (RK)',
    role: 'Founder & Full-Stack Developer',
    photo: '/team/rohit.jpg',
    initials: 'RK',
    email: 'contact@rkstudypoint.in',
    phone: '+91 98765 43210',
    location: 'Jaipur, Rajasthan, India',
  },
  {
    name: 'Co-Founder Name',
    role: 'Co-Founder & Content Lead',
    photo: '/team/partner.jpg',
    initials: 'CF',
    email: 'partner@rkstudypoint.in',
    phone: '+91 98765 43211',
    location: 'Jaipur, Rajasthan, India',
  },
];

const POLICY_DOCS = {
  about: {
    title: 'About RKStudypoint',
    content:
      'RKStudypoint is a student-first open educational platform designed and developed to support learners from Class 8th to 12th. Our goal is to provide free chapter-wise handmade notes, previous-year question papers (PYQs), official syllabus PDFs, and curated video lectures across CBSE, RBSE, ICSE, and all Indian state boards in a clean, distraction-free interface.',
  },
  privacy: {
    title: 'Privacy Policy',
    content:
      'Students can browse and read all study materials on RKStudypoint without creating an account or sharing personal data. When contributors upload notes or papers, only their chosen display name and educational files are stored. We may display third-party advertisements (such as Google AdSense) to keep the platform free for students, which may use standard browser cookies.',
  },
  disclaimer: {
    title: 'Educational Disclaimer',
    content:
      'All study notes, syllabus files, question papers, and video lecture links on RKStudypoint are shared strictly for educational and exam preparation purposes. Contributors are requested to upload only original handmade notes or publicly available board exam papers. For content feedback or removal requests, please reach out using the developer contact details provided in the footer.',
  },
};

function CreatorAvatar({ photo, name, initials }) {
  const [imgError, setImgError] = useState(false);

  if (!photo || imgError) {
    return (
      <div className="w-12 h-12 rounded-full bg-indigo-600/20 border border-indigo-500/40 text-indigo-300 font-extrabold text-sm flex items-center justify-center shrink-0">
        {initials}
      </div>
    );
  }

  return (
    <img
      src={photo}
      alt={name}
      onError={() => setImgError(true)}
      className="w-12 h-12 rounded-full object-cover border-2 border-indigo-500/60 shrink-0"
    />
  );
}

export default function Footer({ onNavigateTab }) {
  const [activePolicy, setActivePolicy] = useState(null);

  return (
    <footer className="bg-slate-900 text-slate-300 mt-14 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-8 border-b border-slate-800">
          {/* Column 1: Brand & Mission */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center gap-2.5">
              <img
                src="/logo.svg"
                alt="RKStudypoint Logo"
                className="w-10 h-10 rounded-xl object-contain bg-white"
              />
              <span className="font-extrabold text-xl tracking-tight text-white">
                RK<span className="text-indigo-400">Studypoint</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              An open digital study library for Classes 8th to 12th offering free handwritten notes, official syllabus PDFs, previous-year board question papers (PYQs), and topic-wise video lectures across India.
            </p>
            <div className="flex flex-wrap gap-3 pt-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setActivePolicy('about')}
                className="text-slate-300 hover:text-indigo-400 cursor-pointer"
              >
                About Us
              </button>
              <span className="text-slate-600">•</span>
              <button
                type="button"
                onClick={() => setActivePolicy('privacy')}
                className="text-slate-300 hover:text-indigo-400 cursor-pointer"
              >
                Privacy Policy
              </button>
              <span className="text-slate-600">•</span>
              <button
                type="button"
                onClick={() => setActivePolicy('disclaimer')}
                className="text-slate-300 hover:text-indigo-400 cursor-pointer"
              >
                Disclaimer
              </button>
            </div>
          </div>

          {/* Column 2: Quick Study Links */}
          <div className="lg:col-span-2 space-y-2.5">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavigateTab?.('NOTES');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white cursor-pointer"
                >
                  Chapter Notes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavigateTab?.('SYLLABUS');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white cursor-pointer"
                >
                  Official Syllabus
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavigateTab?.('PYQ');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white cursor-pointer"
                >
                  Board PYQs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavigateTab?.('VIDEOS');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white cursor-pointer"
                >
                  Video Lectures
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavigateTab?.('UPLOAD');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white cursor-pointer"
                >
                  Upload Notes
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Both Creators & Contact Cards */}
          <div className="lg:col-span-6 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-400">
              <Code2 className="w-4 h-4" />
              <span>Designed, Developed & Managed By</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {CREATORS.map((person) => (
                <div
                  key={person.email}
                  className="bg-slate-800/70 rounded-2xl border border-slate-700/80 p-4 space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <CreatorAvatar
                      photo={person.photo}
                      name={person.name}
                      initials={person.initials}
                    />
                    <div className="min-w-0">
                      <div className="font-bold text-white text-sm truncate">
                        {person.name}
                      </div>
                      <div className="text-[11px] text-slate-400 leading-snug">
                        {person.role}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5 pt-2 border-t border-slate-700/60 text-xs text-slate-300">
                    <a
                      href={`mailto:${person.email}`}
                      className="flex items-center gap-2 hover:text-indigo-400 transition truncate"
                    >
                      <Mail className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                      <span className="truncate">{person.email}</span>
                    </a>
                    <a
                      href={`tel:${person.phone.replace(/\s+/g, '')}`}
                      className="flex items-center gap-2 hover:text-indigo-400 transition"
                    >
                      <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{person.phone}</span>
                    </a>
                    <div className="flex items-center gap-2 text-slate-400">
                      <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                      <span>{person.location}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} RKStudypoint. All rights reserved.</p>
          <p>
            Built with care by{' '}
            <span className="text-slate-300 font-semibold">
              {CREATORS.map((c) => c.name).join(' & ')}
            </span>{' '}
            for Students Across India
          </p>
        </div>
      </div>

      {/* Policy / About Modal */}
      {activePolicy && POLICY_DOCS[activePolicy] && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-2xl w-full max-w-lg p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
              <h3 className="font-extrabold text-base sm:text-lg flex items-center gap-2">
                {activePolicy === 'privacy' ? (
                  <FileCheck2 className="w-5 h-5 text-indigo-600" />
                ) : activePolicy === 'disclaimer' ? (
                  <ShieldAlert className="w-5 h-5 text-amber-600" />
                ) : (
                  <Globe className="w-5 h-5 text-indigo-600" />
                )}
                <span>{POLICY_DOCS[activePolicy].title}</span>
              </h3>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {POLICY_DOCS[activePolicy].content}
            </p>
            <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500">
              Contact:{' '}
              <span className="font-semibold text-slate-800">{CREATORS[0].email}</span>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
