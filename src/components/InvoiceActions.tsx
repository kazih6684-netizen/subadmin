import React, { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { InvoiceFormData, InvoiceAdminConfig } from '../types/invoice';

interface InvoiceActionsProps {
  formData: InvoiceFormData;
  config: InvoiceAdminConfig;
  onDownloadImage: (format: 'png' | 'jpg') => Promise<void>;
  isGeneratingImage: boolean;
}

export const InvoiceActions: React.FC<InvoiceActionsProps> = ({
  onDownloadImage,
  isGeneratingImage,
}) => {
  const [format, setFormat] = useState<'png' | 'jpg'>('png');

  return (
    <div className="w-full max-w-[420px] mx-auto space-y-2 no-print pt-1">
      {/* DIRECT IMAGE DOWNLOAD BUTTON (ONLY BUTTON - NO EXTRA BUTTONS BELOW) */}
      <div className="flex items-center gap-1.5 bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 rounded-xl p-1 shadow-md hover:shadow-lg transition-all">
        <button
          type="button"
          onClick={() => onDownloadImage(format)}
          disabled={isGeneratingImage}
          className="flex-1 py-3 px-4 text-white font-black text-sm sm:text-base tracking-wide flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-wait"
        >
          {isGeneratingImage ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-sky-200" />
              <span>Downloading Image...</span>
            </>
          ) : (
            <>
              <Download className="w-4 h-4 text-sky-300" />
              <span>DOWNLOAD INVOICE</span>
            </>
          )}
        </button>

        {/* Format Selector (PNG / JPG) */}
        <div className="flex items-center bg-black/25 rounded-lg p-0.5 text-[11px] font-bold text-white shrink-0 mr-1">
          <button
            type="button"
            onClick={() => setFormat('png')}
            className={`px-2 py-1 rounded transition-colors cursor-pointer ${
              format === 'png' ? 'bg-white text-blue-900 shadow-2xs' : 'text-sky-200 hover:text-white'
            }`}
          >
            PNG
          </button>
          <button
            type="button"
            onClick={() => setFormat('jpg')}
            className={`px-2 py-1 rounded transition-colors cursor-pointer ${
              format === 'jpg' ? 'bg-white text-blue-900 shadow-2xs' : 'text-sky-200 hover:text-white'
            }`}
          >
            JPG
          </button>
        </div>
      </div>
    </div>
  );
};
