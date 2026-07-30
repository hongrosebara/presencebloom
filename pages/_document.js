import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html>
      <Head>
        <link
          rel="shortcut icon"
          href="/favicon.ico"
        />
        {/* <script type="text/javascript" src="https://platform-api.sharethis.com/js/sharethis.js#property=651d538bf62364001259aa76&product=sticky-share-buttons&source=platform" async="async"></script> */}
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
