import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import { normalize } from '../../../../utils';

function DriveIcon({ width, height, color }) {
  return (
    <Svg
      width={width || normalize(16)}
      height={height || normalize(24)}
      viewBox="0 0 16 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        d="M8 23.2c-1.603 0-3.17-.47-4.496-1.35a7.85 7.85 0 01-2.941-3.585 7.643 7.643 0 01-.371-4.579 7.772 7.772 0 012.327-3.992C3.95 8.38 7.466 6.01 6.933.8c6.4 4.167 9.6 8.335 3.2 14.586 1.067 0 2.667 0 5.334-2.573.288.805.533 1.67.533 2.573 0 2.073-.843 4.06-2.343 5.525A8.098 8.098 0 018 23.2z"
        fill={color || '#fff'}
      />
    </Svg>
  );
}

export default DriveIcon;
