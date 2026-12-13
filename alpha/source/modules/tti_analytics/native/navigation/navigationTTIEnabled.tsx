// Module ID: 19010
// Function ID: 19011
// Name: navigationTTIEnabled
// Dependencies: [16360, 19011, 2]
// Exports: isNavigationTTIEnabled

// Module 19010 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16360 */;
import size from "module_2" /* 2 */;

let tmp;
const NavigationTTIExperiment2 = tmp(19011);
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}
