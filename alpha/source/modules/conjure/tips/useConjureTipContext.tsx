// Module ID: 19126
// Function ID: 19127
// Name: useConjureTipContext
// Dependencies: [19, 1389, 7769, 7817, 10777, 504, 19127, 10800, 10799, 10795, 10793, 19103, 19128, 7826, 19125, 19123, 2]
// Exports: default

// Module 19126 (useConjureTipContext)
import useConjurePublishActionDefault from "useConjurePublishAction" /* 10777 */;
import ConjurePublishTypes from "ConjurePublishTypes" /* 10793 */;
import conjureTipDismissals from "conjureTipDismissals" /* 19123 */;
import conjureTipImpressions from "conjureTipImpressions" /* 19125 */;
import conjureTipTurn from "conjureTipTurn" /* 19127 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1389 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7769 */;
import ConjureSettingsStore from "ConjureSettingsStore" /* 7817 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, currentUser, dependencyMap, importDefault;

let tmp;
const useConjureRemixSettingsRequestDefault = tmp(19128);
let result = size.fileFinishedImporting("modules/conjure/tips/useConjureTipContext.tsx");

export default function useConjureTipContext(projectId, arr, draftHasText, onAskForIdeas, memo) {
  let closure_2;
  let num2;
  let num4;
  let num5;
  _require = projectId;
  importDefault = arr;
  let tmp = importDefault;
  const tmp3 = useConjurePublishActionDefault(projectId);
  let obj = require("get initialized");
  const items = [UserStore];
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
    const tmp4Result = require("conjureTipTurn");
    entryActivityAtResult = tmp4Result.entryActivityAt(atResult);
  }
  const tmp4Result16 = require("conjurePublishEvalVisit");
  const conjureChatVisitOpenedAt = tmp4Result16.useConjureChatVisitOpenedAt(projectId);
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
  const tmp4Result17 = require("conjureTipClock");
  const conjureTipClock = tmp4Result17.useConjureTipClock(entryActivityAtResult, memo);
  const tmp4Result18 = require("conjureTipClock");
  const max2Result = max2(conjureTipClock, tmp4Result18.useConjureTipClock(maxResult, memo));
  const tmp4Result19 = require("conjurePublishEval");
  const tmp12 = null != tmp4Result19.useActiveConjurePublishEval(projectId);
  const tmp4Result20 = require("conjurePublishEvalVisit");
  const conjurePublishEvalShownThisVisit = tmp4Result20.useConjurePublishEvalShownThisVisit(projectId);
  const items1 = [ConjurePublishStatusStore];
  const items2 = [projectId];
  const tmp4Result21 = require("get initialized");
  const stateFromStores = tmp4Result21.useStateFromStores(items1, () => {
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
  const items5 = [arr];
  const tmp4Result22 = require("get initialized");
  const stateFromStores1 = tmp4Result22.useStateFromStores(items3, () => {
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
  memo = num2.useMemo(() => {
    const obj = conjureTipTurn;
    return obj.countSettledTurns(arr);
  }, items5);
  const tmp4Result23 = require("conjureTipTurn");
  const newestSettledTurnResult = tmp4Result23.newestSettledTurn(arr);
  const tmp4Result24 = require("conjurePendingPlan");
  const tmp18 = null != tmp4Result24.pendingPlanRenderId(arr);
  let tmp19 = null;
  if (null != newestSettledTurnResult) {
    tmp19 = null;
    const tmp4Result25 = require("conjureTipTurn");
    if (!tmp4Result25.hasOpenAsk(newestSettledTurnResult)) {
      tmp19 = newestSettledTurnResult;
    }
  }
  let tmp20 = null;
  if (null != newestSettledTurnResult) {
    tmp20 = null;
    const tmp4Result26 = require("conjureTipTurn");
    if (!tmp4Result26.hasBlockingAsk(newestSettledTurnResult)) {
      tmp20 = null;
      if (!tmp18) {
        tmp20 = newestSettledTurnResult;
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
  const items6 = [ConjureSettingsStore];
  const items7 = [num2, projectId];
  const tmp4Result27 = require("get initialized");
  const stateFromStores2 = tmp4Result27.useStateFromStores(items6, () => {
    const tmp = num2 > 0 && null == ConjureSettingsStore.getSettings(projectId);
    return tmp;
  }, items7);
  const tmp4Result28 = require("ConjureHostApproval");
  const conjureHostApprovals = tmp4Result28.useConjureHostApprovals(projectId);
  const tmp4Result29 = require("conjureTipTurn");
  let hasRunningTurnResult = tmp4Result29.hasRunningTurn(arr);
  if (!hasRunningTurnResult) {
    let hasOpenAskResult = null != newestSettledTurnResult;
    if (hasOpenAskResult) {
      const tmp4Result30 = require("conjureTipTurn");
      hasOpenAskResult = tmp4Result30.hasOpenAsk(newestSettledTurnResult);
    }
    hasRunningTurnResult = hasOpenAskResult;
  }
  if (!hasRunningTurnResult) {
    hasRunningTurnResult = tmp18;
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
  const obj2 = {
    projectId,
    turn: tmp19,
    settledTurn: tmp20,
    publish: tmp3,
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
