// Module ID: 7964
// Function ID: 7965
// Name: ConjurePreviewActionCreators
// Dependencies: [5, 5165, 5489, 7965, 1071, 7966, 5490, 572, 7921, 7900, 15288, 1288, 2]
// Exports: loadConjurePreviewDm, pauseConjurePreview, reloadConjureAppFrames, reloadConjureProjectFrames, resumeConjurePreview, selectConjureGameCapture, setBuilderPreviewApplicationId, setBuilderPreviewLandscape, setBuilderPreviewMobile, wakeConjurePreview

// Module 7964 (ConjurePreviewActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import HTTPUtils from "HTTPUtils" /* 1288 */;
import ChannelRecord from "ChannelRecord" /* 5165 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5490 */;
import conjurePreviewSurface from "conjurePreviewSurface" /* 7900 */;
import leaveFrame from "leaveFrame" /* 7921 */;
import ConjurePlatformUtilsDefault from "ConjurePlatformUtils" /* 7966 */;
import conjurePausedPreviewViews from "conjurePausedPreviewViews" /* 15288 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5489 */;
import ConjurePreviewPauseStore from "ConjurePreviewPauseStore" /* 7965 */;
import size from "module_2" /* 2 */;

function leaveConjureBuilderPreviewFrames(projectId) {
  const project = ConjureProjectStore.getProject(projectId);
  let prop;
  if (project != null) {
    prop = project.preview_application_id;
  }
  if (null != prop) {
    obj = conjurePreviewSurface;
    const conjureBuilderPreviewFrames = obj.getConjureBuilderPreviewFrames(prop);
    for (const item10017 of conjureBuilderPreviewFrames) {
      let obj2 = leaveFrame;
      let leaveFrameResult = obj2.leaveFrame(item10017.id);
      continue;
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

export function reloadConjureAppFrames(applicationId, arg1) {
  obj = ConjurePlatformUtilsDefault;
  obj.reloadAppFrames(applicationId, arg1);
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
      const tmp2Result = tmp2(7966);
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
export function pauseConjurePreview(projectId, id) {
  obj = DispatcherDefault;
  const obj2 = { type: "CONJURE_PREVIEW_PAUSED_SET", projectId, paused: true };
  obj.dispatch(obj2);
  const obj3 = leaveFrame;
  obj3.leaveFrame(id);
  leaveConjureBuilderPreviewFrames(projectId);
}
export { leaveConjureBuilderPreviewFrames };
export function resumeConjurePreview(projectId) {
  if (ConjurePreviewPauseStore.isPaused(projectId)) {
    const obj2 = { type: "CONJURE_PREVIEW_PAUSED_SET", projectId, paused: false };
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
