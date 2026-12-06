import { useTranslation } from 'react-i18next';

/**
 * "Built with Replit" badge. The image (Replit logo + caption) is Replit's own
 * official badge, served by replit.com — see
 * https://docs.replit.com/features/integrations/open-in-replit — so the logo
 * is never redrawn or copied into this repo.
 */
const BADGE_SRC = 'https://replit.com/badge?caption=Built%20with%20Replit';

export function BuiltWithReplit({ className = '' }: { className?: string }) {
  const { t } = useTranslation();
  const label = t('footer.builtWithReplit');

  return (
    <a
      href="https://replit.com"
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex shrink-0 rounded-lg transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${className}`}
      data-testid="link-built-with-replit"
    >
      <img
        src={BADGE_SRC}
        alt={label}
        width={147}
        height={36}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className="h-8 w-auto"
      />
    </a>
  );
}
