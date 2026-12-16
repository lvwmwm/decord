// Module ID: 19123
// Function ID: 19124
// Name: navigationTTIEnabled
// Dependencies: [16454, 19124, 2]
// Exports: isNavigationTTIEnabled

// Module 19123 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16454 */;
import size from "module_2" /* 2 */;

let tmp;
const NavigationTTIExperiment2 = tmp(19124);
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}
