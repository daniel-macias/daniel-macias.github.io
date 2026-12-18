import Head from 'next/head';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';
import { useTranslation } from 'next-i18next';
import Image from 'next/image';
import { Reveal } from '@design-system/react';

/**
 * @param {{
 *   name: string,
 *   descriptionKey: string,
 *   technologies: string[],
 *   date?: string,
 *   scopeKey?: string,
 *   demoUrl?: string,
 *   externalLinks?: {label: string, url: string}[],
 *   heroImage?: import('next/image').StaticImageData,
 *   heroImageFit?: 'cover' | 'contain',
 *   images?: import('next/image').StaticImageData[],
 *   portraitImages?: boolean
 * }} props
 */
const ProjectPage = ({ name, descriptionKey, technologies, date, scopeKey, demoUrl, externalLinks = [], heroImage, heroImageFit = 'cover', images = [], portraitImages = false }) => {
  const { t } = useTranslation('common');

  return (
    <main className='project'>
      <Head><title>{`${name} | Daniel Macías`}</title></Head>
      <div className='site-container'>
        <Link href='/#projects' className='text-link text-[var(--g-text)]'>
          <FontAwesomeIcon icon={faArrowLeft} /> {t('back-to-projects')}
        </Link>
        <Reveal className='project__head g-grid'>
          <div className='project__intro'>
            <p className='section-label'>{date ? `${t('project')} · ${date}` : t('project')}</p>
            <h1 className='project__title'>{name}</h1>
            {scopeKey && <p className='project__scope'>{t(scopeKey)}</p>}
          </div>
          {heroImage && <div className='project__hero g-rise'><Image priority src={heroImage} alt={`${name} preview`} fill sizes='(max-width: 899px) 100vw, 560px' className={heroImageFit === 'contain' ? 'object-contain p-8' : 'object-cover'} /></div>}
        </Reveal>
        <div className='project__body g-grid'>
          <div className='project__overview'>
            <h2>{t('overview')}</h2>
            <p>{t(descriptionKey)}</p>
          </div>
          <div className='project__tech'>
            <h2 className='project__tech-heading'>{t('technologies')}</h2>
            <p>{technologies.join(' · ')}</p>
          </div>
        </div>
        <div className='project__links'>
          {externalLinks.length > 0 ? (
            externalLinks.map((link) => <a key={link.url} href={link.url} target='_blank' rel='noreferrer' className='primary-button'>{link.label} <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></a>)
          ) : demoUrl ? (
            <a href={demoUrl} target='_blank' rel='noreferrer' className='primary-button'>
              {t('open-live-demo')} <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
            </a>
          ) : (
            <span className='secondary-button'>{t('demo-coming')}</span>
          )}
        </div>
        {images.length > 0 && (
          <div className={`project__shots ${portraitImages ? 'project__shots--portrait' : ''}`}>
            {images.map((image, index) => <Image key={index} src={image} alt={`${name} screenshot ${index + 1}`} sizes={portraitImages ? '(max-width: 899px) 50vw, 240px' : '(max-width: 899px) 100vw, 976px'} />)}
          </div>
        )}
      </div>
    </main>
  );
};

export default ProjectPage;
