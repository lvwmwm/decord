// Module ID: 18834
// Function ID: 18835
// Name: navigationTTIEnabled
// Dependencies: [16232, 18835, 2]
// Exports: isNavigationTTIEnabled

// Module 18834 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16232 */;
import size from "module_2" /* 2 */;

let tmp;
const NavigationTTIExperiment2 = tmp(18835);
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}
