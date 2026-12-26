import React, { useRef, useState } from 'react';
import {
  X,
  Sliders,
  Upload,
  RotateCcw,
  Check,
  Image as ImageIcon,
  PenTool,
  Calendar,
  CreditCard,
  UserCheck,
} from 'lucide-react';
import { InvoiceAdminConfig } from '../types/invoice';

interface AdminSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: InvoiceAdminConfig;
  onUpdateConfig: (newConfig: Partial<InvoiceAdminConfig>) => void;
  onResetToDefaults: () => void;
  onToast: (msg: string) => void;
}

export const AdminSettingsModal: React.FC<AdminSettingsModalProps> = ({
  isOpen,
  onClose,
  config,
  onUpdateConfig,
  onResetToDefaults,
  onToast,
}) => {
  const logoInputRef = useRef<HTMLInputElement>(null);
  const sigInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  // Handle logo file upload
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        onUpdateConfig({ customLogoUrl: reader.result as string });
        onToast('Custom logo uploaded successfully!');
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle signature file upload
  const handleSignatureUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        onUpdateConfig({ customSignatureUrl: reader.result as string });
        onToast('Custom signature uploaded successfully!');
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 max-w-lg w-full max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
              <Sliders className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Admin Invoice Settings</h3>
              <p className="text-xs text-slate-500">Customize fee, payment methods, signatures & branding</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-xs sm:text-sm">
          {/* Invoice Number & Date */}
          <div className="space-y-3">
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider text-blue-900">
              Invoice Meta
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Invoice Number</label>
                <input
                  type="text"
                  value={config.invoiceNumber}
                  onChange={(e) => onUpdateConfig({ invoiceNumber: e.target.value })}
                  placeholder="UE-2407681"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 font-mono font-bold text-slate-900 focus:bg-white focus:border-blue-600 outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Invoice Date</label>
                <input
                  type="text"
                  value={config.invoiceDate}
                  onChange={(e) => onUpdateConfig({ invoiceDate: e.target.value })}
                  placeholder="November 1, 2026"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-900 focus:bg-white focus:border-blue-600 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Payment Settings */}
          <div className="space-y-3 pt-2 border-t border-slate-100">
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider text-blue-900">
              Payment Configuration
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Fee Amount</label>
                <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50/50 overflow-hidden">
                  <span className="px-2.5 font-bold text-slate-500 bg-slate-100">{config.currency}</span>
                  <input
                    type="number"
                    value={config.registrationFee}
                    onChange={(e) => onUpdateConfig({ registrationFee: Number(e.target.value) || 0 })}
                    className="w-full py-2 px-2 font-bold text-slate-900 outline-none bg-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Method</label>
                <select
                  value={config.paymentMethod}
                  onChange={(e) => onUpdateConfig({ paymentMethod: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 font-bold text-slate-900 focus:bg-white outline-none cursor-pointer"
                >
                  <option value="ROCKET">ROCKET</option>
                  <option value="BKASH">BKASH</option>
                  <option value="NAGAD">NAGAD</option>
                  <option value="BANK TRANSFER">BANK TRANSFER</option>
                  <option value="UPAY">UPAY</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Status</label>
                <select
                  value={config.paymentStatus}
                  onChange={(e) => onUpdateConfig({ paymentStatus: e.target.value as 'PAID' | 'PENDING' })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 font-bold text-emerald-700 focus:bg-white outline-none cursor-pointer"
                >
                  <option value="PAID">PAID</option>
                  <option value="PENDING">PENDING</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Payment Date & Time</label>
              <input
                type="text"
                value={config.paymentDate}
                onChange={(e) => onUpdateConfig({ paymentDate: e.target.value })}
                placeholder="November 1, 2026, 09:32 PM"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-900 focus:bg-white focus:border-blue-600 outline-none"
              />
            </div>
          </div>

          {/* Authorization Settings */}
          <div className="space-y-3 pt-2 border-t border-slate-100">
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider text-blue-900">
              Authorization & Branding
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Authorized Person</label>
                <input
                  type="text"
                  value={config.authorizedName}
                  onChange={(e) => onUpdateConfig({ authorizedName: e.target.value })}
                  placeholder="Jihadul Islam"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 font-bold text-slate-900 focus:bg-white outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Designation</label>
                <input
                  type="text"
                  value={config.authorizedRole}
                  onChange={(e) => onUpdateConfig({ authorizedRole: e.target.value })}
                  placeholder="Admin, Unity Earning"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-900 focus:bg-white outline-none"
                />
              </div>
            </div>

            {/* Custom Logo Upload */}
            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/80 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                  <ImageIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Company Logo</div>
                  <div className="text-xs text-slate-500">
                    {config.customLogoUrl ? 'Custom logo active' : 'Official Unity Earning vector emblem'}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="file"
                  ref={logoInputRef}
                  onChange={handleLogoUpload}
                  accept="image/*"
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => logoInputRef.current?.click()}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 transition-colors"
                >
                  Upload
                </button>
                {config.customLogoUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      onUpdateConfig({ customLogoUrl: null });
                      onToast('Reset to default logo');
                    }}
                    className="p-1.5 text-rose-500 hover:text-rose-700"
                    title="Reset to default emblem"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Custom Signature Upload */}
            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/80 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                  <PenTool className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Admin Signature</div>
                  <div className="text-xs text-slate-500">
                    {config.customSignatureUrl ? 'Custom signature active' : 'Default Jihadul Islam (Admin) signature'}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="file"
                  ref={sigInputRef}
                  onChange={handleSignatureUpload}
                  accept="image/*"
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => sigInputRef.current?.click()}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 transition-colors"
                >
                  Upload
                </button>
                {config.customSignatureUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      onUpdateConfig({ customSignatureUrl: null });
                      onToast('Reset to default signature');
                    }}
                    className="p-1.5 text-rose-500 hover:text-rose-700"
                    title="Reset to default signature"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <button
            type="button"
            onClick={onResetToDefaults}
            className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
          >
            Reset All to Defaults
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs tracking-wide shadow-sm"
          >
            Apply & Close
          </button>
        </div>
      </div>
    </div>
  );
};
