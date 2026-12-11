// Module ID: 18938
// Function ID: 18939
// Name: navigationTTIEnabled
// Dependencies: [16313, 18939, 2]
// Exports: isNavigationTTIEnabled

// Module 18938 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16313 */;
import size from "module_2" /* 2 */;

let tmp;
const NavigationTTIExperiment2 = tmp(18939);
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}
