/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  FileText,
  History,
  Sliders,
  Sparkles,
  PlusCircle,
  ShieldCheck,
  Check,
  Info,
  ChevronDown,
  X,
  Download,
} from 'lucide-react';
import { InvoiceFormData, InvoiceAdminConfig, SavedInvoice } from './types/invoice';
import { StepInputForm } from './components/StepInputForm';
import { InvoicePreview } from './components/InvoicePreview';
import { InvoiceActions } from './components/InvoiceActions';
import { AdminSettingsModal } from './components/AdminSettingsModal';
import { InvoiceHistoryModal } from './components/InvoiceHistoryModal';
import { downloadInvoiceAsImage } from './utils/imageGenerator';

const DEFAULT_FORM_DATA: InvoiceFormData = {
  accountHolderName: '',
  idCode: '',
  whatsappNumber: '',
  gmailAddress: '',
  accountType: 'Team Trainer',
  stlName: '',
  loginId: '',
  accountPassword: '',
  transactionId: 'TR-6B8C9-654',
};

const SAMPLE_FORM_DATA: InvoiceFormData = {
  accountHolderName: 'Tasnia Akter',
  idCode: 'UE-2026-7845',
  whatsappNumber: '01776223377',
  gmailAddress: 'tasniaakter@gmail.com',
  accountType: 'Team Trainer',
  stlName: 'Sayma Akter',
  loginId: 'TT-784532',
  accountPassword: 'Password#2026',
  transactionId: 'TR-6B8C9-654',
};

// Generates an updated date/time string matching the reference e.g. "November 1, 2026, 09:32 PM"
function getFormattedDate(date: Date = new Date()): { dateStr: string; fullDateTimeStr: string } {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const month = months[date.getMonth()];
  const day = date.getDate();
  const year = date.getFullYear();

  let hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12;
  const hoursStr = hours.toString().padStart(2, '0');

  return {
    dateStr: `${month} ${day}, ${year}`,
    fullDateTimeStr: `${month} ${day}, ${year}, ${hoursStr}:${minutes} ${ampm}`,
  };
}

export default function App() {
  const currentDates = getFormattedDate();

  // Primary State
  const [formData, setFormData] = useState<InvoiceFormData>(() => {
    const saved = localStorage.getItem('ue_current_form');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_FORM_DATA,
          ...parsed,
          transactionId: parsed.transactionId || 'TR-6B8C9-654',
        };
      } catch {
        return DEFAULT_FORM_DATA;
      }
    }
    return DEFAULT_FORM_DATA;
  });

  const [invoiceCounter, setInvoiceCounter] = useState<number>(() => {
    const saved = localStorage.getItem('ue_invoice_counter');
    return saved ? parseInt(saved, 10) : 1;
  });

  const [config, setConfig] = useState<InvoiceAdminConfig>(() => {
    const savedLogo = localStorage.getItem('ue_custom_logo');
    const defaultPrefix = formData.accountType === 'Team Trainer' ? 'UE-TT' : 'UE-TL';
    const initCounter = parseInt(localStorage.getItem('ue_invoice_counter') || '1', 10);
    return {
      invoiceNumber: `${defaultPrefix}-${String(initCounter).padStart(6, '0')}`,
      invoiceDate: currentDates.dateStr,
      paymentDate: currentDates.fullDateTimeStr,
      registrationFee: 599,
      currency: '৳',
      paymentMethod: 'ROCKET',
      paymentStatus: 'PAID',
      authorizedName: 'Jihadul Islam',
      authorizedRole: 'Admin, Unity Earning',
      customLogoUrl: savedLogo || null,
      customSignatureUrl: null,
      showPassword: false,
    };
  });

  const [history, setHistory] = useState<SavedInvoice[]>(() => {
    const saved = localStorage.getItem('ue_invoice_history');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return [];
      }
    }
    return [];
  });

  // UI States
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [savedImageResult, setSavedImageResult] = useState<{
    dataUrl: string;
    filename: string;
  } | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  // DOM Refs
  const formRef = useRef<HTMLDivElement | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);

  // Save current form state to localStorage
  useEffect(() => {
    localStorage.setItem('ue_current_form', JSON.stringify(formData));
    setIsSaved(false);
  }, [formData]);

  // Sync invoice number prefix when account type changes if not manually modified
  useEffect(() => {
    const prefix = formData.accountType === 'Team Trainer' ? 'UE-TT' : 'UE-TL';
    const currentNum = String(invoiceCounter).padStart(6, '0');
    setConfig((prev) => {
      // If current invoiceNumber matches either prefix format, update prefix
      if (prev.invoiceNumber.startsWith('UE-TT-') || prev.invoiceNumber.startsWith('UE-TL-')) {
        return {
          ...prev,
          invoiceNumber: `${prefix}-${currentNum}`,
        };
      }
      return prev;
    });
  }, [formData.accountType, invoiceCounter]);

  // Save history to localStorage
  useEffect(() => {
    localStorage.setItem('ue_invoice_history', JSON.stringify(history));
  }, [history]);

  // Show temporary toast message
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  // Form Field Change handler
  const handleFieldChange = (field: keyof InvoiceFormData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Clear single field
  const handleClearField = (field: keyof InvoiceFormData) => {
    setFormData((prev) => ({
      ...prev,
      [field]: '',
    }));
    triggerToast(`Cleared field`);
  };

  // Load sample demo data
  const handleLoadSample = () => {
    setFormData(SAMPLE_FORM_DATA);
    triggerToast('Sample account details loaded!');
  };

  // Reset form - direct reset without window.confirm so it never gets blocked by iframe sandboxes
  const handleResetAll = () => {
    setFormData(DEFAULT_FORM_DATA);
    localStorage.removeItem('ue_current_form');
    triggerToast('All fields cleared!');
  };

  // Upload and persist custom logo
  const handleUploadLogo = (dataUrl: string) => {
    try {
      localStorage.setItem('ue_custom_logo', dataUrl);
    } catch (e) {
      console.warn('Could not cache logo in localStorage', e);
    }
    setConfig((prev) => ({ ...prev, customLogoUrl: dataUrl }));
    triggerToast('Logo uploaded & saved permanently!');
  };

  // Reset logo back to default vector emblem
  const handleRemoveLogo = () => {
    localStorage.removeItem('ue_custom_logo');
    setConfig((prev) => ({ ...prev, customLogoUrl: null }));
    triggerToast('Reset to default Unity Earning logo');
  };

  // Create New Invoice Session (Increments invoice number)
  const handleNewInvoiceSession = () => {
    const nextCounter = invoiceCounter + 1;
    setInvoiceCounter(nextCounter);
    localStorage.setItem('ue_invoice_counter', String(nextCounter));

    const prefix = formData.accountType === 'Team Trainer' ? 'UE-TT' : 'UE-TL';
    const newNum = `${prefix}-${String(nextCounter).padStart(6, '0')}`;
    const newDates = getFormattedDate();

    setConfig((prev) => ({
      ...prev,
      invoiceNumber: newNum,
      invoiceDate: newDates.dateStr,
      paymentDate: newDates.fullDateTimeStr,
    }));

    setFormData(DEFAULT_FORM_DATA);
    triggerToast(`Created new invoice session: ${newNum}`);
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Save Invoice to History
  const handleSaveInvoice = () => {
    const newRecord: SavedInvoice = {
      id: Date.now().toString(),
      formData: { ...formData },
      config: { ...config },
      createdAt: new Date().toISOString(),
      invoiceNumber: config.invoiceNumber,
    };

    setHistory((prev) => [newRecord, ...prev]);
    setIsSaved(true);
    triggerToast(`Invoice ${config.invoiceNumber} saved to History!`);
  };

  // Download high-resolution Invoice Image (PNG/JPG)
  const handleDownloadImage = async (format: 'png' | 'jpg' = 'png') => {
    if (!previewRef.current) return;
    setIsGeneratingImage(true);

    try {
      const res = await downloadInvoiceAsImage(previewRef.current, formData, config, format);

      // Auto-save to history on download
      handleSaveInvoice();
      setSavedImageResult({ dataUrl: res.dataUrl, filename: res.filename });
      triggerToast(`Invoice image (${format.toUpperCase()}) downloaded!`);
    } catch (error) {
      console.error('Image Generation failed:', error);
      triggerToast('Failed to generate image. Please try again.');
    } finally {
      setIsGeneratingImage(false);
    }
  };

  // Print Invoice
  const handlePrint = () => {
    window.print();
  };

  // Scroll smoothly to input form
  const handleScrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Scroll smoothly to preview
  const handleScrollToPreview = () => {
    previewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Load invoice from history
  const handleSelectFromHistory = (item: SavedInvoice) => {
    setFormData(item.formData);
    setConfig(item.config);
    triggerToast(`Loaded invoice ${item.invoiceNumber}`);
    previewRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Delete invoice from history
  const handleDeleteFromHistory = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
    triggerToast('Invoice deleted from history');
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans antialiased py-5 px-3 sm:px-4">
      {/* ========================================================
          CLEAN WORKSPACE LAYOUT
          1. Step-by-Step Input Form
          2. Live Invoice Preview
          3. Download Button
      ======================================================== */}
      <main className="max-w-[420px] mx-auto space-y-4">
        {/* Brand Bar / Settings Access */}
        <div className="flex items-center justify-between px-1 no-print">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-blue-900 text-white font-black text-xs flex items-center justify-center shadow-xs">
              UE
            </div>
            <span className="text-sm font-extrabold text-slate-800">
              Unity Earning Invoice
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleNewInvoiceSession}
              className="px-2.5 py-1 rounded-lg text-[10px] font-bold text-slate-600 bg-white hover:bg-slate-50 border border-slate-200 transition-colors shadow-2xs"
              title="New Invoice"
            >
              + New
            </button>
            <button
              type="button"
              onClick={() => setIsSettingsOpen(true)}
              className="p-1 rounded-lg text-slate-500 hover:text-slate-800 bg-white border border-slate-200 transition-colors shadow-2xs"
              title="Settings"
            >
              <Sliders className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* STEP-BY-STEP INPUT FORM */}
        <section ref={formRef} className="no-print">
          <StepInputForm
            formData={formData}
            onChange={handleFieldChange}
            onClearField={handleClearField}
            onLoadSample={handleLoadSample}
            onResetAll={handleResetAll}
            onToast={triggerToast}
            customLogoUrl={config.customLogoUrl}
            onUploadLogo={handleUploadLogo}
            onRemoveLogo={handleRemoveLogo}
          />
        </section>

        {/* BOTTOM SECTION: LIVE INVOICE PREVIEW */}
        <section className="space-y-3 pt-2">
          {/* Render the printable / exportable Invoice Container */}
          <div className="print-invoice-wrapper flex justify-center">
            <InvoicePreview
              innerRef={previewRef}
              formData={formData}
              config={config}
            />
          </div>

          {/* Action Button Directly Below the Live Invoice Preview */}
          <InvoiceActions
            formData={formData}
            config={config}
            onDownloadImage={handleDownloadImage}
            isGeneratingImage={isGeneratingImage}
          />
        </section>
      </main>

      {/* ========================================================
          MODALS & DRAWERS
      ======================================================== */}
      <AdminSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        config={config}
        onUpdateConfig={(updates) => {
          if (updates.customLogoUrl !== undefined) {
            if (updates.customLogoUrl) {
              try {
                localStorage.setItem('ue_custom_logo', updates.customLogoUrl);
              } catch (e) {
                console.warn('Could not cache logo in localStorage', e);
              }
            } else {
              localStorage.removeItem('ue_custom_logo');
            }
          }
          setConfig((prev) => ({ ...prev, ...updates }));
        }}
        onResetToDefaults={() => {
          const defaultPrefix = formData.accountType === 'Team Trainer' ? 'UE-TT' : 'UE-TL';
          const dates = getFormattedDate();
          localStorage.removeItem('ue_custom_logo');
          setConfig({
            invoiceNumber: `${defaultPrefix}-${String(invoiceCounter).padStart(6, '0')}`,
            invoiceDate: dates.dateStr,
            paymentDate: dates.fullDateTimeStr,
            registrationFee: 599,
            currency: '৳',
            paymentMethod: 'ROCKET',
            paymentStatus: 'PAID',
            authorizedName: 'Jihadul Islam',
            authorizedRole: 'Admin, Unity Earning',
            customLogoUrl: null,
            customSignatureUrl: null,
            showPassword: false,
          });
          triggerToast('Settings reset to defaults');
        }}
        onToast={triggerToast}
      />

      <InvoiceHistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onSelectInvoice={handleSelectFromHistory}
        onDeleteInvoice={handleDeleteFromHistory}
        onClearAll={() => {
          setHistory([]);
          localStorage.removeItem('ue_invoice_history');
          triggerToast('Invoice history cleared');
        }}
      />

      {/* Direct Image Save & Preview Modal */}
      {savedImageResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-sm w-full p-4 flex flex-col space-y-3 animate-in fade-in zoom-in-95 duration-150 text-center">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Invoice Image Downloaded</span>
              </div>
              <button
                type="button"
                onClick={() => setSavedImageResult(null)}
                className="p-1 rounded-md text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-xl overflow-hidden border border-slate-200/80 shadow-inner bg-slate-900/5 p-2 flex items-center justify-center max-h-[320px]">
              <img
                src={savedImageResult.dataUrl}
                alt="Downloaded Invoice"
                className="object-contain max-h-[300px] w-auto shadow-md rounded-2xl"
              />
            </div>

            <p className="text-[11px] text-slate-500 leading-tight">
              মোবাইলে সরাসরি গ্যালারিতে নিতে ছবির উপরে আঙুল দিয়ে চেপে ধরে <b>Save Image</b> অথবা নিচের বাটনে ক্লিক করুন।
            </p>

            <div className="flex gap-2">
              <a
                href={savedImageResult.dataUrl}
                download={savedImageResult.filename}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-2 px-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save to Device</span>
              </a>
              <button
                type="button"
                onClick={() => setSavedImageResult(null)}
                className="py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          FLOATING NOTIFICATION TOAST
      ======================================================== */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-slate-900 text-white text-xs sm:text-sm font-semibold shadow-2xl border border-slate-700/80 animate-in fade-in slide-in-from-bottom-4 duration-200">
          <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
            <Check className="w-3.5 h-3.5" />
          </div>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
