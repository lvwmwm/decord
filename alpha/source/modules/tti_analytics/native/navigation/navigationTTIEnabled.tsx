// Module ID: 18844
// Function ID: 18845
// Name: navigationTTIEnabled
// Dependencies: [16244, 18845, 2]
// Exports: isNavigationTTIEnabled

// Module 18844 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16244 */;
import size from "module_2" /* 2 */;

let tmp;
const NavigationTTIExperiment2 = tmp(18845);
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}
