import "../styles/globals.scss";
import SiteFooter from "../components/SiteFooter";

const MyApp = ({ Component, pageProps }) => {
  return (
    <>
      <Component {...pageProps} />
      <SiteFooter />
    </>
  );
};

export default MyApp;
