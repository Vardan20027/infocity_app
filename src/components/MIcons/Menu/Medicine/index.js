import * as React from 'react';
import Svg, { Mask, Path, G } from 'react-native-svg';
import { normalize } from '../../../../utils';
function MedicineIcon({ width, height, color }) {
  return (
    <Svg
      width={width || normalize(22)}
      height={height || normalize(21)}
      viewBox="0 0 22 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Mask
        id="a"
        style={{
          maskType: 'luminance',
        }}
        maskUnits="userSpaceOnUse"
        x={0}
        y={0}
        width={22}
        height={21}
      >
        <Path
          d="M19.421 6.316H2.58C1.707 6.316 1 7.023 1 7.895V18.42C1 19.293 1.707 20 2.579 20H19.42c.872 0 1.579-.707 1.579-1.58V7.896c0-.872-.707-1.58-1.579-1.58z"
          fill="#fff"
          stroke="#fff"
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <Path
          d="M8.368 2.105h5.264V0H8.368v2.105zm5.79.527v3.684h2.105V2.632h-2.105zM7.842 6.316V2.632H5.737v3.684h2.105zm5.79-4.21a.526.526 0 01.526.526h2.105A2.632 2.632 0 0013.632 0v2.105zM8.368 0a2.632 2.632 0 00-2.631 2.632h2.105a.526.526 0 01.526-.527V0z"
          fill="#fff"
        />
        <Path
          d="M7.842 13.158h6.316M11 10v6.316"
          stroke="#000"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Mask>
      <G mask="url(#a)">
        <Path
          d="M-1.632-2.105h25.264v25.263H-1.632V-2.105z"
          fill={color || '#FF8700'}
        />
      </G>
    </Svg>
  );
}

export default MedicineIcon;
