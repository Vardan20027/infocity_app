import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import { normalize } from '../../../../utils';

function StatusIcon({ width, height, color }) {
  return (
    <Svg
      width={width || normalize(22)}
      height={height || normalize(21)}
      viewBox="0 0 22 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        d="M2.911 15.4L.601 1.65 6.955 7.9 11 .4l4.044 7.5L21.4 1.65 19.09 15.4H2.911zm16.178 3.75c0 .75-.462 1.25-1.156 1.25H4.067c-.694 0-1.156-.5-1.156-1.25V17.9H19.09v1.25z"
        fill={color || '#fff'}
      />
    </Svg>
  );
}

export default StatusIcon;
