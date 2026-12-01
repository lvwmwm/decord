// Module ID: 18396
// Function ID: 18397
// Name: navigationTTIEnabled
// Dependencies: [15833, 18397, 2]
// Exports: isNavigationTTIEnabled

// Module 18396 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 15833 */;
import size from "module_2" /* 2 */;

let tmp;
const NavigationTTIExperiment2 = tmp(18397);
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}
