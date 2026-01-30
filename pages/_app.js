import '../styles/globals.css'
import { appWithTranslation } from 'next-i18next'
import { DefaultSeo } from '../lib/seoConfig'
import { DefaultSeo as NextSeoDefaultSeo } from 'next-seo'
import Header from '../components/Header'
import Footer from '../components/Footer'

function MyApp({ Component, pageProps }) {
  return (
    <>
      <NextSeoDefaultSeo {...DefaultSeo} />
      <Header />
      <Component {...pageProps} />
      <Footer />
    </>
  )
}

export default appWithTranslation(MyApp)
