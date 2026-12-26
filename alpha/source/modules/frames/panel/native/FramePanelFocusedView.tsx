// Module ID: 20456
// Function ID: 20457
// Name: FramePanelFocusedView
// Dependencies: [19, 5579, 5580, 5582, 21, 504, 20453, 1503, 1637, 20437, 10109, 20457, 19925, 12849, 12853, 2]

// Module 20456 (FramePanelFocusedView)
import Fragment from "Fragment" /* 21 */;
import FramesActionCreatorsDefault from "FramesActionCreators" /* 10109 */;
import FrameRenderTargetDefault from "FrameRenderTarget" /* 12849 */;
import ConjureFrameUpdateBarDefault from "ConjureFrameUpdateBar" /* 19925 */;
import ActivityPanelFocusedView from "ActivityPanelFocusedView" /* 20437 */;
import FramePanelStateContextDefault from "FramePanelStateContext" /* 20453 */;
import react from "react" /* 19 */;
import FramesStore from "FramesStore" /* 5579 */;
import FramesConstants from "FramesConstants" /* 5580 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5582 */;
import size_mod from "module_2" /* 2 */;

let c9;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let tmp2;
const FrameStackLevel = tmp2(12853);
({ asLaunched: hasOwnProperty, FrameLayoutModes: metroRequire } = FramesConstants);
({ ACTIVITY_PANEL_PORTRAIT_HEADER_HEIGHT: metroImportDefault, ActivityPanelModes: metroImportAll, LANDSCAPE_IFRAME_HORIZONTAL_MARGIN: c9 } = ActivityPanelConstants);
const jsx = Fragment.jsx;
const memoResult = react.memo(function FramePanelFocusedView(transitionState) {
  transitionState = transitionState.transitionState;
  const transitionCleanUp = transitionState.transitionCleanUp;
  let stateFromStores;
  let wrapperDimensions;
  let width;
  let obj = transitionState(stateFromStores[5]);
  const items = [width];
  stateFromStores = obj.useStateFromStores(items, () => {
    const tmp = height(width.getMainFrame());
    let id;
    if (tmp != null) {
      id = tmp.id;
    }
    return id;
  });
  wrapperDimensions = wrapperDimensions.useContext(transitionCleanUp(stateFromStores[6])).wrapperDimensions;
  size = transitionCleanUp(stateFromStores[7])();
  width = size.width;
  const height = size.height;
  const top = transitionCleanUp(stateFromStores[8])().top;
  const items1 = [wrapperDimensions, width, height, top];
  const memo = wrapperDimensions.useMemo(() => {
    size = wrapperDimensions;
    if (wrapperDimensions.isWindowLandscape) {
      const _Math2 = Math;
      const obj2 = { right: Math.max(0, React4 - (width - size.width) / 2) };
      return obj2;
    } else {
      const _Math = Math;
      const obj = { top: Math.max(0, metroImportDefault - (height - top - size.height) / 2) };
      return obj;
    }
  }, items1);
  let obj2 = transitionState(stateFromStores[9]);
  const obj3 = { context: transitionCleanUp(stateFromStores[6]) };
  const baseActivityPanelFocusedView = obj2.useBaseActivityPanelFocusedView(obj3);
  const portraitSafeAreasConfig = baseActivityPanelFocusedView.portraitSafeAreasConfig;
  const landscapeSafeAreasConfig = baseActivityPanelFocusedView.landscapeSafeAreasConfig;
  const items2 = [stateFromStores];
  const updateActivityPanelModeToPIP = wrapperDimensions.useCallback(() => {
    if (null != stateFromStores) {
      const obj = FramesActionCreatorsDefault;
      obj.updateFramePanelMode(tmp, metroImportAll.PIP);
    }
  }, items2);
  const items3 = [stateFromStores, memo, landscapeSafeAreasConfig, portraitSafeAreasConfig, transitionCleanUp, transitionState, updateActivityPanelModeToPIP];
  return wrapperDimensions.useMemo(() => {
    let obj4;
    let tmpResult = null;
    const BaseActivityPanelFocusedView = ActivityPanelFocusedView.BaseActivityPanelFocusedView;
    if (null != stateFromStores) {
      const obj2 = { frameId: stateFromStores, barStyle: memo, children: null };
      ({ frameId: stateFromStores, level: FrameStackLevel.FrameStackLevel.AboveAppContent, presentation: obj4 });
      const tmp6Result = ConjureFrameUpdateBarDefault;
      FrameRenderTargetDefault;
      obj4 = { layoutMode: metroRequire.FOCUSED, portraitSafeAreasConfig, landscapeSafeAreasConfig };
      tmpResult = tmp(tmp6Result, obj2);
    }
    return <BaseActivityPanelFocusedView transitionState={transitionState} transitionCleanUp={transitionCleanUp} updateActivityPanelModeToPIP={updateActivityPanelModeToPIP} hasActivity={null != stateFromStores} context={FramePanelStateContextDefault} header={null}>{tmpResult}</BaseActivityPanelFocusedView>;
  }, items3);
});
let size = size_mod;
const result = size.fileFinishedImporting("modules/frames/panel/native/FramePanelFocusedView.tsx");

export default memoResult;
