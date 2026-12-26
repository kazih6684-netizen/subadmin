import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { InvoiceFormData, InvoiceAdminConfig } from '../types/invoice';
import { UnityLogo } from './UnityLogo';
import { SignatureElement } from './SignatureElement';

interface InvoicePreviewProps {
  formData: InvoiceFormData;
  config: InvoiceAdminConfig;
  innerRef?: React.RefObject<HTMLDivElement | null>;
}

export const InvoicePreview: React.FC<InvoicePreviewProps> = ({
  formData,
  config,
  innerRef,
}) => {
  const invoiceNo = config.invoiceNumber || 'UE-2407681';
  const invoiceDate = config.invoiceDate || 'December 26, 2026';
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  useEffect(() => {
    const payload = [
      'Unity Earning - Sub-Admin Account Invoice',
      `Invoice No: ${invoiceNo}`,
      `Date: ${invoiceDate}`,
      `Account Holder: ${formData.accountHolderName || '-'}`,
      `WhatsApp: ${formData.whatsappNumber || '-'}`,
      `Sub-Admin ID: ${formData.idCode || '-'}`,
      `Account Type: ${formData.accountType || '-'}`,
      `STL: ${formData.stlName || '-'}`,
      `Txn ID: ${formData.transactionId || '-'}`,
    ].join('\n');

    let cancelled = false;
    QRCode.toDataURL(payload, {
      width: 192,
      margin: 1,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#0f2b5b',
        light: '#f1f5f9',
      },
    })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl('');
      });

    return () => {
      cancelled = true;
    };
  }, [
    invoiceNo,
    invoiceDate,
    formData.accountHolderName,
    formData.whatsappNumber,
    formData.idCode,
    formData.accountType,
    formData.stlName,
    formData.transactionId,
  ]);

  const renderRowValue = (
    val: string,
    placeholder: string,
    options?: { mono?: boolean; breakAll?: boolean }
  ) => {
    const hasValue = val && val.trim().length > 0;
    const classes = [
      'text-right min-w-0 leading-tight',
      options?.mono ? 'font-mono tabular-nums text-[10px]' : 'text-[10.5px]',
      options?.breakAll ? 'break-all' : 'break-words',
      hasValue ? 'text-slate-900 font-semibold' : 'text-slate-400 font-normal',
    ].join(' ');

    return <span className={classes}>{hasValue ? val : `[${placeholder}]`}</span>;
  };

  return (
    <div
      ref={innerRef}
      className="invoice-preview-root bg-white w-full max-w-[420px] mx-auto rounded-2xl border border-slate-200/90 shadow-lg select-text overflow-hidden leading-normal"
    >
      {/* ===================== FORMAL NAVY HEADER ===================== */}
      <div className="bg-[#0f2b5b] text-white px-4 sm:px-5 py-2.5 sm:py-3 rounded-t-2xl">
        <div className="flex items-center justify-between gap-2">
          {/* Left: Compact Emblem + Brand Name + Subtitle */}
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
            <UnityLogo customLogoUrl={config.customLogoUrl} size={32} />
            <div className="min-w-0">
              <h1 className="text-[15.5px] sm:text-[18px] font-bold tracking-tight text-white leading-tight whitespace-nowrap">
                Unity Earning
              </h1>
              <p className="text-[9.5px] sm:text-[10px] font-normal text-slate-200/90 leading-tight whitespace-nowrap">
                Official account invoice
              </p>
            </div>
          </div>

          {/* Right: Crisp Outlined Formal Stamp Box */}
          <div className="shrink-0 border border-white/80 px-2 sm:px-2.5 py-1 text-[8px] sm:text-[8.5px] font-bold tracking-[0.05em] text-white uppercase leading-none whitespace-nowrap">
            SUB-ADMIN ACCOUNT
          </div>
        </div>
      </div>

      {/* ===================== MAIN DOCUMENT BODY ===================== */}
      <div className="px-4 sm:px-5 pt-2.5 pb-2 space-y-2.5">
        {/* Highlight Summary Strip (mirrors reference receipt band) */}
        <div className="bg-[#eff3f8] rounded-sm px-3 sm:px-3.5 py-1.5 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[9.5px] font-medium text-slate-600 leading-tight">
              Invoice number
            </div>
            <div className="text-[16px] sm:text-[17.5px] font-extrabold tracking-tight text-[#0f172a] font-mono tabular-nums leading-tight truncate">
              {invoiceNo}
            </div>
          </div>

          <div className="text-right shrink-0">
            <div className="text-[9.5px] font-bold tracking-[0.05em] text-[#0f2b5b] uppercase leading-tight">
              ACTIVE
            </div>
            <div className="text-[9.5px] font-medium text-slate-500 leading-tight tabular-nums">
              {invoiceDate}
            </div>
          </div>
        </div>

        {/* SECTION 1: ACCOUNT INFORMATION */}
        <div>
          <h2 className="text-[11.5px] font-bold text-[#0f2b5b] tracking-tight pb-0.5">
            Account information
          </h2>
          <div className="border-t border-slate-200 divide-y divide-slate-200/80">
            <div className="py-1 flex items-start justify-between gap-3">
              <span className="text-[10.5px] text-slate-500 shrink-0 leading-tight">
                Account holder
              </span>
              {renderRowValue(formData.accountHolderName, 'Account holder name')}
            </div>

            <div className="py-1 flex items-start justify-between gap-3">
              <span className="text-[10.5px] text-slate-500 shrink-0 leading-tight">
                WhatsApp number
              </span>
              {renderRowValue(formData.whatsappNumber, 'WhatsApp number', {
                mono: true,
              })}
            </div>

            <div className="py-1 flex items-start justify-between gap-3">
              <span className="text-[10.5px] text-slate-500 shrink-0 leading-tight">
                Sub-admin ID
              </span>
              {renderRowValue(formData.idCode, 'Sub-admin ID', { mono: true })}
            </div>

            <div className="py-1 flex items-start justify-between gap-3">
              <span className="text-[10.5px] text-slate-500 shrink-0 leading-tight">
                Gmail address
              </span>
              {renderRowValue(formData.gmailAddress, 'Gmail address', {
                breakAll: true,
              })}
            </div>

            <div className="py-1 flex items-start justify-between gap-3">
              <span className="text-[10.5px] text-slate-500 shrink-0 leading-tight">
                Account type
              </span>
              {renderRowValue(formData.accountType || 'Team Trainer', 'Account type')}
            </div>

            <div className="py-1 flex items-start justify-between gap-3">
              <span className="text-[10.5px] text-slate-500 shrink-0 leading-tight">
                Senior team leader
              </span>
              {renderRowValue(formData.stlName, 'STL name')}
            </div>
          </div>
        </div>

        {/* SECTION 2: LOGIN & TRANSACTION */}
        <div>
          <h2 className="text-[11.5px] font-bold text-[#0f2b5b] tracking-tight pb-0.5">
            Login &amp; transaction
          </h2>
          <div className="border-t border-slate-200 divide-y divide-slate-200/80">
            <div className="py-1 flex items-start justify-between gap-3">
              <span className="text-[10.5px] text-slate-500 shrink-0 leading-tight">
                Login ID
              </span>
              {renderRowValue(formData.loginId, 'Enter ID', {
                mono: true,
                breakAll: true,
              })}
            </div>

            <div className="py-1 flex items-start justify-between gap-3">
              <span className="text-[10.5px] text-slate-500 shrink-0 leading-tight">
                Password
              </span>
              {renderRowValue(formData.accountPassword, 'Enter password', {
                mono: true,
                breakAll: true,
              })}
            </div>

            <div className="py-1 flex items-start justify-between gap-3">
              <span className="text-[10.5px] text-slate-500 shrink-0 leading-tight">
                Transaction ID
              </span>
              {renderRowValue(formData.transactionId, 'TR-6B8C9-654', {
                mono: true,
              })}
            </div>

            <div className="py-1 flex items-start justify-between gap-3">
              <span className="text-[10.5px] text-slate-500 shrink-0 leading-tight">
                Date and time
              </span>
              {renderRowValue(config.paymentDate, invoiceDate, {
                mono: false,
              })}
            </div>
          </div>
        </div>

        {/* ===================== VERIFICATION QR & AUTHORIZATION ===================== */}
        <div className="pt-1.5 border-t border-slate-200 flex items-center justify-between gap-2">
          {/* Left: Scannable Verification QR + Compact Reference Lines */}
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-[46px] h-[46px] sm:w-[50px] sm:h-[50px] bg-[#f1f5f9] border border-slate-200/80 rounded-sm p-0.5 shrink-0 flex items-center justify-center">
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt="Invoice verification QR code"
                  className="w-full h-full object-contain"
                />
              ) : (
                <span className="text-[7.5px] font-medium text-slate-500 text-center leading-tight px-0.5">
                  Verify QR
                </span>
              )}
            </div>

            <div className="min-w-0 text-[8.5px] text-slate-600 leading-[1.4] space-y-0.5">
              <p className="truncate">
                Verify:{' '}
                <span className="font-semibold text-slate-900">
                  unityearning.com
                </span>
              </p>
              <p className="truncate">
                No:{' '}
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {invoiceNo}
                </span>
              </p>
              <p className="truncate text-slate-500">
                <span className="tabular-nums">{invoiceDate}</span>
              </p>
            </div>
          </div>

          {/* Right: Official Signature (Jihadul Islam / Admin) */}
          <div className="shrink-0 flex flex-col items-center justify-center">
            <SignatureElement
              customSignatureUrl={config.customSignatureUrl}
              width={0}
              height={0}
              className="w-[114px] h-[38px] sm:w-[130px] sm:h-[42px]"
            />
          </div>
        </div>
      </div>

      {/* ===================== QUIET INSTITUTIONAL FOOTER ===================== */}
      <div className="bg-[#f8fafc] border-t border-slate-200/80 px-4 sm:px-5 py-1.5 flex items-center justify-between gap-2 text-[9px] text-slate-500 rounded-b-2xl">
        <a
          href="https://www.unityearning.com"
          target="_blank"
          rel="noreferrer"
          className="font-medium text-slate-600 hover:text-[#0f2b5b] transition-colors"
        >
          www.unityearning.com
        </a>
        <span aria-hidden="true" className="text-slate-300">
          ·
        </span>
        <span className="text-slate-500 truncate">
          Unity Earning E-Learning Platform
        </span>
      </div>
    </div>
  );
};
