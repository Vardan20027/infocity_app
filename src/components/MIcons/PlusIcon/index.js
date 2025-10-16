import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import { normalize } from '../../../utils';

function PlusIcon({ width, height, color }) {
  return (
    <Svg
      width={width || normalize(12)}
      height={height || normalize(12)}
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path d="M11 6H6h5zM6 6H1h5zm0 0V1v5zm0 0v5-5z" fill="#FF8700" />
      <Path
        d="M11 6H6m0 0H1m5 0V1m0 5v5"
        stroke={color || '#FF8700'}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default PlusIcon;
