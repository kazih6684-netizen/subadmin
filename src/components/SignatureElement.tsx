import React from 'react';

interface SignatureElementProps {
  customSignatureUrl?: string | null;
  className?: string;
  width?: number;
  height?: number;
}

export const SignatureElement: React.FC<SignatureElementProps> = ({
  customSignatureUrl,
  className = '',
  width = 95,
  height = 36,
}) => {
  if (customSignatureUrl) {
    return (
      <img
        src={customSignatureUrl}
        alt="Authorized Signature"
        className={`object-contain object-right shrink-0 select-none ${className}`}
        style={width && height ? { width, height, maxHeight: height } : undefined}
      />
    );
  }

  // Default official signature: Jihadul Islam (Admin)
  return (
    <img
      src="/assets/aistudio/WhatsApp_Image_2026-12-26_at_10.29.21_PM_8a5c7fb3.jpeg"
      alt="Jihadul Islam - Admin Signature"
      className={`object-contain object-right shrink-0 select-none ${className}`}
      style={width && height ? { width, height, maxHeight: height } : undefined}
    />
  );
};
