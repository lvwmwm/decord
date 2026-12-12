// Module ID: 10843
// Function ID: 10844
// Name: publishConjureCopy
// Dependencies: [5, 5115, 5176, 5423, 1071, 10844, 7814, 7817, 10830, 10846, 10848, 10861, 1113, 4381, 572, 10858, 10872, 10873, 2]
// Exports: openConjureCopy, publishConjureCopy

// Module 10843 (publishConjureCopy)
import Constants from "Constants" /* 1071 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7814 */;
import conjurePreviewModes from "conjurePreviewModes" /* 10844 */;
import pickPrimaryRemixDestination from "pickPrimaryRemixDestination" /* 10872 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import GuildStore from "GuildStore" /* 5115 */;
import PermissionStore from "PermissionStore" /* 5176 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5423 */;
import size from "module_2" /* 2 */;

let c5, closure_5, closure_7, message2;

let tmp8;
const openConjureDestination = tmp8(10873);
function needsInstallConsent(arg0) {
  let preview_ready;
  let prop;
  let prop1;
  const integrationStatus = ConjureProjectStore.getIntegrationStatus(arg0);
  const requiresPermissionReview = conjurePreviewModes.requiresPermissionReview;
  conjurePreviewModes;
  const project = ConjureProjectStore.getProject(arg0);
  let install_scope;
  if (project != null) {
    install_scope = project.install_scope;
  }
  if (install_scope == null) {
    install_scope = null;
  }
  obj = { installScope: install_scope, previewReady: true === preview_ready, integrationInstalled: prop, botPermissionsChanged: true === prop1 };
  preview_ready = undefined;
  if (integrationStatus != null) {
    preview_ready = integrationStatus.preview_ready;
  }
  prop = undefined;
  if (integrationStatus != null) {
    prop = integrationStatus.integration_installed;
  }
  if (prop == null) {
    prop = null;
  }
  prop1 = undefined;
  if (integrationStatus != null) {
    prop1 = integrationStatus.bot_permissions_changed;
  }
  return requiresPermissionReview(obj);
}
function allowConjureRemixPermissions() {
  return obj(...arguments);
}
let obj = function _allowConjureRemixPermissions() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj3;
    let obj6;
    let closure_0 = arg0;
    let closure_1 = value;
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj4 = { value, done: true };
        return obj4;
      } else {
        return { value: "JSON", done: "JSON" };
      }
    } else {
      let c4;
      try {
        let closure_2;
        let closure_3;
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            closure_2 = undefined;
            closure_3 = undefined;
            c4 = 1;
            c5 = 2;
            c6 = 1;
            const obj7 = { value: obj6.getProject(closure_0), done: false };
            obj6 = ConjureActionCreators;
            return obj7;
          }
        } else if (1 === c5) {
          c4 = 0;
          c6 = 3;
          return { value: false, done: true };
        } else {
          if (2 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 0;
              c6 = 3;
              const obj8 = { value, done: true };
              return obj8;
            } else {
              const obj10 = closure_131_0(closure_131_2[7]);
              closure_2 = obj10.conjurePendingBotPermissions(closure_131_6.getIntegrationStatus(closure_0));
              closure_3 = closure_131_1(closure_131_2[8])(closure_1);
              let result = null;
              if (null != closure_2) {
                result = null;
                if (null != closure_3) {
                  const obj2 = closure_131_0(closure_131_2[7]);
                  result = obj2.conjureBotPermissionsWithin(closure_2, closure_3);
                }
              }
              c4 = result;
              if (null != c4) {
                c5 = 3;
                c6 = 1;
                const obj9 = { value: obj3.approveConjureBotPermissions(closure_0, c4), done: false };
                obj3 = closure_131_0(closure_131_2[6]);
                return obj9;
              }
            }
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            obj = { value, done: true };
            return obj;
          }
          c4 = 0;
          c6 = 3;
          return { value: true, done: true };
        }
      } catch (tmp26) {
        if (0 === c4) {
          c6 = 3;
          throw tmp26;
        } else {
          c5 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
obj = function _publishConjureCopy() {
  obj = _asyncToGenerator(async (projectId, arg1, message) => {
    let closure_1 = arg1;
    let c8 = 0;
    let c9 = 0;
    let c6 = 0;
    return (async (arg0, value, arg2) => {
      let obj13;
      let obj15;
      let obj4;
      let obj8;
      if (c9 === 2) {
        c9 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: "JSON" };
        }
      } else {
        try {
          c9 = 2;
          if (0 === c8) {
            if (arg0 === 1) {
              c9 = 3;
              throw value;
            } else if (arg0 === 2) {
              c9 = 3;
              return { value, done: true };
            } else {
              closure_5 = tmp;
              message2 = tmp4;
              message = undefined;
              value = undefined;
              integrationStatus = integrationStatus.getIntegrationStatus(projectId);
              let preview_ready;
              const tmp89 = projectId;
              const tmp91 = message;
              if (integrationStatus != null) {
                preview_ready = integrationStatus.preview_ready;
              }
              if (true !== preview_ready) {
                c9 = 3;
                return { value: null, done: true };
              } else {
                c8 = 1;
                c9 = 1;
                const obj5 = { value: allowConjureRemixPermissions(tmp89, tmp91), done: false };
                return obj5;
              }
            }
          } else {
            if (1 === c8) {
              if (arg0 === 1) {
                c9 = 3;
                throw value;
              } else if (arg0 === 2) {
                c9 = 3;
                return { value, done: true };
              } else if (value) {
                const obj12 = closure_133_0(closure_133_2[7]);
                if (null != obj12.conjurePendingBotPermissions(closure_133_6.getIntegrationStatus(projectId))) {
                  c9 = 3;
                  return { value: null, done: true };
                } else {
                  const obj21 = closure_133_0(closure_133_2[7]);
                  if (!obj21.approvesConjureProjectPermissions(closure_133_6.getIntegrationStatus(projectId))) {
                    if (closure_133_8(projectId)) {
                      c6 = 1;
                      c8 = 4;
                      c9 = 1;
                      const obj7 = { value: obj13.requestConjureInstallConsent(projectId, closure_1), done: false };
                      obj13 = closure_133_0(closure_133_2[9]);
                      return obj7;
                    }
                  }
                }
              } else {
                c9 = 3;
                return { value: null, done: true };
              }
            } else if (2 === c8) {
              c6 = 0;
              c9 = 3;
              return { value: null, done: true };
            } else {
              if (3 === c8) {
                c6 = 0;
                message2 = closure_7;
                const _Error = Error;
                if (message2 instanceof Error) {
                  message = message2.message;
                } else {
                  const intl = closure_133_0(closure_133_2[12]).intl;
                  message = intl.string(closure_133_1(closure_133_2[13]).gMWZeG);
                }
              } else if (4 === c8) {
                if (arg0 === 1) {
                  c9 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c6 = 0;
                  c9 = 3;
                  return { value, done: true };
                } else if ("approved" !== value) {
                  c6 = 0;
                  c9 = 3;
                  return { value: null, done: true };
                } else {
                  c6 = 0;
                  if (closure_133_8(projectId)) {
                    c9 = 3;
                    return { value: null, done: true };
                  }
                }
              } else if (5 === c8) {
                if (arg0 === 1) {
                  c9 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c6 = 0;
                  c9 = 3;
                  return { value, done: true };
                } else {
                  let tmp15 = null;
                  if (true !== value.ok) {
                    tmp15 = closure_133_1(closure_133_2[11])(value);
                  }
                  message = tmp15;
                  c6 = 0;
                }
              } else {
                if (6 === c8) {
                  c6 = 0;
                } else if (7 === c8) {
                  if (arg0 === 1) {
                    c9 = 3;
                    throw value;
                  } else if (arg0 === 2) {
                    c9 = 3;
                    return { value, done: true };
                  } else {
                    value.appChannelId = value;
                    c9 = 3;
                    return { value, done: true };
                  }
                } else if (arg0 === 1) {
                  c9 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c6 = 0;
                  c9 = 3;
                  return { value, done: true };
                } else {
                  c6 = 0;
                }
                value = {};
                c8 = 7;
                c9 = 1;
                const obj17 = { value: obj4.waitForAppChannel(projectId, closure_1), done: false };
                obj4 = closure_133_0(closure_133_2[9]);
                return obj17;
              }
              if (null != message) {
                const obj18 = { type: "CONJURE_PROJECT_PUBLISH_FAILED", projectId, message };
                const obj10 = closure_133_1(closure_133_2[14]);
                obj10.dispatch(obj18);
                c9 = 3;
                return { value: null, done: true };
              } else {
                c6 = 3;
                c8 = 8;
                c9 = 1;
                const obj19 = { value: obj8.refreshPublishedProject(projectId, { isPreview: false }), done: false };
                obj8 = closure_133_0(closure_133_2[15]);
                return obj19;
              }
            }
            c6 = 2;
            c8 = 5;
            c9 = 1;
            const obj20 = { value: obj15.publishProject(projectId), done: false };
            obj15 = closure_133_0(closure_133_2[10]);
            return obj20;
          }
        } catch (tmp75) {
          closure_7 = tmp75;
          if (0 === c6) {
            c9 = 3;
            throw tmp75;
          } else if (1 === c6) {
            c8 = 2;
          } else if (2 === c6) {
            c8 = 3;
          } else {
            c8 = 6;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
const Permissions = Constants.Permissions;
let result = size.fileFinishedImporting("modules/conjure/remix/publishConjureCopy.tsx");

export { allowConjureRemixPermissions };
export function publishConjureCopy() {
  return obj(...arguments);
}
export function openConjureCopy(projectId, guildId, appChannelId) {
  let tmp = appChannelId;
  if (appChannelId === undefined) {
    tmp = null;
  }
  let guild = null;
  const project = ConjureProjectStore.getProject(projectId);
  if (null != guildId) {
    guild = GuildStore.getGuild(guildId);
  }
  const canResult = null != guild && PermissionStore.can(Permissions.MANAGE_GUILD, guild);
  obj = pickPrimaryRemixDestination;
  const obj2 = { project, guildId, appChannelId: tmp, canManageGuild: canResult };
  const result = obj.pickPrimaryRemixDestination(obj2);
  let flag = null != result;
  if (flag) {
    const tmp8Result = openConjureDestination;
    const result1 = tmp8Result.openConjureDestination(result, { transitionToGuildFirst: true });
    flag = true;
  }
  return flag;
}
