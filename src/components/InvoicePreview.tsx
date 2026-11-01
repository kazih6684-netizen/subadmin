import React from 'react';
import {
  User,
  Phone,
  Mail,
  Briefcase,
  Users,
  KeyRound,
  Calendar,
  Globe,
  Star,
  CheckCircle2,
  FileBadge,
} from 'lucide-react';
import { InvoiceFormData, InvoiceAdminConfig } from '../types/invoice';
import { UnityLogo } from './UnityLogo';
import { SignatureElement } from './SignatureElement';
import { RosetteSeal } from './RosetteSeal';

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
  const isTrainer = formData.accountType === 'Team Trainer';
  const roleTitle = isTrainer ? 'TEAM TRAINER ACCOUNT' : 'TEAM LEADER ACCOUNT';

  const renderValue = (val: string, placeholder: string) => {
    if (val && val.trim().length > 0) {
      return <span className="text-slate-900 font-bold truncate">{val}</span>;
    }
    return <span className="text-slate-400 italic text-[9px] font-normal truncate">[{placeholder}]</span>;
  };

  return (
    <div
      ref={innerRef}
      className="invoice-preview-root bg-white w-full max-w-[420px] mx-auto rounded-2xl border border-slate-200/90 shadow-xl select-text transition-all leading-normal overflow-hidden"
    >
      {/* ===================== TOP HEADER (BALANCED & PERFECTLY FRAMED) ===================== */}
      <div className="relative bg-gradient-to-r from-[#03173d] via-[#082969] to-[#03173d] text-white pt-3 pb-3.5 px-3 sm:px-3.5 rounded-t-2xl">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-400/10 rounded-full blur-xl pointer-events-none" />

        <div className="relative flex items-center justify-between gap-2">
          {/* Left: Emblem + Company Name */}
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <UnityLogo customLogoUrl={config.customLogoUrl} size={42} />
            <div className="flex flex-col min-w-0">
              <h1 className="text-[12px] sm:text-[13.5px] font-black tracking-wide text-white leading-tight uppercase whitespace-nowrap">
                UNITY EARNING
              </h1>
              <span className="text-[8px] sm:text-[8.5px] font-bold tracking-wider text-sky-200 uppercase leading-none mt-0.5 whitespace-nowrap">
                E-LEARNING PLATFORM
              </span>
              <div className="flex items-center gap-1.5 text-[7px] sm:text-[7.5px] font-semibold text-slate-200 mt-1 leading-none whitespace-nowrap">
                <span>Learn</span>
                <span className="w-1 h-1 rounded-full bg-emerald-400 inline-block" />
                <span>Grow</span>
                <span className="w-1 h-1 rounded-full bg-emerald-400 inline-block" />
                <span>Earn</span>
              </div>
            </div>
          </div>

          {/* Right: INVOICE title, Date, and Invoice Number Badge */}
          <div className="flex flex-col items-end text-right shrink-0">
            <span className="text-sm sm:text-base font-black tracking-wider text-white uppercase leading-tight drop-shadow-xs">
              INVOICE
            </span>
            <div className="flex items-center justify-end gap-1 text-[8.5px] text-sky-100 font-medium mt-0.5">
              <Calendar className="w-2.5 h-2.5 text-sky-300 shrink-0" />
              <span>{config.invoiceDate || 'November 1, 2026'}</span>
            </div>
            <div className="mt-0.5 inline-flex items-center px-2 py-0.5 rounded-full bg-[#0284c7] text-white text-[8px] sm:text-[8.5px] font-extrabold shadow-xs tracking-wide border border-sky-300/40 whitespace-nowrap">
              Invoice No: {config.invoiceNumber || (isTrainer ? 'UE-TT-000001' : 'UE-TL-000001')}
            </div>
          </div>
        </div>
      </div>

      {/* ===================== SUB-ADMIN PILL BANNER ===================== */}
      <div className="flex justify-center -mt-2.5 relative z-10 px-2">
        <div className="bg-[#08265b] text-white text-[9.5px] font-black uppercase px-4 py-1 rounded-full tracking-wider shadow-sm border-2 border-white flex items-center leading-none">
          <span>SUB-ADMIN ACCOUNT</span>
        </div>
      </div>

      {/* ===================== COMPACT BODY CONTAINER ===================== */}
      <div className="p-2 space-y-1.5 text-slate-800">
        {/* SECTION 1: ACCOUNT INFORMATION
            Required order:
            1. Account Holder
            2. WhatsApp Number
            3. Sub Admin ID
            4. Gmail Address
            5. Account Type
            6. Senior Team Leader (STL)
        */}
        <div className="bg-white rounded-lg border border-blue-100 shadow-2xs overflow-hidden">
          <div className="px-2.5 py-1 flex items-center justify-between border-b border-blue-50 bg-slate-50/80">
            <div className="flex items-center gap-1">
              <div className="w-3.5 h-3.5 rounded-full bg-emerald-600 flex items-center justify-center text-white">
                <CheckCircle2 className="w-2.5 h-2.5" />
              </div>
              <h2 className="text-[9.5px] font-black tracking-wide text-emerald-800 uppercase">
                ACCOUNT INFORMATION
              </h2>
            </div>
            <div className="flex items-center gap-0.5 px-1.5 py-0.2 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 text-[8px] font-bold leading-none">
              <span className="w-1 h-1 rounded-full bg-emerald-600" />
              <span>ACTIVE</span>
            </div>
          </div>

          <div className="divide-y divide-slate-100 text-[9.5px]">
            {/* 1. Account Holder */}
            <div className="flex items-center justify-between px-2.5 py-0.5 hover:bg-slate-50/50">
              <div className="flex items-center gap-1 text-slate-600 font-medium w-32 shrink-0">
                <User className="w-2.5 h-2.5 text-blue-600 shrink-0" />
                <span>Account Holder</span>
              </div>
              <div className="text-right flex-1 pl-2 truncate">
                {renderValue(formData.accountHolderName, 'Account Holder Name')}
              </div>
            </div>

            {/* 2. WhatsApp Number */}
            <div className="flex items-center justify-between px-2.5 py-0.5 hover:bg-slate-50/50">
              <div className="flex items-center gap-1 text-slate-600 font-medium w-32 shrink-0">
                <Phone className="w-2.5 h-2.5 text-emerald-600 shrink-0" />
                <span>WhatsApp Number</span>
              </div>
              <div className="text-right flex-1 pl-2 font-mono truncate">
                {renderValue(formData.whatsappNumber, 'WhatsApp Number')}
              </div>
            </div>

            {/* 3. Sub Admin ID */}
            <div className="flex items-center justify-between px-2.5 py-0.5 hover:bg-slate-50/50">
              <div className="flex items-center gap-1 text-slate-600 font-medium w-32 shrink-0">
                <FileBadge className="w-2.5 h-2.5 text-sky-600 shrink-0" />
                <span>Sub Admin ID</span>
              </div>
              <div className="text-right flex-1 pl-2 font-mono font-bold text-slate-900 truncate">
                {renderValue(formData.idCode, 'Sub Admin ID')}
              </div>
            </div>

            {/* 4. Gmail Address - with full multi-line wrap so entire email is always visible */}
            <div className="flex items-center justify-between px-2.5 py-0.5 hover:bg-slate-50/50">
              <div className="flex items-center gap-1 text-slate-600 font-medium w-32 shrink-0">
                <Mail className="w-2.5 h-2.5 text-indigo-600 shrink-0" />
                <span>Gmail Address</span>
              </div>
              <div className="text-right flex-1 pl-2 font-medium break-all text-[9px] leading-tight">
                {formData.gmailAddress && formData.gmailAddress.trim() ? (
                  <span className="text-slate-900 font-bold">{formData.gmailAddress}</span>
                ) : (
                  <span className="text-slate-400 italic text-[8.5px] font-normal">[Gmail Address]</span>
                )}
              </div>
            </div>

            {/* 5. Account Type */}
            <div className="flex items-center justify-between px-2.5 py-0.5 hover:bg-slate-50/50">
              <div className="flex items-center gap-1 text-slate-600 font-medium w-32 shrink-0">
                <Briefcase className="w-2.5 h-2.5 text-amber-600 shrink-0" />
                <span>Account Type</span>
              </div>
              <div className="text-right flex-1 pl-2">
                <span className="font-bold text-blue-900">
                  {formData.accountType || 'Team Trainer'}
                </span>
              </div>
            </div>

            {/* 6. Senior Team Leader (STL) */}
            <div className="flex items-center justify-between px-2.5 py-0.5 hover:bg-slate-50/50">
              <div className="flex items-center gap-1 text-slate-600 font-medium w-32 shrink-0">
                <Users className="w-2.5 h-2.5 text-purple-600 shrink-0" />
                <span>Senior Team Leader (STL)</span>
              </div>
              <div className="text-right flex-1 pl-2 truncate">
                {renderValue(formData.stlName, 'STL Name')}
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2: ACCOUNT LOGIN & TRANSACTION INFORMATION */}
        <div className="bg-gradient-to-r from-blue-50/90 via-sky-50/80 to-blue-50/90 rounded-lg border border-blue-200/90 p-1.5 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <div className="w-3.5 h-3.5 rounded bg-blue-700 text-white flex items-center justify-center">
                <KeyRound className="w-2 h-2" />
              </div>
              <h2 className="text-[9.5px] font-black tracking-wide text-blue-950 uppercase leading-none">
                ACCOUNT LOGIN INFORMATION
              </h2>
            </div>

            {/* Transaction ID Badge */}
            <div className="flex items-center gap-1 text-[8.5px] font-bold text-slate-700 bg-white/90 px-1.5 py-0.2 rounded border border-blue-100">
              <span className="text-blue-700 font-black"># Txn ID:</span>
              <span className="font-mono text-slate-900">
                {renderValue(formData.transactionId, 'TR-6B8C9-654')}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1.5 bg-white/95 rounded-md p-1.5 border border-blue-100 items-start">
            {/* Login ID - allows wrapping to second line cleanly for emails */}
            <div className="min-w-0 pr-1 flex flex-col justify-start">
              <span className="text-[8px] font-semibold text-slate-500 uppercase leading-tight">
                Login ID:
              </span>
              <div className="font-mono font-bold text-slate-900 text-[9px] break-all leading-tight mt-0.5">
                {formData.loginId && formData.loginId.trim() ? (
                  <span>{formData.loginId}</span>
                ) : (
                  <span className="text-slate-400 italic text-[8.5px] font-normal">[Enter ID]</span>
                )}
              </div>
            </div>

            {/* Password - VISIBLE */}
            <div className="min-w-0 border-l border-slate-200 pl-2 flex flex-col justify-start">
              <span className="text-[8px] font-semibold text-slate-500 uppercase leading-tight">
                Password:
              </span>
              <div className="font-mono font-bold text-slate-900 text-[9px] break-all leading-tight mt-0.5">
                {formData.accountPassword && formData.accountPassword.trim() ? (
                  <span>{formData.accountPassword}</span>
                ) : (
                  <span className="text-slate-400 italic text-[8.5px] font-normal">[Enter Pass]</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 3: AUTHORIZED BY (PROMINENT J SIGNATURE + ROSETTE + THANK YOU) */}
        <div className="bg-gradient-to-r from-blue-50/60 via-slate-50 to-emerald-50/40 rounded-lg border border-blue-100 py-1 px-2.5 flex items-center justify-between gap-1.5">
          {/* Admin Signature */}
          <div className="flex items-center gap-1">
            <div className="flex flex-col items-start leading-none">
              <SignatureElement customSignatureUrl={config.customSignatureUrl} width={68} height={24} />
              <div className="mt-0.5">
                <span className="text-[7px] font-bold text-slate-400 uppercase block leading-none">
                  AUTHORIZED BY
                </span>
                <span className="text-[10px] font-black text-blue-950 block leading-tight">
                  {config.authorizedName || 'Jihadul Islam'}
                </span>
                <span className="text-[7.5px] font-semibold text-slate-500 block leading-none">
                  {config.authorizedRole || 'Admin, Unity Earning'}
                </span>
              </div>
            </div>
          </div>

          {/* Center Verified Rosette */}
          <div className="flex flex-col items-center justify-center shrink-0">
            <RosetteSeal size={30} />
          </div>

          {/* Small Thank You Note */}
          <div className="text-right leading-none">
            <div className="font-script text-base text-blue-950 font-bold tracking-wide">
              Thank You!
            </div>
            <p className="text-[7.5px] text-slate-500 font-medium max-w-[120px] mt-0.5 leading-tight">
              We appreciate your trust in Unity Earning.
            </p>
          </div>
        </div>
      </div>

      {/* ===================== FOOTER WAVE & SLOGAN ===================== */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#03173d] via-[#082969] to-[#03173d] text-white rounded-b-2xl">
        <div className="h-0.5 bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-400" />
        <div className="px-3 py-1.5 flex items-center justify-between gap-1 text-[8.5px] font-semibold tracking-wide leading-none">
          <div className="flex items-center gap-1 text-sky-200">
            <Globe className="w-2 h-2 text-sky-300" />
            <a
              href="https://www.unityearning.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors underline decoration-sky-400/50"
            >
              www.unityearning.com
            </a>
          </div>

          <div className="text-slate-400">|</div>

          <div className="flex items-center gap-0.5 text-emerald-300">
            <Star className="w-2 h-2 fill-amber-400 text-amber-400" />
            <span>Your Success, Our Priority</span>
          </div>
        </div>
      </div>
    </div>
  );
};
