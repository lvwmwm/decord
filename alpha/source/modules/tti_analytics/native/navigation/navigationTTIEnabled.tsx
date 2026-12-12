// Module ID: 19004
// Function ID: 19005
// Name: navigationTTIEnabled
// Dependencies: [16359, 19005, 2]
// Exports: isNavigationTTIEnabled

// Module 19004 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16359 */;
import size from "module_2" /* 2 */;

let tmp;
const NavigationTTIExperiment2 = tmp(19005);
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}
