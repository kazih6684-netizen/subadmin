import { toPng, toJpeg } from 'html-to-image';
import { InvoiceFormData, InvoiceAdminConfig } from '../types/invoice';

export function generateInvoiceImageFilename(
  formData: InvoiceFormData,
  config: InvoiceAdminConfig,
  extension: 'png' | 'jpg' = 'png'
): string {
  const accountTypeFormatted = formData.accountType
    ? formData.accountType.replace(/\s+/g, '_')
    : 'Account';

  const invoiceNum = config.invoiceNumber
    ? config.invoiceNumber.replace(/[^a-zA-Z0-9]/g, '_')
    : 'UE_2407681';

  return `Unity_Earning_${accountTypeFormatted}_Invoice_${invoiceNum}.${extension}`;
}

export interface ImageGenerationResult {
  dataUrl: string;
  blobUrl: string;
  filename: string;
}

/**
 * Converts invoice DOM element into high-resolution PNG/JPG image using html-to-image.
 * Modern SVG ForeignObject rendering supports modern CSS functions like Tailwind v4 oklch(),
 * CSS variables, sub-pixel fonts, and gradients without color parser errors.
 */
export async function downloadInvoiceAsImage(
  element: HTMLElement,
  formData: InvoiceFormData,
  config: InvoiceAdminConfig,
  format: 'png' | 'jpg' = 'png'
): Promise<ImageGenerationResult> {
  const filename = generateInvoiceImageFilename(formData, config, format);

  const options = {
    pixelRatio: 3, // High DPI for crisp text and graphics
    backgroundColor: format === 'jpg' ? '#ffffff' : undefined,
    cacheBust: false,
    skipFonts: true, // Prevents SecurityError on cross-origin Google Fonts stylesheets
    style: {
      boxShadow: 'none',
      margin: '0px',
      border: 'none',
    },
  };

  const dataUrl =
    format === 'jpg'
      ? await toJpeg(element, { ...options, quality: 0.95 })
      : await toPng(element, options);

  // Trigger direct browser download
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();

  setTimeout(() => {
    try {
      document.body.removeChild(link);
    } catch {
      // ignore
    }
  }, 500);

  return {
    dataUrl,
    blobUrl: dataUrl,
    filename,
  };
}
