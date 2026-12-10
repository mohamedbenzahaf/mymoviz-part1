import '../styles/globals.css';
import Head from 'next/head';
import { GoogleOAuthProvider } from '@react-oauth/google';

const CLIENT_ID = '2563274611-ie9r1uuiqjj064va2c94t1fb8lq41v21.apps.googleusercontent.com';

function App({ Component, pageProps }) {
  return (
    <GoogleOAuthProvider clientId={CLIENT_ID}>
      <Head>
        <title>Google connect</title>
      </Head>
      <Component {...pageProps} />
    </GoogleOAuthProvider>
  );
}

export default App;