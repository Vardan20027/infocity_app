import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import { normalize } from '../../../../utils';

function LoveIcon({ width, height, color }) {
  return (
    <Svg
      width={width || normalize(24)}
      height={height || normalize(21)}
      viewBox="0 0 24 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        d="M19.273 1.29c2.347 1.357 3.997 4.111 3.925 7.324C23.043 15.4 13.68 20.4 12 20.4 10.32 20.4.956 15.4.802 8.614.73 5.401 2.38 2.648 4.727 1.29 6.922.022 9.679.015 12 1.887 14.32.015 17.078.02 19.273 1.29z"
        fill={color || '#fff'}
      />
    </Svg>
  );
}

export default LoveIcon;
