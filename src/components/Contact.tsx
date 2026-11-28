import React, { useState } from 'react';
import { 
  Mail, 
  MapPin, 
  Phone, 
  Linkedin, 
  GraduationCap, 
  ExternalLink, 
  Send, 
  CheckCircle2, 
  Building2,
  FileText
} from 'lucide-react';
import { PROFILE } from '../data/academicData';

export const Contact: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate inquiry submission for academic contact
    setFormSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-bold uppercase tracking-widest text-red-800 dark:text-red-400 font-mono-code mb-2">
            Academic Collaboration &amp; Inquiries
          </div>
          <h2 className="font-serif-academic text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Contact &amp; Professional Links
          </h2>
          <p className="mt-3 text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            Interested in research collaborations, speaking engagements, instructional design consultations, or academic recruitment? Please feel free to reach out via university email or professional networks.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Affiliation & Verified Links */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-sm p-6 sm:p-7 shadow-xs space-y-5">
              <h3 className="font-serif-academic text-xl font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-3">
                Institutional Affiliation
              </h3>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start space-x-3">
                  <Building2 className="w-4 h-4 text-red-800 dark:text-red-400 mt-1 shrink-0" />
                  <div>
                    <strong className="text-slate-900 dark:text-white block">Texas Tech University</strong>
                    <span className="text-slate-600 dark:text-slate-400">
                      College of Education<br />
                      Department of Curriculum and Instruction<br />
                      Instructional Technology (EDIT)
                    </span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <MapPin className="w-4 h-4 text-red-800 dark:text-red-400 mt-1 shrink-0" />
                  <div>
                    <strong className="text-slate-900 dark:text-white block">Campus Location</strong>
                    <span className="text-slate-600 dark:text-slate-400">
                      Lubbock, Texas 79409, USA
                    </span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Mail className="w-4 h-4 text-red-800 dark:text-red-400 mt-1 shrink-0" />
                  <div>
                    <strong className="text-slate-900 dark:text-white block">Academic Email</strong>
                    <a
                      href={PROFILE.links.email}
                      className="text-red-800 dark:text-red-400 hover:underline font-mono-code"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Verified Scholarly & Professional Profiles */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 font-mono-code block mb-3">
                  Professional Profiles &amp; Repositories
                </span>

                <div className="space-y-2">
                  <a
                    href={PROFILE.links.googleScholar}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-2.5 rounded-xs bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200/80 dark:border-slate-600/80 transition-colors text-xs"
                  >
                    <div className="flex items-center space-x-2">
                      <GraduationCap className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      <span className="font-semibold text-slate-900 dark:text-white">Google Scholar Profile</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </a>

                  <a
                    href={PROFILE.links.orcid}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-2.5 rounded-xs bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200/80 dark:border-slate-600/80 transition-colors text-xs"
                  >
                    <div className="flex items-center space-x-2">
                      <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 flex items-center justify-center text-[9px] text-white font-bold">iD</span>
                      <span className="font-semibold text-slate-900 dark:text-white">ORCID Record</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </a>

                  <a
                    href={PROFILE.links.linkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-2.5 rounded-xs bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200/80 dark:border-slate-600/80 transition-colors text-xs"
                  >
                    <div className="flex items-center space-x-2">
                      <Linkedin className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                      <span className="font-semibold text-slate-900 dark:text-white">LinkedIn Academic Network</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Contact Note & Message Dispatch */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-sm p-6 sm:p-8 shadow-xs">
              <h3 className="font-serif-academic text-xl font-bold text-slate-900 dark:text-white mb-2">
                Send a Direct Academic Message
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 mb-6">
                Inquiries regarding research collaborations, conference symposia, or instructional design projects will be directed to my Texas Tech email account.
              </p>

              {formSubmitted ? (
                <div className="p-6 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xs text-center space-y-3">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                  <h4 className="font-serif-academic text-lg font-bold text-slate-900 dark:text-white">
                    Thank You for Your Academic Message
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                    Your inquiry has been formatted. For direct correspondence, you may also reach out directly to{' '}
                    <a href={PROFILE.links.email} className="font-semibold text-emerald-800 dark:text-emerald-300 underline">
                      {PROFILE.email}
                    </a>.
                  </p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="text-xs font-semibold text-slate-700 dark:text-slate-300 underline pt-2"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Dr. Jane Doe / Colleague"
                        className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xs focus:ring-1 focus:ring-red-700 focus:outline-hidden text-slate-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Your Academic / Institutional Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="colleague@university.edu"
                        className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xs focus:ring-1 focus:ring-red-700 focus:outline-hidden text-slate-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Inquiry Subject *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g., Research Collaboration on AI Scaffolding / AECT Discussion"
                      className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xs focus:ring-1 focus:ring-red-700 focus:outline-hidden text-slate-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Message Content *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please share details regarding your academic institution, proposal, or inquiry..."
                      className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xs focus:ring-1 focus:ring-red-700 focus:outline-hidden text-slate-900 dark:text-white"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center space-x-2 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-slate-900 hover:bg-red-900 dark:bg-red-800 dark:hover:bg-red-700 rounded-xs transition-colors shadow-xs"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Transmit Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
