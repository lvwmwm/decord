// Module ID: 19757
// Function ID: 19758
// Name: useConjureTipContext
// Dependencies: [32, 19, 1392, 5552, 8005, 7991, 8066, 11088, 19683, 504, 19758, 11096, 11095, 11091, 11059, 7992, 19733, 19759, 11081, 19756, 19754, 2]
// Exports: default

// Module 19757 (useConjureTipContext)
import conjureBotPermissions from "conjureBotPermissions" /* 7992 */;
import ConjurePublishTypes from "ConjurePublishTypes" /* 11059 */;
import useConjurePublishActionDefault from "useConjurePublishAction" /* 11088 */;
import useConjurePublishUpdateDefault from "useConjurePublishUpdate" /* 19683 */;
import conjureTipDismissals from "conjureTipDismissals" /* 19754 */;
import conjureTipImpressions from "conjureTipImpressions" /* 19756 */;
import conjureTipTurn from "conjureTipTurn" /* 19758 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1392 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 8005 */;
import ConjureTurnedOffBotPermissionsStore from "ConjureTurnedOffBotPermissionsStore" /* 7991 */;
import ConjureSettingsStore from "ConjureSettingsStore" /* 8066 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, currentUser, dependencyMap, importDefault;

let tmp;
const useConjureRemixSettingsRequestDefault = tmp(19759);
let result = size.fileFinishedImporting("modules/conjure/tips/useConjureTipContext.tsx");

export default function useConjureTipContext(projectId, arr, draftHasText, onAskForIdeas, memo) {
  let closure_2;
  let num2;
  let num4;
  let num5;
  let tmp18;
  let tmp19;
  const f122427 = () => {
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
          const tmp4Result = tmp4(7992);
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
  const tmp3 = useConjurePublishActionDefault(projectId);
  let tmp4 = useConjurePublishUpdateDefault(projectId, tmp3);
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
    const tmp5Result = require("conjureTipTurn");
    entryActivityAtResult = tmp5Result.entryActivityAt(atResult);
  }
  const tmp5Result17 = require("conjurePublishEvalVisit");
  const conjureChatVisitOpenedAt = tmp5Result17.useConjureChatVisitOpenedAt(projectId);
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
  const tmp5Result18 = require("conjureTipClock");
  const conjureTipClock = tmp5Result18.useConjureTipClock(entryActivityAtResult, memo);
  const tmp5Result19 = require("conjureTipClock");
  const max2Result = max2(conjureTipClock, tmp5Result19.useConjureTipClock(maxResult, memo));
  const tmp5Result20 = require("conjurePublishEval");
  const tmp13 = null != tmp5Result20.useActiveConjurePublishEval(projectId);
  const tmp5Result21 = require("conjurePublishEvalVisit");
  const conjurePublishEvalShownThisVisit = tmp5Result21.useConjurePublishEvalShownThisVisit(projectId);
  const items1 = [ConjurePublishStatusStore];
  const items2 = [projectId];
  const tmp5Result22 = require("get initialized");
  const stateFromStores = tmp5Result22.useStateFromStores(items1, () => {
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
  const tmp5Result23 = require("get initialized");
  const stateFromStores1 = tmp5Result23.useStateFromStores(items3, () => {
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
  const tmp5Result24 = require("get initialized");
  const items7 = [arr];
  [tmp18, tmp19] = num2(tmp5Result24.useStateFromStoresArray(items5, f122427, items6), 2);
  num2(tmp5Result24.useStateFromStoresArray(items5, f122427, items6), 2);
  memo = react.useMemo(() => {
    const obj = conjureTipTurn;
    return obj.countSettledTurns(arr);
  }, items7);
  const tmp5Result25 = require("conjureTipTurn");
  const newestSettledTurnResult = tmp5Result25.newestSettledTurn(arr);
  const tmp5Result26 = require("conjurePendingPlan");
  const tmp22 = null != tmp5Result26.pendingPlanRenderId(arr);
  let tmp23 = null;
  if (null != newestSettledTurnResult) {
    tmp23 = null;
    const tmp5Result27 = require("conjureTipTurn");
    if (!tmp5Result27.hasOpenAsk(newestSettledTurnResult)) {
      tmp23 = newestSettledTurnResult;
    }
  }
  let tmp24 = null;
  if (null != newestSettledTurnResult) {
    tmp24 = null;
    const tmp5Result28 = require("conjureTipTurn");
    if (!tmp5Result28.hasBlockingAsk(newestSettledTurnResult)) {
      tmp24 = null;
      if (!tmp22) {
        tmp24 = newestSettledTurnResult;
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
  const tmp5Result29 = require("get initialized");
  const stateFromStores2 = tmp5Result29.useStateFromStores(items8, () => {
    const tmp = num2 > 0 && null == ConjureSettingsStore.getSettings(projectId);
    return tmp;
  }, items9);
  const tmp5Result30 = require("ConjureHostApproval");
  const conjureHostApprovals = tmp5Result30.useConjureHostApprovals(projectId);
  const tmp5Result31 = require("conjureTipTurn");
  let hasRunningTurnResult = tmp5Result31.hasRunningTurn(arr);
  if (!hasRunningTurnResult) {
    let hasOpenAskResult = null != newestSettledTurnResult;
    if (hasOpenAskResult) {
      const tmp5Result32 = require("conjureTipTurn");
      hasOpenAskResult = tmp5Result32.hasOpenAsk(newestSettledTurnResult);
    }
    hasRunningTurnResult = hasOpenAskResult;
  }
  if (!hasRunningTurnResult) {
    hasRunningTurnResult = tmp22;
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
    turn: tmp23,
    settledTurn: tmp24,
    publish: tmp3,
    updatePending: tmp4,
    pendingBotPermissions: tmp18,
    turnedOffBotPermissions: tmp19,
    draftHasText,
    agentIdle: !hasRunningTurnResult,
    idleMs: num4,
    quietMs: num5,
    justRemixed: null != projectEvent1,
    publishEvalPending: tmp13,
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
