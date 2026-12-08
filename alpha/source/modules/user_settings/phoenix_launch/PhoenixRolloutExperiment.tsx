// Module ID: 20326
// Function ID: 20327
// Name: PhoenixRolloutExperiment
// Dependencies: [32, 17828, 1454, 2]
// Exports: getPhoenixRolloutConfig, readRolloutConfig

// Module 20326 (PhoenixRolloutExperiment)
import LaunchClient from "LaunchClient" /* 17828 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

function parseRolloutVersion(config) {
  if (null != config) {
    if ("" !== config) {
      try {
        const _JSON = JSON;
        const parsed = JSON.parse(config);
        let v;
        if (typeof parsed === "object") {
          if (null != parsed) {
            v = parsed.v;
          }
        }
        if (typeof v === "number") {
          const _Number = Number;
          if (Number.isSafeInteger(v)) {
            if (v >= 0) {
              if (v <= 2147483647) {
                return v;
              }
            }
          }
        }
      } catch (err) {
      }
    }
  }
}
let obj = { forcedClient: null };
let obj2 = { 0: { forcedClient: null }, 1: null, 2: null };
let obj3 = { forcedClient: LaunchClient.LaunchClient.PHOENIX };
obj2[1] = obj3;
obj2[2] = { forcedClient: LaunchClient.LaunchClient.LEGACY };
({ forcedClient: LaunchClient.LaunchClient.LEGACY });
const apexExperiment = ApexExperiment.createApexExperiment({ name: "2026-11-phoenix-rollout", kind: "user", defaultConfig: obj, variations: obj2 });
const result = size.fileFinishedImporting("modules/user_settings/phoenix_launch/PhoenixRolloutExperiment.tsx");

export default apexExperiment;
export const PHOENIX_ROLLOUT_DEFAULT_CONFIG = obj;
export const PHOENIX_ROLLOUT_VARIATIONS = obj2;
export { parseRolloutVersion };
export function readRolloutConfig(getConfig, id, location) {
  const obj = { location };
  const forcedClient = getConfig.getConfig(obj, { autoTrackExposure: false }).forcedClient;
  const ApexExperimentStore = ApexExperiment.ApexExperimentStore;
  const tmp = _slicedToArray(ApexExperimentStore.getConfigEvaluationAndAssignment("user", id, getConfig.definition.name), 2)[1];
  if (null != tmp) {
    if (true !== tmp.useAsEligibility) {
      let obj3;
      const tmp3 = parseRolloutVersion(tmp.config);
      if (null == tmp3) {
        obj3 = { forcedClient };
        const obj2 = { forcedClient };
      } else {
        obj3 = { forcedClient, v: tmp3 };
      }
      return obj3;
    }
  }
  return { forcedClient };
}
export function getPhoenixRolloutConfig(id, PhoenixRolloutManager_str) {
  const obj = { location: PhoenixRolloutManager_str };
  const forcedClient = apexExperiment.getConfig(obj, { autoTrackExposure: false }).forcedClient;
  const ApexExperimentStore = ApexExperiment.ApexExperimentStore;
  const tmp = _slicedToArray(ApexExperimentStore.getConfigEvaluationAndAssignment("user", id, apexExperiment.definition.name), 2)[1];
  if (null != tmp) {
    let obj3;
    if (true !== tmp.useAsEligibility) {
      const tmp3 = parseRolloutVersion(tmp.config);
      if (null == tmp3) {
        obj3 = { forcedClient };
        const obj2 = { forcedClient };
      } else {
        obj3 = { forcedClient, v: tmp3 };
      }
    }
    return obj3;
  }
  obj3 = { forcedClient };
}
