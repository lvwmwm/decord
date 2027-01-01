// Module ID: 11068
// Function ID: 11069
// Name: ConjurePublishActionCreators
// Dependencies: [5, 7991, 5579, 1392, 5552, 8006, 1071, 11069, 1289, 7990, 572, 8052, 5490, 11070, 5553, 8033, 8030, 11071, 11049, 8031, 2]
// Exports: refreshPreviewApplication, refreshPublishedProject, trackPublishFailed, unpublishLiveApp

// Module 11068 (ConjurePublishActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7990 */;
import ApplicationWidgetConfigActions from "ApplicationWidgetConfigActions" /* 8030 */;
import UserApplicationIdentityActionCreatorsDefault from "UserApplicationIdentityActionCreators" /* 8031 */;
import ConjureAnalytics from "ConjureAnalytics" /* 11069 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ApplicationWidgetConfigStore from "ApplicationWidgetConfigStore" /* 7991 */;
import FramesStore from "FramesStore" /* 5579 */;
import UserStore from "UserStore" /* 1392 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 8006 */;
import size from "module_2" /* 2 */;

let also_remove_preview_bot, closure_4, delete_channels;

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
          return { value: "JSON", done: null };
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
              return { value: "formatToPlainString", done: true };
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
        return { value: "JSON", done: null };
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
  obj = _asyncToGenerator(async (arg0, arg1) => {
    let closure_0 = arg0;
    let isPreview = arg1;
    let c5 = 0;
    let c6 = 0;
    const iter = (async (arg0, value) => {
      let obj14;
      if (c6 === 2) {
        c6 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          let project2;
          let application_id2;
          let c4;
          let closure_6;
          let body;
          let project;
          let share_links_enabled;
          let application_id;
          let someResult1;
          c6 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              closure_4 = tmp4;
              closure_3 = tmp;
              isPreview = undefined;
              isPreview = isPreview.isPreview;
              project2 = undefined;
              application_id2 = undefined;
              c4 = undefined;
              value = undefined;
              closure_6 = undefined;
              body = undefined;
              project = undefined;
              share_links_enabled = undefined;
              application_id = undefined;
              someResult1 = undefined;
              c5 = 1;
              c6 = 1;
              return { value: "formatToPlainString", done: true };
            }
          } else if (1 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              project2 = closure_132_7.getProject(closure_0);
              let tmp68 = null;
              if (null != project2) {
                if (isPreview) {
                  application_id2 = tmp67.preview_application_id;
                } else {
                  application_id2 = tmp67.application_id;
                }
                tmp68 = application_id2;
              }
              application_id2 = tmp68;
              let someResult = !isPreview;
              if (!someResult) {
                const allFrames = closure_132_5.getAllFrames();
                someResult = allFrames.some((applicationId) => applicationId.applicationId === closure_1_3);
              }
              c4 = someResult;
              let tmp77 = null;
              if (null != application_id2) {
                tmp77 = closure_132_14(application_id2, isPreview, c4);
              }
              value = tmp77;
              const obj13 = closure_132_0(closure_132_2[12]);
              obj13.ignoreErrors(value);
              c5 = 2;
              c6 = 1;
              const obj10 = {
                value: obj14.queueConjureProjectSave(closure_0, () => {
                          obj = closure_0(c2[9]);
                          return obj.getProject(closure_1_0);
                        }),
                done: false
              };
              obj14 = closure_132_0(closure_132_2[13]);
              return obj10;
            }
          } else {
            if (2 === c5) {
              if (arg0 === 1) {
                c6 = 3;
                throw value;
              } else if (arg0 === 2) {
                c6 = 3;
                return { value, done: true };
              } else {
                closure_6 = value;
                body = closure_6.body;
                project = body.project;
                share_links_enabled = body.share_links_enabled;
                let isExternalAppProjectResult = !closure_6.ok;
                if (!isExternalAppProjectResult) {
                  const obj3 = closure_132_0(closure_132_2[14]);
                  isExternalAppProjectResult = !obj3.isFullConjureProjectRecord(project);
                }
                if (!isExternalAppProjectResult) {
                  const obj4 = closure_132_0(closure_132_2[14]);
                  isExternalAppProjectResult = obj4.isExternalAppProject(project);
                }
                if (!isExternalAppProjectResult) {
                  const obj5 = closure_132_0(closure_132_2[14]);
                  isExternalAppProjectResult = !obj5.isProjectPublic(project) && true !== share_links_enabled;
                  const tmp22 = !obj5.isProjectPublic(project) && true !== share_links_enabled;
                }
                if (!isExternalAppProjectResult) {
                  let usesPreviewAppResult = isPreview;
                  if (usesPreviewAppResult) {
                    const obj6 = closure_132_0(closure_132_2[14]);
                    usesPreviewAppResult = obj6.usesPreviewApp(project);
                  }
                  if (usesPreviewAppResult) {
                    const supported_surfaces = project.supported_surfaces;
                    let length;
                    if (supported_surfaces != null) {
                      length = supported_surfaces.length;
                    }
                    c2 = length;
                    if (length == null) {
                      c2 = 0;
                    }
                    usesPreviewAppResult = 0 !== c2;
                  }
                  isExternalAppProjectResult = usesPreviewAppResult;
                }
                if (!isExternalAppProjectResult) {
                  const obj7 = closure_132_0(closure_132_2[15]);
                  obj7.prepareShareDemo(closure_0);
                }
                if (isPreview) {
                  application_id = tmp44.preview_application_id;
                } else {
                  application_id = tmp44.application_id;
                }
                if (null != application_id) {
                  if (application_id === application_id2) {
                    if (null != value) {
                      c5 = 3;
                      c6 = 1;
                      return { value, done: false };
                    }
                  }
                  someResult1 = !isPreview;
                  if (!someResult1) {
                    const allFrames1 = closure_132_5.getAllFrames();
                    someResult1 = allFrames1.some((applicationId) => applicationId.applicationId === closure_1_10);
                  }
                  c5 = 4;
                  c6 = 1;
                  const obj15 = { value: closure_132_14(application_id, isPreview, someResult1), done: false };
                  return obj15;
                }
              }
            } else if (3 === c5) {
              if (arg0 === 1) {
                c6 = 3;
                throw value;
              } else if (arg0 === 2) {
                c6 = 3;
                return { value, done: true };
              }
            } else if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              obj = { value, done: true };
              return obj;
            }
            c6 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp95) {
          c6 = 3;
          throw tmp95;
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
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
        return closure_1_16(...arguments);
      }
      if (c6 === 2) {
        c6 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: null };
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
              closure_3 = tmp4;
              id = undefined;
              const obj3 = { type: "APPLICATION_COMMAND_INDEX_APPLICATION_STALE", applicationId };
              const obj7 = DispatcherDefault;
              obj7.dispatch(obj3);
              const items = [, ];
              const obj9 = ConjureActionCreators;
              items[0] = obj9.fetchConjureApplication(applicationId);
              const obj10 = ApplicationWidgetConfigActions;
              const widgetConfigs = obj10.fetchWidgetConfigs(applicationId, { force: true });
              items[1] = widgetConfigs.catch(() => {

              });
              c5 = 1;
              c6 = 1;
              const obj4 = { value: all(items), done: false };
              return obj4;
            }
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            return { value, done: true };
          } else {
            const tmp33 = closure_2;
            if (tmp33) {
              if (closure_1) {
                const tmp7Result = closure_132_0(closure_132_2[17]);
                const result = tmp7Result.reloadAppFramesAfterDeploy(applicationId);
              } else {
                const tmp7Result2 = closure_132_0(closure_132_2[18]);
                const result1 = tmp7Result2.reloadConjureAppFrames(applicationId, { refresh: true, excludeLiveOverlay: true });
              }
            }
            const currentUser = closure_132_6.getCurrentUser();
            id = undefined;
            if (currentUser != null) {
              id = currentUser.id;
            }
            const tmp20 = null != id && null != closure_132_4.getConfig(applicationId);
            if (tmp20) {
              refreshUserApplicationIdentities(id);
            }
            c6 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp28) {
          c6 = 3;
          throw tmp28;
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
        return { value: "JSON", done: null };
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
          return { value: "JSON", done: null };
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
  return refreshPublishedApplication(arg0, true, false);
}
