// Module ID: 20252
// Function ID: 20253
// Name: FrameView
// Dependencies: [32, 19, 5453, 5481, 21, 7735, 504, 7900, 20253, 7912, 572, 7923, 20254, 14563, 20255, 5735, 1114, 5487, 20256, 14580, 12678, 5482, 14608, 2]
// Exports: default

// Module 20252 (FrameView)
import Fragment from "Fragment" /* 21 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import intl3 from "intl" /* 1114 */;
import FramesConstants from "FramesConstants" /* 5481 */;
import actions_AlertActionCreatorsDefault from "actions/AlertActionCreators" /* 5735 */;
import leaveFrame from "leaveFrame" /* 7923 */;
import FramePoolManagerDefault from "FramePoolManager" /* 12678 */;
import frames_getDefaultOrientationLockState from "frames/getDefaultOrientationLockState" /* 20254 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5453 */;
import size from "module_2" /* 2 */;

let _slicedToArray = _slicedToArray_mod;
const FrameLayoutModes = FramesConstants.FrameLayoutModes;
const jsx = Fragment.jsx;
let result = size.fileFinishedImporting("modules/frames/native/FrameView.tsx");

export default function FrameView(frame) {
  let allowPopupsResult;
  let c3;
  let fn;
  let isLandscape;
  let isResetting;
  let obj4;
  let tmp17;
  let tmp8;
  let tmp9;
  frame = frame.frame;
  const iframeId = frame.iframeId;
  const presentation = frame.presentation;
  _slicedToArray = undefined;
  const layoutMode = presentation.layoutMode;
  let portraitSafeAreasConfig = presentation.portraitSafeAreasConfig;
  let tmp = frame;
  const tmp2 = layoutMode;
  const onActivityCrash = frame.onActivityCrash;
  const landscapeSafeAreasConfig = presentation.landscapeSafeAreasConfig;
  let obj = frame(layoutMode[5]);
  const data = obj.useApplication(frame.applicationId).data;
  const orientationLock = frame.data.orientationLock;
  const items = [ConjureProjectStore];
  const tmpResult = tmp(tmp2[6]);
  let stateFromStores = tmpResult.useStateFromStores(items, () => ConjureProjectStore.isConjureProjectApplication(frame.applicationId));
  if (!stateFromStores) {
    let conjureProjectId;
    if (data != null) {
      conjureProjectId = data.conjureProjectId;
    }
    stateFromStores = null != conjureProjectId;
  }
  const tmpResult5 = tmp(tmp2[7]);
  const result = tmpResult5.isConjurePreviewSurface(frame.surface);
  _slicedToArray = result;
  const tmp6 = result && true === frame.data.launch.waitForPreviewContent;
  [tmp8, tmp9] = react.useState(true);
  _slicedToArray(react.useState(true), 2);
  const items1 = [frame.data.proxyTicket];
  const tmpResult6 = tmp(tmp2[8]);
  const memoOne = tmpResult6.useMemoOne(() => {
    const obj = frame(layoutMode[9]);
    return obj.getLaunchTraceGrant();
  }, items1);
  const items2 = [layoutMode, , ];
  ({ applicationId: arr3[1], id: arr3[2] } = frame);
  const layoutEffect = react.useLayoutEffect(() => {
    const obj = DispatcherDefault;
    const obj2 = { type: "FRAME_UPDATE_LAYOUT_MODE", layoutMode, applicationId: frame.applicationId, frameId: frame.id };
    obj.dispatch(obj2);
  }, items2);
  const items3 = [frame.id];
  const items4 = [frame.id];
  const callback = react.useCallback(() => {
    const obj = leaveFrame;
    obj.leaveFrame(frame.id);
  }, items3);
  const callback1 = react.useCallback((arg0, arg1) => {
    const obj = frames_getDefaultOrientationLockState;
    return obj.setOrientationLockState(frame.id, arg0, arg1);
  }, items4);
  const tmpResult7 = tmp(tmp2[13]);
  const baseActivityView = tmpResult7.useBaseActivityView({ orientationLockState: orientationLock, showLoadingIndicator: tmp8, setShowLoadingStateForLockingOrientation: tmp9, application: data, setOrientationLockState: callback1 });
  ({ isResetting, isLandscape } = baseActivityView);
  const BaseActivityView = tmp(tmp2[13]).BaseActivityView;
  let obj3 = {
    onActivityCrash,
    applicationId: frame.applicationId,
    iframeId,
    onDisallowedNavigation() {
      let intl;
      let intl2;
      const obj = leaveFrame;
      obj.leaveFrame(frame.id);
      const obj2 = { body: intl.string(intl3.t.tYBBWz), confirmText: intl2.string(intl3.t.BddRzS) };
      const show = actions_AlertActionCreatorsDefault.show;
      actions_AlertActionCreatorsDefault;
      intl = intl3.intl;
      intl2 = intl3.intl;
      show(obj2);
    },
    onInvalidUrl() {
      const obj = leaveFrame;
      return obj.leaveFrame(frame.id);
    },
    activityUrl: frame.data.url,
    contextSource: obj4,
    queryParams: tmp17(frame, tmp(tmp2[19]).ActivityPlatform.MOBILE, undefined, memoOne),
    waitForPreviewContent: tmp6,
    onPageLoaded() {
      const tmp = c3;
      if (tmp) {
        const obj = FramePoolManagerDefault;
        obj.setWebViewLoaded(frame.id, iframeId);
      }
      const obj2 = DispatcherDefault;
      const obj3 = { type: "FRAME_PAGE_LOADED", frameId: frame.id, iframeId };
      obj2.dispatch(obj3);
    },
    onLoadError: callback,
    onLoadEnd: fn,
    allowPopups: allowPopupsResult,
    referrerPolicy: "origin",
    isPipOrGridMode: layoutMode === FrameLayoutModes.PIP,
    safeAreasConfig: portraitSafeAreasConfig,
    ignoreSilentHardwareSwitch: !stateFromStores
  };
  obj4 = { type: tmp(tmp2[17]).EmbeddedContextSourceType.FRAME, frameId: frame.id };
  iframeId(tmp2[14]);
  fn = undefined;
  tmp17 = iframeId(tmp2[18]);
  if (!tmp6) {
    fn = () => {
      const obj = FramePoolManagerDefault;
      return obj.setWebViewLoaded(frame.id, iframeId);
    };
  }
  allowPopupsResult = frame.surface.type !== tmp(tmp2[21]).EmbeddedSurfaceType.DEMO;
  if (allowPopupsResult) {
    const tmpResult8 = tmp(tmp2[22]);
    allowPopupsResult = tmpResult8.allowPopups(data);
  }
  if (isLandscape) {
    portraitSafeAreasConfig = landscapeSafeAreasConfig;
  }
  return <BaseActivityView showLoadingIndicator={tmp8} isResetting={isResetting}>{null}</BaseActivityView>;
};
