// Module ID: 10945
// Function ID: 10946
// Name: publishConjureCopy
// Dependencies: [5, 502, 5174, 5242, 5489, 1071, 10946, 7884, 7887, 10909, 10948, 10918, 10950, 1114, 4451, 572, 10928, 10961, 10910, 2]
// Exports: publishConjureCopy, resolveConjureCopyDestination

// Module 10945 (publishConjureCopy)
import Constants from "Constants" /* 1071 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7884 */;
import openConjureDestination from "openConjureDestination" /* 10910 */;
import conjurePreviewModes from "conjurePreviewModes" /* 10946 */;
import pickPrimaryRemixDestination2 from "pickPrimaryRemixDestination" /* 10961 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import GuildStore from "GuildStore" /* 5174 */;
import PermissionStore from "PermissionStore" /* 5242 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5489 */;
import size from "module_2" /* 2 */;

let c1, c3, c5, c6, closure_6, message, ok;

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
        return { value: "IconComponent", done: "IconComponent" };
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
              const obj10 = closure_131_0(closure_131_2[8]);
              closure_2 = obj10.conjurePendingBotPermissions(closure_131_7.getIntegrationStatus(closure_0));
              closure_3 = closure_131_1(closure_131_2[9])(closure_1);
              let result = null;
              if (null != closure_2) {
                result = null;
                if (null != closure_3) {
                  const obj2 = closure_131_0(closure_131_2[8]);
                  result = obj2.conjureBotPermissionsWithin(closure_2, closure_3);
                }
              }
              c4 = result;
              if (null != c4) {
                c5 = 3;
                c6 = 1;
                const obj9 = { value: obj3.approveConjureBotPermissions(closure_0, c4), done: false };
                obj3 = closure_131_0(closure_131_2[7]);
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
function waitForPreviewReady(arg0, aborted) {
  let resolved;
  let closure_0 = arg0;
  let closure_1 = aborted;
  let integrationStatus = ConjureProjectStore.getIntegrationStatus(arg0);
  let preview_ready;
  if (integrationStatus != null) {
    preview_ready = integrationStatus.preview_ready;
  }
  if (true === preview_ready) {
    resolved = Promise.resolve(true);
  } else {
    aborted = undefined;
    if (aborted != null) {
      aborted = aborted.aborted;
    }
    if (true === aborted) {
      resolved = Promise.resolve(false);
    } else {
      const tmp4 = globalThis;
      const self = this;
      const self2 = this;
      resolved = new Promise((arg0) => {
        let closure_3;
        function refresh() {
          return closure_0(...arguments);
        }
        closure_0 = arg0;
        function check() {
          const integrationStatus = ConjureProjectStore.getIntegrationStatus(closure_0);
          let preview_ready;
          obj = ConjureProjectStore;
          if (integrationStatus != null) {
            preview_ready = integrationStatus.preview_ready;
          }
          if (true === preview_ready) {
            const _clearTimeout = clearTimeout;
            clearTimeout(closure_3);
            obj.removeChangeListener(check);
            const obj2 = aborted;
            if (aborted != null) {
              const removed = obj2.removeEventListener("abort", onAbort);
            }
            closure_0(true);
          }
        }
        function onAbort() {
          clearTimeout(closure_3);
          ConjureProjectStore.removeChangeListener(check);
          obj = aborted;
          if (aborted != null) {
            const removed = obj.removeEventListener("abort", onAbort);
          }
          closure_0(false);
        }
        const timeout = setTimeout(() => {
          const integrationStatus = ConjureProjectStore.getIntegrationStatus(closure_0);
          let preview_ready;
          obj = ConjureProjectStore;
          if (integrationStatus != null) {
            preview_ready = integrationStatus.preview_ready;
          }
          clearTimeout(closure_3);
          obj.removeChangeListener(check);
          const obj2 = aborted;
          if (aborted != null) {
            const removed = obj2.removeEventListener("abort", onAbort);
          }
          closure_0(true === preview_ready);
        }, 45000);
        ConjureProjectStore.addChangeListener(check);
        obj = check;
        if (check != null) {
          const listener = obj.addEventListener("abort", onAbort, { once: true });
        }
        closure_0 = _asyncToGenerator(async (arg0, value) => {
          let obj2;
          let v1;
          if (c3 === 2) {
            c3 = 3;
            throw new TypeError("Generator functions may not be called on executing generators");
          } else if (tmp3 === 3) {
            if (arg0 === 1) {
              throw value;
            } else if (arg0 === 2) {
              const obj3 = { value, done: true };
              return obj3;
            } else {
              return { value: "IconComponent", done: "IconComponent" };
            }
          } else {
            let c2;
            try {
              c3 = 2;
              if (0 === c1) {
                if (arg0 === 1) {
                  c3 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c3 = 3;
                  const obj4 = { value, done: true };
                  return obj4;
                } else {
                  c2 = 1;
                  c1 = 2;
                  c3 = 1;
                  const obj5 = { value: obj2.getProject(tmp), done: false };
                  obj2 = tmp(onAbort[7]);
                  return obj5;
                }
              } else {
                if (1 === tmp4) {
                  c2 = 0;
                } else if (arg0 === 1) {
                  c3 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c2 = 0;
                  c3 = 3;
                  obj = { value, done: true };
                  return obj;
                } else {
                  c2 = 0;
                }
                c1();
                c3 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              }
            } catch (tmp11) {
              if (0 === c2) {
                c3 = 3;
                throw tmp11;
              } else {
                c1 = 1;
              }
            }
          }
        });
        const tmp3 = refresh();
      });
    }
  }
  return resolved;
}
obj = function _publishConjureCopy() {
  let id;
  obj = _asyncToGenerator(async (projectId, arg1, arg2, arg3) => {
    let closure_1 = arg1;
    let closure_2 = arg2;
    let closure_3 = arg3;
    let c9 = 0;
    let c10 = 0;
    let c7 = 0;
    return (async (arg0, value, arg2, arg3) => {
      if (c10 === 2) {
        c10 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          let closure_7;
          let sameAccount;
          c10 = 2;
          switch (c9) {
            case 0:
            {
              if (arg0 === 1) {
                c10 = 3;
                throw value;
              } else if (arg0 === 2) {
                c10 = 3;
                return { value, done: true };
              } else {
                closure_6 = tmp;
                integrationStatus = undefined;
                closure_7 = undefined;
                ok = undefined;
                sameAccount = function sameAccount() {
                  return id.getId() === closure_5;
                };
                const id2 = id.getId();
                integrationStatus = integrationStatus.getIntegrationStatus(projectId);
                let preview_ready;
                const tmp114 = projectId;
                if (integrationStatus != null) {
                  preview_ready = integrationStatus.preview_ready;
                }
                if (true !== preview_ready) {
                  if (closure_3 != null) {
                    const onPreviewWaiting2 = tmp117.onPreviewWaiting;
                    if (onPreviewWaiting2 != null) {
                      onPreviewWaiting2(true);
                    }
                  }
                  integrationStatus = waitForPreviewReady;
                  let signal;
                  if (closure_3 != null) {
                    signal = tmp117.signal;
                  }
                  integrationStatus = integrationStatus(tmp114, signal);
                  c9 = 2;
                  c10 = 1;
                  return { value: integrationStatus, done: false };
                } else {
                  integrationStatus = closure_134_10(projectId, closure_2);
                  c9 = 1;
                  c10 = 1;
                  return { value: integrationStatus, done: false };
                }
              }
              break;
            }
            case 1:
            {
              if (arg0 === 1) {
                c10 = 3;
                throw value;
              } else if (arg0 === 2) {
                c10 = 3;
                return { value, done: true };
              } else {
                if (value) {
                  if (sameAccount()) {
                    integrationStatus = closure_134_0(closure_134_2[8]).conjurePendingBotPermissions;
                    closure_134_0(closure_134_2[8]);
                    if (null != integrationStatus(closure_134_7.getIntegrationStatus(projectId))) {
                      c10 = 3;
                      return { value: null, done: true };
                    } else {
                      integrationStatus = closure_134_0(closure_134_2[8]).approvesConjureProjectPermissions;
                      closure_134_0(closure_134_2[8]);
                      if (!integrationStatus(closure_134_7.getIntegrationStatus(projectId))) {
                        integrationStatus = closure_134_9;
                        if (closure_134_9(projectId)) {
                          integrationStatus = closure_3;
                          if (closure_3 != null) {
                            const onConsentWaiting2 = integrationStatus.onConsentWaiting;
                            if (onConsentWaiting2 != null) {
                              onConsentWaiting2(true);
                            }
                          }
                          c7 = 3;
                          const obj10 = closure_134_0(closure_134_2[10]);
                          integrationStatus = obj10.requestConjureInstallConsent(projectId, closure_1);
                          c9 = 6;
                          c10 = 1;
                          return { value: integrationStatus, done: false };
                        }
                      }
                      c7 = 1;
                      const obj12 = closure_134_0(closure_134_2[11]);
                      integrationStatus = obj12.publishProject(projectId);
                      c9 = 7;
                      c10 = 1;
                      return { value: integrationStatus, done: false };
                    }
                  }
                }
                c10 = 3;
                return { value: null, done: true };
              }
              break;
            }
            case 2:
            {
              if (arg0 === 1) {
                c10 = 3;
                throw value;
              } else if (arg0 === 2) {
                c10 = 3;
                return { value, done: true };
              } else {
                closure_7 = value;
                integrationStatus = closure_3;
                if (closure_3 != null) {
                  const onPreviewWaiting = integrationStatus.onPreviewWaiting;
                  if (onPreviewWaiting != null) {
                    onPreviewWaiting(false);
                  }
                }
                integrationStatus = closure_7;
                c10 = 3;
                return { value: null, done: true };
              }
              break;
            }
            case 3:
            {
              c7 = 0;
              message = ok;
              const _Error = Error;
              integrationStatus = message instanceof Error;
              if (integrationStatus) {
                integrationStatus = message;
                const messageValue = message.message;
              } else {
                const intl = closure_134_0(closure_134_2[13]).intl;
                const string = intl.string;
                message = string(closure_134_1(closure_134_2[14]).gMWZeG);
              }
              integrationStatus = message;
              if (sameAccount()) {
                if (null != integrationStatus) {
                  const obj14 = { type: "CONJURE_PROJECT_PUBLISH_FAILED", projectId, message: integrationStatus };
                  const obj7 = closure_134_1(closure_134_2[15]);
                  obj7.dispatch(obj14);
                  c10 = 3;
                  return { value: null, done: true };
                } else {
                  c7 = 4;
                  const obj5 = closure_134_0(closure_134_2[16]);
                  integrationStatus = obj5.refreshPublishedProject(projectId, { isPreview: false });
                  c9 = 10;
                  c10 = 1;
                  return { value: integrationStatus, done: false };
                }
              } else {
                c10 = 3;
                return { value: null, done: true };
              }
              break;
            }
            case 4:
            {
              integrationStatus = ok;
              c7 = 0;
              const tmp28 = closure_3;
              if (closure_3 != null) {
                const onConsentWaiting = tmp28.onConsentWaiting;
                if (onConsentWaiting != null) {
                  onConsentWaiting(false);
                }
              }
              throw integrationStatus;
            }
            case 5:
            {
              c7 = 0;
              const tmp25 = closure_3;
              if (closure_3 != null) {
                integrationStatus = tmp25.onConsentWaiting;
                if (integrationStatus != null) {
                  integrationStatus = integrationStatus(false);
                }
              }
              c10 = 3;
              return { value: null, done: true };
            }
            case 6:
            {
              if (arg0 === 1) {
                c10 = 3;
                throw value;
              } else if (arg0 === 2) {
                c7 = 0;
                const tmp24 = closure_3;
                if (closure_3 != null) {
                  integrationStatus = tmp24.onConsentWaiting;
                  if (integrationStatus != null) {
                    integrationStatus = integrationStatus(false);
                  }
                }
                c10 = 3;
                return { value, done: true };
              } else if ("approved" !== value) {
                c7 = 0;
                const tmp23 = closure_3;
                if (closure_3 != null) {
                  integrationStatus = tmp23.onConsentWaiting;
                  if (integrationStatus != null) {
                    integrationStatus = integrationStatus(false);
                  }
                }
                c10 = 3;
                return { value: null, done: true };
              } else {
                c7 = 0;
                const tmp16 = closure_3;
                if (closure_3 != null) {
                  integrationStatus = tmp16.onConsentWaiting;
                  if (integrationStatus != null) {
                    integrationStatus = integrationStatus(false);
                  }
                }
                integrationStatus = sameAccount() && closure_134_9(projectId);
                c10 = 3;
                return { value: null, done: true };
              }
              break;
            }
            case 7:
            {
              if (arg0 === 1) {
                c10 = 3;
                throw value;
              } else if (arg0 === 2) {
                c7 = 0;
                c10 = 3;
                return { value, done: true };
              } else {
                ok = value;
                integrationStatus = null;
                if (true !== ok.ok) {
                  integrationStatus = closure_134_1(closure_134_2[12])(ok);
                }
                c7 = 0;
              }
              break;
            }
            case 8:
            {
              c7 = 0;
              value = {};
              const obj18 = closure_134_0(closure_134_2[10]);
              integrationStatus = obj18.waitForAppChannel(projectId, closure_1);
              c9 = 9;
              c10 = 1;
              return { value: integrationStatus, done: false };
            }
            case 9:
            {
              if (arg0 === 1) {
                c10 = 3;
                throw value;
              } else if (arg0 === 2) {
                c10 = 3;
                return { value, done: true };
              } else {
                value.appChannelId = value;
                c10 = 3;
                return { value, done: true };
              }
              break;
            }
            default:
            {
              if (arg0 === 1) {
                c10 = 3;
                throw value;
              } else if (arg0 === 2) {
                c7 = 0;
                c10 = 3;
                return { value, done: true };
              } else {
                c7 = 0;
              }
              break;
            }
          }
        } catch (tmp99) {
          ok = tmp99;
          if (0 === c7) {
            c10 = 3;
            throw tmp99;
          } else if (1 === c7) {
            c9 = 3;
          } else if (2 === c7) {
            c9 = 4;
          } else if (3 === c7) {
            c9 = 5;
          } else {
            c9 = 8;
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
export function resolveConjureCopyDestination(projectId, c16, appChannelId) {
  let obj2;
  let tmp = appChannelId;
  if (appChannelId === undefined) {
    tmp = null;
  }
  let guild = null;
  const project = ConjureProjectStore.getProject(projectId);
  if (null != c16) {
    guild = GuildStore.getGuild(c16);
  }
  const canResult = null != guild && PermissionStore.can(Permissions.MANAGE_GUILD, guild);
  obj = { project, guildId: c16, appChannelId: tmp, canManageGuild: canResult, canOpenOverlay: obj2.canOpenConjureOverlay() };
  const pickPrimaryRemixDestination = pickPrimaryRemixDestination2.pickPrimaryRemixDestination;
  pickPrimaryRemixDestination2;
  obj2 = openConjureDestination;
  return pickPrimaryRemixDestination(obj);
}
