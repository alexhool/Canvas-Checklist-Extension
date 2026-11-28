import React from 'react';
import { ICON_FILL, ICON_SHADOW } from './constants';

const DiscussionIcon = (
  <svg
    fill="none"
    height="122"
    style={{
      fill: ICON_FILL,
      height: '23px',
      width: '23px',
      filter: ICON_SHADOW,
    }}
    viewBox="0 0 125 122"
    width="125"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      clipRule="evenodd"
      d="M80.2974 29.1961V94.894H48.9595L21.8993 121.954V94.894H0V29.1962H80.2974V29.1961ZM124.098 0V65.6979H109.499V92.78L87.592 70.8734V21.8993H43.8008V6.46334e-05H124.098L124.098 0ZM43.8059 65.695H21.8993V72.9947H43.8059V65.695ZM58.3981 51.0955H21.8992V58.4024H58.398V51.0955L58.3981 51.0955Z"
      fillRule="evenodd"
    />
  </svg>
);

export default DiscussionIcon;
