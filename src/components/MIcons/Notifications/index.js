import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import { normalize } from '../../../utils';

function NotificationsIcon({ width, height, color }) {
  return (
    <Svg
      width={width || normalize(23)}
      height={height || normalize(25)}
      viewBox="0 0 23 25"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        d="M12.947 23.368a2.656 2.656 0 01-1.713.632h-.002a2.656 2.656 0 01-1.712-.632h3.427zM11.233 1c2.053 0 4.032.854 5.498 2.389 1.468 1.536 2.3 3.63 2.3 5.822v4.643c0 .264.045.526.131.775l.1.244 2.156 4.516a.506.506 0 01-.019.468.416.416 0 01-.146.149.336.336 0 01-.169.047H1.383a.336.336 0 01-.17-.047.416.416 0 01-.146-.149.498.498 0 01-.02-.468l2.159-4.517h.001a2.37 2.37 0 00.229-1.02V9.21c0-2.192.832-4.286 2.3-5.822C7.201 1.854 9.18 1 11.232 1z"
        stroke={color || '#6A6A6A'}
        strokeWidth={2}
      />
    </Svg>
  );
}

export default NotificationsIcon;
