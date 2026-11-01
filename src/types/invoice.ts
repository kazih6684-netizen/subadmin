export type AccountType = 'Team Leader' | 'Team Trainer';

export interface InvoiceFormData {
  // ACCOUNT INFORMATION (Fields 1-6)
  accountHolderName: string;
  idCode: string;
  whatsappNumber: string;
  gmailAddress: string;
  accountType: AccountType;
  stlName: string;

  // ACCOUNT LOGIN INFORMATION (Fields 7-8)
  loginId: string;
  accountPassword: string;

  // TRANSACTION INFORMATION (Field 9)
  transactionId: string;
}

export interface InvoiceAdminConfig {
  invoiceNumber: string;
  invoiceDate: string;
  paymentDate: string;
  registrationFee: number;
  currency: string;
  paymentMethod: string;
  paymentStatus: 'PAID' | 'PENDING';
  authorizedName: string;
  authorizedRole: string;
  customLogoUrl: string | null;
  customSignatureUrl: string | null;
  showPassword: boolean;
}

export interface SavedInvoice {
  id: string;
  formData: InvoiceFormData;
  config: InvoiceAdminConfig;
  createdAt: string;
  invoiceNumber: string;
}
