import '@styles/globals.css'
import Script from 'next/script'

function Application({ Component, pageProps }) {
  return (
    <>
      <Script
        src="https://www.googletagmanager.com/gtm.js?id=GTM-5FJX3956"
        strategy="afterInteractive"
      />
      <Script id="google-tag-manager" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
        `}
      </Script>
      <Component {...pageProps} />
    </>
  )
}

export default Application