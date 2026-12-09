// Module ID: 7330
// Function ID: 7331
// Name: useNavigatorShouldCrossfade
// Dependencies: [19, 1381, 5218, 2]
// Exports: useNavigatorShouldCrossfade

// Module 7330 (useNavigatorShouldCrossfade)
import PlatformUtils from "PlatformUtils" /* 1381 */;
import react2 from "react" /* 5218 */;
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
