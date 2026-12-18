import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import Link from 'next/link';
import React from 'react';
import ThumbLandmass from '../public/assets/landmass/thumb-landmass.png';
import ThumbCuculcan from '../public/assets/cuculcan/Screenshot 2026-08-15 at 8.44.17 AM.png';
import ThumbMobookit from '../public/assets/mobookit/mobookit_icon.webp';
import ReactPic from '../public/assets/skills/react.png';
import TypescriptPic from '../public/assets/skills/typescript.png';
import MUIPic from '../public/assets/skills/mui.png';
import GoPic from '../public/assets/skills/go.png';
import SQLPic from '../public/assets/skills/sql.png';
import DockerPic from '../public/assets/skills/docker.png';
import GodotPic from '../public/assets/skills/Godot_icon.svg';
import AndroidPic from '../public/assets/skills/android.png';
import IOSPic from '../public/assets/skills/ios-os-logo-top-operating-system-signs-free-png.webp';
import { useTranslation } from 'next-i18next';
import { EditorialLabel, Reveal } from '@design-system/react';

const Projects = () => {
  const { t } = useTranslation('common'); //remember to check common.json to see strings
  return (
    <div id='projects' className='site-container'>
      <section className='work' aria-labelledby='work-heading'>
        <h2 id='work-heading' className='work__heading'>{t('selected-work')}</h2>
        <ul className='work__list'>
          <ProjectRow name='Cuculcan' date='2026' scope={t('full-stack-api')} description={t('cuculcan-desc')} image={ThumbCuculcan} href='/cuculcan' label={t('more-info')} stackLabel={t('stack')} technologies={[['React', ReactPic], ['Go', GoPic], ['PostgreSQL', SQLPic], ['Docker', DockerPic]]} />
          <ProjectRow reverse name='Landmass Generator' date='2023' description={t('landmass-desc')} image={ThumbLandmass} href='/landmass' label={t('more-info')} stackLabel={t('stack')} technologies={[['React', ReactPic], ['TypeScript', TypescriptPic], ['MUI', MUIPic]]} />
          <ProjectRow name='Mobookit' date='2025–2026' description={t('mobookit-desc')} image={ThumbMobookit} imageFit='contain' href='/mobookit' label={t('more-info')} stackLabel={t('platform-engine')} technologies={[['Godot', GodotPic], ['Android', AndroidPic], ['iOS', IOSPic]]} />
        </ul>
      </section>
      <footer className='site-footer'>
        <span>© {new Date().getFullYear()} Daniel Macías</span>
        <nav aria-label='Social'><a href='https://github.com/daniel-macias' target='_blank' rel='noreferrer'>GitHub</a><a href='https://www.linkedin.com/in/daniel-mac%C3%ADas-reynaud-b4b69a152/' target='_blank' rel='noreferrer'>LinkedIn</a></nav>
      </footer>
    </div>
  );
};

// One entry of the work index: real metadata (year, scope, stack), no numbering.
const ProjectRow = ({ name, date, scope, description, image, imageFit = 'cover', href, label, technologies, stackLabel }) => (
  <Reveal as='li' className='work__item g-grid'>
    <Link href={href} aria-label={`${label}: ${name}`} className={`work__art g-rise ${imageFit === 'contain' ? 'work__art--contain' : ''}`}>
      <Image src={image} alt={`${name} preview`} sizes='(max-width: 899px) 100vw, 560px' />
    </Link>
    <div className='work__text g-rise' style={{ '--g-rise-delay': '.12s' }}>
      <EditorialLabel tone='muted'>{scope ? `${date} · ${scope}` : date}</EditorialLabel>
      <h3 className='work__title'><Link href={href}>{name}</Link></h3>
      <p className='work__desc'>{description}</p>
      <dl className='work__stack'>
        <dt>{stackLabel}</dt>
        <dd>{technologies.map(([name]) => name).join(' · ')}</dd>
      </dl>
      <Link href={href} className='text-link'>{label}<FontAwesomeIcon icon={faArrowRight} className='text-xs' /></Link>
    </div>
  </Reveal>
);
export default Projects;
