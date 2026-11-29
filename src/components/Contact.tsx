import React, { useState, useEffect } from 'react';
import {
  Globe,
  MapPin,
  Building2,
  GraduationCap,
  Linkedin,
  ExternalLink,
  Send,
  Copy,
  Check,
  Mail,
  Shield,
} from 'lucide-react';
import { PROFILE, resolveAcademicEmail } from '../data/academicData';

interface ContactProps {
  prefillSubject?: string;
}

export const Contact: React.FC<ContactProps> = ({ prefillSubject = '' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: prefillSubject,
    message: '',
  });
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [revealedEmail, setRevealedEmail] = useState<string | null>(null);
  const [copiedMsg, setCopiedMsg] = useState(false);

  useEffect(() => {
    if (prefillSubject) {
      setFormData((prev) => ({ ...prev, subject: prefillSubject }));
    }
  }, [prefillSubject]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const target = resolveAcademicEmail();
    const bodyText = `From: ${formData.name} (${formData.email})\n\n${formData.message}`;
    const mailtoUri = `mailto:${target}?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(bodyText)}`;
    setPreparedMailto(mailtoUri);

    const anchor = document.createElement('a');
    anchor.href = mailtoUri;
    anchor.click();
  };

  const handleCopyMessage = async () => {
    const target = resolveAcademicEmail();
    const fullText = `To: ${target}\nSubject: ${formData.subject}\nFrom: ${formData.name} (${formData.email})\n\n${formData.message}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedMsg(true);
      setTimeout(() => setCopiedMsg(false), 2500);
    } catch {
      setRevealedEmail(target);
    }
  };

  return (
    <section id="contact" className="py-16 md:py-22 bg-[#F3F4F6] dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <div className="text-xs font-semibold tracking-wider text-[#CC0000] dark:text-red-400 font-mono-code mb-2">
            Collaboration &amp; Inquiries
          </div>
          <h2 className="font-serif-academic text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Contact &amp; Academic Profiles
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Use the direct message form below for research collaborations, speaking invitations, instructional design inquiries, or full CV requests.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Affiliation, Website & Anti-Crawler Contact Reveal */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white dark:bg-slate-800/90 border border-slate-200/90 dark:border-slate-700 rounded-sm p-6 sm:p-7 space-y-5 shadow-xs">
              <h3 className="font-serif-academic text-xl font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-3">
                Academic Affiliation
              </h3>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <Building2 className="w-4 h-4 text-[#CC0000] dark:text-red-400 mt-1 shrink-0" />
                  <div>
                    <strong className="text-slate-900 dark:text-white block">Texas Tech University</strong>
                    <span className="text-slate-600 dark:text-slate-400">
                      College of Education<br />
                      Department of Curriculum and Instruction<br />
                      Instructional Technology (EDIT)
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#CC0000] dark:text-red-400 mt-1 shrink-0" />
                  <div>
                    <strong className="text-slate-900 dark:text-white block">Location</strong>
                    <span className="text-slate-600 dark:text-slate-400">
                      {PROFILE.location}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe className="w-4 h-4 text-[#CC0000] dark:text-red-400 mt-1 shrink-0" />
                  <div>
                    <strong className="text-slate-900 dark:text-white block">Official Portfolio</strong>
                    <a
                      href={PROFILE.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono-code font-semibold text-[#CC0000] dark:text-red-400 hover:underline"
                    >
                      {PROFILE.websiteDomain}
                    </a>
                  </div>
                </div>

                {/* Anti-Crawler Protected Email Reveal */}
                <div className="flex items-start gap-3 pt-2 border-t border-slate-200 dark:border-slate-700">
                  <Shield className="w-4 h-4 text-slate-500 dark:text-slate-400 mt-1 shrink-0" />
                  <div className="space-y-1.5">
                    <strong className="text-slate-900 dark:text-white block text-xs">
                      Direct Academic Email
                    </strong>
                    {revealedEmail ? (
                      <div className="font-mono-code text-xs text-[#CC0000] dark:text-red-400 select-all">
                        {revealedEmail}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setRevealedEmail(resolveAcademicEmail())}
                        className="text-xs font-semibold text-[#CC0000] dark:text-red-400 hover:underline cursor-pointer"
                      >
                        Click to reveal university email
                      </button>
                    )}
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Protected from automated web scrapers.
                    </p>
                  </div>
                </div>
              </div>

              {/* Scholarly Profiles */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-700 space-y-2.5">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block">
                  Scholarly Profiles
                </span>

                <a
                  href={PROFILE.links.googleScholar}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-sm bg-slate-50 dark:bg-slate-900/60 hover:border-slate-400 border border-slate-200 dark:border-slate-700 transition-colors text-xs"
                >
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-slate-700 dark:text-slate-300" />
                    <span className="font-semibold text-slate-900 dark:text-white">Google Scholar</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>

                <a
                  href={PROFILE.links.orcid}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-sm bg-slate-50 dark:bg-slate-900/60 hover:border-slate-400 border border-slate-200 dark:border-slate-700 transition-colors text-xs"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono-code font-bold text-teal-800 dark:text-teal-300 text-[11px]">iD</span>
                    <span className="font-semibold text-slate-900 dark:text-white">ORCID Record</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>

                <a
                  href={PROFILE.links.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-sm bg-slate-50 dark:bg-slate-900/60 hover:border-slate-400 border border-slate-200 dark:border-slate-700 transition-colors text-xs"
                >
                  <div className="flex items-center gap-2">
                    <Linkedin className="w-4 h-4 text-slate-700 dark:text-slate-300" />
                    <span className="font-semibold text-slate-900 dark:text-white">LinkedIn</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Message Form */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-slate-800/90 border border-slate-200/90 dark:border-slate-700 rounded-sm p-6 sm:p-8 shadow-xs">
              <h3 className="font-serif-academic text-xl font-bold text-slate-900 dark:text-white mb-1.5">
                Send a Direct Message
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 mb-6">
                Submitting opens your email client with your formatted message ready to send, or lets you copy the complete message directly.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Dr. Jane Doe"
                      className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-sm focus:outline-2 focus:outline-[#CC0000] text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Your Institutional Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="colleague@university.edu"
                      className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-sm focus:outline-2 focus:outline-[#CC0000] text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g., Research Collaboration / Full CV Request"
                    className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-sm focus:outline-2 focus:outline-[#CC0000] text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Please share details regarding your academic inquiry..."
                    className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-sm focus:outline-2 focus:outline-[#CC0000] text-slate-900 dark:text-white"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#CC0000] hover:bg-[#A60000] rounded-sm transition-colors cursor-pointer shadow-xs"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send via Email App</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 rounded-sm transition-colors cursor-pointer"
                  >
                    {copiedMsg ? <Check className="w-3.5 h-3.5 text-teal-700 dark:text-teal-300" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedMsg ? 'Copied Message & Email' : 'Copy Message & Email'}</span>
                  </button>
                </div>

                {preparedMailto && (
                  <div className="mt-4 p-4 bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 rounded-sm text-xs text-slate-700 dark:text-slate-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span>
                      Your message draft has been prepared. If your email app did not open automatically, use the button or copy the message above.
                    </span>
                    <a
                      href={preparedMailto}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#CC0000] dark:text-red-400 hover:underline shrink-0"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Retry Email App</span>
                    </a>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
