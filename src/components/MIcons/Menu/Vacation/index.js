import * as React from 'react';
import Svg, { ClipPath, Defs, G, Path } from 'react-native-svg';
import { normalize } from '../../../../utils';

function VacationIcon({ width, height, color }) {
  return (
    <Svg
      width={width || normalize(20)}
      height={height || normalize(20)}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <G clipPath="url(#clip0_281_4907)">
        <Path
          d="M5.203.977L3.106 4.648h13.789L14.797.977H5.203zM.977 5.352v1.796h18.046V5.352H.977zm1.25 2.5v1.796h1.796V7.852H2.227zm13.75 0v1.796h1.796V7.852h-1.796zm-6.696.023s-.86.344-.937.734c-.18.891 1.324 2.375 1.324 2.375s-.52-1.351-.559-2.062c-.02-.356.172-1.047.172-1.047zm2.125.578c-.238 1.57-.437 3.27-1.793 3.914-1.183.563-1.422-3.066-3.675-3.574 1.753 3.95-2.692 5.465 1.648 7.234h.762c-.938-1.011-1.344-3.547-1.344-3.547s1.18 2.813 2.441 2.899c.586.039 1.309-1.18 1.309-1.18s.23 1.164-.004 1.828h1.71c1.067-.578 1.743-1.394 2-2.238.255-.816.118-1.66-.425-2.34-.336 2.024-.836 2.453-2.152 2.895 1.43-1.746.789-4.656-.477-5.89zm-9.18 1.899v1.796h1.797v-1.796H2.227zm13.75 0v1.796h1.797v-1.796h-1.796zm-13.75 2.5v3.046h1.797v-3.046H2.227zm13.75 0v3.046h1.797v-3.046h-1.796zm-15 3.75v2.421h18.047v-2.421H.977z"
          fill={color || '#FF8700'}
        />
      </G>
      <Defs>
        <ClipPath id="clip0_281_4907">
          <Path fill="#fff" d="M0 0H20V20H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default VacationIcon;
