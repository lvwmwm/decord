// Module ID: 16098
// Function ID: 16099
// Name: LabsFeedbackGate
// Dependencies: [1088, 16097, 16099, 2]
// Exports: canShowPrompt, getPromptKey, hasBeenOnFor, pickPrompt

// Module 16098 (LabsFeedbackGate)
import DurationsDefault from "Durations" /* 1088 */;
import isLabsFeedbackBypassEnabledDefault from "isLabsFeedbackBypassEnabled" /* 16097 */;
import LabsFeedbackTypes from "LabsFeedbackTypes" /* 16099 */;
import size from "module_2" /* 2 */;

const result = 7 * DurationsDefault.Millis.DAY;
let c3 = result;
const DAY = DurationsDefault.Millis.DAY;
const result1 = 7 * DurationsDefault.Millis.DAY;
const result2 = size.fileFinishedImporting("modules/discord_labs/feedback/LabsFeedbackGate.tsx");

export const ACTIVE_PROMPT_COOLDOWN_MS = result;
export const POST_DISABLE_MIN_ON_MS = DAY;
export const CHECK_IN_MIN_ON_MS = result1;
export function getPromptKey(labId, promptVersion, surface) {
  return "" + labId + ":" + promptVersion + ":" + surface;
}
export function hasBeenOnFor(arg0, arg1, arg2) {
  let tmp = isLabsFeedbackBypassEnabledDefault();
  if (!tmp) {
    tmp = null != arg0 && arg2 - arg0 > arg1;
    const tmp4 = null != arg0 && arg2 - arg0 > arg1;
  }
  return tmp;
}
export function canShowPrompt(lastActivePromptAt, arg1, arg2) {
  let labId;
  let promptVersion;
  let surface;
  ({ labId, promptVersion, surface } = arg1);
  let tmp2 = isLabsFeedbackBypassEnabledDefault();
  if (!tmp2) {
    const obj = LabsFeedbackTypes;
    const isActiveSurfaceResult = obj.isActiveSurface(surface);
    let tmp5 = !isActiveSurfaceResult;
    if (isActiveSurfaceResult) {
      const _HermesInternal = HermesInternal;
      let tmp12 = null == lastActivePromptAt.promptedAt["" + labId + ":" + promptVersion + ":" + surface];
      if (tmp12) {
        tmp12 = null == lastActivePromptAt.lastActivePromptAt || arg2 - lastActivePromptAt.lastActivePromptAt >= c3;
        const tmp13 = null == lastActivePromptAt.lastActivePromptAt || arg2 - lastActivePromptAt.lastActivePromptAt >= c3;
      }
      tmp5 = tmp12;
    }
    tmp2 = tmp5;
  }
  return tmp2;
}
export function pickPrompt(arg0, arr, arg2) {
  let closure_0 = arg0;
  let closure_1 = arg2;
  const items = [
    ...arr.filter((item) => {
      let labId;
      let promptVersion;
      let surface;
      ({ labId, promptVersion, surface } = item);
      let tmp4 = isLabsFeedbackBypassEnabledDefault();
      const tmp2 = closure_1;
      if (!tmp4) {
        const obj = LabsFeedbackTypes;
        const isActiveSurfaceResult = obj.isActiveSurface(surface);
        let tmp7 = !isActiveSurfaceResult;
        if (isActiveSurfaceResult) {
          const _HermesInternal = HermesInternal;
          let tmp13 = null == tmp.promptedAt["" + labId + ":" + promptVersion + ":" + surface];
          if (tmp13) {
            tmp13 = null == tmp.lastActivePromptAt || tmp2 - tmp.lastActivePromptAt >= c3;
            const tmp14 = null == tmp.lastActivePromptAt || tmp2 - tmp.lastActivePromptAt >= c3;
          }
          tmp7 = tmp13;
        }
        tmp4 = tmp7;
      }
      return tmp4;
    })
  ];
  let first = items.sort((surface, surface2) => {
    const prop = closure_0(dependencyMap[2]).ACTIVE_SURFACES_BY_PRIORITY;
    const index = prop.indexOf(surface.surface);
    let num = -1;
    let num2 = -1;
    const tmp = closure_0;
    const tmp2 = dependencyMap;
    if (-1 !== index) {
      num2 = index;
    }
    const prop1 = tmp(tmp2[2]).ACTIVE_SURFACES_BY_PRIORITY;
    const index1 = prop1.indexOf(surface2.surface);
    if (num !== index1) {
      num = index1;
    }
    return num2 - num;
  })[0];
  if (first == null) {
    first = null;
  }
  return first;
}
