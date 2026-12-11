// Module ID: 17339
// Function ID: 17340
// Name: useNoFillDecision
// Dependencies: [32, 19, 9730, 9696, 504, 9721, 2]
// Exports: default

// Module 17339 (useNoFillDecision)
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import AdDeliveryStore from "AdDeliveryStore" /* 9730 */;
import QuestStore from "QuestStore" /* 9696 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/quests/hooks/useNoFillDecision.tsx");

export default function useNoFillDecision(arg0) {
  let closure_0;
  let closure_2;
  let first;
  let stateFromStores;
  _require = arg0;
  const tmp = _require;
  const items = [AdDeliveryStore];
  const items1 = [arg0];
  const obj = require("get initialized");
  const tmp2 = stateFromStores;
  stateFromStores = obj.useStateFromStores(items, () => AdDeliveryStore.getNoFillForPlacement(closure_0), items1);
  const items2 = [QuestStore];
  const obj2 = require("get initialized");
  const stateFromStores1 = obj2.useStateFromStores(items2, () => null != QuestStore.questEnrollmentBlockedUntil);
  [first, _slicedToArray] = react.useState(null);
  const items3 = [stateFromStores];
  const effect = react.useEffect(() => {
    let decisionId;
    if (null != stateFromStores) {
      const _Date = Date;
      const sum = tmp.fetchedAt + tmp.ttlMillis;
      const _setTimeout = setTimeout;
      const _Math = Math;
      const timeout = setTimeout(() => closure_1_2(decisionId.decisionId), Math.max(sum - Date.now(), 0));
      return () => clearTimeout(closure_0);
    }
  }, items3);
  let tmp8 = null;
  if (null != stateFromStores) {
    tmp8 = null;
    if (stateFromStores.decisionId !== first) {
      tmp8 = null;
      const tmpResult = tmp(tmp2[5]);
      if (tmpResult.getIsEligibleForQuests()) {
        tmp8 = null;
        if (!stateFromStores1) {
          tmp8 = stateFromStores;
        }
      }
    }
  }
  return tmp8;
};
