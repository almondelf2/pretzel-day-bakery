import { Link } from 'wouter';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { PretzelMark } from '@/components/BrandLogo';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 flex flex-col items-center text-center gap-6">
      <PretzelMark className="w-16 h-16 text-primary" gapColor="hsl(var(--background))" />
      <p className="text-sm font-semibold tracking-widest text-primary">404</p>
      <h1 className="font-serif font-bold text-3xl sm:text-4xl text-foreground">{t('notFound.title')}</h1>
      <p className="text-muted-foreground max-w-md">{t('notFound.body')}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button asChild>
          <Link href="/" data-testid="link-404-home">{t('notFound.home')}</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/menu" data-testid="link-404-menu">{t('notFound.menu')}</Link>
        </Button>
      </div>
    </section>
  );
}
