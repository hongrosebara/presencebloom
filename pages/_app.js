import "../styles/globals.scss";
import SiteFooter from "../components/SiteFooter";

const MyApp = ({ Component, pageProps }) => {
  return (
    <>
      <Component {...pageProps} />
      {!Component.customFooter && <SiteFooter />}
    </>
  );
};

export default MyApp;
