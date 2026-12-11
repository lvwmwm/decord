// Module ID: 19048
// Function ID: 19049
// Name: useConjureStartPublish
// Dependencies: [5, 19, 5113, 5425, 19049, 7825, 10839, 7846, 19051, 19052, 19050, 19054, 2]
// Exports: default

// Module 19048 (useConjureStartPublish)
import useConjurePublishAction from "useConjurePublishAction" /* 10839 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5113 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5425 */;
import ConjurePendingViewPlacementStore from "ConjurePendingViewPlacementStore" /* 19049 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7825 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c3, c4, closure_3, dependencyMap, disabled, project;

function reviewBlocked(id, busy) {
  let approvalPendingResult = true === busy.busy;
  if (!approvalPendingResult) {
    obj = useConjurePublishAction;
    approvalPendingResult = obj.approvalPending(id);
  }
  if (!approvalPendingResult) {
    approvalPendingResult = ConjurePublishStatusStore.isProjectPublishing(id);
  }
  return approvalPendingResult;
}
let obj = function _publishNow() {
  obj = _asyncToGenerator(async (arg0, value, arg2) => {
    let obj2;
    let closure_0 = arg0;
    let closure_1 = value;
    let closure_2 = arg2;
    if (c3 === 2) {
      c3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c6;
      try {
        c3 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            c6 = 1;
            c4 = 2;
            c3 = 1;
            const obj5 = { value: obj2.runConjurePublishAction(closure_0, closure_1, closure_2), done: false };
            obj2 = require("useConjurePublishAction");
            return obj5;
          }
        } else {
          if (1 === tmp3) {
            c6 = 0;
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 0;
            c3 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            c6 = 0;
          }
          c3 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp10) {
        let closure_5 = tmp10;
        if (0 === c6) {
          c3 = 3;
          throw tmp10;
        } else {
          c4 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
function startConjurePublish() {
  return obj(...arguments);
}
obj = function _startConjurePublish() {
  obj = _asyncToGenerator(async (projectId, entryPoint, publishOptions) => {
    let closure_4;
    let c5 = 0;
    let c6 = 0;
    return (async (arg0, value, arg2) => {
      let pending;
      function needsReview(id, busy) {
        obj = project;
        project = project.getProject(id);
        if (null != project) {
          let approvalPendingResult = true === busy.busy;
          if (!approvalPendingResult) {
            const obj2 = projectId(entryPoint[6]);
            approvalPendingResult = obj2.approvalPending(id);
          }
          if (!approvalPendingResult) {
            approvalPendingResult = closure_1_7.isProjectPublishing(id);
          }
          if (!approvalPendingResult) {
            const publishStatus = closure_1_7.getPublishStatus(id);
            guild = null;
            const conjureAllowableBotPermissions = projectId(entryPoint[7]).conjureAllowableBotPermissions;
            projectId(entryPoint[7]);
            if (null != project.guild_id) {
              guild = guild.getGuild(project.guild_id);
            }
            const result = conjureAllowableBotPermissions(project, guild, obj.getIntegrationStatus(id));
            const tmp8Result = projectId(entryPoint[8]);
            let tmp14 = null != tmp8Result.conjurePublishReviewReason(project, publishStatus, result);
            if (!tmp14) {
              let safetyHold;
              if (publishStatus != null) {
                safetyHold = publishStatus.safetyHold;
              }
              let tmp16 = true !== safetyHold;
              if (tmp16) {
                let views;
                const conjureViewPlacementNeeded = projectId(entryPoint[9]).conjureViewPlacementNeeded;
                projectId(entryPoint[9]);
                if (publishStatus != null) {
                  views = publishStatus.views;
                }
                let result1 = conjureViewPlacementNeeded(views);
                if (!result1) {
                  let views1;
                  const conjurePendingViewPlacementDiffers = projectId(entryPoint[10]).conjurePendingViewPlacementDiffers;
                  projectId(entryPoint[10]);
                  if (publishStatus != null) {
                    views1 = publishStatus.views;
                  }
                  const obj3 = { personal: "user" === project.install_scope };
                  result1 = conjurePendingViewPlacementDiffers(views1, pending.getPending(id), obj3);
                }
                tmp16 = result1;
              }
              tmp14 = tmp16;
            }
            return tmp14;
          }
        }
        return false;
      }
      function publishNow() {
        return closure_1_9(...arguments);
      }
      if (c6 === 2) {
        c6 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          let obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          let obj6;
          let str;
          c6 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              let guild = tmp;
              closure_3 = tmp2;
              obj6 = { projectId, publishOptions, entryPoint };
              str = "not_listed";
              if (!reviewBlocked(projectId, publishOptions)) {
                let obj2 = require("openConjurePublishReview");
                c5 = 1;
                c6 = 1;
                const obj7 = { value: obj2.openConjurePublishChanges(obj6), done: false };
                return obj7;
              }
            }
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else {
            str = value;
            if (arg0 === 2) {
              c6 = 3;
              obj = { value, done: true };
              return obj;
            }
          }
          const tmp10 = "shown" !== str && "cancelled" !== str;
          if (tmp10) {
            let tmp14 = closure_3;
            if (needsReview(projectId, publishOptions)) {
              const obj4 = closure_132_0(closure_132_1[11]);
              let result = obj4.openConjurePublishReview(obj6);
            } else {
              let tmp16 = entryPoint;
              publishNow(projectId, entryPoint, publishOptions);
            }
          }
          c6 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp24) {
          c6 = 3;
          throw tmp24;
        }
      }
    })();
  });
  return obj(...arguments);
};
let result = size.fileFinishedImporting("modules/conjure/publish/useConjureStartPublish.tsx");

export default function useConjureStartPublish(arg0, arg1, arg2) {
  let closure_0;
  _require = arg0;
  dependencyMap = arg1;
  let context = arg2;
  const useContext = react.useContext;
  obj = react;
  if (arg2 == null) {
    context = useContext(require("useConjurePublishAction").ConjurePublishActionContext);
  }
  const items = [arg0, arg1, context];
  return obj.useCallback((arg0) => {
    disabled = null == closure_0;
    const tmp = closure_0;
    if (!disabled) {
      disabled = null == disabled;
    }
    if (!disabled) {
      disabled = null == context;
    }
    if (!disabled) {
      disabled = disabled.disabled;
    }
    if (!disabled) {
      startConjurePublish(tmp, arg0, context);
    }
  }, items);
};
export { startConjurePublish };
