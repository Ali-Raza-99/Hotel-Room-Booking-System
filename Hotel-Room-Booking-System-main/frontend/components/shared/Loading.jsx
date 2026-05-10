/**
 * @name Suvora
 * @author Suvora Admin
 * @description Premium Hotel Room Booking and Management System Software
 * @copyright ©2024 ― Suvora. All rights reserved.
 * @version v0.0.1
 *
 */

import React from 'react';

function Loading() {
  return (
    <div className='loading'>
      <img
        src='/images/gif/loading-arrow.gif'
        alt='loading gif'
      />
      <h4>Data loading...</h4>
    </div>
  );
}

export default Loading;
