import Navbar from '../components/Navbar';
import '@design-system/styles/tokens.css';
import '@design-system/themes/maciasreynaud.css';
import '@design-system/styles/graphic.css';
import '../styles/globals.css';
import { config } from '@fortawesome/fontawesome-svg-core'
import '@fortawesome/fontawesome-svg-core/styles.css'
import { appWithTranslation } from 'next-i18next';
import { MotionProvider } from '@design-system/react';
config.autoAddCss = false

function MyApp({ Component, pageProps }) {
  return (
    <MotionProvider>
      <Navbar />
      <Component {...pageProps} />
    </MotionProvider>
  );
}

export default appWithTranslation(MyApp);
