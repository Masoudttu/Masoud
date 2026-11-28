import React from 'react';
import { 
  Download, 
  FileText, 
  CheckCircle2, 
  ExternalLink, 
  GraduationCap, 
  Award, 
  BookOpen, 
  Briefcase,
  AlertCircle
} from 'lucide-react';
import { PROFILE, EDUCATION_HISTORY } from '../data/academicData';

export const CVSection: React.FC = () => {
  return (
    <section id="cv" className="py-16 md:py-24 border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-widest text-red-800 dark:text-red-400 font-mono-code mb-2">
              Curriculum Vitae
            </div>
            <h2 className="font-serif-academic text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Academic Curriculum Vitae
            </h2>
            <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
              Comprehensive record of educational credentials, research initiatives, instructional design, publications, national leadership, and scholarly honors.
            </p>
          </div>

          {/* Primary Download Button */}
          <div className="shrink-0 flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <a
              href={PROFILE.links.cvPdf}
              download="Masoud_Askarnia_Academic_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2.5 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-slate-900 hover:bg-red-900 dark:bg-red-800 dark:hover:bg-red-700 rounded-xs shadow-xs transition-colors focus:ring-2 focus:ring-red-700"
            >
              <Download className="w-4 h-4" />
              <span>Download Official CV (PDF)</span>
            </a>
          </div>
        </div>

        {/* Public CV Preview Card (Structured, cleanly sanitizing private contact address) */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-sm shadow-sm p-6 sm:p-10 space-y-10">
          
          {/* Header of CV Preview */}
          <div className="border-b border-slate-200 dark:border-slate-700 pb-8 flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div>
              <h3 className="font-serif-academic text-3xl font-bold text-slate-900 dark:text-white">
                Masoud Askarnia
              </h3>
              <p className="text-sm font-semibold text-red-900 dark:text-red-400 mt-1">
                Instructor &amp; Doctoral Student in Instructional Technology (EDIT)
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                College of Education, Texas Tech University • Lubbock, Texas, USA
              </p>
            </div>

            <div className="text-xs space-y-1 text-slate-600 dark:text-slate-300 font-mono-code md:text-right">
              <div>Email: <a href={PROFILE.links.email} className="text-red-800 dark:text-red-400 hover:underline">{PROFILE.email}</a></div>
              <div>Affiliation: Texas Tech University</div>
              <div className="text-[11px] text-slate-500">Document Updated: Fall 2026</div>
            </div>
          </div>

          {/* Curriculum Vitae Highlights Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Column 1: Academic Degrees */}
            <div className="space-y-4">
              <h4 className="font-serif-academic text-lg font-bold text-slate-900 dark:text-white flex items-center space-x-2 border-b border-slate-100 dark:border-slate-700 pb-2">
                <GraduationCap className="w-4 h-4 text-red-800 dark:text-red-400" />
                <span>Education</span>
              </h4>

              <div className="space-y-4 text-xs">
                {EDUCATION_HISTORY.map((edu, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex items-center justify-between font-semibold text-slate-900 dark:text-white">
                      <span>{edu.degree}</span>
                      <span className="text-slate-500 font-mono-code">{edu.period}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400">{edu.institution}</p>
                    {edu.gpa && <p className="text-[11px] font-mono-code text-red-800 dark:text-red-400">GPA: {edu.gpa}</p>}
                  </div>
                ))}
              </div>
            </div>

            {/* Column 2: Selected Competitive Honors */}
            <div className="space-y-4">
              <h4 className="font-serif-academic text-lg font-bold text-slate-900 dark:text-white flex items-center space-x-2 border-b border-slate-100 dark:border-slate-700 pb-2">
                <Award className="w-4 h-4 text-red-800 dark:text-red-400" />
                <span>Selected Honors &amp; Fellowships</span>
              </h4>

              <ul className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300">
                <li className="flex items-start space-x-2">
                  <span className="text-red-700 dark:text-red-400 font-bold">•</span>
                  <div>
                    <strong className="text-slate-900 dark:text-white">Top 3 Finalist:</strong> AECT Design and Development Competition (2026)
                  </div>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-red-700 dark:text-red-400 font-bold">•</span>
                  <div>
                    <strong className="text-slate-900 dark:text-white">Cochran Leadership Intern:</strong> AECT Leadership Internship Program &amp; Foundation (2026)
                  </div>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-red-700 dark:text-red-400 font-bold">•</span>
                  <div>
                    <strong className="text-slate-900 dark:text-white">AECT DELT Award:</strong> Emerging Learning Technology Award, Graduate Category (2026)
                  </div>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-red-700 dark:text-red-400 font-bold">•</span>
                  <div>
                    <strong className="text-slate-900 dark:text-white">SERA Outstanding Paper Award:</strong> Southwest Educational Research Association, $750 (2026)
                  </div>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-red-700 dark:text-red-400 font-bold">•</span>
                  <div>
                    <strong className="text-slate-900 dark:text-white">TEACH Fellowship:</strong> Teaching Effectiveness and Career Enhancement, TTU (2026–2027)
                  </div>
                </li>
              </ul>
            </div>

            {/* Column 3: Current Appointments */}
            <div className="space-y-4">
              <h4 className="font-serif-academic text-lg font-bold text-slate-900 dark:text-white flex items-center space-x-2 border-b border-slate-100 dark:border-slate-700 pb-2">
                <Briefcase className="w-4 h-4 text-red-800 dark:text-red-400" />
                <span>Current Appointments</span>
              </h4>

              <div className="space-y-3 text-xs text-slate-700 dark:text-slate-300">
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">Graduate Part-Time Instructor (GPTI)</div>
                  <div className="text-slate-500">Computing &amp; IT, Texas Tech University (2023–Present)</div>
                </div>
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">Instructional Designer (RA)</div>
                  <div className="text-slate-500">Center for Research in Education &amp; Advanced Technologies (CREAT, 2026)</div>
                </div>
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">Instructional Designer &amp; Research Assistant (RA)</div>
                  <div className="text-slate-500">Center for Innovation in E-Learning (CIEL, 2024–2026)</div>
                </div>
              </div>
            </div>

            {/* Column 4: Professional Certifications & Methods */}
            <div className="space-y-4">
              <h4 className="font-serif-academic text-lg font-bold text-slate-900 dark:text-white flex items-center space-x-2 border-b border-slate-100 dark:border-slate-700 pb-2">
                <BookOpen className="w-4 h-4 text-red-800 dark:text-red-400" />
                <span>Technical Skills &amp; Methodologies</span>
              </h4>

              <div className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                <div>
                  <strong className="text-slate-900 dark:text-white">Instructional Systems:</strong> Articulate Storyline 360 (variables, triggers, JS tracking), Rise, Canvas, Qualtrics.
                </div>
                <div>
                  <strong className="text-slate-900 dark:text-white">AI &amp; Computational Methods:</strong> LLM Prompt Engineering, Topic Modeling (LDA, BERTopic, NMF), Python, NLP Preprocessing.
                </div>
                <div>
                  <strong className="text-slate-900 dark:text-white">Research &amp; Analytics:</strong> SPSS, R, Quantitative Modeling, Interaction Log Mining.
                </div>
              </div>
            </div>

          </div>

          {/* Download and Administrative Note */}
          <div className="pt-6 border-t border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center space-x-2">
              <FileText className="w-4 h-4 text-red-800 dark:text-red-400" />
              <span>
                Public PDF Source: <code className="font-mono-code text-slate-700 dark:text-slate-300">{PROFILE.links.cvPdf}</code>
              </span>
            </div>

            <a
              href={PROFILE.links.cvPdf}
              download="Masoud_Askarnia_Academic_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-red-800 dark:text-red-400 hover:underline inline-flex items-center space-x-1"
            >
              <span>Download Full 8-Page PDF</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
