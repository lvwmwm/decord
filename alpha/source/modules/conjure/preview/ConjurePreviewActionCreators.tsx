// Module ID: 11045
// Function ID: 11046
// Name: ConjurePreviewActionCreators
// Dependencies: [5, 5253, 5552, 11046, 1071, 8069, 5553, 572, 8039, 8009, 11047, 1289, 2]
// Exports: loadConjurePreviewDm, pauseConjurePreview, reloadConjureAppFrames, reloadConjureProjectFrames, resumeConjurePreview, selectConjureGameCapture, setBuilderPreviewApplicationId, setBuilderPreviewLandscape, setBuilderPreviewMobile, wakeConjurePreview

// Module 11045 (ConjurePreviewActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import HTTPUtils from "HTTPUtils" /* 1289 */;
import ChannelRecord from "ChannelRecord" /* 5253 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5553 */;
import conjurePreviewSurface from "conjurePreviewSurface" /* 8009 */;
import leaveFrame from "leaveFrame" /* 8039 */;
import ConjurePlatformUtilsDefault from "ConjurePlatformUtils" /* 8069 */;
import conjurePausedPreviewViews from "conjurePausedPreviewViews" /* 11047 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import ConjurePreviewPauseStore from "ConjurePreviewPauseStore" /* 11046 */;
import size from "module_2" /* 2 */;

function leaveConjureBuilderPreviewFrames(projectId1) {
  const project = ConjureProjectStore.getProject(projectId1);
  let prop;
  if (project != null) {
    prop = project.preview_application_id;
  }
  if (null != prop) {
    const obj4 = conjurePreviewSurface;
    const conjureBuilderPreviewFrames = obj4.getConjureBuilderPreviewFrames(prop);
    for (const item10009 of conjureBuilderPreviewFrames) {
      obj = leaveFrame;
      let leaveFrameResult = obj.leaveFrame(item10009.id);
      continue;
    }
    const obj2 = conjurePreviewSurface;
    const conjureBuilderPreviewOverlayFrame = obj2.getConjureBuilderPreviewOverlayFrame(prop);
    const tmp9 = require;
    if (null != conjureBuilderPreviewOverlayFrame) {
      const tmp9Result = tmp9(8039);
      tmp9Result.leaveFrame(conjureBuilderPreviewOverlayFrame.id);
    }
  }
}
let obj = function _loadConjurePreviewDm() {
  obj = _asyncToGenerator(async (arg0) => {
    let c3;
    let c4;
    let closure_2;
    let closure_0 = arg0;
    const HTTP = HTTPUtils.HTTP;
    const obj4 = { url: Endpoints.CONJURE_PROJECT_PREVIEW_DM(closure_0), rejectWithError: true };
    const post = HTTP.post;
    await post(obj4);
    const body = arg1.body;
    const channel = closure_130_4(body);
    const obj7 = { type: "CHANNEL_CREATE", channel };
    obj = closure_130_1(closure_130_2[7]);
    obj.dispatch(obj7);
    return channel.id;
  });
  return obj(...arguments);
};
let closure_4 = ChannelRecord.createChannelRecordFromServer;
const Endpoints = Constants.Endpoints;
const result = size.fileFinishedImporting("modules/conjure/preview/ConjurePreviewActionCreators.tsx");

export function reloadConjureAppFrames(applicationId, refresh) {
  obj = ConjurePlatformUtilsDefault;
  obj.reloadAppFrames(applicationId, refresh);
}
export function reloadConjureProjectFrames(projectId) {
  const project = ConjureProjectStore.getProject(projectId);
  if (null != project) {
    const application_id = project.application_id;
    obj = ConjurePlatformUtilsDefault;
    obj.reloadAppFrames(application_id, { refresh: true });
    const obj2 = ConjureProjectTypes;
    const tmp2 = importDefault;
    if (obj2.usesPreviewApp(project)) {
      let prop = project.preview_application_id;
      if (prop == null) {
        prop = null;
      }
      const tmp2Result = tmp2(8069);
      tmp2Result.reloadAppFrames(prop, undefined);
    }
  }
}
export function setBuilderPreviewApplicationId(applicationId) {
  obj = DispatcherDefault;
  const obj2 = { type: "CONJURE_BUILDER_PREVIEW_APPLICATION_SET", applicationId };
  obj.dispatch(obj2);
}
export function selectConjureGameCapture(projectId, captureId) {
  obj = DispatcherDefault;
  const obj2 = { type: "CONJURE_GAME_CAPTURE_SELECT", projectId, captureId };
  obj.dispatch(obj2);
}
export function setBuilderPreviewMobile(enabled) {
  obj = DispatcherDefault;
  const obj2 = { type: "CONJURE_BUILDER_PREVIEW_MOBILE_SET", enabled };
  obj.dispatch(obj2);
}
export function setBuilderPreviewLandscape(landscape) {
  obj = DispatcherDefault;
  const obj2 = { type: "CONJURE_BUILDER_PREVIEW_LANDSCAPE_SET", landscape };
  obj.dispatch(obj2);
}
export function pauseConjurePreview(projectId1, id) {
  obj = DispatcherDefault;
  const obj2 = { type: "CONJURE_PREVIEW_PAUSED_SET", projectId: projectId1, paused: true };
  obj.dispatch(obj2);
  const obj3 = leaveFrame;
  obj3.leaveFrame(id);
  leaveConjureBuilderPreviewFrames(projectId1);
}
export { leaveConjureBuilderPreviewFrames };
export function resumeConjurePreview(projectId1) {
  if (ConjurePreviewPauseStore.isPaused(projectId1)) {
    const obj2 = { type: "CONJURE_PREVIEW_PAUSED_SET", projectId: projectId1, paused: false };
    obj = DispatcherDefault;
    obj.dispatch(obj2);
  }
}
export function wakeConjurePreview(projectId) {
  obj = conjurePausedPreviewViews;
  if (obj.isConjurePausedPreviewMounted(projectId)) {
    if (ConjurePreviewPauseStore.isPaused(projectId)) {
      const obj3 = { type: "CONJURE_PREVIEW_PAUSED_SET", projectId, paused: false };
      const obj2 = DispatcherDefault;
      obj2.dispatch(obj3);
    }
  }
}
export function loadConjurePreviewDm() {
  return obj(...arguments);
}
