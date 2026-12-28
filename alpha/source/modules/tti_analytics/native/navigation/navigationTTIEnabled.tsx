// Module ID: 19446
// Function ID: 19447
// Name: navigationTTIEnabled
// Dependencies: [16825, 19447, 2]
// Exports: isNavigationTTIEnabled

// Module 19446 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16825 */;
import size from "module_2" /* 2 */;

let tmp;
const NavigationTTIExperiment2 = tmp(19447);
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}
