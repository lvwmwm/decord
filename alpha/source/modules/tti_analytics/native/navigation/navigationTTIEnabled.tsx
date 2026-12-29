// Module ID: 19469
// Function ID: 19470
// Name: navigationTTIEnabled
// Dependencies: [16876, 19470, 2]
// Exports: isNavigationTTIEnabled

// Module 19469 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16876 */;
import size from "module_2" /* 2 */;

let tmp;
const NavigationTTIExperiment2 = tmp(19470);
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}
