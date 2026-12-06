// Module ID: 18786
// Function ID: 18787
// Name: navigationTTIEnabled
// Dependencies: [16175, 18787, 2]
// Exports: isNavigationTTIEnabled

// Module 18786 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16175 */;
import size from "module_2" /* 2 */;

let tmp;
const NavigationTTIExperiment2 = tmp(18787);
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}
