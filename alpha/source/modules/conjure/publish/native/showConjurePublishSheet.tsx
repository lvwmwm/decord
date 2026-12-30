// Module ID: 19650
// Function ID: 19651
// Name: showConjurePublishSheet
// Dependencies: [5, 8061, 5552, 8005, 560, 19645, 11086, 5835, 19651, 2128, 19646, 12949, 8040, 5544, 11052, 19663, 1114, 4499, 2]
// Exports: default, hasReviewableChanges

// Module 19650 (showConjurePublishSheet)
import publishConjureChanges from "publishConjureChanges" /* 19645 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ConjureManagedCopyStore from "ConjureManagedCopyStore" /* 8061 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 8005 */;
import module_560 from "module_560" /* 560 */;
import size from "module_2" /* 2 */;

let c8, c9, closure_6;

let tmp;
const useConjurePublishAction = tmp(11086);
function publishInProgress(c0) {
  obj = publishConjureChanges;
  let result = obj.isConjurePublishStarting(c0);
  if (!result) {
    const tmpResult = useConjurePublishAction;
    result = tmpResult.isConjureProjectPublishing(c0);
  }
  return result;
}
let obj = function _showConjurePublishSheet() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_4;
    let closure_5;
    let obj17;
    let obj19;
    let obj4;
    let closure_0 = arg0;
    let closure_1 = value;
    if (c9 === 2) {
      c9 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      let c7;
      try {
        let project;
        let str2;
        let projectId;
        let publishOptions;
        let tmp;
        let key;
        c9 = 2;
        if (0 === c8) {
          if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            c9 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            project = tmp4;
            str2 = closure_1;
            if (closure_1 === undefined) {
              str2 = "publish";
            }
            projectId = undefined;
            publishOptions = undefined;
            project = undefined;
            tmp = undefined;
            key = undefined;
            c8 = 1;
            c9 = 1;
            return { value: "formatToPlainString", done: true };
          }
        } else if (1 === c8) {
          if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            c9 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else if ("publish" === str2) {
            c8 = 2;
            c9 = 1;
            const obj7 = { value: obj19.openLazy(closure_133_0(closure_133_2[9])(closure_133_2[8], closure_133_2.paths), closure_133_7, closure_0), done: false };
            obj19 = closure_133_1(closure_133_2[7]);
            return obj7;
          } else {
            projectId = closure_0.projectId;
            publishOptions = closure_0.publishOptions;
            if (null == closure_133_9.getState()[projectId]) {
              if (!closure_133_10(projectId)) {
                project = closure_133_5.getProject(projectId);
                tmp = closure_133_6.getPublishStatus(projectId);
                if (null != project) {
                  const obj25 = closure_133_0(closure_133_2[10]);
                  if (obj25.conjurePublishChangesListed(tmp)) {
                    const conjurePlacesViewsAsFirstPublish = closure_133_0(closure_133_2[11]).conjurePlacesViewsAsFirstPublish;
                    const install_scope = project.install_scope;
                    const tmp63 = closure_133_0(closure_133_2[11]);
                    const guild_id = project.guild_id;
                    let c2 = guild_id;
                    const readConjureBotInGuild = closure_133_0(closure_133_2[12]).readConjureBotInGuild;
                    const tmp65 = tmp;
                    const tmp68 = closure_133_0(closure_133_2[12]);
                    const tmp69 = project;
                    if (guild_id == null) {
                      c2 = null;
                    }
                    if (!conjurePlacesViewsAsFirstPublish(install_scope, tmp65, readConjureBotInGuild(tmp69, c2))) {
                      const tmp76 = closure_133_0(closure_133_2[11]);
                      const conjureNeedsAutoCoverReview = tmp76.conjureNeedsAutoCoverReview;
                      const integrationStatus = closure_133_5.getIntegrationStatus(projectId);
                      if (!conjureNeedsAutoCoverReview(project, tmp, integrationStatus, null != closure_133_4.getCopy(projectId))) {
                        const obj13 = closure_133_0(closure_133_2[13]);
                        const rootNavigationRef = obj13.getRootNavigationRef();
                        key = undefined;
                        if (rootNavigationRef != null) {
                          const currentRoute = rootNavigationRef.getCurrentRoute();
                          if (currentRoute != null) {
                            key = currentRoute.key;
                          }
                        }
                        const obj8 = {};
                        obj8[projectId] = "opening";
                        closure_133_9.setState(obj8);
                        c7 = 2;
                        let publishState;
                        if (tmp != null) {
                          publishState = tmp.publishState;
                        }
                        let tmp98 = "live_outdated" === publishState;
                        if (tmp98) {
                          const prop = tmp.pendingChangesSummary;
                          let length;
                          if (prop != null) {
                            length = prop.length;
                          }
                          let c3 = length;
                          if (length == null) {
                            c3 = 0;
                          }
                          tmp98 = 0 === c3;
                        }
                        if (tmp98) {
                          const obj16 = closure_133_0(closure_133_2[14]);
                          obj16.preparePublish(projectId);
                        }
                        c8 = 5;
                        c9 = 1;
                        const obj9 = { value: obj17.hydrateConjurePublishApplications(projectId), done: false };
                        obj17 = closure_133_0(closure_133_2[10]);
                        return obj9;
                      }
                    }
                  }
                }
                c9 = 3;
                return { value: "not_listed", done: true };
              }
            }
            c9 = 3;
            return { value: "cancelled", done: true };
          }
        } else if (2 === c8) {
          if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            c9 = 3;
            const obj10 = { value, done: true };
            return obj10;
          } else {
            c9 = 3;
            return { value: "shown", done: true };
          }
        } else if (3 === c8) {
          c7 = 0;
          const obj11 = {};
          obj11[projectId] = undefined;
          closure_133_9.setState(obj11);
          throw closure_6;
        } else if (4 === c8) {
          const platform = publishOptions.platform;
          const showError = platform.showError;
          const intl = closure_133_0(closure_133_2[16]).intl;
          showError(intl.string(closure_133_1(closure_133_2[17]).gMWZeG));
          c7 = 0;
          const obj12 = {};
          obj12[projectId] = undefined;
          closure_133_9.setState(obj12);
          c9 = 3;
          return { value: "cancelled", done: true };
        } else {
          let str;
          if (5 === c8) {
            if (arg0 === 1) {
              c9 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 0;
              const obj14 = {};
              obj14[projectId] = undefined;
              closure_133_9.setState(obj14);
              c9 = 3;
              const obj15 = { value, done: true };
              return obj15;
            } else {
              str = "cancelled";
              if (!closure_133_10(projectId)) {
                const obj2 = closure_133_0(closure_133_2[13]);
                const rootNavigationRef1 = obj2.getRootNavigationRef();
                let key1;
                const tmp7 = key;
                if (rootNavigationRef1 != null) {
                  const currentRoute1 = rootNavigationRef1.getCurrentRoute();
                  if (currentRoute1 != null) {
                    key1 = currentRoute1.key;
                  }
                }
                str = "cancelled";
                if (tmp7 === key1) {
                  c8 = 6;
                  c9 = 1;
                  const obj18 = { value: obj4.openLazy(closure_133_0(closure_133_2[9])(closure_133_2[15], closure_133_2.paths), closure_133_8, closure_0), done: false };
                  obj4 = closure_133_1(closure_133_2[7]);
                  return obj18;
                }
              }
            }
          } else if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else {
            str = "shown";
            if (arg0 === 2) {
              c7 = 0;
              const obj20 = {};
              obj20[projectId] = undefined;
              closure_133_9.setState(obj20);
              c9 = 3;
              obj = { value, done: true };
              return obj;
            }
          }
          c7 = 0;
          const obj21 = {};
          obj21[projectId] = undefined;
          closure_133_9.setState(obj21);
          c9 = 3;
          const obj22 = { value: str, done: true };
          return obj22;
        }
      } catch (tmp124) {
        closure_6 = tmp124;
        if (0 === c7) {
          c9 = 3;
          throw tmp124;
        } else if (1 === tmp126) {
          c8 = 3;
        } else {
          c8 = 4;
        }
      }
    }
  });
  return obj(...arguments);
};
const ConjurePublishSheet = "ConjurePublishSheet";
const ConjurePublishChangesSheet = "ConjurePublishChangesSheet";
obj = module_560.create(() => ({}));
let result = size.fileFinishedImporting("modules/conjure/publish/native/showConjurePublishSheet.tsx");

export default function showConjurePublishSheet() {
  return obj(...arguments);
};
export const CONJURE_PUBLISH_SHEET_KEY = "ConjurePublishSheet";
export const CONJURE_PUBLISH_CHANGES_SHEET_KEY = "ConjurePublishChangesSheet";
export const usePublishReviewStatus = obj;
export function hasReviewableChanges(conjurePublishChanges) {
  const changes = conjurePublishChanges.changes;
  const someResult = conjurePublishChanges.summaryItems.length > 0 || changes.some((group) => "cant_add" !== group.group);
  return someResult;
}
