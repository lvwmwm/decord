// Module ID: 19524
// Function ID: 19525
// Name: navigationTTIEnabled
// Dependencies: [16939, 19525, 2]
// Exports: isNavigationTTIEnabled

// Module 19524 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16939 */;
import size from "module_2" /* 2 */;

let tmp;
const NavigationTTIExperiment2 = tmp(19525);
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}
