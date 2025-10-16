import * as React from 'react';
import Svg, { Rect } from 'react-native-svg';
import { normalize } from '../../../../utils';

function MenuIcon({ width, height, color, bkgColor }) {
  return (
    <Svg
      width={width || normalize(23)}
      height={height || normalize(25)}
      viewBox="0 0 23 25"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Rect
        x={1}
        y={1}
        width={12.1667}
        height={18}
        rx={4}
        fill={bkgColor || '#FF8700'}
        stroke={color === 'transparent' ? '#fff' : '#979797'}
        strokeWidth={2}
      />
      <Rect
        x={9.5}
        y={6}
        width={12.1667}
        height={18}
        rx={4}
        fill={bkgColor || '#FF8700'}
        stroke={color === 'transparent' ? '#fff' : '#979797'}
        strokeWidth={2}
      />
    </Svg>
  );
}

export default MenuIcon;
