// Module ID: 18836
// Function ID: 18837
// Name: navigationTTIEnabled
// Dependencies: [16232, 18837, 2]
// Exports: isNavigationTTIEnabled

// Module 18836 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16232 */;
import size from "module_2" /* 2 */;

let tmp;
const NavigationTTIExperiment2 = tmp(18837);
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}
