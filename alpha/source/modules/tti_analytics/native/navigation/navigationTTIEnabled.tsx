// Module ID: 19016
// Function ID: 19017
// Name: navigationTTIEnabled
// Dependencies: [16363, 19017, 2]
// Exports: isNavigationTTIEnabled

// Module 19016 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16363 */;
import size from "module_2" /* 2 */;

let tmp;
const NavigationTTIExperiment2 = tmp(19017);
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}
