// Module ID: 19437
// Function ID: 19438
// Name: navigationTTIEnabled
// Dependencies: [16816, 19438, 2]
// Exports: isNavigationTTIEnabled

// Module 19437 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16816 */;
import size from "module_2" /* 2 */;

let tmp;
const NavigationTTIExperiment2 = tmp(19438);
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}
