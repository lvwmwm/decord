// Module ID: 19438
// Function ID: 19439
// Name: navigationTTIEnabled
// Dependencies: [16817, 19439, 2]
// Exports: isNavigationTTIEnabled

// Module 19438 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16817 */;
import size from "module_2" /* 2 */;

let tmp;
const NavigationTTIExperiment2 = tmp(19439);
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}
