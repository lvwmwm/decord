// Module ID: 10851
// Function ID: 10852
// Name: ConjurePublishActionCreators
// Dependencies: [5, 10835, 5436, 1389, 5425, 7825, 1071, 7875, 1287, 7813, 572, 7857, 10852, 7815, 10834, 10853, 7887, 10855, 2]
// Exports: refreshPreviewApplication, refreshPublishedProject, trackPublishFailed, unpublishLiveApp

// Module 10851 (ConjurePublishActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7813 */;
import conjureBotPermissions from "conjureBotPermissions" /* 7815 */;
import ConjureAnalytics from "ConjureAnalytics" /* 7875 */;
import ConjurePreviewActionCreators from "ConjurePreviewActionCreators" /* 7887 */;
import ApplicationWidgetConfigActions from "ApplicationWidgetConfigActions" /* 10834 */;
import UserApplicationIdentityActionCreatorsDefault from "UserApplicationIdentityActionCreators" /* 10853 */;
import conjureLiveRelaunch from "conjureLiveRelaunch" /* 10855 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ApplicationWidgetConfigStore from "ApplicationWidgetConfigStore" /* 10835 */;
import FramesStore from "FramesStore" /* 5436 */;
import UserStore from "UserStore" /* 1389 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5425 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7825 */;
import size from "module_2" /* 2 */;

let also_remove_preview_bot, c4, closure_4, delete_channels;

function unpublishProject() {
  return obj(...arguments);
}
let obj = function _unpublishProject() {
  obj = _asyncToGenerator(async (arg0, guild_id) => {
    let closure_0 = arg0;
    let c6 = 0;
    let c7 = 0;
    let c5 = 0;
    const iter = (async (arg0, value) => {
      let c1;
      let c2;
      let c3;
      let obj7;
      if (c7 === 2) {
        c7 = 3;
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
          c7 = 2;
          if (0 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            } else {
              let closure_3 = tmp;
              guild_id = undefined;
              also_remove_preview_bot = undefined;
              delete_channels = undefined;
              ({ guildId: c1, alsoRemovePreviewBot: c2, deleteChannels: c3 } = closure_1);
              c6 = 1;
              c7 = 1;
              return { value: "format", done: null };
            }
          } else if (1 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            } else {
              c5 = 1;
              const HTTP = closure_131_0(closure_131_2[8]).HTTP;
              const request = { url: closure_131_9.CONJURE_PROJECT_UNPUBLISH(closure_0), body: obj7, rejectWithError: false };
              const post = HTTP.post;
              c6 = 3;
              c7 = 1;
              obj7 = { guild_id, also_remove_preview_bot, delete_channels };
              const obj8 = { value: post(request), done: false };
              return obj8;
            }
          } else if (2 === c6) {
            c5 = 0;
            const obj5 = closure_131_0(closure_131_2[9]);
            const result = obj5.refreshConjureInstallState(closure_0);
            throw closure_4;
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 0;
            const obj3 = closure_131_0(closure_131_2[9]);
            const result1 = obj3.refreshConjureInstallState(closure_0);
            c7 = 3;
            return { value, done: true };
          } else {
            c5 = 0;
            obj = closure_131_0(closure_131_2[9]);
            const result2 = obj.refreshConjureInstallState(closure_0);
            c7 = 3;
            return { value, done: true };
          }
        } catch (tmp27) {
          closure_4 = tmp27;
          if (0 === c5) {
            c7 = 3;
            throw tmp27;
          } else {
            c6 = 2;
          }
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
obj = function _unpublishLiveApp() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_2;
    let obj9;
    let promise2;
    let tmp11;
    let closure_0 = arg0;
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        let ok;
        let tmp;
        let id1;
        let id;
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let obj5;
            ok = undefined;
            tmp = undefined;
            id1 = undefined;
            id = closure_0.id;
            if ("guild" === closure_0.install_scope) {
              obj5 = { alsoRemovePreviewBot: false };
            } else {
              obj5 = {};
            }
            c3 = 1;
            c4 = 1;
            const obj6 = { value: promise2.catch(() => null), done: false };
            promise2 = unpublishProject(id, obj5);
            return obj6;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj7 = { value, done: true };
          return obj7;
        } else {
          ok = undefined;
          if (ok != null) {
            ok = ok.ok;
          }
          if (true !== ok) {
            c4 = 3;
            return { value: false, done: true };
          } else {
            tmp = closure_130_8.getPublishStatus(id);
            if (null != tmp) {
              const obj8 = { type: "CONJURE_PROJECT_PUBLISH_STATUS_UPDATE", projectId: id, publishState: "not_live", surface: tmp.surface, previewAppChannels: tmp.previewAppChannels, previewDevicePermissions: tmp.previewDevicePermissions, views: tmp11 };
              tmp11 = null;
              const dispatch = closure_130_1(closure_130_2[10]).dispatch;
              const tmp41 = closure_130_1(closure_130_2[10]);
              if (null != tmp.views) {
                obj = { mounts: obj9, placed: false, missingViews: [] };
                const merged = Object.assign(tmp.views);
                obj9 = { activity: null, voiceChannel: null, appChannels: [] };
                tmp11 = obj;
              }
              dispatch(obj8);
            }
            const currentUser = closure_130_6.getCurrentUser();
            id1 = undefined;
            if (currentUser != null) {
              id1 = currentUser.id;
            }
            if (null != id1) {
              const obj3 = closure_130_0(closure_130_2[11]);
              const profile = obj3.fetchProfile(id1);
              profile.catch(() => {

              });
            }
            c4 = 3;
            return { value: true, done: true };
          }
        }
      } catch (tmp26) {
        c4 = 3;
        throw tmp26;
      }
    }
  });
  return obj(...arguments);
};
obj = function _refreshPublishedProject() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let c1;
    let c2;
    let closure_3;
    let obj8;
    let closure_0 = arg0;
    let closure_1 = value;
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        let project2;
        let application_id2;
        let closure_6;
        let closure_7;
        let body;
        let bot_permissions_changed;
        let integration_installed;
        let application_id;
        let closure_14;
        let closure_15;
        c5 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_2 = tmp;
            c1 = undefined;
            c2 = undefined;
            ({ isPreview: c1, install: c2 } = closure_1);
            project2 = undefined;
            application_id2 = undefined;
            closure_6 = undefined;
            closure_7 = undefined;
            value = undefined;
            body = undefined;
            bot_permissions_changed = undefined;
            integration_installed = undefined;
            let project;
            application_id = undefined;
            closure_14 = undefined;
            closure_15 = undefined;
            c4 = 1;
            c5 = 1;
            return { value: "format", done: null };
          }
        } else if (1 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            project2 = closure_131_7.getProject(closure_0);
            let tmp50 = null;
            if (null != project2) {
              if (c1) {
                application_id2 = tmp49.preview_application_id;
              } else {
                application_id2 = tmp49.application_id;
              }
              tmp50 = application_id2;
            }
            application_id2 = tmp50;
            let someResult = !c1;
            if (!someResult) {
              const allFrames = closure_131_5.getAllFrames();
              someResult = allFrames.some((applicationId) => applicationId.applicationId === closure_1_4);
            }
            c5 = someResult;
            let tmp58 = c5;
            if (tmp58) {
              const tmp60 = !c1 || null != c2;
              tmp58 = tmp60;
            }
            closure_6 = tmp58;
            closure_7 = closure_131_14(closure_0, c2);
            let tmp72Result = null;
            if (null != application_id2) {
              let tmp76 = null;
              const tmp72 = closure_131_15;
              const tmp73 = application_id2;
              const tmp74 = c1;
              if (closure_6) {
                tmp76 = closure_7;
              }
              tmp72Result = tmp72(tmp73, tmp74, tmp76);
            }
            value = tmp72Result;
            c4 = 2;
            c5 = 1;
            const obj5 = {
              value: obj8.queueConjureProjectSave(closure_0, () => {
                        obj = closure_0(closure_2[9]);
                        return obj.getProject(closure_1_0);
                      }),
              done: false
            };
            obj8 = closure_131_0(closure_131_2[12]);
            return obj5;
          }
        } else {
          if (2 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj6 = { value, done: true };
              return obj6;
            } else {
              body = value.body;
              bot_permissions_changed = body.bot_permissions_changed;
              integration_installed = body.integration_installed;
              project = body.project;
              if (c1) {
                application_id = tmp93.preview_application_id;
              } else {
                application_id = tmp93.application_id;
              }
              if (null != application_id) {
                const obj7 = { integrationInstalled: integration_installed, botPermissionsChanged: bot_permissions_changed };
                closure_14 = closure_131_14(closure_0, obj7);
                if (application_id === application_id2) {
                  if (null != value) {
                    c4 = 3;
                    c5 = 1;
                    const obj9 = { value, done: false };
                    return obj9;
                  }
                }
                let tmp46 = null;
                const tmp42 = closure_131_15;
                const tmp43 = application_id;
                const tmp44 = c1;
                if (c5) {
                  tmp46 = closure_14;
                }
                c4 = 4;
                c5 = 1;
                const obj10 = { value: tmp42(tmp43, tmp44, tmp46), done: false };
                return obj10;
              }
            }
          } else if (3 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj11 = { value, done: true };
              return obj11;
            } else {
              const tmp8 = c1 && !closure_131_19(closure_7) && closure_131_19(closure_14);
              closure_15 = tmp8;
              let tmp15 = !c5;
              if (!tmp15) {
                const tmp17 = closure_6 && !closure_15;
                tmp15 = tmp17;
              }
              if (!tmp15) {
                closure_131_18(application_id, c1, closure_14);
              }
            }
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            obj = { value, done: true };
            return obj;
          }
          c5 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp82) {
        c5 = 3;
        throw tmp82;
      }
    }
  });
  return obj(...arguments);
};
function previewInstallFacts(arg0, arg1) {
  obj = arg1;
  const obj2 = conjureBotPermissions;
  if (obj2.approvesConjureProjectPermissions(ConjureProjectStore.getIntegrationStatus(arg0))) {
    obj = { integrationInstalled: true, botPermissionsChanged: false };
  }
  return obj;
}
function refreshPublishedApplication() {
  return obj(...arguments);
}
obj = function _refreshPublishedApplication() {
  obj = _asyncToGenerator(async (applicationId, arg1, arg2) => {
    let closure_1 = arg1;
    let closure_2 = arg2;
    let c5 = 0;
    let c6 = 0;
    return (async (arg0, value, arg2) => {
      function refreshUserApplicationIdentities() {
        return closure_1_17(...arguments);
      }
      if (c6 === 2) {
        c6 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          let id;
          c6 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              closure_4 = tmp;
              closure_3 = tmp2;
              id = undefined;
              const obj4 = { type: "APPLICATION_COMMAND_INDEX_APPLICATION_STALE", applicationId };
              const obj5 = DispatcherDefault;
              obj5.dispatch(obj4);
              const items = [, ];
              const obj7 = ConjureActionCreators;
              items[0] = obj7.fetchConjureApplication(applicationId);
              const obj8 = ApplicationWidgetConfigActions;
              const widgetConfigs = obj8.fetchWidgetConfigs(applicationId, { force: true });
              items[1] = widgetConfigs.catch(() => {

              });
              c5 = 1;
              c6 = 1;
              const obj6 = { value: all(items), done: false };
              return obj6;
            }
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            return { value, done: true };
          } else {
            if (null !== closure_2) {
              closure_132_18(applicationId, closure_1, closure_2);
            }
            const currentUser = closure_132_6.getCurrentUser();
            id = undefined;
            if (currentUser != null) {
              id = currentUser.id;
            }
            const tmp18 = null != id && null != closure_132_4.getConfig(applicationId);
            if (tmp18) {
              refreshUserApplicationIdentities(id);
            }
            c6 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp26) {
          c6 = 3;
          throw tmp26;
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _refreshUserApplicationIdentities() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj2;
    let closure_0 = arg0;
    if (c1 === 2) {
      c1 = 3;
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
      let c3;
      try {
        c1 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c1 = 3;
            throw value;
          } else if (arg0 === 2) {
            c1 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            c3 = 1;
            c2 = 2;
            c1 = 1;
            const obj5 = { value: obj2.fetchUserApplicationIdentitiesWithProfiles(closure_0), done: false };
            obj2 = UserApplicationIdentityActionCreatorsDefault;
            return obj5;
          }
        } else {
          if (1 === tmp3) {
            c3 = 0;
          } else if (arg0 === 1) {
            c1 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c1 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            c3 = 0;
          }
          c1 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp7) {
        if (0 === c3) {
          c1 = 3;
          throw tmp7;
        } else {
          c2 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
function reloadAfterPublish(applicationId, arg1, integrationInstalled) {
  const tmp = arg1;
  if (tmp) {
    integrationInstalled = undefined;
    if (integrationInstalled != null) {
      integrationInstalled = integrationInstalled.integrationInstalled;
    }
    const tmp8 = true === integrationInstalled && !integrationInstalled.botPermissionsChanged;
    if (tmp8) {
      const obj2 = conjureLiveRelaunch;
      const result = obj2.reloadAppFramesAfterDeploy(applicationId);
    }
  } else {
    obj = ConjurePreviewActionCreators;
    const result1 = obj.reloadConjureAppFrames(applicationId);
  }
}
function isPreviewInstallCurrent(integrationInstalled) {
  integrationInstalled = undefined;
  if (integrationInstalled != null) {
    integrationInstalled = integrationInstalled.integrationInstalled;
  }
  return true === integrationInstalled && !integrationInstalled.botPermissionsChanged;
}
const Endpoints = Constants.Endpoints;
let result = size.fileFinishedImporting("modules/conjure/publish/ConjurePublishActionCreators.tsx");

export function trackPublishFailed(projectId, message, isPreview) {
  let str;
  const tmp = ConjureAnalytics;
  const trackConjureErrored = tmp.trackConjureErrored;
  obj = { location: "publish", code: ConjureAnalytics.ConjureErrorCodes.PUBLISH_FAILED, message: "publish" + str + " failed", details: message, isPreview };
  str = "";
  if (isPreview) {
    str = "-preview";
  }
  trackConjureErrored(projectId, obj);
}
export { unpublishProject };
export function unpublishLiveApp() {
  return obj(...arguments);
}
export function refreshPublishedProject() {
  return obj(...arguments);
}
export function refreshPreviewApplication(arg0) {
  return refreshPublishedApplication(arg0, true, null);
}
