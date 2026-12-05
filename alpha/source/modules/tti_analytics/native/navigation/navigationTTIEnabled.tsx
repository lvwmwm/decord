// Module ID: 19017
// Function ID: 19018
// Name: navigationTTIEnabled
// Dependencies: [16104, 19018, 2]
// Exports: isNavigationTTIEnabled

// Module 19017 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16104 */;
import size from "module_2" /* 2 */;

let tmp;
const NavigationTTIExperiment2 = tmp(19018);
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}
