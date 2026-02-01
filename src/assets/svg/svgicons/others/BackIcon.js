import React from 'react';
import { Svg, Path } from 'react-native-svg';

const BackIcon = ({ width = 24, height = 24, color = "#000" }) => (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
        <Path
            d="M15 18L9 12L15 6"
            stroke={color}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);

export default BackIcon;
