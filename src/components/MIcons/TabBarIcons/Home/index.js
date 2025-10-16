import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import { normalize } from '../../../../utils';

function HomeIcon({ width, height, color, bkgColor }) {
  return (
    <Svg
      width={width || normalize(23)}
      height={height || normalize(25)}
      viewBox="0 0 23 25"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        d="M0 9.971a5 5 0 012.346-4.237l6.5-4.071a5 5 0 015.308 0l6.5 4.071A5 5 0 0123 9.971V20a5 5 0 01-5 5H5a5 5 0 01-5-5V9.971z"
        fill={bkgColor || '#fff'}
      />
      <Path
        d="M9.244 2.298a4.25 4.25 0 014.512 0l6.5 4.071a4.252 4.252 0 011.994 3.603V20A4.25 4.25 0 0118 24.25H5A4.25 4.25 0 01.75 20V9.972A4.25 4.25 0 012.744 6.37l6.5-4.072z"
        stroke={color || '#979797'}
        strokeWidth={1.5}
      />
    </Svg>
  );
}

export default HomeIcon;
