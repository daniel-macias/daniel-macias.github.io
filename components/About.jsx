import Link from 'next/link';
import { useTranslation } from 'next-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { OutlineHeading, Reveal } from '@design-system/react';

export default function About() {
  const { t } = useTranslation('common');
  return <section id='about' aria-labelledby='about-heading' className='site-container'>
    <Reveal className='about g-grid'>
      <OutlineHeading id='about-heading' text={t('about-title')} upper={false} className='about__heading' />
      <div className='about__text g-rise' style={{ '--g-rise-delay': '.15s' }}>
        <p className='about__statement'>{t('about-desc')}</p>
        <Link href='/#projects' className='text-link'>{t('about-link')}<FontAwesomeIcon icon={faArrowRight} className='text-xs' /></Link>
      </div>
    </Reveal>
  </section>;
}
