// Module ID: 20421
// Function ID: 20422
// Name: PhoenixRolloutExperiment
// Dependencies: [32, 1453, 17622, 2]
// Exports: getPhoenixRolloutConfig

// Module 20421 (PhoenixRolloutExperiment)
import LaunchClient from "LaunchClient" /* 17622 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

let obj2;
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
let obj = { name: "2026-11-phoenix-rollout", kind: "user", defaultConfig: { forcedClient: null }, variations: obj2 };
obj2 = { 0: { forcedClient: null }, 1: null, 2: null };
let obj3 = { forcedClient: LaunchClient.LaunchClient.PHOENIX };
const createApexExperiment = ApexExperiment.createApexExperiment;
obj2[1] = obj3;
obj2[2] = { forcedClient: LaunchClient.LaunchClient.LEGACY };
({ forcedClient: LaunchClient.LaunchClient.LEGACY });
const apexExperiment = createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/user_settings/phoenix_launch/native/PhoenixRolloutExperiment.tsx");

export default apexExperiment;
export { parseRolloutVersion };
export function getPhoenixRolloutConfig(id, PhoenixRolloutManager_str) {
  const obj = { location: PhoenixRolloutManager_str };
  const forcedClient = apexExperiment.getConfig(obj, { autoTrackExposure: false }).forcedClient;
  const ApexExperimentStore = ApexExperiment.ApexExperimentStore;
  const tmp = _slicedToArray(ApexExperimentStore.getConfigEvaluationAndAssignment("user", id, apexExperiment.definition.name), 2)[1];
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
