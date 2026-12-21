// Module ID: 19304
// Function ID: 19305
// Name: navigationTTIEnabled
// Dependencies: [16681, 19305, 2]
// Exports: isNavigationTTIEnabled

// Module 19304 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16681 */;
import size from "module_2" /* 2 */;

let tmp;
const NavigationTTIExperiment2 = tmp(19305);
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}
