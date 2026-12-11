// Module ID: 18964
// Function ID: 18965
// Name: navigationTTIEnabled
// Dependencies: [16331, 18965, 2]
// Exports: isNavigationTTIEnabled

// Module 18964 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16331 */;
import size from "module_2" /* 2 */;

let tmp;
const NavigationTTIExperiment2 = tmp(18965);
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}
