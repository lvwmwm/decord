// Module ID: 9927
// Function ID: 9928
// Name: ConjureMobileExperiment
// Dependencies: [1456, 504, 2]
// Exports: isConjureMobileEnabled, useIsConjureMobileEnabled

// Module 9927 (ConjureMobileExperiment)
import ApexExperiment from "ApexExperiment" /* 1456 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap;

let obj2;
let obj = { name: "2026-10-conjure-mobile", kind: "user", defaultConfig: { enabled: false }, variations: obj2 };
obj2 = { 1: null, 2: { enabled: false }, 3: { enabled: true, entryPoint: "you_bar" } };
obj2[3] = { enabled: true, entryPoint: "profile" };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/conjure/experiments/ConjureMobileExperiment.tsx");

export default apexExperiment;
export function useIsConjureMobileEnabled(canConjureCustomWidget, ConjureAppChannelSheet, arg2) {
  let _location;
  _require = canConjureCustomWidget;
  dependencyMap = ConjureAppChannelSheet;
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
  const items1 = [canConjureCustomWidget, ConjureAppChannelSheet, flag];
  return useStateFromStores(items, () => {
    let enabled = canConjureCustomWidget;
    if (enabled) {
      const obj = { location: _location };
      const obj2 = { autoTrackExposure: flag };
      enabled = apexExperiment.getConfig(obj, obj2).enabled;
    }
    return enabled;
  }, items1);
}
export function isConjureMobileEnabled(ConjureProjectLinkCard) {
  const obj = { location: ConjureProjectLinkCard };
  return apexExperiment.getConfig(obj).enabled;
}
