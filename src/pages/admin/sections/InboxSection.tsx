import React, { useState, useEffect } from 'react';
import { Trash2, CheckCircle2, Save, Mail } from 'lucide-react';
import { useCMS } from '../../../context/CMSContext';
import { useToast } from '../../../context/ToastContext';
import { supabase } from '../../../lib/supabase';
import type { ContactMessage } from '../../../types/cms';

interface InboxSectionProps {
  messages: ContactMessage[];
  onRefreshMessages: () => Promise<void>;
}

export const InboxSection: React.FC<InboxSectionProps> = ({ messages, onRefreshMessages }) => {
  const { siteSettings, refresh } = useCMS();
  const { showToast } = useToast();
  const [availabilityStatus, setAvailabilityStatus] = useState(siteSettings.availability_status);
  const [availabilityActive, setAvailabilityActive] = useState(siteSettings.availability_active);
  const [contactEmail, setContactEmail] = useState(siteSettings.contact_email);
  const [whatsappUrl, setWhatsappUrl] = useState(siteSettings.whatsapp_url);
  const [cvUrl, setCvUrl] = useState(siteSettings.cv_url);

  useEffect(() => {
    setAvailabilityStatus(siteSettings.availability_status);
    setAvailabilityActive(siteSettings.availability_active);
    setContactEmail(siteSettings.contact_email);
    setWhatsappUrl(siteSettings.whatsapp_url);
    setCvUrl(siteSettings.cv_url);
  }, [siteSettings]);

  const saveContactConfig = async () => {
    if (!supabase) return;
    const { error } = await supabase
      .from('site_settings')
      .update({
        availability_status: availabilityStatus,
        availability_active: availabilityActive,
        contact_email: contactEmail,
        whatsapp_url: whatsappUrl,
        cv_url: cvUrl,
      })
      .eq('id', 1);
    if (error) showToast(error.message, 'error');
    else {
      await refresh();
      showToast('Contact & Availability settings saved!', 'success');
    }
  };

  const toggleRead = async (msg: ContactMessage) => {
    if (!supabase) return;
    await supabase.from('contact_messages').update({ is_read: !msg.is_read }).eq('id', msg.id);
    await onRefreshMessages();
  };

  const deleteMessage = async (id: string) => {
    if (!supabase) return;
    await supabase.from('contact_messages').delete().eq('id', id);
    await onRefreshMessages();
    showToast('Message deleted.', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Availability & Contact Config */}
      <div className="rounded-2xl border border-[#262626] bg-[#161616] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white">Connect &amp; Availability Settings</h3>
          <button
            type="button"
            onClick={saveContactConfig}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#A3D245] px-4 py-2 text-xs font-bold text-black"
          >
            <Save className="w-3.5 h-3.5" /> Save
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            value={availabilityStatus}
            onChange={(e) => setAvailabilityStatus(e.target.value)}
            placeholder="Availability Status Badge Text"
            className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
          />
          <input
            value={contactEmail}
            onChange={(e) => setContactEmail(e.target.value)}
            placeholder="Contact Email"
            className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
          />
          <input
            value={whatsappUrl}
            onChange={(e) => setWhatsappUrl(e.target.value)}
            placeholder="WhatsApp URL"
            className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
          />
          <input
            value={cvUrl}
            onChange={(e) => setCvUrl(e.target.value)}
            placeholder="Resume / CV PDF URL"
            className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
          />
        </div>
        <label className="flex items-center gap-2 text-xs text-[#A1A1AA] cursor-pointer">
          <input
            type="checkbox"
            checked={availabilityActive}
            onChange={(e) => setAvailabilityActive(e.target.checked)}
            className="accent-[#A3D245]"
          />
          Show green availability pulse badge on Connect page &amp; modal
        </label>
      </div>

      {/* Messages Inbox */}
      <div className="rounded-2xl border border-[#262626] bg-[#161616] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#262626] flex items-center justify-between">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Mail className="w-4 h-4 text-[#A3D245]" />
            Inbox ({messages.length})
          </h3>
        </div>

        {messages.length === 0 ? (
          <div className="p-10 text-center text-xs text-[#A1A1AA]">
            No messages yet. Submissions from the Connect form will appear here.
          </div>
        ) : (
          <div className="divide-y divide-[#262626]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4 ${
                  msg.is_read ? 'opacity-70' : 'bg-[#1A1A1A]/50'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    {!msg.is_read && <span className="w-2 h-2 rounded-full bg-[#A3D245]" />}
                    <span className="text-sm font-bold text-white">{msg.name}</span>
                    <span className="text-xs text-[#A1A1AA]">&lt;{msg.email}&gt;</span>
                  </div>
                  <p className="text-xs font-semibold text-[#A3D245]">{msg.subject}</p>
                  <p className="text-xs text-white/90 whitespace-pre-line pt-1">{msg.message}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleRead(msg)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#141414] border border-[#262626] text-[11px] text-white hover:border-[#A3D245]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#A3D245]" />
                    {msg.is_read ? 'Mark Unread' : 'Mark Read'}
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteMessage(msg.id)}
                    className="p-1.5 rounded-lg bg-[#141414] border border-[#262626] text-[#CF0F0F]"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
