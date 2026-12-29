import React, { useState, useRef } from 'react';
import { Upload, Link as LinkIcon, X, Loader2, Image as ImageIcon } from 'lucide-react';
import { uploadMediaFile, isSupabaseConfigured } from '../../lib/supabase';
import { useToast } from '../../context/ToastContext';

interface DualImageInputProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  placeholder?: string;
}

export const DualImageInput: React.FC<DualImageInputProps> = ({
  label,
  value,
  onChange,
  placeholder = 'https://images.unsplash.com/...',
}) => {
  const [mode, setMode] = useState<'upload' | 'url'>('upload');
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [previewError, setPreviewError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { showToast } = useToast();

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image file (PNG, JPG, WebP, SVG).', 'error');
      return;
    }

    if (!isSupabaseConfigured) {
      // Local fallback preview using Data URL when Supabase isn't connected yet
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          onChange(reader.result);
          setPreviewError(false);
          showToast('Loaded local preview (connect Supabase for cloud storage).', 'info');
        }
      };
      reader.readAsDataURL(file);
      return;
    }

    setUploading(true);
    try {
      const result = await uploadMediaFile(file);
      onChange(result.url);
      setPreviewError(false);
      showToast('Image uploaded to Supabase Storage!', 'success');
    } catch (err: any) {
      showToast(err?.message || 'Upload failed', 'error');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-medium text-[#A1A1AA]">{label}</label>
        <div className="inline-flex rounded-lg bg-[#0E0E0E] p-0.5 border border-[#262626]">
          <button
            type="button"
            onClick={() => setMode('upload')}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
              mode === 'upload' ? 'bg-[#A3D245] text-black' : 'text-[#A1A1AA] hover:text-white'
            }`}
          >
            <Upload className="w-3 h-3" />
            Upload from PC
          </button>
          <button
            type="button"
            onClick={() => setMode('url')}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
              mode === 'url' ? 'bg-[#A3D245] text-black' : 'text-[#A1A1AA] hover:text-white'
            }`}
          >
            <LinkIcon className="w-3 h-3" />
            Paste Image URL
          </button>
        </div>
      </div>

      {mode === 'upload' ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            handleFiles(e.dataTransfer.files);
          }}
          onClick={() => inputRef.current?.click()}
          className={`cursor-pointer rounded-xl border border-dashed p-4 text-center transition-colors ${
            dragOver
              ? 'border-[#A3D245] bg-[#A3D245]/10'
              : 'border-[#262626] bg-[#0E0E0E] hover:border-[#A3D245]/60'
          }`}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
          />
          {uploading ? (
            <div className="flex items-center justify-center gap-2 text-xs text-[#A3D245] py-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              Compressing & uploading...
            </div>
          ) : (
            <div className="flex flex-col items-center gap-1.5 py-1">
              <Upload className="w-5 h-5 text-[#A3D245]" />
              <p className="text-xs text-white font-medium">
                Click or drag & drop image here
              </p>
              <p className="text-[11px] text-[#A1A1AA]">PNG, JPG, WebP up to 10MB</p>
            </div>
          )}
        </div>
      ) : (
        <input
          type="url"
          value={value}
          onChange={(e) => {
            setPreviewError(false);
            onChange(e.target.value);
          }}
          placeholder={placeholder}
          className="w-full rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white placeholder-[#A1A1AA]/50 focus:border-[#A3D245] focus:outline-none"
        />
      )}

      {value && (
        <div className="relative mt-2 flex items-center gap-3 rounded-xl border border-[#262626] bg-[#141414] p-2">
          <div className="w-14 h-14 rounded-lg overflow-hidden bg-[#0E0E0E] shrink-0 flex items-center justify-center">
            {!previewError ? (
              <img
                src={value}
                alt="Preview"
                onError={() => setPreviewError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <ImageIcon className="w-5 h-5 text-[#CF0F0F]" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-white truncate font-medium">
              {previewError ? 'Image failed to load — check URL' : 'Active image preview'}
            </p>
            <p className="text-[11px] text-[#A1A1AA] truncate">{value}</p>
          </div>
          <button
            type="button"
            onClick={() => onChange('')}
            className="p-1.5 rounded-lg text-[#A1A1AA] hover:text-white hover:bg-[#262626] transition-colors"
            title="Clear image"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
