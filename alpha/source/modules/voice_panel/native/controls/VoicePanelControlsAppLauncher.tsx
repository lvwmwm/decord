// Module ID: 20483
// Function ID: 20484
// Name: VoicePanelControlsAppLauncher
// Dependencies: [19, 5151, 11952, 1071, 21, 5299, 9182, 11953, 8995, 504, 38, 13560, 1109, 12540, 11043, 1661, 13372, 13561, 1114, 2]

// Module 20483 (VoicePanelControlsAppLauncher)
import _modDef38 from "module_38" /* 38 */;
import Constants from "Constants" /* 1071 */;
import ComponentDispatchUtils from "ComponentDispatchUtils" /* 1109 */;
import useStateFromSharedValueDefault from "useStateFromSharedValue" /* 8995 */;
import VoicePanelStateContextDefault from "VoicePanelStateContext" /* 11953 */;
import AppLauncherNavigatorDefault from "AppLauncherNavigator" /* 13372 */;
import VoicePanelControlsDrawerTitleDefault from "VoicePanelControlsDrawerTitle" /* 13561 */;
import react from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5151 */;
import VoicePanelControlsConstants from "VoicePanelControlsConstants" /* 11952 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5299 */;
import size_mod from "module_2" /* 2 */;

let importDefault;

let CONTROLS_DRAWER_HEADER_SIZE;
let c9;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
({ VoicePanelControlsModes: hasOwnProperty, CONTROLS_DRAWER_HEADER_SIZE } = VoicePanelControlsConstants);
const ComponentActions = Constants.ComponentActions;
({ jsx: metroImportDefault, jsxs: metroImportAll, Fragment: c9 } = Fragment);
let obj = { container: { width: "100%", paddingTop: CONTROLS_DRAWER_HEADER_SIZE } };
let closure_10 = createStyles.createStyles(obj);
let closure_11 = { code: "(function VoicePanelControlsAppLauncherTsx1(){let[gestureSpecs]=this.__closure;return gestureSpecs.get().active;})" };
let closure_12 = { code: "(function VoicePanelControlsAppLauncherTsx2(){let[gestureSpecs]=this.__closure;return gestureSpecs.get().isDrawer;})" };
let closure_13 = { code: "(function VoicePanelControlsAppLauncherTsx3(){let[isGestureActive,isGestureDrawerMode,workletWindowDimensionsHeight,workletSafeAreaTop]=this.__closure;const height=isGestureActive.get()||!isGestureDrawerMode.get()?workletWindowDimensionsHeight-workletSafeAreaTop:'100%';return{height:height};})" };
const memoResult = react.memo(function VoicePanelControlsAppLauncher(gestureSpecs) {
  let View;
  let c1;
  let intl;
  let items8;
  let items9;
  let obj9;
  let safeArea;
  let tmp16;
  let tmp17;
  let tmp19;
  let tmp20;
  let tmp22;
  let tmp23;
  let tmp24;
  let tmp25;
  let tmp26;
  let windowDimensions;
  gestureSpecs = gestureSpecs.gestureSpecs;
  let setControlsMode;
  importDefault = undefined;
  const tmp = closure_10();
  let obj = setControlsMode(9182);
  const gradientTop = obj.useGradientTop();
  const context = react.useContext(VoicePanelStateContextDefault);
  setControlsMode = context.setControlsMode;
  ({ channelId: c1, safeArea, windowDimensions } = context);
  size = useStateFromSharedValueDefault(windowDimensions);
  const rect = useStateFromSharedValueDefault(safeArea);
  const items = [ChannelStore];
  const obj2 = setControlsMode(504);
  const stateFromStores = obj2.useStateFromStores(items, () => ChannelStore.getChannel(c1));
  _modDef38(null != stateFromStores, "channel should not be null");
  const items1 = [setControlsMode];
  const obj3 = setControlsMode(13560);
  const controlsDrawerOpenWidth = obj3.getControlsDrawerOpenWidth(size.width, rect.left, rect.right);
  const callback = react.useCallback(() => {
    const ComponentDispatch = ComponentDispatchUtils.ComponentDispatch;
    ComponentDispatch.dispatch(ComponentActions.SELECT_ACTIVITY);
    const obj = { mode: hasOwnProperty.HIDDEN };
    setControlsMode(obj);
  }, items1);
  const obj4 = setControlsMode(12540);
  const appLauncherChatInputRefDummy = obj4.useAppLauncherChatInputRefDummy({ noop: true });
  const VOICE = setControlsMode(11043).AppLauncherEntrypoint.VOICE;
  const ref = react.useRef(setControlsMode(12540).AppLauncherKeyboardCloseReason.DISMISSED);
  const ref1 = react.useRef(undefined);
  const obj5 = setControlsMode(1661);
  const sharedValue = obj5.useSharedValue(0);
  const obj6 = setControlsMode(1661);
  const sharedValue1 = obj6.useSharedValue(0);
  const items2 = [closure_11, gestureSpecs];
  let c0;
  [tmp16, tmp17] = items2;
  const obj7 = setControlsMode(1661);
  class VoicePanelControlsAppLauncherTsx1 {
    constructor() {
      return _undefined.get().active;
    }
  }
  const items3 = [tmp17];
  VoicePanelControlsAppLauncherTsx1.__closure = items3;
  VoicePanelControlsAppLauncherTsx1.__workletHash = 16735872110268;
  VoicePanelControlsAppLauncherTsx1.__initData = tmp16;
  const derivedValue = obj7.useDerivedValue(VoicePanelControlsAppLauncherTsx1);
  const items4 = [closure_12, gestureSpecs];
  c0 = undefined;
  [tmp19, tmp20] = items4;
  const tmp2Result = setControlsMode(1661);
  class VoicePanelControlsAppLauncherTsx2 {
    constructor() {
      return _undefined.get().isDrawer;
    }
  }
  const items5 = [tmp20];
  VoicePanelControlsAppLauncherTsx2.__closure = items5;
  VoicePanelControlsAppLauncherTsx2.__workletHash = 13454461717534;
  VoicePanelControlsAppLauncherTsx2.__initData = tmp19;
  const derivedValue1 = tmp2Result.useDerivedValue(VoicePanelControlsAppLauncherTsx2);
  let height = size.height;
  const top = rect.top;
  const items6 = [closure_13, derivedValue, derivedValue1, height, top];
  c0 = undefined;
  importDefault = undefined;
  let c2;
  let c3;
  [tmp22, tmp23, tmp24, tmp25, tmp26] = items6;
  const tmp2Result2 = setControlsMode(1661);
  class VoicePanelControlsAppLauncherTsx3 {
    constructor() {
      let height;
      if (_undefined.get()) {
        height = c2 - c3;
      } else {
        height = "100%";
      }
      return { height };
    }
  }
  const items7 = [tmp23, tmp24, tmp25, tmp26];
  VoicePanelControlsAppLauncherTsx3.__closure = items7;
  VoicePanelControlsAppLauncherTsx3.__workletHash = 17378684745492;
  VoicePanelControlsAppLauncherTsx3.__initData = tmp22;
  const obj8 = { children: closure_8(View, obj9) };
  const animatedStyle = tmp2Result2.useAnimatedStyle(VoicePanelControlsAppLauncherTsx3);
  obj9 = { style: items8, children: items9 };
  items8 = [tmp.container, gradientTop, animatedStyle];
  View = tmp5(1661).View;
  items9 = [, ];
  const obj10 = { bottomSheetIndex: sharedValue1, bottomSheetPosition: sharedValue, bottomSheetExpandReasonRef: ref1, context: { type: "channel", channel: stateFromStores }, chatInputRef: appLauncherChatInputRefDummy, entrypoint: VOICE, keyboardCloseReasonRef: ref, onActivityItemSelected: callback, width: controlsDrawerOpenWidth };
  items9[0] = closure_7(AppLauncherNavigatorDefault, obj10);
  const obj11 = { title: intl.string(setControlsMode(1114).t.shUONg), disablePill: true };
  const tmp5Result = VoicePanelControlsDrawerTitleDefault;
  intl = tmp2(1114).intl;
  items9[1] = closure_7(tmp5Result, obj11);
  return closure_7(closure_9, obj8);
});
let size = size_mod;
const result = size.fileFinishedImporting("modules/voice_panel/native/controls/VoicePanelControlsAppLauncher.tsx");

export default memoResult;
