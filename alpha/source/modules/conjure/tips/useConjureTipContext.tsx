// Module ID: 19252
// Function ID: 19253
// Name: useConjureTipContext
// Dependencies: [32, 19, 1389, 5425, 7825, 7814, 7871, 10839, 504, 19253, 10863, 10862, 10858, 10856, 7815, 19229, 19254, 7881, 19251, 19249, 2]
// Exports: default

// Module 19252 (useConjureTipContext)
import conjureBotPermissions from "conjureBotPermissions" /* 7815 */;
import useConjurePublishActionDefault from "useConjurePublishAction" /* 10839 */;
import ConjurePublishTypes from "ConjurePublishTypes" /* 10856 */;
import conjureTipDismissals from "conjureTipDismissals" /* 19249 */;
import conjureTipImpressions from "conjureTipImpressions" /* 19251 */;
import conjureTipTurn from "conjureTipTurn" /* 19253 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1389 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5425 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7825 */;
import ConjureTurnedOffBotPermissionsStore from "ConjureTurnedOffBotPermissionsStore" /* 7814 */;
import ConjureSettingsStore from "ConjureSettingsStore" /* 7871 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, currentUser, dependencyMap, importDefault;

let tmp;
const useConjureRemixSettingsRequestDefault = tmp(19254);
let result = size.fileFinishedImporting("modules/conjure/tips/useConjureTipContext.tsx");

export default function useConjureTipContext(projectId, arr, draftHasText, onAskForIdeas, memo) {
  let closure_2;
  let num2;
  let num4;
  let num5;
  let tmp17;
  let tmp18;
  const f118922 = () => {
    const project = ConjureProjectStore.getProject(projectId);
    let install_scope;
    const obj = ConjureProjectStore;
    if (project != null) {
      install_scope = project.install_scope;
    }
    if ("guild" !== install_scope) {
      return [null, null];
    } else {
      const obj2 = conjureBotPermissions;
      const result = obj2.conjurePendingBotPermissions(obj.getIntegrationStatus(tmp));
      const turnedOffBotPermissions = ConjureTurnedOffBotPermissionsStore.getTurnedOffBotPermissions(tmp);
      const items = [result, ];
      let result1 = null;
      const tmp4 = require;
      if (null != result) {
        result1 = null;
        if (null != turnedOffBotPermissions) {
          const tmp4Result = tmp4(7815);
          result1 = tmp4Result.conjureBotPermissionsWithin(result, turnedOffBotPermissions);
        }
      }
      items[1] = result1;
      return items;
    }
  };
  _require = projectId;
  importDefault = arr;
  let tmp = importDefault;
  let tmp4 = _require;
  const tmp3 = useConjurePublishActionDefault(projectId);
  let obj = require("get initialized");
  let items = [UserStore];
  dependencyMap = obj.useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const atResult = arr.at(-1);
  let entryActivityAtResult = null;
  if (null != atResult) {
    let tmp4Result = tmp4(19253);
    entryActivityAtResult = tmp4Result.entryActivityAt(atResult);
  }
  const tmp4Result17 = tmp4(10863);
  const conjureChatVisitOpenedAt = tmp4Result17.useConjureChatVisitOpenedAt(projectId);
  let maxResult = null;
  if (null != conjureChatVisitOpenedAt) {
    let num = entryActivityAtResult;
    const _Math = Math;
    if (entryActivityAtResult == null) {
      num = 0;
    }
    maxResult = max(num, conjureChatVisitOpenedAt);
  }
  const max2 = Math.max;
  const tmp4Result18 = tmp4(10862);
  const conjureTipClock = tmp4Result18.useConjureTipClock(entryActivityAtResult, memo);
  const tmp4Result19 = tmp4(10862);
  const max2Result = max2(conjureTipClock, tmp4Result19.useConjureTipClock(maxResult, memo));
  const tmp4Result20 = tmp4(10858);
  const tmp12 = null != tmp4Result20.useActiveConjurePublishEval(projectId);
  const tmp4Result21 = tmp4(10863);
  const conjurePublishEvalShownThisVisit = tmp4Result21.useConjurePublishEvalShownThisVisit(projectId);
  const items1 = [ConjurePublishStatusStore];
  const items2 = [projectId];
  const tmp4Result22 = tmp4(504);
  const stateFromStores = tmp4Result22.useStateFromStores(items1, () => {
    let isProjectPublishingResult = ConjurePublishStatusStore.isProjectPublishing(projectId);
    const obj = ConjurePublishStatusStore;
    const tmp = projectId;
    if (!isProjectPublishingResult) {
      const publishStatus = obj.getPublishStatus(tmp);
      let publishing;
      if (publishStatus != null) {
        publishing = publishStatus.publishing;
      }
      isProjectPublishingResult = true === publishing;
    }
    return isProjectPublishingResult;
  }, items2);
  const items3 = [ConjurePublishStatusStore];
  const items4 = [projectId];
  const tmp4Result23 = tmp4(504);
  const stateFromStores1 = tmp4Result23.useStateFromStores(items3, () => {
    const publishStatus = ConjurePublishStatusStore.getPublishStatus(projectId);
    let publishState;
    if (publishStatus != null) {
      publishState = publishStatus.publishState;
    }
    let isConjureLiveResult = null != publishState;
    if (isConjureLiveResult) {
      const obj = ConjurePublishTypes;
      isConjureLiveResult = obj.isConjureLive(publishState);
    }
    return isConjureLiveResult;
  }, items4);
  const items5 = [ConjureProjectStore, ConjureTurnedOffBotPermissionsStore];
  const items6 = [projectId];
  const tmp4Result24 = tmp4(504);
  const items7 = [arr];
  [tmp17, tmp18] = num2(tmp4Result24.useStateFromStoresArray(items5, f118922, items6), 2);
  num2(tmp4Result24.useStateFromStoresArray(items5, f118922, items6), 2);
  memo = react.useMemo(() => {
    const obj = conjureTipTurn;
    return obj.countSettledTurns(arr);
  }, items7);
  const tmp4Result25 = tmp4(19253);
  const newestSettledTurnResult = tmp4Result25.newestSettledTurn(arr);
  const tmp4Result26 = tmp4(19229);
  const tmp21 = null != tmp4Result26.pendingPlanRenderId(arr);
  let tmp22 = null;
  if (null != newestSettledTurnResult) {
    tmp22 = null;
    const tmp4Result27 = tmp4(19253);
    if (!tmp4Result27.hasOpenAsk(newestSettledTurnResult)) {
      tmp22 = newestSettledTurnResult;
    }
  }
  let tmp23 = null;
  if (null != newestSettledTurnResult) {
    tmp23 = null;
    const tmp4Result28 = tmp4(19253);
    if (!tmp4Result28.hasBlockingAsk(newestSettledTurnResult)) {
      tmp23 = null;
      if (!tmp21) {
        tmp23 = newestSettledTurnResult;
      }
    }
  }
  let type;
  if (atResult != null) {
    const projectEvent = atResult.projectEvent;
    if (projectEvent != null) {
      type = projectEvent.type;
    }
  }
  let projectEvent1 = null;
  if ("remixed" === type) {
    projectEvent1 = atResult.projectEvent;
  }
  let id;
  let tmpResult = useConjureRemixSettingsRequestDefault;
  if (atResult != null) {
    id = atResult.id;
  }
  const tmpResultResult = tmpResult(projectId, projectEvent1, id);
  num2 = undefined;
  if (projectEvent1 != null) {
    const settings_keys = projectEvent1.settings_keys;
    if (settings_keys != null) {
      num2 = settings_keys.length;
    }
  }
  if (num2 == null) {
    num2 = 0;
  }
  const items8 = [ConjureSettingsStore];
  const items9 = [num2, projectId];
  const tmp4Result29 = tmp4(504);
  const stateFromStores2 = tmp4Result29.useStateFromStores(items8, () => {
    const tmp = num2 > 0 && null == ConjureSettingsStore.getSettings(projectId);
    return tmp;
  }, items9);
  const tmp4Result30 = tmp4(7881);
  const conjureHostApprovals = tmp4Result30.useConjureHostApprovals(projectId);
  const tmp4Result31 = tmp4(19253);
  let hasRunningTurnResult = tmp4Result31.hasRunningTurn(arr);
  if (!hasRunningTurnResult) {
    let hasOpenAskResult = null != newestSettledTurnResult;
    if (hasOpenAskResult) {
      const tmp4Result32 = tmp4(19253);
      hasOpenAskResult = tmp4Result32.hasOpenAsk(newestSettledTurnResult);
    }
    hasRunningTurnResult = hasOpenAskResult;
  }
  if (!hasRunningTurnResult) {
    hasRunningTurnResult = tmp21;
  }
  if (!hasRunningTurnResult) {
    let open;
    if (tmpResultResult != null) {
      open = tmpResultResult.open;
    }
    hasRunningTurnResult = true === open;
  }
  if (!hasRunningTurnResult) {
    hasRunningTurnResult = stateFromStores2;
  }
  if (!hasRunningTurnResult) {
    hasRunningTurnResult = 0 !== conjureHostApprovals.length;
  }
  let obj2 = {
    projectId,
    turn: tmp22,
    settledTurn: tmp23,
    publish: tmp3,
    pendingBotPermissions: tmp17,
    turnedOffBotPermissions: tmp18,
    draftHasText,
    agentIdle: !hasRunningTurnResult,
    idleMs: num4,
    quietMs: num5,
    justRemixed: null != projectEvent1,
    publishEvalPending: tmp12,
    publishEvalShown: conjurePublishEvalShownThisVisit,
    isPublishing: stateFromStores,
    isLive: stateFromStores1,
    settledTurns: memo,
    messagesSinceShown(id) {
      const obj = conjureTipImpressions;
      const conjureTipShownAtResult = obj.conjureTipShownAt(projectId, id);
      let result = null;
      if (null != conjureTipShownAtResult) {
        const tmpResult = conjureTipImpressions;
        result = tmpResult.countOwnMessagesSince(arr, conjureTipShownAtResult, closure_2);
      }
      return result;
    },
    isDismissed(dismissal) {
      const obj = conjureTipDismissals;
      return obj.isConjureTipDismissed(dismissal, projectId);
    },
    canSend: null != onAskForIdeas,
    onAskForIdeas
  };
  num4 = 0;
  if (null != entryActivityAtResult) {
    const _Math2 = Math;
    num4 = Math.max(0, max2Result - entryActivityAtResult);
  }
  num5 = 0;
  if (null != maxResult) {
    const _Math3 = Math;
    num5 = Math.max(0, max2Result - maxResult);
  }
  return obj2;
};
