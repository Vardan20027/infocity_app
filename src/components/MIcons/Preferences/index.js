import * as React from 'react';
import Svg, { Rect, Circle } from 'react-native-svg';

function PreferencesIcon({ width, height, color }) {
  return (
    <Svg
      width={31}
      height={17}
      viewBox="0 0 31 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg">
      <Rect
        x={0.466705}
        y={2}
        width={30}
        height={2}
        rx={1}
        fill={color || '#6A6A6A'}
      />
      <Circle cx={19.4667} cy={3} r={3} fill={color || '#6A6A6A'} />
      <Rect
        x={0.466705}
        y={13}
        width={30}
        height={2}
        rx={1}
        fill={color || '#6A6A6A'}
      />
      <Circle cx={11.4667} cy={14} r={3} fill={color || '#6A6A6A'} />
    </Svg>
  );
}

export default PreferencesIcon;
