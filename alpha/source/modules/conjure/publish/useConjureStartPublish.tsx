// Module ID: 19553
// Function ID: 19554
// Name: useConjureStartPublish
// Dependencies: [5, 19, 5552, 7999, 11074, 19554, 11049, 12856, 8026, 19561, 2]
// Exports: default

// Module 19553 (useConjureStartPublish)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7999 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c4, c7, dependencyMap, disabled, entryPoint, project, projectId, publishOptions, publishStatus;

function publishNow() {
  return obj(...arguments);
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
        return { value: "JSON", done: null };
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
          return { value: "JSON", done: null };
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
  obj = _asyncToGenerator(async (arg0, value, arg2) => {
    let closure_0;
    let closure_1;
    let closure_2;
    let obj10;
    let obj5;
    function reviewBlocked(id, busy) {
      let approvalPendingResult = true === busy.busy;
      if (!approvalPendingResult) {
        obj = closure_1_0(closure_1_1[4]);
        approvalPendingResult = obj.approvalPending(id);
      }
      if (!approvalPendingResult) {
        const obj2 = closure_1_0(closure_1_1[4]);
        approvalPendingResult = obj2.isConjureProjectPublishing(id);
      }
      return approvalPendingResult;
    }
    projectId = arg0;
    entryPoint = value;
    publishOptions = arg2;
    const tmp3 = c7;
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        let obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        let obj4;
        c7 = 2;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_5 = tmp3;
            let closure_4 = tmp;
            obj4 = undefined;
            const obj11 = require("publishConjureChanges");
            if (!obj11.isConjurePublishStarting(projectId)) {
              obj4 = { projectId, publishOptions, entryPoint };
              if (reviewBlocked(projectId, publishOptions)) {
                publishNow(projectId, entryPoint, publishOptions);
              } else {
                project = project.getProject(tmp35);
                publishStatus = publishStatus.getPublishStatus(tmp35);
                if (null != project) {
                  if (null != publishStatus) {
                    if (true !== publishStatus.safetyHold) {
                      if ("nothing_built" !== publishStatus.publishState) {
                        const obj12 = require("ConjurePublishTypes");
                        if (obj12.isConjureLive(publishStatus.publishState)) {
                          const conjurePlacesViewsAsFirstPublish = require("conjurePublishReview").conjurePlacesViewsAsFirstPublish;
                          const install_scope = project.install_scope;
                          const tmp14 = require("conjurePublishReview");
                          const guild_id = project.guild_id;
                          let c3 = guild_id;
                          const readConjureBotInGuild = require("conjureAppInServer").readConjureBotInGuild;
                          const tmp17 = require("conjureAppInServer");
                          if (guild_id == null) {
                            c3 = null;
                          }
                          if (!conjurePlacesViewsAsFirstPublish(install_scope, publishStatus, readConjureBotInGuild(project, c3))) {
                            c6 = 1;
                            c7 = 1;
                            const obj6 = { value: obj5.openConjurePublishChanges(obj4), done: false };
                            obj5 = require("openConjurePublishReview");
                            return obj6;
                          }
                        }
                        const obj7 = require("openConjurePublishReview");
                        const result = obj7.openConjurePublishReview(obj4);
                      }
                    }
                  }
                }
                publishNow(projectId, entryPoint, publishOptions);
              }
            }
          }
        } else if (1 === tmp4) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj8 = { value, done: true };
            return obj8;
          } else if ("not_listed" === value) {
            c6 = 2;
            c7 = 1;
            const obj9 = { value: obj10.publishConjureChanges(obj4), done: false };
            obj10 = closure_133_0(closure_133_1[5]);
            return obj9;
          }
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          obj = { value, done: true };
          return obj;
        }
        c7 = 3;
        return { value: "JSON", done: null };
      } catch (tmp26) {
        c7 = 3;
        throw tmp26;
      }
    }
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
