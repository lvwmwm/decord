// Module ID: 7316
// Function ID: 7317
// Name: useNavigatorShouldCrossfade
// Dependencies: [19, 1381, 5203, 2]
// Exports: useNavigatorShouldCrossfade

// Module 7316 (useNavigatorShouldCrossfade)
import PlatformUtils from "PlatformUtils" /* 1381 */;
import react2 from "react" /* 5203 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("design/components/Navigator/native/useNavigatorShouldCrossfade.native.tsx");

export function useNavigatorShouldCrossfade() {
  const context = react.useContext(react2.AccessibilityPreferencesContext);
  let prefersCrossfades = context.prefersCrossfades;
  const enabled = context.reducedMotion.enabled;
  const obj = PlatformUtils;
  if (obj.isAndroid()) {
    prefersCrossfades = enabled;
  }
  return prefersCrossfades;
}
