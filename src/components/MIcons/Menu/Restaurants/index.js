import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import { normalize } from '../../../../utils';

function RestaurantsIcon({ width, height, color }) {
  return (
    <Svg
      width={width || normalize(13)}
      height={height || normalize(20)}
      viewBox="0 0 13 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        d="M1.344 0L.01 7.333C-.184 8.407 2.387 8.908 2.344 10l-.333 8.667C1.96 20 3.344 20 3.344 20s1.384 0 1.333-1.333L4.344 10c-.041-1.09 2.31-1.573 2.333-2.667L5.344 0h-.667l.334 5.333-1 .667-.334-6h-.666l-.334 6-1-.667L2.011 0h-.667zm11.333 0c-.981 0-2.618.873-3.273 2.183-.547.981-.727 3.174-.727 4.484V10c0 1.09 1.454 1.333 2 1.333l-.666 7.334C9.89 19.995 11.344 20 11.344 20s1.333 0 1.333-1.333V0z"
        fill={color || '#FF8700'}
      />
    </Svg>
  );
}

export default RestaurantsIcon;
