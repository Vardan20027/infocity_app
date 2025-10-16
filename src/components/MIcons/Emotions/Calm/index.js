import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import { normalize } from '../../../../utils';

function CalmIcon({ width, height, color }) {
  return (
    <Svg
      width={width || normalize(21)}
      height={height || normalize(20)}
      viewBox="0 0 21 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        d="M15.2 5.453c-9 2.02-11.1 8.256-13.18 13.48l1.89.667.95-2.324c.48.172.98.303 1.34.303 11 0 14-17.179 14-17.179-1 2.021-8 2.274-13 3.284-5 1.01-7 5.306-7 7.327 0 2.02 1.75 3.789 1.75 3.789C5.2 5.453 15.2 5.453 15.2 5.453z"
        fill={color || '#fff'}
      />
    </Svg>
  );
}

export default CalmIcon;
