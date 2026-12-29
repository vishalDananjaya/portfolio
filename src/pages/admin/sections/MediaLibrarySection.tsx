import React, { useState } from 'react';
import { Copy, Trash2, Plus } from 'lucide-react';
import { useCMS } from '../../../context/CMSContext';
import { useToast } from '../../../context/ToastContext';
import { supabase, MEDIA_BUCKET } from '../../../lib/supabase';
import { DualImageInput } from '../../../components/common/DualImageInput';
import type { MediaAsset } from '../../../types/cms';

export const MediaLibrarySection: React.FC = () => {
  const { mediaAssets, refresh } = useCMS();
  const { showToast } = useToast();
  const [newUrl, setNewUrl] = useState('');
  const [newName, setNewName] = useState('');

  const addExternal = async () => {
    if (!newUrl.trim() || !supabase) return;
    const { error } = await supabase.from('media_assets').insert({
      name: newName.trim() || 'External Image',
      url: newUrl.trim(),
      source_type: 'external',
    });
    if (error) showToast(error.message, 'error');
    else {
      setNewUrl('');
      setNewName('');
      await refresh();
      showToast('Added to Media Library!', 'success');
    }
  };

  const copyUrl = (url: string) => {
    navigator.clipboard.writeText(url);
    showToast('Image URL copied!', 'success');
  };

  const deleteAsset = async (asset: MediaAsset) => {
    if (!supabase) return;
    if (asset.storage_path) {
      await supabase.storage.from(MEDIA_BUCKET).remove([asset.storage_path]);
    }
    await supabase.from('media_assets').delete().eq('id', asset.id);
    await refresh();
    showToast('Media asset removed.', 'success');
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#262626] bg-[#161616] p-6 space-y-4">
        <h3 className="text-sm font-bold text-white">Upload or Link New Media</h3>
        <DualImageInput
          label="Upload from PC to Supabase Storage or Paste URL"
          value={newUrl}
          onChange={(url) => {
            setNewUrl(url);
            refresh();
          }}
        />
        {newUrl && (
          <div className="flex flex-wrap gap-2">
            <input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Asset label"
              className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
            <button
              type="button"
              onClick={addExternal}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#A3D245] px-4 py-2 text-xs font-bold text-black"
            >
              <Plus className="w-3.5 h-3.5" /> Save External Link to Library
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {mediaAssets.map((asset) => (
          <div
            key={asset.id}
            className="rounded-2xl border border-[#262626] bg-[#161616] overflow-hidden flex flex-col justify-between"
          >
            <div className="h-36 bg-[#0E0E0E]">
              <img src={asset.url} alt={asset.name} className="w-full h-full object-cover" />
            </div>
            <div className="p-3 space-y-2">
              <p className="text-xs font-semibold text-white truncate">{asset.name}</p>
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => copyUrl(asset.url)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#1A1A1A] text-[11px] text-[#A3D245] hover:bg-[#262626]"
                >
                  <Copy className="w-3 h-3" /> Copy URL
                </button>
                <button
                  type="button"
                  onClick={() => deleteAsset(asset)}
                  className="p-1.5 rounded-lg bg-[#1A1A1A] text-[#CF0F0F] hover:bg-[#CF0F0F]/15"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
