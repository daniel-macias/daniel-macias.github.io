import Link from 'next/link';
import { useRouter } from 'next/router';
export default function LanguageSwitcher() {
  const { locale, locales, asPath } = useRouter();
  return <div role='group' aria-label='Language' className='inline-flex rounded-full border border-[var(--g-line)] p-1'>
    {(locales ?? ['en', 'es']).map(loc => <Link href={asPath} locale={loc} key={loc} aria-current={locale === loc ? 'true' : undefined} aria-label={loc === 'en' ? 'English' : 'Español'} className={`rounded-full px-3 py-1 text-xs font-semibold ${locale === loc ? 'bg-[var(--g-ink)] text-[var(--g-paper)] hover:text-[var(--g-paper)]' : 'text-[var(--g-muted)]'}`}>{loc.toUpperCase()}</Link>)}
  </div>;
}
