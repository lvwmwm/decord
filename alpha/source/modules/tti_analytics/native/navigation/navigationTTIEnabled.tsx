// Module ID: 19424
// Function ID: 19425
// Name: navigationTTIEnabled
// Dependencies: [16806, 19425, 2]
// Exports: isNavigationTTIEnabled

// Module 19424 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16806 */;
import size from "module_2" /* 2 */;

let tmp;
const NavigationTTIExperiment2 = tmp(19425);
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}
