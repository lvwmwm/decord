// Module ID: 7533
// Function ID: 7534
// Name: useNavigatorShouldCrossfade
// Dependencies: [19, 1383, 5410, 2]
// Exports: useNavigatorShouldCrossfade

// Module 7533 (useNavigatorShouldCrossfade)
import PlatformUtils from "PlatformUtils" /* 1383 */;
import react2 from "react" /* 5410 */;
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
