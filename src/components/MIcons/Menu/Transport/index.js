import * as React from 'react';
import Svg, { G, Path, Defs, ClipPath } from 'react-native-svg';
import { normalize } from '../../../../utils';

function TransportIcon({ width, height, color }) {
  return (
    <Svg
      width={width || normalize(20)}
      height={height || normalize(20)}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <G clipPath="url(#clip0_281_4916)">
        <Path
          d="M7.5 0c-.691 0-1.25.559-1.25 1.25v1.258a3.75 3.75 0 00-3.328 2.504L1.547 8.938A2.505 2.505 0 000 11.25v7.5C0 19.441.559 20 1.25 20H2.5c.691 0 1.25-.559 1.25-1.25v-1.875h12.5v1.875c0 .691.559 1.25 1.25 1.25h1.25c.691 0 1.25-.559 1.25-1.25v-7.5c0-1.043-.64-1.938-1.547-2.313l-1.375-3.925a3.744 3.744 0 00-3.328-2.504V1.25C13.75.559 13.191 0 12.5 0h-5zM6.46 5h7.08c.53 0 1.003.336 1.179.836l1.02 2.914H4.261l1.02-2.914A1.25 1.25 0 016.46 5zm-2.71 6.25a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5zM15 12.5a1.25 1.25 0 112.5 0 1.25 1.25 0 01-2.5 0z"
          fill={color || '#FF8700'}
        />
      </G>
      <Defs>
        <ClipPath id="clip0_281_4916">
          <Path fill="#fff" d="M0 0H20V20H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default TransportIcon;
