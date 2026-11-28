import React from 'react';
import { 
  GraduationCap, 
  BookOpen, 
  Lightbulb, 
  Award, 
  Briefcase, 
  Compass, 
  CheckCircle,
  ExternalLink,
  MapPin,
  Calendar
} from 'lucide-react';
import { EDUCATION_HISTORY, PROFILE } from '../data/academicData';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-16 md:py-24 border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-bold uppercase tracking-widest text-red-800 dark:text-red-400 font-mono-code mb-2">
            Academic Biography &amp; Scholarly Foundations
          </div>
          <h2 className="font-serif-academic text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            About Masoud Askarnia
          </h2>
          <p className="mt-3 text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            Bridging technical systems engineering, cognitive learning theories, and evidence-based instructional design to create equitable educational technologies.
          </p>
        </div>

        {/* Narrative Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Main Academic Biography Column */}
          <div className="lg:col-span-7 space-y-8">
            {/* Academic Background */}
            <div className="bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 p-6 sm:p-7 rounded-sm shadow-xs space-y-4">
              <div className="flex items-center space-x-2.5 text-slate-900 dark:text-white">
                <div className="p-2 rounded-xs bg-red-50 dark:bg-red-950/50 text-red-800 dark:text-red-400">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h3 className="font-serif-academic text-xl font-bold">
                  Academic Background &amp; Trajectory
                </h3>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                I am a doctoral student and Graduate Part-Time Instructor (GPTI) in Instructional Technology in the College of Education at Texas Tech University (expected 2027, GPA: 3.9). My interdisciplinary academic trajectory integrates a Bachelor of Science in Information Technology Engineering with a Master of Science in Information Technology Management (Advanced Information Systems, GPA: 4.0, First-Class Honours).
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                This foundation in computer engineering, systems modeling, and advanced analytics provides a distinctive quantitative and technological perspective on pressing educational challenges in the age of artificial intelligence.
              </p>
            </div>

            {/* Research Motivation */}
            <div className="bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 p-6 sm:p-7 rounded-sm shadow-xs space-y-4">
              <div className="flex items-center space-x-2.5 text-slate-900 dark:text-white">
                <div className="p-2 rounded-xs bg-slate-100 dark:bg-slate-700/60 text-slate-800 dark:text-slate-200">
                  <Lightbulb className="w-5 h-5 text-red-800 dark:text-red-400" />
                </div>
                <h3 className="font-serif-academic text-xl font-bold">
                  Research Interests &amp; Scholarly Motivation
                </h3>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                My research program investigates how intelligent learning environments, conversational agents, and adaptive scaffolding influence learners self-regulatory habits and problem-solving trajectories. As generative AI becomes pervasive across computing and higher education classrooms, my scholarly motivation is to ensure that emerging tools enhance cognitive agency and deep conceptual struggle rather than encouraging superficial, unreflective compliance.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3 bg-slate-50 dark:bg-slate-700/40 rounded-xs border border-slate-200/70 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300">
                  <span className="font-semibold block text-slate-900 dark:text-white mb-0.5">Empirical Interaction Analytics</span>
                  Capturing millisecond click streams, debugging logs, and time-on-task metrics.
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-700/40 rounded-xs border border-slate-200/70 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300">
                  <span className="font-semibold block text-slate-900 dark:text-white mb-0.5">Pedagogical Guardrails</span>
                  Architecting prompt scaffolding so AI functions as a mentor, not an answer key.
                </div>
              </div>
            </div>

            {/* Teaching & Instructional Design Experience */}
            <div className="bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 p-6 sm:p-7 rounded-sm shadow-xs space-y-4">
              <div className="flex items-center space-x-2.5 text-slate-900 dark:text-white">
                <div className="p-2 rounded-xs bg-slate-100 dark:bg-slate-700/60 text-slate-800 dark:text-slate-200">
                  <Briefcase className="w-5 h-5 text-red-800 dark:text-red-400" />
                </div>
                <h3 className="font-serif-academic text-xl font-bold">
                  Teaching &amp; Instructional Design Experience
                </h3>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                With over a decade of instructional experience across more than ten universities and higher education institutions, I have taught and mentored over 2,000 diverse learners in computing, management information systems, and operational research. At Texas Tech University, I instruct undergraduate students in educational computing and computational thinking as a Graduate Part-Time Instructor.
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                Simultaneously, I serve as an Instructional Designer with the Center for Research in Education and Advanced Technologies (CREAT) and the Center for Innovation in E-Learning (CIEL), engineering interactive multimedia courseware, accessible learning pathways for students with accommodations, and custom interaction tracking engines.
              </p>
            </div>
          </div>

          {/* Education Timeline & Current Activities Sidebar */}
          <div className="lg:col-span-5 space-y-8">
            {/* Formal Degrees */}
            <div className="bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 p-6 rounded-sm shadow-xs">
              <h3 className="font-serif-academic text-lg font-bold text-slate-900 dark:text-white mb-5 pb-3 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
                <span>Formal Education</span>
                <span className="text-xs font-mono-code font-normal text-slate-500">Degree History</span>
              </h3>

              <div className="space-y-6">
                {EDUCATION_HISTORY.map((edu, idx) => (
                  <div key={idx} className="relative pl-6 border-l-2 border-red-700/40 dark:border-red-600/40 space-y-1.5">
                    <div className="absolute -left-[7px] top-1 w-3 h-3 rounded-full bg-red-700 dark:bg-red-500 border-2 border-white dark:border-slate-900"></div>
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs font-mono-code font-bold text-red-800 dark:text-red-400">
                        {edu.period}
                      </span>
                      {edu.gpa && (
                        <span className="text-[11px] font-mono-code bg-slate-100 dark:bg-slate-700 px-1.5 py-0.5 rounded-xs text-slate-700 dark:text-slate-300">
                          GPA: {edu.gpa}
                        </span>
                      )}
                    </div>
                    <h4 className="font-serif-academic text-base font-bold text-slate-900 dark:text-white leading-tight">
                      {edu.degree}
                    </h4>
                    {edu.subfield && (
                      <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                        {edu.subfield}
                      </p>
                    )}
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {edu.institution}
                    </p>
                    {edu.notes && (
                      <p className="text-[11px] text-amber-700 dark:text-amber-400 font-medium pt-0.5">
                        {edu.notes}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Current Academic & Professional Activities */}
            <div className="bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 p-6 rounded-sm shadow-xs">
              <h3 className="font-serif-academic text-lg font-bold text-slate-900 dark:text-white mb-4 pb-3 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
                <span>Current Appointments</span>
                <span className="text-xs font-mono-code font-normal text-slate-500">2026</span>
              </h3>

              <ul className="space-y-3.5 text-xs text-slate-700 dark:text-slate-300">
                <li className="flex items-start space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-700 dark:bg-red-400 mt-1.5 shrink-0"></span>
                  <div>
                    <strong className="text-slate-900 dark:text-white block">Graduate Part-Time Instructor (GPTI)</strong>
                    Texas Tech University, College of Education (2023–Present)
                  </div>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-700 dark:bg-red-400 mt-1.5 shrink-0"></span>
                  <div>
                    <strong className="text-slate-900 dark:text-white block">Instructional Designer (RA)</strong>
                    Center for Research in Education and Advanced Technologies (CREAT)
                  </div>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-700 dark:bg-red-400 mt-1.5 shrink-0"></span>
                  <div>
                    <strong className="text-slate-900 dark:text-white block">AECT Cochran Leadership Intern</strong>
                    AECT Leadership Internship Program &amp; Foundation
                  </div>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-700 dark:bg-red-400 mt-1.5 shrink-0"></span>
                  <div>
                    <strong className="text-slate-900 dark:text-white block">EGSO President &amp; SGA Graduate Senator</strong>
                    Elected Texas Tech University Governance roles
                  </div>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-700 dark:bg-red-400 mt-1.5 shrink-0"></span>
                  <div>
                    <strong className="text-slate-900 dark:text-white block">TEACH Fellow (2026–2027)</strong>
                    Teaching Effectiveness and Career Enhancement, TTU TLPDC
                  </div>
                </li>
              </ul>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
