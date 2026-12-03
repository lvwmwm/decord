// Module ID: 1641
// Function ID: 1642
// Name: react-native
// Dependencies: [1642]

// Module 1641 (react-native)
import react_native from "react-native" /* 1642 */;

let initialWindowMetrics;
if (react_native != null) {
  const getConstants = react_native.getConstants;
  if (getConstants != null) {
    const constants = getConstants();
    if (constants != null) {
      initialWindowMetrics = constants.initialWindowMetrics;
    }
  }
}
if (initialWindowMetrics == null) {
  initialWindowMetrics = null;
}
let insets;
if (initialWindowMetrics != null) {
  insets = initialWindowMetrics.insets;
}

export { initialWindowMetrics };
export const initialWindowSafeAreaInsets = insets;
