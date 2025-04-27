import React from 'react';
import Head from 'next/head';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import { SITE_NAME, SITE_DESCRIPTION } from '../lib/constants';
import '../styles/globals.css';
import '../styles/categories.css';
import '../styles/archive.css';
import '../styles/about.css';

function MyApp({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>{SITE_NAME} - Newsletter Platform</title>
        <meta name="description" content={SITE_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <Header />
      
      <main>
        <Component {...pageProps} />
      </main>
      
      <Footer />
    </>
  );
}

export default MyApp; 