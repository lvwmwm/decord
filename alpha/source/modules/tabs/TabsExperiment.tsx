// Module ID: 13604
// Function ID: 13605
// Name: TabsExperiment
// Dependencies: [1453, 1360, 2]
// Exports: getTabsExperimentEnabled, useTabsExperimentEnabled

// Module 13604 (TabsExperiment)
import utils_PlatformUtils from "utils/PlatformUtils" /* 1360 */;
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

let obj2;
let obj = { name: "2026-07-desktop-channel-tabs", kind: "user", defaultConfig: { enabled: false, newTabExperience: "popout" }, variations: obj2 };
obj2 = { 1: null, 2: { enabled: true, newTabExperience: "popout" } };
obj2[2] = { enabled: true, newTabExperience: "friends" };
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
