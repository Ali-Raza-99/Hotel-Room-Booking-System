/**
 * @name Suvora
 * @author Suvora Admin
 * @description Premium Hotel Room Booking and Management System Software
 * @copyright ©2024 ― Suvora. All rights reserved.
 * @version v0.0.1
 *
 */

import Head from 'next/head';
import React from 'react';
import Footers from './footers';
import Navbar from './navbar';

function MainLayout({ children, title }) {
  return (
    <>
      <Head>
        <title>{title || 'Suvora'}</title>
        <meta name='description' content='Suvora ― Premium Hotel Room Booking System' />
        <meta content='width=device-width, initial-scale=1' name='viewport' />
        <link rel='icon' href='/favicon.ico' />
      </Head>

      <Navbar />
      <main style={{ overflow: 'auto' }}>
        {children}
      </main>
      <Footers />
    </>
  );
}

export default MainLayout;
