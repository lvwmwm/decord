// Module ID: 18453
// Function ID: 18454
// Name: navigationTTIEnabled
// Dependencies: [15891, 18454, 2]
// Exports: isNavigationTTIEnabled

// Module 18453 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 15891 */;
import size from "module_2" /* 2 */;

let tmp;
const NavigationTTIExperiment2 = tmp(18454);
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}
