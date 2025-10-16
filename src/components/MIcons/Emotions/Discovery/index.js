import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import { normalize } from '../../../../utils';

function DiscoveryIcon({ width, height, color }) {
  return (
    <Svg
      width={width || normalize(16)}
      height={height || normalize(21)}
      viewBox="0 0 16 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M11.427 14.54l-.12.303a10.356 10.356 0 01-6.614 0l-.12-.303c-.114-.278-.172-.418-.271-.547-.099-.13-.272-.26-.617-.52A7.26 7.26 0 011.129 9.83a7.319 7.319 0 01.04-4.462 7.257 7.257 0 012.62-3.597A7.16 7.16 0 018 .4a7.16 7.16 0 014.211 1.371 7.257 7.257 0 012.62 3.597 7.32 7.32 0 01.04 4.462 7.26 7.26 0 01-2.556 3.643c-.345.26-.518.39-.617.52-.098.13-.156.268-.27.547zM5.42 17.541c.104.64.163 1.284.178 1.934a.474.474 0 00.255.414 4.767 4.767 0 004.294 0 .468.468 0 00.255-.414c.015-.65.074-1.295.178-1.934a12.735 12.735 0 01-5.16 0z"
        fill={color || '#fff'}
      />
    </Svg>
  );
}

export default DiscoveryIcon;
