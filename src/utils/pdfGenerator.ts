import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { InvoiceFormData, InvoiceAdminConfig } from '../types/invoice';

export function generateInvoiceFilename(
  formData: InvoiceFormData,
  config: InvoiceAdminConfig
): string {
  const accountTypeFormatted = formData.accountType
    ? formData.accountType.replace(/\s+/g, '_')
    : 'Account';

  const invoiceNum = config.invoiceNumber
    ? config.invoiceNumber.replace(/[^a-zA-Z0-9]/g, '_')
    : '000001';

  return `Unity_Earning_${accountTypeFormatted}_Invoice_${invoiceNum}.pdf`;
}

/**
 * Converts DOM node into an A4 PDF using html-to-image and jsPDF
 */
export async function downloadInvoiceAsPdf(
  element: HTMLElement,
  formData: InvoiceFormData,
  config: InvoiceAdminConfig
): Promise<void> {
  const imgData = await toPng(element, {
    pixelRatio: 3,
    backgroundColor: '#ffffff',
    cacheBust: true,
    skipFonts: true,
  });

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();

  const margin = 8;
  const contentWidth = pdfWidth - margin * 2;

  // Create temporary image to measure aspect ratio
  const img = new Image();
  img.src = imgData;
  await new Promise((resolve) => {
    img.onload = resolve;
  });

  const contentHeight = (img.height * contentWidth) / img.width;
  const xPos = margin;
  const yPos = contentHeight < (pdfHeight - margin * 2)
    ? Math.max(8, (pdfHeight - contentHeight) / 2)
    : margin;

  pdf.addImage(imgData, 'PNG', xPos, yPos, contentWidth, Math.min(contentHeight, pdfHeight - margin * 2));
  const filename = generateInvoiceFilename(formData, config);
  pdf.save(filename);
}
