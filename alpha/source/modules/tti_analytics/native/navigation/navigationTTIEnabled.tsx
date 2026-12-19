// Module ID: 19296
// Function ID: 19297
// Name: navigationTTIEnabled
// Dependencies: [16673, 19297, 2]
// Exports: isNavigationTTIEnabled

// Module 19296 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16673 */;
import size from "module_2" /* 2 */;

let tmp;
const NavigationTTIExperiment2 = tmp(19297);
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}
