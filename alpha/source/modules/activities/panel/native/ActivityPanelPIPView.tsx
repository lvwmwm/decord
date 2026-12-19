// Module ID: 20286
// Function ID: 20287
// Name: ActivityPanelPIPView
// Dependencies: [19, 17, 5300, 14615, 5151, 5150, 5483, 20129, 1071, 11955, 11035, 21, 1189, 5299, 575, 1636, 504, 1502, 20282, 11958, 5332, 1661, 20287, 1714, 5853, 5838, 20288, 20289, 1114, 7091, 5221, 20284, 14563, 2]
// Exports: useBaseActivityPanelPIPView

// Module 20286 (ActivityPanelPIPView)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1114 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1636 */;
import Constants2 from "Constants" /* 11035 */;
import MorphablePanelConstants from "MorphablePanelConstants" /* 11955 */;
import updateSharedValueIfChangedDefault from "updateSharedValueIfChanged" /* 11958 */;
import ActivityPanelNativeConstants from "ActivityPanelNativeConstants" /* 20129 */;
import ActivityPanelStateContextDefault from "ActivityPanelStateContext" /* 20284 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5300 */;
import SafeAreaDisabledStore from "SafeAreaDisabledStore" /* 14615 */;
import ChannelStore from "ChannelStore" /* 5151 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5150 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5483 */;
import native from "native" /* 1189 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size_mod from "module_2" /* 2 */;

let dependencyMap;

let c10;
let closure_12;
let map1;
let obj2;
let obj3;
let unpackModuleId;
const f122829 = () => {
  let num;
  const _Math = Math;
  if (right != null) {
    num = right.right;
  }
  if (num == null) {
    num = 0;
  }
  const obj = { right: { disable: false, override: max(closure_2_13, num) } };
  ({ disable: false, override: max(closure_2_13, num) });
  return obj;
};
class BaseActivityPanelPIPView {
  constructor(arg0) {
    let children;
    let context;
    let hasActivity;
    let pipAvoidanceSpecs;
    let pipOrientationLockState;
    let pipState;
    let tmp13;
    let tmp14;
    let tmp15;
    let tmp16;
    let tmp17;
    let tmp18;
    let tmp19;
    let tmp20;
    let tmp21;
    let tmp22;
    let tmp23;
    let tmp24;
    let tmp25;
    let tmp26;
    let tmp27;
    let tmp28;
    let tmp29;
    let tmp30;
    let tmp31;
    let tmp32;
    let tmp33;
    let tmp34;
    let tmp35;
    let tmp38;
    let tmp39;
    let tmp40;
    let tmp41;
    let transitionCleanUp;
    let transitionState;
    let useReducedMotion;
    let width;
    let wrapperDimensions;
    ({ transitionState, hasActivity, context } = arg0);
    let wrapperOffset;
    let setMode;
    let width2;
    let height2;
    ({ children, transitionCleanUp, pipOrientationLockState } = arg0);
    let tmp = closure_20();
    let tmp2 = wrapperOffset;
    let tmp3 = width2;
    let obj = wrapperOffset(width2[16]);
    let items = [AccessibilityStore];
    const stateFromStores = obj.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
    let tmp6 = setMode(width2[17])();
    const obj2 = height2;
    const tmp7 = setMode(width2[15])();
    const context1 = height2.useContext(context);
    wrapperOffset = context1.wrapperOffset;
    setMode = context1.setMode;
    ({ pipState, pipAvoidanceSpecs, wrapperDimensions } = context1);
    let obj3 = wrapperOffset(width2[18]);
    const lockedWebView = obj3.useLockedWebView({ transitionState, hasActivity, context });
    const renderWebView = lockedWebView.renderWebView;
    let items1 = [wrapperOffset];
    const shown = lockedWebView.shown;
    const effect = height2.useEffect(() => {
      updateSharedValueIfChangedDefault(wrapperOffset, { gestureActive: false });
    }, items1);
    size = ACTIVITY_PIP_SIZE;
    ({ height, width } = ACTIVITY_PIP_SIZE);
    const tmp11 = SafeAreaDisabledStore((shouldDisableSafeAreas) => shouldDisableSafeAreas.shouldDisableSafeAreas());
    const YEETED = wrapperOffset(width2[20]).TransitionStates.YEETED;
    const tmp12 = wrapperOffset(width2[21]);
    let items2 = [closure_22, pipState, , , , , , , , , , , , , , , , , , , , , ];
    const useAnimatedStyle = tmp12.useAnimatedStyle;
    items2[2] = wrapperOffset(width2[22]).getClampedPIPPosition;
    items2[3] = width;
    items2[4] = height;
    items2[5] = tmp6;
    items2[6] = tmp7;
    items2[7] = pipAvoidanceSpecs;
    items2[8] = wrapperOffset;
    items2[9] = tmp11;
    items2[10] = shown;
    items2[11] = stateFromStores;
    items2[12] = PIP_WINDOW_OFFSET;
    items2[13] = closure_21;
    items2[14] = transitionState;
    items2[15] = YEETED;
    items2[16] = wrapperOffset(width2[23]).scheduleOnRN;
    items2[17] = transitionCleanUp;
    items2[18] = wrapperOffset(width2[24]).withTiming;
    items2[19] = closure_19;
    items2[20] = wrapperOffset(width2[25]).withSpring;
    items2[21] = closure_11;
    items2[22] = closure_12;
    let c0;
    let c1;
    let c2;
    let c3;
    let c4;
    let c5;
    let c6;
    let c7;
    let c8;
    let c9;
    let c10;
    let c11;
    let c12;
    let c13;
    let c14;
    let c15;
    let c16;
    let c17;
    let c18;
    let c19;
    let c20;
    let c21;
    [tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33, tmp34, tmp35] = items2;
    class ActivityPanelPIPViewTsx2 {
      constructor() {
        let items2;
        let tmp12;
        let tmp13;
        let tmp14;
        let tmp15;
        let tmp16;
        let value;
        const point = _undefined.get();
        const x = point.x;
        size = { pipX: x, pipY: point.y, width, height, windowDimensions, safeArea, bottomAvoidanceRegion: _undefined2.get().bottom, topAvoidanceRegion: _undefined2.get().top, positionOffset: value, disableHorizontalSafeAreas };
        value = undefined;
        const tmp = c1;
        const tmp2 = width;
        const tmp3 = windowDimensions;
        if (_undefined3.get().gestureActive) {
          value = obj2.get();
        }
        const point2 = tmp(size);
        let x2 = point2.x;
        const y = point2.y;
        const obj3 = _undefined4;
        const tmp6 = _undefined4.get() || c10;
        if (!tmp6) {
          if (x < 0.5) {
            let sum;
            if (x >= 0) {
              const _Math2 = Math;
              sum = -tmp2 + Math.max(tmp4.right, c11);
            }
            x2 = sum;
          }
          const _Math = Math;
          sum = tmp3.width + Math.max(tmp4.right, c11);
        }
        const items = [c12, c13, c14, c15, c16];
        [tmp12, tmp13, tmp14, tmp15, tmp16] = items;
        function transitionComplete() {
          let flag = arg0;
          if (arg0 === undefined) {
            flag = false;
          }
          if (flag) {
            flag = closure_1_0 === closure_1_1;
          }
          if (flag) {
            closure_1_2(closure_1_3);
          }
        }
        const items1 = [tmp13, tmp14, tmp15, tmp16];
        transitionComplete.__closure = items1;
        transitionComplete.__workletHash = 14647858265868;
        transitionComplete.__initData = tmp12;
        let num3 = 1;
        if (c10) {
          let num4 = 0;
          const tmp18 = c17;
          if (obj3.get()) {
            num4 = 1;
          }
          num3 = tmp18(num4, c18, "animate-always", transitionComplete);
        }
        const obj = { opacity: num3, transform: items2 };
        items2 = [{ translateY: _undefined(y, _undefined3.get().gestureActive ? c20 : c21, "animate-always") }, ];
        ({ translateY: _undefined(y, _undefined3.get().gestureActive ? c20 : c21, "animate-always") });
        let tmp24;
        const tmp23 = _undefined3.get().gestureActive ? c20 : c21;
        if (!c10) {
          tmp24 = transitionComplete;
        }
        items2[1] = { translateX: _undefined(x2, tmp23, "animate-always", tmp24) };
        ({ translateX: _undefined(x2, tmp23, "animate-always", tmp24) });
        return obj;
      }
    }
    const items3 = [tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33, tmp34, tmp35];
    ActivityPanelPIPViewTsx2.__closure = items3;
    ActivityPanelPIPViewTsx2.__workletHash = 15764555021654;
    ActivityPanelPIPViewTsx2.__initData = tmp13;
    const animatedStyle = useAnimatedStyle(ActivityPanelPIPViewTsx2);
    const obj4 = { pipWidth: size.width, pipHeight: size.height, pipOrientationLockState, isLandscape: wrapperDimensions.isLandscape };
    const size2 = tmp5(tmp3[26])(obj4);
    width2 = size2.width;
    height2 = size2.height;
    const items4 = [width2, height2];
    const PANEL = constants.PANEL;
    const items5 = [closure_23, , , ];
    const memo = obj2.useMemo(() => {
      size = { width: width2, height: height2, pointerEvents: "none" };
      return size;
    }, items4);
    const useCallback = obj2.useCallback;
    items5[1] = tmp2(tmp3[23]).scheduleOnRN;
    items5[2] = setMode;
    items5[3] = PANEL;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    [tmp38, tmp39, tmp40, tmp41] = items5;
    class ActivityPanelPIPViewTsx3 {
      constructor() {
        _undefined(c1, c2);
      }
    }
    const items6 = [tmp39, tmp40, tmp41];
    ActivityPanelPIPViewTsx3.__closure = items6;
    ActivityPanelPIPViewTsx3.__workletHash = 3126448992930;
    ActivityPanelPIPViewTsx3.__initData = tmp38;
    const items7 = [setMode, PANEL];
    const callback = useCallback(ActivityPanelPIPViewTsx3, items7);
    const obj5 = { panGestureEnabled: true, onTapGestureStart: callback, mode: tmp2(tmp3[27]).MorphablePanelModes.PIP, pipState, wrapperOffset, disableHorizontalSafeAreas: false };
    const items8 = [setMode];
    const tmp5Result = setMode(tmp3[27]);
    const tmp5ResultResult = tmp5Result(obj5);
    const memo1 = obj2.useMemo(() => {
      let intl;
      let items;
      const obj = {
        accessible: true,
        accessibilityLabel: intl.string(intl2.t["3ejJer"]),
        accessibilityRole: "button",
        accessibilityActions: items,
        onAccessibilityAction() {
          setMode(constants.PANEL);
        }
      };
      intl = intl2.intl;
      items = [{ name: "activate" }];
      return obj;
    }, items8);
    const ThemeContextProvider = tmp2(tmp3[20]).ThemeContextProvider;
    const items9 = [tmp.wrapper, animatedStyle];
    const View = tmp5(tmp3[21]).View;
    const merged = Object.assign(memo1);
    let tmp49 = !renderWebView;
    const obj8 = { gesture: tmp5ResultResult, children: null };
    const GestureDetector = tmp2(tmp3[29]).GestureDetector;
    if (renderWebView) {
      tmp49 = !hasActivity;
    }
    let tmp46Result = !tmp49;
    if (tmp46Result) {
      const obj10 = { style: memo, children };
      tmp46Result = tmp46(tmp48, obj10);
    }
    return <ThemeContextProvider theme={ThemeTypes.DARK}>{null}</ThemeContextProvider>;
  }
}
const View2 = react_native.View;
const ACTIVITY_PIP_SIZE = ActivityPanelConstants.ACTIVITY_PIP_SIZE;
({ ActivityPanelModes: c10, ACTIVITY_LAYOUT_PHYSICS_GESTURE: unpackModuleId, ACTIVITY_LAYOUT_PHYSICS_DEFAULT: closure_12, LANDSCAPE_IFRAME_HORIZONTAL_MARGIN: map1 } = ActivityPanelConstants);
let closure_14 = ActivityPanelNativeConstants.DEFAULT_PORTRAIT_LETTERBOX_CONFIG;
const ThemeTypes = Constants.ThemeTypes;
const PIP_WINDOW_OFFSET = MorphablePanelConstants.PIP_WINDOW_OFFSET;
const ActivityLayoutMode = Constants2.ActivityLayoutMode;
const jsx = Fragment.jsx;
let closure_19 = { duration: 300 };
const boxShadowStyle = native.generateBoxShadowStyle(native.EXPERIMENTAL_HIGH_ELEVATION_SHADOW_PARAMS);
let createStyles = createStyles_mod;
let obj = { wrapper: obj2, mask: obj3 };
obj2 = { borderRadius: nativeDefault.radii.lg };
createStyles = createStyles.createStyles;
let merged = Object.assign(ACTIVITY_PIP_SIZE);
const merged1 = Object.assign(boxShadowStyle);
obj3 = { flexDirection: "row", alignItems: "center", justifyContent: "center", overflow: "hidden", borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
const merged2 = Object.assign(ACTIVITY_PIP_SIZE);
let closure_20 = createStyles(obj);
let closure_21 = { code: "(function transitionComplete_ActivityPanelPIPViewTsx1(finished=false){let[transitionState,workletTransitionStatesYeeted,scheduleOnRN,transitionCleanUp]=this.__closure;if(finished&&transitionState===workletTransitionStatesYeeted){scheduleOnRN(transitionCleanUp);}})" };
let closure_22 = { code: "(function ActivityPanelPIPViewTsx2(){let[pipState,getClampedPIPPosition,workletActivityPipSizeWidth,workletActivityPipSizeHeight,windowDimensions,safeArea,pipAvoidanceSpecs,wrapperOffset,disableHorizontalSafeAreas,shown,reduceMotion,PIP_WINDOW_OFFSET,_worklet_14647858265868_init_data,transitionState,workletTransitionStatesYeeted,scheduleOnRN,transitionCleanUp,withTiming,REDUCED_MOTION_TIMING,withSpring,ACTIVITY_LAYOUT_PHYSICS_GESTURE,ACTIVITY_LAYOUT_PHYSICS_DEFAULT]=this.__closure;const{x:pipX,y:pipY}=pipState.get();let{x:x,y:y}=getClampedPIPPosition({pipX:pipX,pipY:pipY,width:workletActivityPipSizeWidth,height:workletActivityPipSizeHeight,windowDimensions:windowDimensions,safeArea:safeArea,bottomAvoidanceRegion:pipAvoidanceSpecs.get().bottom,topAvoidanceRegion:pipAvoidanceSpecs.get().top,positionOffset:wrapperOffset.get().gestureActive?wrapperOffset.get():undefined,disableHorizontalSafeAreas:disableHorizontalSafeAreas});if(!shown.get()&&!reduceMotion){if(pipX<0.5&&pipX>=0){x=-(workletActivityPipSizeWidth+Math.max(safeArea.right,PIP_WINDOW_OFFSET));}else{x=windowDimensions.width+Math.max(safeArea.right,PIP_WINDOW_OFFSET);}}const transitionComplete=function transitionComplete_ActivityPanelPIPViewTsx1Factory([_worklet_14647858265868_init_data,transitionState,workletTransitionStatesYeeted,scheduleOnRN,transitionCleanUp]){const transitionComplete=function(finished=false){if(finished&&transitionState===workletTransitionStatesYeeted){scheduleOnRN(transitionCleanUp);}};transitionComplete.__closure=[transitionState,workletTransitionStatesYeeted,scheduleOnRN,transitionCleanUp];transitionComplete.__workletHash=14647858265868;transitionComplete.__initData=_worklet_14647858265868_init_data;return transitionComplete;}([_worklet_14647858265868_init_data,transitionState,workletTransitionStatesYeeted,scheduleOnRN,transitionCleanUp]);return{opacity:reduceMotion?withTiming(shown.get()?1:0,REDUCED_MOTION_TIMING,'animate-always',transitionComplete):1,transform:[{translateY:withSpring(y,wrapperOffset.get().gestureActive?ACTIVITY_LAYOUT_PHYSICS_GESTURE:ACTIVITY_LAYOUT_PHYSICS_DEFAULT,'animate-always')},{translateX:withSpring(x,wrapperOffset.get().gestureActive?ACTIVITY_LAYOUT_PHYSICS_GESTURE:ACTIVITY_LAYOUT_PHYSICS_DEFAULT,'animate-always',!reduceMotion?transitionComplete:undefined)}]};})" };
let closure_23 = { code: "(function ActivityPanelPIPViewTsx3(){let[scheduleOnRN,setMode,workletActivityPanelModesPanel]=this.__closure;scheduleOnRN(setMode,workletActivityPanelModesPanel);})" };
const memoResult = react.memo(function ActivityPanelPIPView(transitionState) {
  let _undefined;
  let activity;
  let c2;
  let portraitSafeAreasConfig;
  transitionState = transitionState.transitionState;
  const transitionCleanUp = transitionState.transitionCleanUp;
  dependencyMap = undefined;
  activity = undefined;
  let stateFromStores;
  let stateFromStores1;
  let memo;
  const tmp = transitionState;
  let obj = transitionState(504);
  const items = [EmbeddedActivitiesStore];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    let obj2;
    const connectedActivityLocation = disableHorizontalSafeAreas.getConnectedActivityLocation();
    const obj = { channelId: obj2.getEmbeddedActivityLocationChannelId(connectedActivityLocation), activity: disableHorizontalSafeAreas.getSelfEmbeddedActivityForLocation(connectedActivityLocation) };
    obj2 = transitionState(c2[30]);
    return obj;
  });
  ({ channelId: c2, activity } = stateFromStoresObject);
  let applicationId;
  const tmp3 = EmbeddedActivitiesStore;
  if (activity != null) {
    applicationId = activity.applicationId;
  }
  const items1 = [tmp3];
  const tmpResult = tmp(504);
  stateFromStores = tmpResult.useStateFromStores(items1, () => {
    let pipOrientationLockStateForApp;
    if (null != applicationId) {
      pipOrientationLockStateForApp = EmbeddedActivitiesStore.getPipOrientationLockStateForApp(tmp);
    }
    return pipOrientationLockStateForApp;
  });
  const items2 = [memo];
  const tmpResult2 = tmp(504);
  stateFromStores1 = tmpResult2.useStateFromStores(items2, () => ChannelStore.getChannel(c2));
  const tmp8 = transitionCleanUp(1636)();
  let closure_0 = tmp8;
  const items3 = [tmp8.right];
  memo = activity.useMemo(f122829, items3);
  const items4 = [activity, stateFromStores1, memo, stateFromStores, transitionCleanUp, transitionState];
  return activity.useMemo(() => <BaseActivityPanelPIPView transitionState={transitionState} transitionCleanUp={transitionCleanUp} pipOrientationLockState={stateFromStores} hasActivity={null != activity} context={ActivityPanelStateContextDefault}>{null}</BaseActivityPanelPIPView>, items4);
});
let size = size_mod;
const result = size.fileFinishedImporting("modules/activities/panel/native/ActivityPanelPIPView.tsx");

export default memoResult;
export function useBaseActivityPanelPIPView() {
  let items;
  const tmp = useSafeAreaInsetsDefault();
  let closure_0 = tmp;
  const obj = { landscapeSafeAreasConfig: react.useMemo(f122829, items) };
  items = [tmp.right];
  return obj;
}
export { BaseActivityPanelPIPView };
