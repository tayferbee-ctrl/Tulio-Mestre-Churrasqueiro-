import { buildWhatsAppUrl } from '../data/siteConfig';
import { WhatsAppIcon } from './SocialIcons';

interface WhatsAppButtonProps {
  label: string;
  message?: string;
  variant?: 'primary' | 'compact' | 'outline';
  className?: string;
}

export function WhatsAppButton({
  label,
  message,
  variant = 'primary',
  className = '',
}: WhatsAppButtonProps) {
  const styles =
    variant === 'compact'
      ? 'px-4 py-2 text-xs sm:text-sm bg-[#1F7A4D] text-[#F5F1E9] hover:bg-[#258E5A]'
      : variant === 'outline'
        ? 'px-6 py-3.5 text-sm border border-[#EF4444]/60 text-[#F5F1E9] hover:border-[#EF4444] hover:bg-[#EF4444]/10'
        : 'px-7 py-4 text-sm sm:text-[15px] bg-[#1F7A4D] text-[#F5F1E9] hover:bg-[#258E5A] shadow-[0_8px_28px_-8px_rgba(31,122,77,0.55)]';

  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-[44px] items-center justify-center gap-2.5 whitespace-nowrap font-semibold tracking-[0.01em] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 ${styles} ${className}`}
    >
      <WhatsAppIcon className={variant === 'compact' ? 'h-4 w-4 shrink-0' : 'h-5 w-5 shrink-0'} />
      <span>{label}</span>
    </a>
  );
}
