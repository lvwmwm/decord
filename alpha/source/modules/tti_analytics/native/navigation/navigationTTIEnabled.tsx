// Module ID: 19161
// Function ID: 19162
// Name: navigationTTIEnabled
// Dependencies: [16493, 19162, 2]
// Exports: isNavigationTTIEnabled

// Module 19161 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16493 */;
import size from "module_2" /* 2 */;

let tmp;
const NavigationTTIExperiment2 = tmp(19162);
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}
