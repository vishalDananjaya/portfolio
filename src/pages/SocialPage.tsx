import React, { useState } from 'react';
import { ArrowUpRight, Copy, Check, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCMS } from '../context/CMSContext';
import { useToast } from '../context/ToastContext';

export const SocialPage: React.FC = () => {
  const { socialLinks, siteSettings } = useCMS();
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(siteSettings.contact_email);
    setCopied(true);
    showToast('Email copied to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 pt-2">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#A3D245]">
            Community &amp; Presence
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-1">
            Social &amp; Channels
          </h1>
        </div>

        {/* Copy Email Bento Pill */}
        <button
          type="button"
          onClick={copyEmail}
          className="inline-flex items-center gap-3 rounded-xl border border-[#262626] bg-[#1E1E1E] px-4 py-2.5 hover:border-[#A3D245] transition-colors"
        >
          <Mail className="w-4 h-4 text-[#A3D245]" />
          <span className="text-xs font-semibold text-white">
            {siteSettings.contact_email}
          </span>
          {copied ? (
            <Check className="w-4 h-4 text-[#A3D245]" />
          ) : (
            <Copy className="w-4 h-4 text-[#A1A1AA]" />
          )}
        </button>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {socialLinks.map((soc, idx) => (
          <motion.div
            key={soc.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: idx * 0.05 }}
            className="rounded-[22px] border border-[#262626] bg-[#1E1E1E] p-6 sm:p-7 bento-glow flex flex-col justify-between space-y-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span
                  className="inline-block px-3 py-1 rounded-full text-[11px] font-bold text-black mb-2"
                  style={{ backgroundColor: soc.accent_color || '#A3D245' }}
                >
                  {soc.followers_count || 'Active'}
                </span>
                <h2 className="text-2xl font-extrabold text-white">{soc.platform}</h2>
                <p className="text-xs font-medium text-[#A1A1AA]">{soc.handle}</p>
              </div>

              <a
                href={soc.url}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl bg-[#141414] border border-[#262626] text-white hover:bg-[#A3D245] hover:text-black transition-colors"
                aria-label={`Open ${soc.platform}`}
              >
                <ArrowUpRight className="w-5 h-5" />
              </a>
            </div>

            <p className="text-sm text-[#A1A1AA] leading-relaxed">{soc.description}</p>

            {soc.featured_post_title && (
              <a
                href={soc.featured_post_url || soc.url}
                target="_blank"
                rel="noreferrer"
                className="block rounded-xl bg-[#141414] border border-[#262626] p-3.5 hover:border-[#A3D245]/60 transition-colors"
              >
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#A3D245]">
                  Featured Highlight
                </p>
                <p className="text-xs sm:text-sm font-semibold text-white mt-0.5">
                  {soc.featured_post_title}
                </p>
              </a>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};
