// Module ID: 12324
// Function ID: 12325
// Name: ConjureConnectedAppsPanelExperiment
// Dependencies: [1456, 504, 2]
// Exports: isConjureConnectedAppsPanelEnabled, useIsConjureConnectedAppsPanelEnabled

// Module 12324 (ConjureConnectedAppsPanelExperiment)
import ApexExperiment from "ApexExperiment" /* 1456 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap;

let obj2;
let obj = { name: "2026-12-conjure-connected-apps-panel", kind: "user", defaultConfig: { enabled: false }, variations: obj2 };
obj2 = { 1: null };
obj2[1] = { enabled: true };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/conjure/experiments/ConjureConnectedAppsPanelExperiment.tsx");

export const ConjureConnectedAppsPanelExperiment = apexExperiment;
export function useIsConjureConnectedAppsPanelEnabled(isInMainTabs, ConjureConnectedAppsChatInset, arg2) {
  let _location;
  _require = isInMainTabs;
  dependencyMap = ConjureConnectedAppsChatInset;
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  let flag = obj.autoTrackExposure;
  if (flag === undefined) {
    flag = true;
  }
  const useStateFromStores = require("get initialized").useStateFromStores;
  const tmp = require("get initialized");
  const items = [require("ApexExperiment").ApexExperimentStore];
  const items1 = [isInMainTabs, ConjureConnectedAppsChatInset, flag];
  return useStateFromStores(items, () => {
    let enabled = isInMainTabs;
    if (enabled) {
      const obj = { location: _location };
      const obj2 = { autoTrackExposure: flag };
      enabled = apexExperiment.getConfig(obj, obj2).enabled;
    }
    return enabled;
  }, items1);
}
export function isConjureConnectedAppsPanelEnabled(location) {
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  let autoTrackExposure = obj.autoTrackExposure;
  if (autoTrackExposure === undefined) {
    autoTrackExposure = true;
  }
  const obj2 = { location };
  return apexExperiment.getConfig(obj2, { autoTrackExposure }).enabled;
}
