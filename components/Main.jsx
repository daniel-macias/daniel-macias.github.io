import { useTranslation } from 'next-i18next';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { ConcentricCircles, EditorialLabel, ExpressiveTitle, PosterSection } from '@design-system/react';

const INK = 'var(--g-ink)', BAND = 'var(--g-accent-2)';

export default function Main() {
  const { t } = useTranslation('common');
  const name = t('name');
  const [first, ...rest] = name.split(' ');
  return <PosterSection id='home' className='hero' backdrop={
    // The site's one bold ring composition: hairlines in ink, a single tonal band,
    // one partial arc, cropped by the page edge. No drift.
    <ConcentricCircles
      className='hero__rings g-circles--intro'
      variant='rings'
      size='clamp(420px, 54vw, 760px)'
      x='94%' y='34%'
      count={10}
      steps={[6, 4, 9, 3, 7, 5, 11, 4, 6, 8]}
      weights={[0.35, 0.35, 7, 0.35, 1.2, 0.35, 0.35, 0.35, 0.35, 0.35]}
      palette={[INK, INK, BAND, INK, INK, INK, INK, INK, INK, INK]}
      arcs={[1, 1, 1, 1, 0.58, 1, 1, 1, 1, 1]}
    />
  }>
    <EditorialLabel as='p' rule tone='muted'>{t('title')}</EditorialLabel>
    <ExpressiveTitle as='h1' animate='load' className='hero__title' label={name} lines={[
      { text: first, tone: 'solid' },
      { text: rest.join(' '), tone: 'outline', shift: '1.6em' },
    ]} />
    <div className='hero__body'>
      <p className='hero__lede'>{t('subtitle')}</p>
      <Link href='/#projects' className='primary-button'>{t('view-projects')}<FontAwesomeIcon icon={faArrowRight} className='text-xs' /></Link>
    </div>
  </PosterSection>;
}
