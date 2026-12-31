// Module ID: 19663
// Function ID: 19664
// Name: useConjureStartPublish
// Dependencies: [5, 19, 8061, 5552, 8005, 11088, 19664, 11059, 13060, 8040, 19668, 2]
// Exports: default

// Module 19663 (useConjureStartPublish)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import ConjureManagedCopyStore from "ConjureManagedCopyStore" /* 8061 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 8005 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c4, c7, dependencyMap, disabled, entryPoint, project, publishOptions, publishStatus;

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
  let copy;
  obj = _asyncToGenerator(async (arg0, value, arg2) => {
    let closure_0;
    let closure_1;
    let closure_2;
    let obj11;
    let obj6;
    function reviewBlocked(projectId, busy) {
      let approvalPendingResult = true === busy.busy;
      if (!approvalPendingResult) {
        obj = closure_1_0(closure_1_1[5]);
        approvalPendingResult = obj.approvalPending(projectId);
      }
      if (!approvalPendingResult) {
        const obj2 = closure_1_0(closure_1_1[5]);
        approvalPendingResult = obj2.isConjureProjectPublishing(projectId);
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
            const obj12 = require("publishConjureChanges");
            if (!obj12.isConjurePublishStarting(projectId)) {
              obj4 = { projectId, publishOptions, entryPoint };
              if (reviewBlocked(projectId, publishOptions)) {
                publishNow(projectId, entryPoint, publishOptions);
              } else {
                const obj5 = project;
                project = project.getProject(tmp42);
                publishStatus = publishStatus.getPublishStatus(tmp42);
                if (null != project) {
                  if (null != publishStatus) {
                    if (true !== publishStatus.safetyHold) {
                      if ("nothing_built" !== publishStatus.publishState) {
                        const obj13 = require("ConjurePublishTypes");
                        if (obj13.isConjureLive(publishStatus.publishState)) {
                          const conjurePlacesViewsAsFirstPublish = require("conjurePublishReview").conjurePlacesViewsAsFirstPublish;
                          const install_scope = project.install_scope;
                          const tmp13 = require("conjurePublishReview");
                          const guild_id = project.guild_id;
                          let c3 = guild_id;
                          const readConjureBotInGuild = require("conjureAppInServer").readConjureBotInGuild;
                          const tmp16 = require("conjureAppInServer");
                          if (guild_id == null) {
                            c3 = null;
                          }
                          if (!conjurePlacesViewsAsFirstPublish(install_scope, publishStatus, readConjureBotInGuild(project, c3))) {
                            const tmp20 = require("conjurePublishReview");
                            const conjureNeedsAutoCoverReview = tmp20.conjureNeedsAutoCoverReview;
                            const integrationStatus = obj5.getIntegrationStatus(tmp42);
                            if (!conjureNeedsAutoCoverReview(project, publishStatus, integrationStatus, null != copy.getCopy(projectId))) {
                              c6 = 1;
                              c7 = 1;
                              const obj7 = { value: obj6.openConjurePublishChanges(obj4), done: false };
                              obj6 = require("openConjurePublishReview");
                              return obj7;
                            }
                          }
                        }
                        const obj8 = require("openConjurePublishReview");
                        const result = obj8.openConjurePublishReview(obj4);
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
            const obj9 = { value, done: true };
            return obj9;
          } else if ("not_listed" === value) {
            c6 = 2;
            c7 = 1;
            const obj10 = { value: obj11.publishConjureChanges(obj4), done: false };
            obj11 = closure_133_0(closure_133_1[6]);
            return obj10;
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
      } catch (tmp33) {
        c7 = 3;
        throw tmp33;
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
