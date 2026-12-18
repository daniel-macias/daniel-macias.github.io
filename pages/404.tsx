import Link from 'next/link';
import { useRouter } from 'next/router';

export default function NotFound() {
  const { locale } = useRouter();
  const copy = locale === 'es'
    ? { title: 'Esta página no está aquí', description: 'Es posible que se haya movido mientras simplificaba este sitio.', back: 'Volver al inicio' }
    : { title: "That page isn't here", description: 'It may have moved while this site was being simplified.', back: 'Back home' };

  return (
    <main className='not-found'>
      <div className='site-container'>
        <p className='not-found__code g-outline'>404</p>
        <h1 className='mt-8'>{copy.title}</h1>
        <p className='mt-4 text-[var(--g-text)]'>{copy.description}</p>
        <Link href='/' className='primary-button mt-8'>
          {copy.back}
        </Link>
      </div>
    </main>
  );
}
