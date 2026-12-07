// Module ID: 18831
// Function ID: 18832
// Name: navigationTTIEnabled
// Dependencies: [16231, 18832, 2]
// Exports: isNavigationTTIEnabled

// Module 18831 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16231 */;
import size from "module_2" /* 2 */;

let tmp;
const NavigationTTIExperiment2 = tmp(18832);
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}
