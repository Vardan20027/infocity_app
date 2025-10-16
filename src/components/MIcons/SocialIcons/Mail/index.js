import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import { normalize } from '../../../../utils';

function MailIcon({ width, height, color }) {
  return (
    <Svg
      width={width || normalize(24)}
      height={height || normalize(24)}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        d="M4 20c-.55 0-1.02-.196-1.412-.587A1.93 1.93 0 012 18V6c0-.55.196-1.02.588-1.412A1.93 1.93 0 014 4h16c.55 0 1.021.196 1.413.588.392.392.588.863.587 1.412v12c0 .55-.196 1.021-.587 1.413A1.92 1.92 0 0120 20H4zm8-7l8-5V6l-8 5-8-5v2l8 5z"
        fill={color || '#6A6A6A'}
      />
    </Svg>
  );
}

export default MailIcon;
