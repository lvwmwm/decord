// Module ID: 19299
// Function ID: 19300
// Name: navigationTTIEnabled
// Dependencies: [16676, 19300, 2]
// Exports: isNavigationTTIEnabled

// Module 19299 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16676 */;
import size from "module_2" /* 2 */;

let tmp;
const NavigationTTIExperiment2 = tmp(19300);
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}
