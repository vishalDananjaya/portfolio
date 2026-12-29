import React, { useState } from 'react';
import { X, Send, Copy, Check, Download, ExternalLink, Loader2 } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCMS } from '../../context/CMSContext';
import { useToast } from '../../context/ToastContext';
import { supabase } from '../../lib/supabase';

interface ConnectModalProps {
  open: boolean;
  onClose: () => void;
}

export const ConnectModal: React.FC<ConnectModalProps> = ({ open, onClose }) => {
  const { siteSettings, socialLinks } = useCMS();
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteSettings.contact_email || 'vishal@dananjaya.dev');
    setCopied(true);
    showToast('Email copied to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      showToast('Please fill in your name, email, and message.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      if (supabase) {
        const { error } = await supabase.from('contact_messages').insert({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim() || 'Portfolio Inquiry',
          message: message.trim(),
        });
        if (error) throw error;
      }
      showToast('Message sent! Vishal will get back to you soon.', 'success');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      onClose();
    } catch (err: any) {
      showToast(err?.message || 'Could not send message. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg h-full bg-[#0E0E0E] border-l border-[#262626] p-6 sm:p-8 overflow-y-auto flex flex-col justify-between gap-6"
          >
            <div className="space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  {siteSettings.availability_active && (
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A1A1A] border border-[#262626] text-[11px] font-medium text-[#A3D245] mb-3">
                      <span className="w-2 h-2 rounded-full bg-[#A3D245] animate-pulse" />
                      {siteSettings.availability_status}
                    </div>
                  )}
                  <h2 className="text-2xl font-extrabold text-white tracking-tight">
                    Let&apos;s Connect
                  </h2>
                  <p className="text-sm text-[#A1A1AA] mt-1">
                    Send a message directly to my inbox or reach out via email &amp; socials.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 rounded-xl bg-[#1A1A1A] border border-[#262626] text-[#A1A1AA] hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#161616] border border-[#262626] hover:border-[#A3D245]/60 text-left transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-[11px] text-[#A1A1AA]">Direct Email</p>
                    <p className="text-xs font-semibold text-white truncate">
                      {siteSettings.contact_email}
                    </p>
                  </div>
                  {copied ? (
                    <Check className="w-4 h-4 text-[#A3D245] shrink-0" />
                  ) : (
                    <Copy className="w-4 h-4 text-[#A1A1AA] shrink-0" />
                  )}
                </button>

                {siteSettings.cv_url ? (
                  <a
                    href={siteSettings.cv_url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#161616] border border-[#262626] hover:border-[#A3D245]/60 transition-colors"
                  >
                    <div>
                      <p className="text-[11px] text-[#A1A1AA]">Resume / CV</p>
                      <p className="text-xs font-semibold text-white">Download PDF</p>
                    </div>
                    <Download className="w-4 h-4 text-[#A3D245] shrink-0" />
                  </a>
                ) : (
                  <a
                    href={siteSettings.whatsapp_url || '#'}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#161616] border border-[#262626] hover:border-[#A3D245]/60 transition-colors"
                  >
                    <div>
                      <p className="text-[11px] text-[#A1A1AA]">Quick Chat</p>
                      <p className="text-xs font-semibold text-white">WhatsApp</p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-[#A3D245] shrink-0" />
                  </a>
                )}
              </div>

              {/* Contact Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#A1A1AA] mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Perera"
                    className="w-full rounded-xl border border-[#262626] bg-[#161616] px-3.5 py-2.5 text-sm text-white placeholder-[#A1A1AA]/50 focus:border-[#A3D245] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#A1A1AA] mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full rounded-xl border border-[#262626] bg-[#161616] px-3.5 py-2.5 text-sm text-white placeholder-[#A1A1AA]/50 focus:border-[#A3D245] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#A1A1AA] mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="AI Workshop / Project Collaboration"
                    className="w-full rounded-xl border border-[#262626] bg-[#161616] px-3.5 py-2.5 text-sm text-white placeholder-[#A1A1AA]/50 focus:border-[#A3D245] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#A1A1AA] mb-1.5">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your idea, workshop, or project..."
                    className="w-full rounded-xl border border-[#262626] bg-[#161616] px-3.5 py-2.5 text-sm text-white placeholder-[#A1A1AA]/50 focus:border-[#A3D245] focus:outline-none resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#A3D245] px-5 py-3 text-sm font-bold text-black hover:brightness-110 transition-all disabled:opacity-60"
                >
                  {submitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>

            {/* Social Strip */}
            <div className="pt-4 border-t border-[#262626] flex flex-wrap items-center gap-2">
              {socialLinks.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-[#161616] border border-[#262626] text-xs font-medium text-[#A1A1AA] hover:text-white hover:border-[#A3D245]/60 transition-colors"
                >
                  {soc.platform}
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
