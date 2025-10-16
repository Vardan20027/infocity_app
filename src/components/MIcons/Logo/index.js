import * as React from 'react';
import Svg, { Circle, Rect } from 'react-native-svg';
import { normalize } from '../../../utils';

function LogoIcon({ width, height, color }) {
  return (
    <Svg
      width={width || normalize(50)}
      height={height || normalize(192)}
      viewBox="0 0 50 192"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Rect
        x={5}
        y={64}
        width={40}
        height={123}
        rx={20}
        fill={color || '#fff'}
        stroke={color || '#fff'}
        strokeWidth={10}
      />
      <Circle
        cx={25}
        cy={25}
        r={20}
        fill={color || '#fff'}
        stroke={color || '#fff'}
        strokeWidth={10}
      />
    </Svg>
  );
}

export default LogoIcon;
