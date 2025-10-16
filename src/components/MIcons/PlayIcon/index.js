import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import { normalize } from '../../../utils';

function PlayIcon({ width, height, color }) {
  return (
    <Svg
      width={width || normalize(55)}
      height={height || normalize(65)}
      viewBox="0 0 55 65"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        d="M55 32.5L.25 64.11V.89L55 32.5z"
        fill={color || '#E0E0E0'}
        fillOpacity={0.8}
      />
    </Svg>
  );
}

export default PlayIcon;
