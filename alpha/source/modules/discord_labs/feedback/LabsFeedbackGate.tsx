// Module ID: 15972
// Function ID: 15973
// Name: LabsFeedbackGate
// Dependencies: [1088, 15973, 2]
// Exports: canShowPrompt, getPromptKey, hasBeenOnFor, pickPrompt

// Module 15972 (LabsFeedbackGate)
import DurationsDefault from "Durations" /* 1088 */;
import LabsFeedbackTypes from "LabsFeedbackTypes" /* 15973 */;
import size from "module_2" /* 2 */;

const result = 7 * DurationsDefault.Millis.DAY;
let c2 = result;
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
  return null != arg0 && arg2 - arg0 > arg1;
}
export function canShowPrompt(lastActivePromptAt, arg1, arg2) {
  let labId;
  let promptVersion;
  let surface;
  ({ labId, promptVersion, surface } = arg1);
  const obj = LabsFeedbackTypes;
  const isActiveSurfaceResult = obj.isActiveSurface(surface);
  let tmp2 = !isActiveSurfaceResult;
  if (isActiveSurfaceResult) {
    const _HermesInternal = HermesInternal;
    let tmp9 = null == lastActivePromptAt.promptedAt["" + labId + ":" + promptVersion + ":" + surface];
    if (tmp9) {
      tmp9 = null == lastActivePromptAt.lastActivePromptAt || arg2 - lastActivePromptAt.lastActivePromptAt >= c2;
      const tmp10 = null == lastActivePromptAt.lastActivePromptAt || arg2 - lastActivePromptAt.lastActivePromptAt >= c2;
    }
    tmp2 = tmp9;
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
      const obj = LabsFeedbackTypes;
      const isActiveSurfaceResult = obj.isActiveSurface(surface);
      let tmp4 = !isActiveSurfaceResult;
      const tmp2 = closure_1;
      if (isActiveSurfaceResult) {
        const _HermesInternal = HermesInternal;
        let tmp10 = null == tmp.promptedAt["" + labId + ":" + promptVersion + ":" + surface];
        if (tmp10) {
          tmp10 = null == tmp.lastActivePromptAt || tmp2 - tmp.lastActivePromptAt >= c2;
          const tmp11 = null == tmp.lastActivePromptAt || tmp2 - tmp.lastActivePromptAt >= c2;
        }
        tmp4 = tmp10;
      }
      return tmp4;
    })
  ];
  let first = items.sort((surface, surface2) => {
    const prop = closure_0(closure_1[1]).ACTIVE_SURFACES_BY_PRIORITY;
    const index = prop.indexOf(surface.surface);
    let num = -1;
    let num2 = -1;
    const tmp = closure_0;
    const tmp2 = closure_1;
    if (-1 !== index) {
      num2 = index;
    }
    const prop1 = tmp(tmp2[1]).ACTIVE_SURFACES_BY_PRIORITY;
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
