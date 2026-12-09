// Module ID: 18825
// Function ID: 18826
// Name: navigationTTIEnabled
// Dependencies: [16230, 18826, 2]
// Exports: isNavigationTTIEnabled

// Module 18825 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16230 */;
import size from "module_2" /* 2 */;

let tmp;
const NavigationTTIExperiment2 = tmp(18826);
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}
