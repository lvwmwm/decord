// Module ID: 11056
// Function ID: 11057
// Name: conjurePublishConnection
// Dependencies: [5, 2174, 5552, 8006, 572, 11057, 8002, 11061, 8041, 5490, 8052, 11062, 11064, 11065, 2128, 11059, 11067, 8007, 11068, 2]
// Exports: draftPatchNotes, failPendingSafetyRecheck, forgetClearedSafetyRecheck, isPublishPending, parseSafetyRecheck, preparePublish, publishProject, recordPatchNotesSent, rejectPendingPublish, requestConjureSafetyRecheck, requestPublishOptions

// Module 11056 (conjurePublishConnection)
import DispatcherDefault from "Dispatcher" /* 572 */;
import utils_FunctionUtils from "utils/FunctionUtils" /* 5490 */;
import conjureProjectSockets from "conjureProjectSockets" /* 8002 */;
import conjureViewsStatus from "conjureViewsStatus" /* 8007 */;
import conjureAppInServer from "conjureAppInServer" /* 8041 */;
import UserActionCreators from "UserActionCreators" /* 8052 */;
import conjureDevicePermissions from "conjureDevicePermissions" /* 11059 */;
import ConjurePublishTypes from "ConjurePublishTypes" /* 11061 */;
import conjurePublishFailure from "conjurePublishFailure" /* 11062 */;
import conjureVoiceChannelPin from "conjureVoiceChannelPin" /* 11067 */;
import ConjurePublishActionCreators from "ConjurePublishActionCreators" /* 11068 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ApplicationStore from "ApplicationStore" /* 2174 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 8006 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c3, paths;

let tmp;
const requestConjureDevicePermissionsDefault = tmp(11057);
const f102485 = () => {
  const safetyRecheck = ConjurePublishStatusStore.getSafetyRecheck(projectId);
  let status;
  if (safetyRecheck != null) {
    status = safetyRecheck.status;
  }
  if ("pending" === status) {
    const obj2 = { status: "unavailable" };
    projectId = tmp;
    const _clearTimeout = clearTimeout;
    clearTimeout(map.get(projectId));
    map.delete(projectId);
    const obj4 = map;
    if ("pending" === obj2.status) {
      const _setTimeout = setTimeout;
      const result = obj4.set(tmp, setTimeout(f102485, 180000));
    }
    const obj3 = { type: "CONJURE_PROJECT_SAFETY_RECHECK", projectId, recheck: obj2 };
    const obj = DispatcherDefault;
    obj.dispatch(obj3);
  }
};
function rejectPendingPatchNotesDraft(projectId, arg1) {
  const value = map2.get(projectId);
  const obj = map2;
  if (null != value) {
    obj.delete(projectId);
    const _clearTimeout = clearTimeout;
    clearTimeout(value.timeout);
    const _Error = Error;
    const self = this;
    const self2 = this;
    const reject = value.reject;
    const error = new Error(arg1);
    reject(error);
  }
}
function rejectPendingPublishOptions(arg0, arg1) {
  const value = map3.get(arg0);
  const obj = map3;
  if (null != value) {
    obj.delete(arg0);
    const _clearTimeout = clearTimeout;
    clearTimeout(value.timeout);
    const _Error = Error;
    const self = this;
    const self2 = this;
    const reject = value.reject;
    const error = new Error(arg1);
    reject(error);
  }
}
let obj = {
  publish_notice(id, projectId) {
    projectId = projectId.projectId;
    const obj = DispatcherDefault;
    const obj2 = { type: "CONJURE_CHAT_PUBLISH_NOTICE", projectId, id: id.id, content: id.content, timestamp: id.ts, publishNotice: id.publish_notice };
    obj.dispatch(obj2);
  }
};
const map = new Map();
let obj2 = {
  safety_recheck(status, projectId) {
    projectId = projectId.projectId;
    status = status.status;
    if ("pending" !== status) {
      let obj2;
      if ("unavailable" !== status) {
        if ("not_held" === status) {
          obj2 = { status: "cleared", reason: "" };
        } else {
          if ("cleared" !== status) {
            if ("held" !== status) {
              obj2 = null;
              if ("limited" === status) {
                let tmp2;
                if ("cooldown" === status.limit) {
                  tmp2 = { status: "limited", limit: status.limit };
                  const obj = { status: "limited", limit: status.limit };
                } else {
                  tmp2 = null;
                }
                obj2 = tmp2;
              }
            }
          }
          let tmp3 = null;
          if (typeof status.reason === "string") {
            const obj4 = { status: null, reason: null };
            ({ status: obj5.status, reason: obj5.reason } = status);
            tmp3 = obj4;
          }
          obj2 = tmp3;
        }
      }
      if (null != obj2) {
        const _clearTimeout = clearTimeout;
        clearTimeout(map.get(projectId));
        map.delete(projectId);
        let status1;
        const obj6 = map;
        if (obj2 != null) {
          status1 = obj2.status;
        }
        if ("pending" === status1) {
          const _setTimeout = setTimeout;
          const result = obj6.set(projectId, setTimeout(f102485, 180000));
        }
        const obj10 = { type: "CONJURE_PROJECT_SAFETY_RECHECK", projectId, recheck: obj2 };
        const obj3 = DispatcherDefault;
        obj3.dispatch(obj10);
      }
    }
    obj2 = { status: status.status };
  },
  publish_options(nonce, projectId) {
    projectId = projectId.projectId;
    let options;
    const value = map3.get(projectId);
    const obj = map3;
    if (null != value) {
      if (value.nonce === nonce.nonce) {
        obj.delete(projectId);
        const _clearTimeout = clearTimeout;
        clearTimeout(value.timeout);
        options = nonce.options;
        if (true === nonce.ok) {
          if (null != options) {
            const _Array = Array;
            if (Array.isArray(options.destinations)) {
              if (0 !== options.destinations.length) {
                if (options.destinations.length <= 7) {
                  const destinations2 = options.destinations;
                  if (!destinations2.some((id) => {
                    id = undefined;
                    if (id != null) {
                      id = id.id;
                    }
                    return typeof id !== "string" || 0 === id.id.length || id.id.length > 100 || typeof id.label !== "string" || 0 === id.label.length || id.label.length > 100;
                  })) {
                    const _Set = Set;
                    const destinations1 = options.destinations;
                    const self = this;
                    const self2 = this;
                    set = new Set(destinations1.map((id) => id.id));
                    if (set.size === options.destinations.length) {
                      const destinations = options.destinations;
                      if (destinations.some((id) => id.id === options.selected_destination_id)) {
                        value.resolve(options);
                      }
                    }
                  }
                }
              }
            }
          }
        }
        const reject = value.reject;
        let str = nonce.error;
        const ConjurePublishWorkerError = conjurePublishFailure.ConjurePublishWorkerError;
        if (str == null) {
          str = "Could not load where to add your app. Try again.";
        }
        const self3 = this;
        const self4 = this;
        const conjurePublishWorkerError = new ConjurePublishWorkerError(str);
        reject(conjurePublishWorkerError);
      }
    }
  },
  publish_approval_required(arg0, projectId) {
    let closure_0 = arg0;
    projectId = projectId.projectId;
    return (async (arg0, value) => {
      let c2;
      let closure_1;
      if (c3 === 2) {
        c3 = 3;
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
          let obj5;
          c3 = 2;
          if (0 === paths) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              obj5 = undefined;
              const obj8 = tmp(paths[12]);
              const tmp24 = tmp;
              if (obj8.validPublishApproval(tmp.approval_url, tmp.approval_kind)) {
                const tmp12 = projectId;
                if (publishApprovalUrl.getPublishApprovalUrl(projectId) === tmp.approval_url) {
                  c3 = 3;
                  return { value: "JSON", done: null };
                } else {
                  let approval_body;
                  let approval_title;
                  if (typeof tmp.approval_title === "string") {
                    approval_title = tmp.approval_title;
                  }
                  if (typeof tmp.approval_body === "string") {
                    approval_body = tmp.approval_body;
                  }
                  if (null != approval_title) {
                    obj5 = { title: approval_title, body: approval_body };
                  }
                  obj5 = tmp16;
                  const obj6 = { type: "CONJURE_PROJECT_PUBLISH_APPROVAL", projectId: tmp12, approvalUrl: tmp.approval_url, approvalCopy: tmp16 };
                  const obj3 = tmp2(paths[4]);
                  obj3.dispatch(obj6);
                  paths = 1;
                  c3 = 1;
                  const obj7 = { value: tmp24(paths[14])(paths[13], paths.paths), done: false };
                  return obj7;
                }
              }
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            const result = value.promptPublishApproval(closure_129_0.approval_url, obj5);
          }
          c3 = 3;
          return { value: "JSON", done: null };
        } catch (tmp20) {
          c3 = 3;
          throw tmp20;
        }
      }
    })();
  },
  publish_progress(stage, projectId) {
    let obj4;
    projectId = projectId.projectId;
    if (set.has(stage.stage)) {
      const _Number = Number;
      let num2 = 0;
      if (Number.isFinite(stage.stage_elapsed_ms)) {
        const _Math = Math;
        num2 = Math.max(0, stage.stage_elapsed_ms);
      }
      if ("approval" !== stage.stage) {
        const obj2 = { type: "CONJURE_PROJECT_PUBLISH_APPROVAL", projectId, approvalUrl: null };
        const obj = DispatcherDefault;
        obj.dispatch(obj2);
      }
      const obj3 = { type: "CONJURE_PROJECT_PUBLISH_PROGRESS", projectId, progress: obj4 };
      const _Date = Date;
      obj4 = { stage: stage.stage, stageStartedAt: Date.now() - num2 };
      const dispatch = DispatcherDefault.dispatch;
      DispatcherDefault;
      dispatch(obj3);
    }
  },
  publish_cta(publish_cta, arg1) {
    let obj3;
    let str;
    if (null != publish_cta.publish_cta) {
      const surface = publish_cta.publish_cta.surface;
      let tmp3 = null;
      const obj2 = { type: "CONJURE_CHAT_TURN_PATCH", projectId: tmp, turnId: publish_cta.turn_id, patch: obj3 };
      const dispatch = DispatcherDefault.dispatch;
      DispatcherDefault;
      if (null != surface) {
        tmp3 = null;
        if (set1.has(surface)) {
          tmp3 = surface;
        }
      }
      const obj = { surface: tmp3, reason: str };
      str = "first_publish";
      if ("new_ui" === publish_cta.publish_cta.reason) {
        str = "new_ui";
      }
      obj3 = { publishCta: obj };
      dispatch(obj2);
    }
  },
  publish_status(publishState, projectId) {
    let external_app;
    let external_app_body;
    let external_app_title;
    let flatMapResult;
    let found;
    let found1;
    let found2;
    let found3;
    let obj2;
    let obj3;
    let published_at;
    let tmp5;
    projectId = projectId.projectId;
    const publishStatus = ConjurePublishStatusStore.getPublishStatus(projectId);
    let published_revision = null;
    if (typeof publishState.published_revision === "number") {
      published_revision = publishState.published_revision;
    }
    const publishing = publishState.publishing;
    let obj = { type: "CONJURE_PROJECT_PUBLISH_STATUS_UPDATE", projectId, publishState: publishState.publish_state, surface: tmp5, previewAppChannels: found, newAppChannels: found1, previewDevicePermissions: found2, publishedRevision: published_revision, publishedAt: published_at, publishing: true === publishing, patchNotesSent: flatMapResult, newUiUnpublished: true === publishState.new_ui_unpublished, safetyHold: true === publishState.safety_hold, externalApp: external_app, externalAppDisabled: true === publishState.external_app_disabled, externalAppTitle: external_app_title, externalAppBody: external_app_body, voiceChannelPin: obj2.parseVoiceChannelPinOutcome(publishState.voice_channel_pin), views: obj3.parseConjureViewsStatus(publishState), pendingChangesSummary: found3, pendingChangesSummaryLoading: true === publishState.pending_changes_summary_loading, coverCleared: true === publishState.cover_cleared };
    const surface = publishState.surface;
    tmp5 = null;
    const dispatch = DispatcherDefault.dispatch;
    DispatcherDefault;
    if (null != surface) {
      tmp5 = null;
      if (set1.has(surface)) {
        tmp5 = surface;
      }
    }
    if (Array.isArray(publishState.preview_app_channels)) {
      const preview_app_channels = publishState.preview_app_channels;
      found = preview_app_channels.filter((item) => typeof item === "string");
    } else {
      found = [];
    }
    if (Array.isArray(publishState.new_app_channels)) {
      const new_app_channels = publishState.new_app_channels;
      found1 = new_app_channels.filter((item) => typeof item === "string");
    } else {
      found1 = [];
    }
    if (Array.isArray(publishState.preview_device_permissions)) {
      const prop = publishState.preview_device_permissions;
      found2 = prop.filter(conjureDevicePermissions.isConjureDevicePermissionName);
    } else {
      found2 = [];
    }
    published_at = null;
    if (typeof publishState.published_at === "string") {
      published_at = publishState.published_at;
    }
    flatMapResult = undefined;
    if (Array.isArray(publishState.patch_notes_sent)) {
      const patch_notes_sent = publishState.patch_notes_sent;
      flatMapResult = patch_notes_sent.flatMap((published_revision) => {
        published_revision = undefined;
        if (published_revision != null) {
          published_revision = published_revision.published_revision;
        }
        if (typeof published_revision === "number") {
          if (typeof published_revision.guild_id === "string") {
            if (typeof published_revision.channel_id === "string") {
              if (typeof published_revision.message_id === "string") {
                const obj = { publishedRevision: null, guildId: null, channelId: null, messageId: null };
                ({ published_revision: obj.publishedRevision, guild_id: obj.guildId, channel_id: obj.channelId, message_id: obj.messageId } = published_revision);
                const items = [obj];
              }
              return [];
            }
          }
        }
      });
    }
    external_app = null;
    if (typeof publishState.external_app === "string") {
      external_app = publishState.external_app;
    }
    external_app_title = null;
    if (typeof publishState.external_app_title === "string") {
      external_app_title = publishState.external_app_title;
    }
    external_app_body = null;
    if (typeof publishState.external_app_body === "string") {
      external_app_body = publishState.external_app_body;
    }
    obj2 = conjureVoiceChannelPin;
    obj3 = conjureViewsStatus;
    if (Array.isArray(publishState.pending_changes_summary)) {
      const prop1 = publishState.pending_changes_summary;
      found3 = prop1.filter((item) => typeof item === "string");
    } else {
      found3 = [];
    }
    dispatch(obj);
    if (true !== publishing) {
      const tmp14Result = ConjurePublishTypes;
      if (tmp14Result.isConjureLive(tmp16)) {
        const project = ConjureProjectStore.getProject(projectId);
        let tmp19 = null != project && "guild" === project.install_scope && null != project.guild_id;
        if (tmp19) {
          const tmp14Result6 = conjureAppInServer;
          tmp19 = false === tmp14Result6.readConjureBotInGuild(project, project.guild_id);
        }
        if (tmp19) {
          let tmp20 = null == publishStatus || true === publishStatus.publishing;
          if (!tmp20) {
            const tmp14Result7 = ConjurePublishTypes;
            tmp20 = !tmp14Result7.isConjureLive(publishStatus.publishState);
          }
          if (!tmp20) {
            tmp20 = null != published_revision && published_revision !== publishStatus.publishedRevision;
          }
          tmp19 = tmp20;
        }
        if (tmp19) {
          const ignoreErrors = utils_FunctionUtils.ignoreErrors;
          utils_FunctionUtils;
          const fetchProfile = UserActionCreators.fetchProfile;
          UserActionCreators;
          const tmp14Result10 = conjureAppInServer;
          ignoreErrors(fetchProfile(tmp14Result10.conjureProductionBotUserId(project), { withMutualGuilds: true }));
        }
      }
    }
  },
  publish_result(ok, projectId) {
    let name;
    projectId = projectId.projectId;
    const obj = DispatcherDefault;
    obj.dispatch({ type: "CONJURE_PROJECT_PUBLISH_APPROVAL", projectId, approvalUrl: null });
    const value = map1.get(projectId);
    map1.delete(projectId);
    if (null != value) {
      const _clearTimeout = clearTimeout;
      clearTimeout(value.timeout);
      value.resolve(ok);
    }
    if (true !== ok.ok) {
      let str2 = ok.error;
      const trackPublishFailed = ConjurePublishActionCreators.trackPublishFailed;
      ConjurePublishActionCreators;
      if (str2 == null) {
        str2 = "publish_result not ok";
      }
      trackPublishFailed(projectId, str2, false);
    } else {
      let previewDevicePermissions;
      const project = ConjureProjectStore.getProject(projectId);
      const publishStatus = ConjurePublishStatusStore.getPublishStatus(projectId);
      if (publishStatus != null) {
        previewDevicePermissions = publishStatus.previewDevicePermissions;
      }
      let install_scope;
      if (project != null) {
        install_scope = project.install_scope;
      }
      if ("user" === install_scope) {
        if ("" !== project.application_id) {
          if (null != previewDevicePermissions) {
            const application_id = project.application_id;
            const obj2 = { applicationId: application_id, appName: name, iframeId: null, permissions: previewDevicePermissions };
            const tmpResult = requestConjureDevicePermissionsDefault;
            const application = ApplicationStore.getApplication(application_id);
            name = undefined;
            if (application != null) {
              name = application.name;
            }
            if (name == null) {
              name = project.name;
            }
            tmpResult(obj2);
          }
        }
      }
    }
  },
  patch_notes_draft(nonce, projectId) {
    projectId = projectId.projectId;
    const value = map2.get(projectId);
    const obj = map2;
    const tmp = null != value && value.nonce === nonce.nonce;
    if (tmp) {
      obj.delete(projectId);
      const _clearTimeout = clearTimeout;
      clearTimeout(value.timeout);
      value.resolve(nonce);
    }
  }
};
const map1 = new Map();
const map2 = new Map();
let set = new Set(ConjurePublishTypes.CONJURE_PUBLISH_PROGRESS_STAGES);
const set1 = new Set(["activity", "automod", "widget", "bot"]);
const map3 = new Map();
let result = size.fileFinishedImporting("modules/conjure/publish/conjurePublishConnection.tsx");

export const publishFrameHandlers = obj;
export function parseSafetyRecheck(status) {
  status = status.status;
  if ("pending" !== status) {
    if ("unavailable" !== status) {
      if ("not_held" === status) {
        return { status: "cleared", reason: "" };
      } else {
        if ("cleared" !== status) {
          if ("held" !== status) {
            if ("limited" === status) {
              let tmp2;
              if ("cooldown" === status.limit) {
                tmp2 = { status: "limited", limit: status.limit };
                const obj = { status: "limited", limit: status.limit };
              } else {
                tmp2 = null;
              }
              return tmp2;
            } else {
              return null;
            }
          }
        }
        let tmp3 = null;
        if (typeof status.reason === "string") {
          const obj2 = { status: null, reason: null };
          ({ status: obj3.status, reason: obj3.reason } = status);
          tmp3 = obj2;
        }
        return tmp3;
      }
    }
  }
  return { status: status.status };
}
export function failPendingSafetyRecheck(projectId) {
  const safetyRecheck = ConjurePublishStatusStore.getSafetyRecheck(projectId);
  let status;
  if (safetyRecheck != null) {
    status = safetyRecheck.status;
  }
  if ("pending" === status) {
    const obj2 = { status: "unavailable" };
    let closure_0 = projectId;
    const _clearTimeout = clearTimeout;
    clearTimeout(map.get(projectId));
    map.delete(projectId);
    const obj4 = map;
    if ("pending" === obj2.status) {
      const _setTimeout = setTimeout;
      const result = obj4.set(projectId, setTimeout(f102485, 180000));
    }
    const obj3 = { type: "CONJURE_PROJECT_SAFETY_RECHECK", projectId, recheck: obj2 };
    const obj = DispatcherDefault;
    obj.dispatch(obj3);
  }
}
export function forgetClearedSafetyRecheck(projectId) {
  const safetyRecheck = ConjurePublishStatusStore.getSafetyRecheck(projectId);
  let status;
  if (safetyRecheck != null) {
    status = safetyRecheck.status;
  }
  if ("cleared" === status) {
    let closure_0 = projectId;
    const _clearTimeout = clearTimeout;
    clearTimeout(map.get(projectId));
    map.delete(projectId);
    const obj2 = { type: "CONJURE_PROJECT_SAFETY_RECHECK", projectId, recheck: null };
    const obj = DispatcherDefault;
    obj.dispatch(obj2);
  }
}
export function requestConjureSafetyRecheck(projectId) {
  let safetyRecheck = ConjurePublishStatusStore.getSafetyRecheck(projectId);
  let status;
  if (safetyRecheck != null) {
    status = safetyRecheck.status;
  }
  if ("pending" !== status) {
    let obj4 = require("conjureProjectSockets");
    const tmp3 = obj4.sendOnConjureSocket(projectId, "safety recheck", (sendSafetyRecheck) => sendSafetyRecheck.sendSafetyRecheck()) ? { status: "pending" } : { status: "unavailable" };
    _require = projectId;
    let _clearTimeout = clearTimeout;
    let obj = map;
    clearTimeout(map.get(projectId));
    map.delete(projectId);
    if ("pending" === tmp3.status) {
      let _setTimeout = setTimeout;
      let result = obj.set(projectId, setTimeout(f102485, 180000));
    }
    let obj2 = DispatcherDefault;
    let obj3 = { type: "CONJURE_PROJECT_SAFETY_RECHECK", projectId, recheck: tmp3 };
    obj2.dispatch(obj3);
  }
}
export const publishStepHandlers = obj2;
export function preparePublish(projectId) {
  const obj = conjureProjectSockets;
  const conjureSocket = obj.getConjureSocket(projectId);
  if (conjureSocket != null) {
    conjureSocket.sendPreparePublish();
  }
}
export function publishProject(id, destinationId, arg2, arg3) {
  const projectId = id;
  let closure_1 = destinationId;
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  let obj2 = arg3;
  if (arg3 === undefined) {
    obj2 = {};
  }
  const adds = obj2.adds;
  let c4 = false;
  const promise = new Promise(function(resolve, reject) {
    let error1;
    const tmp = dependencyMap;
    obj = conjureProjectSockets;
    const conjureSocket = obj.getConjureSocket(projectId);
    if (null != conjureSocket) {
      let obj3 = map1;
      if (map1.has(projectId)) {
        const _Error4 = Error;
        const self5 = this;
        const self6 = this;
        let error = new Error("Your app is already being added or updated");
        reject(error);
      } else {
        const _setTimeout = setTimeout;
        const timerId = setTimeout(function() {
          obj = destinationId(obj[4]);
          const obj2 = { type: "CONJURE_PROJECT_PUBLISH_APPROVAL", projectId, approvalUrl: null };
          obj.dispatch(obj2);
          const value = map3.get(projectId);
          const obj3 = map3;
          if (null != value) {
            obj3.delete(projectId);
            const _clearTimeout = clearTimeout;
            clearTimeout(value.timeout);
            const _Error = Error;
            const self = this;
            const self2 = this;
            const reject = value.reject;
            const error = new Error("Adding or updating your app timed out");
            reject(error);
          }
          const value2 = map1.get(tmp);
          const obj4 = map1;
          if (null != value2) {
            obj4.delete(projectId);
            const _clearTimeout2 = clearTimeout;
            clearTimeout(value2.timeout);
            const _Error2 = Error;
            const self3 = this;
            const self4 = this;
            const reject2 = value2.reject;
            const error1 = new Error("Adding or updating your app timed out");
            reject2(error1);
          }
        }, 900000);
        let obj2 = { resolve, reject, timeout: timerId };
        const result = obj3.set(tmp2, obj2);
        c4 = true;
        let obj4 = { type: "CONJURE_PROJECT_PUBLISH_START", projectId, adds };
        const obj5 = DispatcherDefault;
        obj5.dispatch(obj4);
        try {
          conjureSocket.sendPublish(destinationId, obj);
        } catch (error1) {
          obj3.delete(tmp2);
          let _clearTimeout = clearTimeout;
          clearTimeout(timerId);
          let _Error2 = Error;
          if (!(error1 instanceof Error)) {
            const _Error3 = Error;
            let self3 = this;
            let self4 = this;
            error1 = new Error("publish send failed");
          }
          reject(error1);
        }
      }
    } else {
      let _Error = Error;
      let self = this;
      let self2 = this;
      const error2 = new Error("Not connected");
      reject(error2);
    }
  });
  const catchPromise = promise.catch((error) => {
    let str = "publish failed";
    const trackPublishFailed = ConjurePublishActionCreators.trackPublishFailed;
    ConjurePublishActionCreators;
    const tmp2 = projectId;
    if (error instanceof Error) {
      str = error.message;
    }
    trackPublishFailed(tmp2, str, false);
    throw error;
  });
  return catchPromise.finally(() => {
    const tmp = c4;
    if (tmp) {
      const obj2 = { type: "CONJURE_PROJECT_PUBLISH_SETTLE", projectId };
      obj = DispatcherDefault;
      obj.dispatch(obj2);
    }
  });
}
export function draftPatchNotes(arg0) {
  let closure_0 = arg0;
  const promise = new Promise(function(resolve, reject) {
    let error;
    let obj = conjureProjectSockets;
    let tmp = closure_0;
    const conjureSocket = obj.getConjureSocket(closure_0);
    if (null != conjureSocket) {
      rejectPendingPatchNotesDraft(tmp, "Superseded by a newer draft request");
      const _Date = Date;
      const _Math = Math;
      const timestamp = Date.now();
      const _HermesInternal = HermesInternal;
      const str3 = Math.random();
      const str1 = str3.toString(36);
      const combined = "" + timestamp + "-" + str1.slice(2);
      const _setTimeout = setTimeout;
      const timerId = setTimeout(function() {
        const value = map2.get(closure_1_0);
        const obj = map2;
        const tmp = closure_1_0;
        if (null != value) {
          obj.delete(tmp);
          const _clearTimeout = clearTimeout;
          clearTimeout(value.timeout);
          const _Error = Error;
          const self = this;
          const self2 = this;
          const reject = value.reject;
          const error = new Error("Draft timed out");
          reject(error);
        }
      }, 45000);
      const obj2 = { resolve, reject, timeout: timerId, nonce: combined };
      const result = map2.set(tmp, obj2);
      const obj3 = map2;
      try {
        conjureSocket.sendDraftPatchNotes(combined);
      } catch (error) {
        obj3.delete(tmp);
        let _clearTimeout = clearTimeout;
        clearTimeout(timerId);
        const _Error2 = Error;
        if (!(error instanceof Error)) {
          const _Error3 = Error;
          const self3 = this;
          const self4 = this;
          error = new Error("draft send failed");
        }
        reject(error);
      }
    } else {
      let _Error = Error;
      let self = this;
      let self2 = this;
      const error1 = new Error("Not connected");
      reject(error1);
    }
  });
  return promise;
}
export function recordPatchNotesSent(projectId, sent, source_sha) {
  const obj = DispatcherDefault;
  const obj2 = { type: "CONJURE_PROJECT_PATCH_NOTES_SENT", projectId, sent };
  obj.dispatch(obj2);
  try {
    const obj3 = conjureProjectSockets;
    const conjureSocket = obj3.getConjureSocket(projectId);
    const obj4 = conjureSocket;
    if (null == conjureSocket) {
      const _Error = Error;
      const self = this;
      const self2 = this;
      const error = new Error("Not connected");
      throw error;
    } else {
      obj4.sendPatchNotesSent(sent, source_sha);
    }
  } catch (err) {
  }
}
export function isPublishPending(arg0) {
  return map1.has(arg0);
}
export function rejectPendingPublish(projectId, arg1) {
  const obj = DispatcherDefault;
  const obj2 = { type: "CONJURE_PROJECT_PUBLISH_APPROVAL", projectId, approvalUrl: null };
  obj.dispatch(obj2);
  const value = map3.get(projectId);
  const obj3 = map3;
  if (null != value) {
    obj3.delete(projectId);
    const _clearTimeout = clearTimeout;
    clearTimeout(value.timeout);
    const _Error = Error;
    const self = this;
    const self2 = this;
    const reject = value.reject;
    const error = new Error(arg1);
    reject(error);
  }
  const value2 = map1.get(projectId);
  const obj4 = map1;
  if (null != value2) {
    obj4.delete(projectId);
    const _clearTimeout2 = clearTimeout;
    clearTimeout(value2.timeout);
    const _Error2 = Error;
    const self3 = this;
    const self4 = this;
    const reject2 = value2.reject;
    const error1 = new Error(arg1);
    reject2(error1);
  }
}
export { rejectPendingPatchNotesDraft };
export function requestPublishOptions(id) {
  let closure_0 = id;
  const promise = new Promise(function(resolve, reject) {
    let items;
    let obj = conjureProjectSockets;
    let tmp = id;
    const conjureSocket = obj.getConjureSocket(id);
    if (null == conjureSocket) {
      let _Error = Error;
      let self = this;
      let self2 = this;
      let error = new Error("Not connected");
      return reject(error);
    } else if (conjureSocket.supportsPublishOptions) {
      rejectPendingPublishOptions(tmp, "Replaced by a newer request");
      const _Date = Date;
      const _Math = Math;
      const timestamp = Date.now();
      const _HermesInternal = HermesInternal;
      const str2 = Math.random();
      const str1 = str2.toString(36);
      const combined = "" + timestamp + "-" + str1.slice(2);
      const _setTimeout = setTimeout;
      const obj2 = {
        resolve,
        reject,
        timeout: setTimeout(function() {
            const value = map3.get(id);
            const obj = map3;
            const tmp = id;
            if (null != value) {
              obj.delete(tmp);
              const _clearTimeout = clearTimeout;
              clearTimeout(value.timeout);
              const _Error = Error;
              const self = this;
              const self2 = this;
              const reject = value.reject;
              const error = new Error("Could not load where to add your app. Try again.");
              reject(error);
            }
          }, 15000),
        nonce: combined
      };
      const result = map3.set(tmp, obj2);
      const tmp3 = rejectPendingPublishOptions;
      try {
        conjureSocket.sendPublishOptions(combined);
      } catch (err) {
        tmp3(tmp, "Could not load where to add your app. Try again.");
      }
    } else {
      const obj3 = { destinations: items, selected_destination_id: "conjuring" };
      items = [{ id: "conjuring", label: "Conjure" }];
      resolve(obj3);
    }
  });
  return promise;
}
