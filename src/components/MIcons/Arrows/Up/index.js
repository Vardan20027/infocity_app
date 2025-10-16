import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import { normalize } from '../../../../utils';

function ArrowUp({ width, height, color }) {
  return (
    <Svg
      width={width || normalize(14)}
      height={height || normalize(6)}
      viewBox="0 0 14 6"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path d="M7 0l6.928 5.25H.072L7 0z" fill={color || '#979797'} />
    </Svg>
  );
}

export default ArrowUp;
