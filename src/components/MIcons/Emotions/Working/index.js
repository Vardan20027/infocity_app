import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import { normalize } from '../../../../utils';

function WorkingIcon({ width, height, color }) {
  return (
    <Svg
      width={width || normalize(20)}
      height={height || normalize(17)}
      viewBox="0 0 20 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        d="M2.124 16.8c-.492 0-.902-.162-1.23-.485C.565 15.99.4 15.588.4 15.103V4.847c0-.484.165-.887.494-1.21.329-.324.739-.486 1.229-.487H6.8V1.696c0-.483.165-.887.494-1.21.329-.325.739-.487 1.23-.486h2.953c.49 0 .9.162 1.23.485.33.324.494.727.493 1.21V3.15h4.677c.49 0 .9.162 1.229.486.329.324.493.728.494 1.21v10.258c0 .483-.165.887-.494 1.21-.33.325-.739.487-1.229.486H2.124zM7.867 3.15h4.266V1.696a.615.615 0 00-.205-.444.626.626 0 00-.45-.202H8.522a.634.634 0 00-.452.202.608.608 0 00-.204.444V3.15z"
        fill={color || '#fff'}
      />
    </Svg>
  );
}

export default WorkingIcon;
