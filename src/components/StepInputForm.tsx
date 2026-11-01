import React, { useState, useRef } from 'react';
import {
  Clipboard,
  Check,
  X,
  Sparkles,
  RotateCcw,
  Upload,
  Image as ImageIcon,
} from 'lucide-react';
import { InvoiceFormData, AccountType } from '../types/invoice';
import { UnityLogo } from './UnityLogo';

interface StepInputFormProps {
  formData: InvoiceFormData;
  onChange: (field: keyof InvoiceFormData, value: string) => void;
  onClearField: (field: keyof InvoiceFormData) => void;
  onLoadSample: () => void;
  onResetAll: () => void;
  onToast: (message: string) => void;
  customLogoUrl?: string | null;
  onUploadLogo: (dataUrl: string) => void;
  onRemoveLogo: () => void;
}

export const StepInputForm: React.FC<StepInputFormProps> = ({
  formData,
  onChange,
  onClearField,
  onLoadSample,
  onResetAll,
  onToast,
  customLogoUrl,
  onUploadLogo,
  onRemoveLogo,
}) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const logoFileRef = useRef<HTMLInputElement>(null);

  // Helper to safely paste from clipboard into a specific field
  const handlePaste = async (
    field: keyof InvoiceFormData,
    label: string
  ) => {
    try {
      if (navigator.clipboard && navigator.clipboard.readText) {
        const text = await navigator.clipboard.readText();
        if (text) {
          onChange(field, text.trim());
          setCopiedField(field);
          setTimeout(() => setCopiedField(null), 1500);
          onToast(`Pasted into "${label}"!`);
          return;
        }
      }
      const fallbackText = window.prompt(`Paste your text for "${label}":`);
      if (fallbackText !== null) {
        onChange(field, fallbackText.trim());
        onToast(`Inserted into "${label}"!`);
      }
    } catch {
      const fallbackText = window.prompt(`Paste your text for "${label}":`);
      if (fallbackText !== null) {
        onChange(field, fallbackText.trim());
        onToast(`Inserted into "${label}"!`);
      }
    }
  };

  // Handle logo file selection from device / mobile gallery
  const handleLogoFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const rawData = event.target?.result as string;
      const img = new Image();
      img.onload = () => {
        // Downscale to max 400x400 to keep it crisp and safely fit in localStorage
        const maxDim = 400;
        let width = img.width;
        let height = img.height;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const compressedDataUrl = canvas.toDataURL('image/png', 0.92);
          onUploadLogo(compressedDataUrl);
        } else {
          onUploadLogo(rawData);
        }
      };
      img.src = rawData;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  // 9 fields definition in exact required order
  const fields: Array<{
    id: keyof InvoiceFormData;
    label: string;
    num: number;
    placeholder: string;
    type?: string;
    isSelect?: boolean;
    options?: string[];
  }> = [
    { id: 'accountHolderName', label: 'Account Holder Name', num: 1, placeholder: 'Tasnia Akter' },
    { id: 'whatsappNumber', label: 'WhatsApp Number', num: 2, placeholder: '01776223377' },
    { id: 'idCode', label: 'Sub Admin ID', num: 3, placeholder: 'UE-2026-7845' },
    { id: 'gmailAddress', label: 'Gmail Address', num: 4, placeholder: 'tasniaakter@gmail.com', type: 'email' },
    {
      id: 'accountType',
      label: 'Account Type',
      num: 5,
      placeholder: '',
      isSelect: true,
      options: ['Team Trainer', 'Team Leader'],
    },
    { id: 'stlName', label: 'Senior Team Leader (STL) Name', num: 6, placeholder: 'Sayma Akter' },
    { id: 'loginId', label: 'Login ID', num: 7, placeholder: 'TT-784532' },
    { id: 'accountPassword', label: 'Account Password', num: 8, placeholder: 'Password#2026' },
    { id: 'transactionId', label: 'Transaction ID', num: 9, placeholder: 'TR-6B8C9-654' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-3 max-w-[420px] mx-auto space-y-2.5">
      {/* Sleek Toolbar */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-100">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-blue-600" />
          <h2 className="text-xs sm:text-sm font-black text-slate-900 tracking-tight">
            Account Details Input
          </h2>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onLoadSample}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors cursor-pointer"
          >
            <Sparkles className="w-3 h-3 text-blue-600" />
            <span>Sample Data</span>
          </button>

          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-100 transition-colors cursor-pointer"
            title="Clear all fields"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {/* Sleek Compact Vertical Input Boxes (1 to 9) */}
      <div className="space-y-2">
        {fields.map((f) => {
          const val = formData[f.id] || '';

          if (f.isSelect) {
            return (
              <div key={f.id} className="relative">
                <label
                  htmlFor={f.id}
                  className="block text-[11px] font-bold text-slate-700 mb-0.5 flex items-center justify-between"
                >
                  <span className="flex items-center gap-1">
                    <span className="w-3.5 h-3.5 rounded-full bg-slate-800 text-white text-[9px] font-bold flex items-center justify-center">
                      {f.num}
                    </span>
                    <span>{f.label}</span>
                  </span>
                  <span className="text-[10px] text-blue-600 font-semibold">Select</span>
                </label>
                <select
                  id={f.id}
                  value={formData.accountType}
                  onChange={(e) => onChange('accountType', e.target.value as AccountType)}
                  className="w-full py-1.5 px-3 rounded-lg border border-slate-200 bg-slate-50 text-xs font-bold text-slate-900 outline-none focus:bg-white focus:border-blue-600 transition-all cursor-pointer"
                >
                  {f.options?.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            );
          }

          return (
            <div key={f.id} className="relative">
              <label
                htmlFor={f.id}
                className="block text-[11px] font-bold text-slate-700 mb-0.5 flex items-center justify-between"
              >
                <span className="flex items-center gap-1">
                  <span className="w-3.5 h-3.5 rounded-full bg-slate-800 text-white text-[9px] font-bold flex items-center justify-center">
                    {f.num}
                  </span>
                  <span>{f.label}</span>
                </span>
                {val && (
                  <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-0.5">
                    <Check className="w-2.5 h-2.5" /> Ready
                  </span>
                )}
              </label>

              <div className="relative flex items-center rounded-lg border border-slate-200 bg-slate-50/60 focus-within:bg-white focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-100 transition-all">
                <input
                  id={f.id}
                  type={f.type || 'text'}
                  value={val}
                  onChange={(e) => onChange(f.id, e.target.value)}
                  placeholder={f.placeholder}
                  className="w-full py-1.5 pl-3 pr-16 text-xs text-slate-900 placeholder:text-slate-400 bg-transparent outline-none font-medium"
                />

                <div className="absolute right-1 flex items-center gap-1">
                  {val && (
                    <button
                      type="button"
                      onClick={() => onClearField(f.id)}
                      className="p-1 text-slate-400 hover:text-rose-600 rounded transition-colors"
                      title="Clear field"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handlePaste(f.id, f.label)}
                    className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold transition-all ${
                      copiedField === f.id
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200 shadow-2xs'
                    }`}
                    title="Paste from clipboard"
                  >
                    {copiedField === f.id ? (
                      <Check className="w-2.5 h-2.5" />
                    ) : (
                      <Clipboard className="w-2.5 h-2.5 text-blue-600" />
                    )}
                    <span>Paste</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ===================== LOGO UPLOAD OPTION (AT THE END) ===================== */}
      <div className="pt-2 border-t border-slate-100">
        <div className="rounded-xl border border-blue-200 bg-gradient-to-br from-blue-50/60 via-white to-sky-50/40 p-2.5 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-4 h-4 rounded-full bg-blue-700 text-white text-[10px] font-black flex items-center justify-center">
                ★
              </span>
              <span className="text-xs font-black text-slate-900">
                Upload Platform Logo (গ্যালারি থেকে লোগো)
              </span>
            </div>
            {customLogoUrl && (
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                <Check className="w-2.5 h-2.5" /> Saved
              </span>
            )}
          </div>

          <p className="text-[10px] text-slate-500 leading-tight">
            গ্যালারি থেকে লোগো আপলোড করলে এটি ইনভয়েসে সেট হবে এবং ডিফল্টভাবে সবসময় স্থায়ী থাকবে।
          </p>

          <div className="flex items-center gap-2.5 pt-0.5">
            {/* Logo Preview Badge */}
            <div className="w-10 h-10 rounded-xl bg-slate-900 border border-blue-400/30 overflow-hidden flex items-center justify-center shrink-0 shadow-2xs">
              {customLogoUrl ? (
                <img
                  src={customLogoUrl}
                  alt="Custom Logo"
                  className="w-full h-full object-cover"
                />
              ) : (
                <UnityLogo size={34} />
              )}
            </div>

            <div className="flex-1 flex flex-wrap items-center gap-1.5">
              <input
                type="file"
                ref={logoFileRef}
                accept="image/*"
                onChange={handleLogoFileSelect}
                className="hidden"
                id="gallery-logo-upload-input"
              />
              <button
                type="button"
                onClick={() => logoFileRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-blue-700 hover:bg-blue-800 text-white shadow-xs transition-colors cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>{customLogoUrl ? 'Change Logo' : 'Upload from Gallery'}</span>
              </button>

              {customLogoUrl && (
                <button
                  type="button"
                  onClick={onRemoveLogo}
                  className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold text-rose-600 hover:text-rose-700 hover:bg-rose-50 border border-rose-200 transition-colors cursor-pointer"
                  title="Reset to default logo"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset Default</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

