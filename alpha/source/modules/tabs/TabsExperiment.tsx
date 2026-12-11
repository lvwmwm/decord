// Module ID: 13865
// Function ID: 13866
// Name: TabsExperiment
// Dependencies: [1453, 1361, 2]
// Exports: getTabsExperimentEnabled, useTabsExperimentEnabled

// Module 13865 (TabsExperiment)
import utils_PlatformUtils from "utils/PlatformUtils" /* 1361 */;
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

let obj = { name: "2026-12-desktop-channel-tabs", kind: "user", defaultConfig: { enabled: false, newTabExperience: "popout" }, variations: { 0: { enabled: false, newTabExperience: "popout" }, 1: { enabled: true, newTabExperience: "popout" }, 2: { enabled: true, newTabExperience: "friends" } } };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/tabs/TabsExperiment.tsx");

export default apexExperiment;
export function useTabsExperimentEnabled(location) {
  let obj3;
  const useConfig = apexExperiment.useConfig;
  const obj = { location };
  const obj2 = { autoTrackExposure: obj3.isDesktop() };
  obj3 = utils_PlatformUtils;
  let enabled = useConfig(obj, obj2).enabled;
  if (enabled) {
    const tmpResult = utils_PlatformUtils;
    enabled = tmpResult.isDesktop();
  }
  return enabled;
}
export function getTabsExperimentEnabled(navigateActiveTabHistory) {
  const obj = utils_PlatformUtils;
  let enabled = obj.isDesktop();
  if (enabled) {
    const obj2 = { location: navigateActiveTabHistory };
    enabled = apexExperiment.getConfig(obj2).enabled;
  }
  return enabled;
}
