import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import { normalize } from '../../../utils';

function SearchIcon({ width, height, color }) {
  return (
    <Svg
      width={width || normalize(28)}
      height={height || normalize(28)}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        d="M27 27l-6.273-6.273m0 0a11.554 11.554 0 00-3.75-18.847 11.556 11.556 0 103.75 18.847z"
        stroke={color || '#FF8700'}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default SearchIcon;
