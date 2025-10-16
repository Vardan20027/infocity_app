import * as React from 'react';
import Svg, { Circle, Rect, Path } from 'react-native-svg';
import { normalize } from '../../../utils';

function HandUpIcon({ width, height, color }) {
  return (
    <Svg
      width={width || normalize(14)}
      height={height || normalize(17)}
      viewBox="0 0 14 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Circle
        cx={8.15832}
        cy={3.57895}
        r={3.13158}
        fill={color || '#fff'}
        stroke={color || '#fff'}
        strokeWidth={0.894737}
      />
      <Rect
        x={3.23725}
        y={8.5001}
        width={9.8421}
        height={8.05263}
        rx={2.23684}
        fill={color || '#fff'}
        stroke={color || '#fff'}
        strokeWidth={0.894737}
      />
      <Path
        d="M6 9C3.969 9 1 9 1 1.5"
        stroke={color || '#fff'}
        strokeWidth={2}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export default HandUpIcon;
