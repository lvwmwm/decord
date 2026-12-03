// Module ID: 7155
// Function ID: 7156
// Name: react-native
// Dependencies: [17]
// Exports: isRN083OrAbove

// Module 7155 (react-native)
import react_native from "react-native" /* 17 */;

const constants = react_native.Platform.constants;
let reactNativeVersion;
if (constants != null) {
  reactNativeVersion = constants.reactNativeVersion;
}

export const isRN083OrAbove = () => {
  let tmp2 = reactNativeVersion;
  if (tmp2) {
    tmp2 = tmp.major > 0 || tmp.minor >= 83;
    const tmp3 = tmp.major > 0 || tmp.minor >= 83;
  }
  return tmp2;
};
