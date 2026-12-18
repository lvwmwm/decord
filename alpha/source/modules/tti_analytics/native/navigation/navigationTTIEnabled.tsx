// Module ID: 19239
// Function ID: 19240
// Name: navigationTTIEnabled
// Dependencies: [16616, 19240, 2]
// Exports: isNavigationTTIEnabled

// Module 19239 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16616 */;
import size from "module_2" /* 2 */;

let tmp;
const NavigationTTIExperiment2 = tmp(19240);
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}
