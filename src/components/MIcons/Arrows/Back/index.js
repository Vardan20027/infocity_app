import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import { normalize } from '../../../../utils';

function ArrowBack({ width, height, color }) {
  return (
    <Svg
      width={width || normalize(13)}
      height={height || normalize(25)}
      viewBox="0 0 13 25"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        d="M12.171 23.06L2.566 13.3a1.137 1.137 0 010-1.6l9.603-9.76a1.146 1.146 0 00-.361-1.853 1.104 1.104 0 00-1.22.246L.985 10.091a3.438 3.438 0 000 4.817l9.603 9.758a1.106 1.106 0 001.584 0 1.146 1.146 0 000-1.607z"
        fill={color || '#979797'}
      />
    </Svg>
  );
}

export default ArrowBack;
