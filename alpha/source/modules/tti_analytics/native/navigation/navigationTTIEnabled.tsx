// Module ID: 19118
// Function ID: 19119
// Name: navigationTTIEnabled
// Dependencies: [16452, 19119, 2]
// Exports: isNavigationTTIEnabled

// Module 19118 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16452 */;
import size from "module_2" /* 2 */;

let tmp;
const NavigationTTIExperiment2 = tmp(19119);
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}
