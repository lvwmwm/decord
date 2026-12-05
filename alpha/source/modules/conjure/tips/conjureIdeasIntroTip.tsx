// Module ID: 19062
// Function ID: 19063
// Name: conjureIdeasIntroTip
// Dependencies: [19, 19063, 19064, 2]
// Exports: resolveIdeasIntroTip, useRetireIdeasIntroTip

// Module 19062 (conjureIdeasIntroTip)
import conjureBotPermissionsTip from "conjureBotPermissionsTip" /* 19063 */;
import conjureTipDismissals from "conjureTipDismissals" /* 19064 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let ideas;

function resolveIdeasIntroTip(agentIdle) {
  if (agentIdle.agentIdle) {
    if (!agentIdle.draftHasText) {
      if (!agentIdle.isPublishing) {
        if (!agentIdle.publishEvalPending) {
          if (!agentIdle.publishEvalShown) {
            const obj = conjureBotPermissionsTip;
            if (obj.isBotPermissionsReviewPending(tmp)) {
              return null;
            } else {
              let tmp9;
              if (agentIdle.justRemixed) {
                tmp9 = c3;
              } else {
                tmp9 = null;
                if (null != tmp5) {
                  let num2;
                  if (tmp6) {
                    num2 = c3;
                  } else {
                    num2 = null;
                    if (tmp7 >= 2) {
                      num2 = 90000;
                    }
                  }
                  tmp9 = num2;
                }
              }
              let str = null;
              if (null != tmp9) {
                str = null;
                if (tmp2 >= tmp9) {
                  str = "card";
                }
              }
              return str;
            }
          }
        }
      }
    }
  }
  return null;
}
let c3 = 60000;
const CONJURE_IDEAS_INTRO_TIP_BASE = { id: "ideas_intro", priority: 1, resolve: resolveIdeasIntroTip, dismissal: "forever" };
const result = size.fileFinishedImporting("modules/conjure/tips/conjureIdeasIntroTip.tsx");

export const CONJURE_TIP_IDEAS_INTRO_IDLE_MS = 60000;
export const CONJURE_TIP_IDEAS_INTRO_UNPUBLISHED_IDLE_MS = 90000;
export const CONJURE_TIP_IDEAS_INTRO_UNPUBLISHED_MIN_TURNS = 2;
export { resolveIdeasIntroTip };
export { CONJURE_IDEAS_INTRO_TIP_BASE };
export function useRetireIdeasIntroTip(arg0, arg1) {
  let memo;
  let closure_0 = arg0;
  let closure_1 = arg1;
  const items = [arg1];
  memo = memo.useMemo(() => closure_1.some((ideas) => {
    ideas = ideas.ideas;
    let num;
    if (ideas != null) {
      num = ideas.length;
    }
    if (num == null) {
      num = 0;
    }
    return num > 0;
  }), items);
  const items1 = [memo, arg0];
  const effect = memo.useEffect(() => {
    const tmp = memo;
    if (tmp) {
      const obj = conjureTipDismissals;
      obj.dismissConjureTip(obj, closure_0);
    }
  }, items1);
}
