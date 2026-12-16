// Module ID: 7440
// Function ID: 7441
// Name: useNavigatorShouldCrossfade
// Dependencies: [19, 1382, 5324, 2]
// Exports: useNavigatorShouldCrossfade

// Module 7440 (useNavigatorShouldCrossfade)
import PlatformUtils from "PlatformUtils" /* 1382 */;
import react2 from "react" /* 5324 */;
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
