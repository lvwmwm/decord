// Module ID: 19001
// Function ID: 19002
// Name: useShowConjureChannel
// Dependencies: [5328, 5550, 504, 5552, 5551, 1456, 7902, 2]
// Exports: default

// Module 19001 (useShowConjureChannel)
import ConjureUtils from "ConjureUtils" /* 7902 */;
import PermissionStore from "PermissionStore" /* 5328 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5550 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const useGuildActionRows = "useGuildActionRows";
let result = size.fileFinishedImporting("modules/conjure/server_workspace/useShowConjureChannel.tsx");

export default function useShowConjureChannel(id) {
  let stateFromStores;
  _require = id;
  let obj = require("get initialized");
  const items = [ConjureProjectStore];
  const items1 = [id.id];
  stateFromStores = obj.useStateFromStores(items, () => {
    const railProjects = ConjureProjectStore.getRailProjects();
    return railProjects.some((item) => {
      const obj = closure_0(stateFromStores[3]);
      let result = obj.conjureServerProjectGuildId(item) === closure_1_0.id;
      const tmp = closure_0;
      const tmp2 = stateFromStores;
      if (result) {
        const tmpResult = tmp(tmp2[4]);
        result = tmpResult.isFullConjureProjectRecord(item);
      }
      return result;
    });
  }, items1);
  let tmp2 = require("get initialized");
  const items2 = [PermissionStore, ];
  const useStateFromStores = tmp2.useStateFromStores;
  items2[1] = require("ApexExperiment").ApexExperimentStore;
  const items3 = [id, stateFromStores];
  return useStateFromStores(items2, () => {
    let canAccessConjureResult;
    const obj = ConjureUtils;
    if (stateFromStores) {
      canAccessConjureResult = obj.canAccessConjure(id, useGuildActionRows);
    } else {
      canAccessConjureResult = obj.canStartConjureProject(id, useGuildActionRows);
    }
    return canAccessConjureResult;
  }, items3);
};
