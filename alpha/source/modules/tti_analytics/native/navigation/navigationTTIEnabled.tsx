// Module ID: 19014
// Function ID: 19015
// Name: navigationTTIEnabled
// Dependencies: [16103, 19015, 2]
// Exports: isNavigationTTIEnabled

// Module 19014 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16103 */;
import size from "module_2" /* 2 */;

let tmp;
const NavigationTTIExperiment2 = tmp(19015);
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}
