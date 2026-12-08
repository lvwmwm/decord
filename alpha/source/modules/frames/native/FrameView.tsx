// Module ID: 19845
// Function ID: 19846
// Name: FrameView
// Dependencies: [32, 19, 5373, 7780, 5385, 21, 7614, 504, 19846, 572, 7789, 19847, 14235, 19848, 5619, 1113, 5391, 19849, 14252, 16375, 14280, 2]
// Exports: default

// Module 19845 (FrameView)
import Fragment from "Fragment" /* 21 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import intl3 from "intl" /* 1113 */;
import FramesConstants from "FramesConstants" /* 5385 */;
import actions_AlertActionCreatorsDefault from "actions/AlertActionCreators" /* 5619 */;
import leaveFrame from "leaveFrame" /* 7789 */;
import FramePoolManagerDefault from "FramePoolManager" /* 16375 */;
import frames_getDefaultOrientationLockState from "frames/getDefaultOrientationLockState" /* 19847 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5373 */;
import FrameTraceGrantStore from "FrameTraceGrantStore" /* 7780 */;
import size from "module_2" /* 2 */;

const FrameLayoutModes = FramesConstants.FrameLayoutModes;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/frames/native/FrameView.tsx");

export default function FrameView(frame) {
  let grant;
  let isLandscape;
  let isResetting;
  let obj4;
  let tmp15;
  let tmp6;
  let tmp7;
  let tmpResult6;
  frame = frame.frame;
  const iframeId = frame.iframeId;
  const presentation = frame.presentation;
  const layoutMode = presentation.layoutMode;
  let portraitSafeAreasConfig = presentation.portraitSafeAreasConfig;
  const tmp2 = layoutMode;
  const onActivityCrash = frame.onActivityCrash;
  const landscapeSafeAreasConfig = presentation.landscapeSafeAreasConfig;
  let obj = frame(layoutMode[6]);
  const data = obj.useApplication(frame.applicationId).data;
  const orientationLock = frame.data.orientationLock;
  const items = [ConjureProjectStore];
  const tmpResult = frame(tmp2[7]);
  let stateFromStores = tmpResult.useStateFromStores(items, () => ConjureProjectStore.isConjureProjectApplication(frame.applicationId));
  if (!stateFromStores) {
    let conjureProjectId;
    if (data != null) {
      conjureProjectId = data.conjureProjectId;
    }
    stateFromStores = null != conjureProjectId;
  }
  [tmp6, tmp7] = react.useState(true);
  _slicedToArray(react.useState(true), 2);
  const items1 = [frame.data.proxyTicket];
  const tmpResult4 = frame(tmp2[8]);
  const memoOne = tmpResult4.useMemoOne(() => grant.getGrant(), items1);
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
  const tmpResult5 = frame(tmp2[12]);
  const baseActivityView = tmpResult5.useBaseActivityView({ orientationLockState: orientationLock, showLoadingIndicator: tmp6, setShowLoadingStateForLockingOrientation: tmp7, application: data, setOrientationLockState: callback1 });
  ({ isResetting, isLandscape } = baseActivityView);
  const BaseActivityView = tmp(tmp2[12]).BaseActivityView;
  ({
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
    queryParams: tmp15(frame, frame(tmp2[18]).ActivityPlatform.MOBILE, undefined, memoOne),
    onPageLoaded() {
      const obj = DispatcherDefault;
      const obj2 = { type: "FRAME_PAGE_LOADED", frameId: frame.id, iframeId };
      return obj.dispatch(obj2);
    },
    onLoadError: callback,
    onLoadEnd() {
      const obj = FramePoolManagerDefault;
      return obj.setWebViewLoaded(frame.id, iframeId);
    },
    allowPopups: tmpResult6.allowPopups(data),
    referrerPolicy: "origin",
    isPipOrGridMode: layoutMode === FrameLayoutModes.PIP,
    safeAreasConfig: portraitSafeAreasConfig,
    ignoreSilentHardwareSwitch: !stateFromStores
  });
  obj4 = { type: frame(tmp2[16]).EmbeddedContextSourceType.FRAME, frameId: frame.id };
  iframeId(tmp2[13]);
  tmp15 = iframeId(tmp2[17]);
  tmpResult6 = frame(tmp2[20]);
  if (isLandscape) {
    portraitSafeAreasConfig = landscapeSafeAreasConfig;
  }
  return <BaseActivityView showLoadingIndicator={tmp6} isResetting={isResetting}>{null}</BaseActivityView>;
};
