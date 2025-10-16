import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import { normalize } from '../../../../utils';

function ProductionIcon({ width, height, color }) {
  return (
    <Svg
      width={width || normalize(20)}
      height={height || normalize(20)}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        d="M2 20c-.55 0-1.02-.196-1.412-.587A1.93 1.93 0 010 18V9.3a1.993 1.993 0 011.225-1.85L5.6 5.6a1.01 1.01 0 01.95.075c.3.183.45.458.45.825V7l3.625-1.45a.944.944 0 01.937.1.95.95 0 01.438.825V8h8v10c0 .55-.196 1.021-.587 1.413A1.92 1.92 0 0118 20H2zm7-4h2v-4H9v4zm-4 0h2v-4H5v4zm8 0h2v-4h-2v4zm6.8-9.5h-4.625L15.9.875a.973.973 0 01.338-.625A.98.98 0 0116.9 0h1.225c.25 0 .467.083.65.25a.997.997 0 01.325.625l.7 5.625z"
        fill={color || '#FF8700'}
      />
    </Svg>
  );
}

export default ProductionIcon;
