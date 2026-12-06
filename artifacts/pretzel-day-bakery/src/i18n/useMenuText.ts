import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

/**
 * Localized menu text and prices. Names, descriptions and categories come
 * from the "menu" namespace (src/i18n/menu/*.ts, keyed by id) and fall back
 * to the English copy in src/data/menu.ts. Prices are formatted per locale.
 */
export function useMenuText() {
  const { t, i18n } = useTranslation('menu');
  const lng = i18n.resolvedLanguage ?? 'en';

  return useMemo(() => {
    const money = new Intl.NumberFormat(lng, { style: 'currency', currency: 'USD' });
    return {
      itemName: (item: { id: number; name: string }) =>
        t(`items.${item.id}.name`, { defaultValue: item.name }),
      itemDescription: (item: { id: number; description: string | null }) =>
        item.description ? t(`items.${item.id}.description`, { defaultValue: item.description }) : null,
      categoryName: (id: number, fallback: string) => t(`categories.${id}`, { defaultValue: fallback }),
      price: (amount: number) => money.format(amount),
    };
  }, [t, lng]);
}
