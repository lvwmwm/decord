// Module ID: 18785
// Function ID: 18786
// Name: navigationTTIEnabled
// Dependencies: [16175, 18786, 2]
// Exports: isNavigationTTIEnabled

// Module 18785 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16175 */;
import size from "module_2" /* 2 */;

let tmp;
const NavigationTTIExperiment2 = tmp(18786);
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}
