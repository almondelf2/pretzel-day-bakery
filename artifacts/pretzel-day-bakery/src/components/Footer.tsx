import { Link } from 'wouter';
import { Trans, useTranslation } from 'react-i18next';
import { BrandLogo } from '@/components/BrandLogo';
import { BuiltWithReplit } from '@/components/BuiltWithReplit';

// Matches the copyright holder in LICENSE (MIT).
const AUTHOR = 'almondelf2';
const AUTHOR_URL = 'https://github.com/almondelf2';
const LICENSE_URL = 'https://github.com/almondelf2/pretzel-day-bakery/blob/prod/LICENSE';
const linkClass =
  'underline underline-offset-2 hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm';

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="w-full border-t border-border/40 bg-muted/30 mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="sm:col-span-2">
            <div className="mb-4">
              <BrandLogo />
            </div>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              {t('footer.tagline')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif font-semibold text-sm mb-3 text-foreground">{t('footer.quickLinks')}</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-about">
                  {t('footer.about')}
                </Link>
              </li>
              <li>
                <Link href="/menu" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-menu">
                  {t('nav.menu')}
                </Link>
              </li>
              <li>
                <Link href="/order" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-order">
                  {t('footer.placeOrder')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif font-semibold text-sm mb-3 text-foreground">{t('footer.hours')}</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>{t('footer.weekdays')}</li>
              <li>{t('footer.sunday')}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border/40 flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between text-xs text-muted-foreground">
          <p data-testid="text-footer-credit">
            <Trans
              i18nKey="footer.credit"
              values={{ name: AUTHOR }}
              components={{
                profile: <a href={AUTHOR_URL} target="_blank" rel="noopener noreferrer" className={linkClass} />,
                license: <a href={LICENSE_URL} target="_blank" rel="noopener noreferrer" className={linkClass} />,
              }}
            />
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
            <p>{t('footer.disclaimer')}</p>
            <BuiltWithReplit />
          </div>
        </div>
      </div>
    </footer>
  );
}
