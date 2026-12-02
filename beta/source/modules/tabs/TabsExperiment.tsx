// Module ID: 11596
// Function ID: 11597
// Name: TabsExperiment
// Dependencies: [1452, 1360, 2]
// Exports: getTabsExperimentEnabled, useTabsExperimentEnabled

// Module 11596 (TabsExperiment)
import utils_PlatformUtils from "utils/PlatformUtils" /* 1360 */;
import ApexExperiment from "ApexExperiment" /* 1452 */;
import size from "module_2" /* 2 */;

let obj2;
let obj = { name: "2026-07-desktop-channel-tabs", kind: "user", defaultConfig: { enabled: false, newTabExperience: "popout", newTabPopoutRowStyle: "two_line" }, variations: obj2 };
obj2 = { 1: null, 2: { enabled: true, newTabExperience: "popout", newTabPopoutRowStyle: "two_line" }, 3: { enabled: true, newTabExperience: "friends", newTabPopoutRowStyle: "two_line" }, 4: { enabled: true, newTabExperience: "quickswitcher", newTabPopoutRowStyle: "two_line" } };
obj2[4] = { enabled: true, newTabExperience: "popout", newTabPopoutRowStyle: "quickswitcher" };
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
