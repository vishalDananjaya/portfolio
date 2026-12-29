import React, { useState } from 'react';
import { Send, Copy, Check, Download, ExternalLink, Loader2 } from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import { useToast } from '../context/ToastContext';
import { supabase } from '../lib/supabase';

export const ConnectPage: React.FC = () => {
  const { siteSettings } = useCMS();
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(siteSettings.contact_email);
    setCopied(true);
    showToast('Email copied!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      showToast('Please fill in all required fields.', 'error');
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
      showToast('Message received! Thank you for reaching out.', 'success');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err: any) {
      showToast(err?.message || 'Failed to send message.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto pt-2 space-y-6">
      <div>
        {siteSettings.availability_active && (
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141414] border border-[#262626] text-xs font-medium text-[#A3D245] mb-3">
            <span className="w-2 h-2 rounded-full bg-[#A3D245] animate-pulse" />
            {siteSettings.availability_status}
          </div>
        )}
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Connect with Vishal
        </h1>
        <p className="text-sm text-[#A1A1AA] mt-1">
          Reach out for AI/Data workshops, software engineering collaborations, or just to say hello.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        <div className="md:col-span-5 space-y-3">
          <button
            type="button"
            onClick={copyEmail}
            className="w-full flex items-center justify-between p-4 rounded-2xl border border-[#262626] bg-[#1E1E1E] hover:border-[#A3D245] transition-colors text-left"
          >
            <div>
              <p className="text-[11px] text-[#A1A1AA]">Email</p>
              <p className="text-sm font-bold text-white mt-0.5">{siteSettings.contact_email}</p>
            </div>
            {copied ? (
              <Check className="w-4 h-4 text-[#A3D245]" />
            ) : (
              <Copy className="w-4 h-4 text-[#A1A1AA]" />
            )}
          </button>

          {siteSettings.whatsapp_url && (
            <a
              href={siteSettings.whatsapp_url}
              target="_blank"
              rel="noreferrer"
              className="w-full flex items-center justify-between p-4 rounded-2xl border border-[#262626] bg-[#1E1E1E] hover:border-[#A3D245] transition-colors"
            >
              <div>
                <p className="text-[11px] text-[#A1A1AA]">Instant Message</p>
                <p className="text-sm font-bold text-white mt-0.5">WhatsApp</p>
              </div>
              <ExternalLink className="w-4 h-4 text-[#A3D245]" />
            </a>
          )}

          {siteSettings.cv_url && (
            <a
              href={siteSettings.cv_url}
              target="_blank"
              rel="noreferrer"
              className="w-full flex items-center justify-between p-4 rounded-2xl border border-[#262626] bg-[#A3D245] text-black font-bold"
            >
              <div>
                <p className="text-[11px] opacity-75">Curriculum Vitae</p>
                <p className="text-sm font-extrabold mt-0.5">Download Resume / CV</p>
              </div>
              <Download className="w-5 h-5" />
            </a>
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="md:col-span-7 rounded-[22px] border border-[#262626] bg-[#1E1E1E] p-6 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#A1A1AA] mb-1.5">Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-xl border border-[#262626] bg-[#141414] px-3.5 py-2.5 text-sm text-white focus:border-[#A3D245] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#A1A1AA] mb-1.5">Email *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[#262626] bg-[#141414] px-3.5 py-2.5 text-sm text-white focus:border-[#A3D245] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#A1A1AA] mb-1.5">Subject</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Workshop, Project, or Question"
              className="w-full rounded-xl border border-[#262626] bg-[#141414] px-3.5 py-2.5 text-sm text-white focus:border-[#A3D245] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#A1A1AA] mb-1.5">Message *</label>
            <textarea
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message..."
              className="w-full rounded-xl border border-[#262626] bg-[#141414] px-3.5 py-2.5 text-sm text-white focus:border-[#A3D245] focus:outline-none resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#A3D245] px-5 py-3 text-sm font-bold text-black hover:brightness-110 transition-all disabled:opacity-60"
          >
            {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            {submitting ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </div>
  );
};
