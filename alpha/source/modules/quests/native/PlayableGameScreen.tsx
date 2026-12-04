// Module ID: 19886
// Function ID: 19887
// Name: PlayableGameScreen
// Dependencies: [32, 19, 17, 5413, 16979, 1071, 19887, 5414, 21, 5218, 575, 1633, 1506, 19888, 504, 5658, 7813, 5662, 1113, 9892, 13473, 19243, 16235, 19889, 19892, 19893, 19894, 19895, 5279, 2]
// Exports: default

// Module 19886 (PlayableGameScreen)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl5 from "intl" /* 1113 */;
import Link from "Link" /* 1506 */;
import native from "native" /* 5279 */;
import useAlertStore from "useAlertStore" /* 5658 */;
import AlertModal from "AlertModal" /* 5662 */;
import ActivityPanelNativeConstants from "ActivityPanelNativeConstants" /* 19887 */;
import waitForPlayableOpenTransitionDefault from "waitForPlayableOpenTransition" /* 19888 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import FramesStore from "FramesStore" /* 5413 */;
import PlayableStore from "PlayableStore" /* 16979 */;
import FramesConstants from "FramesConstants" /* 5414 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5218 */;
import size from "module_2" /* 2 */;

let FrameLayoutModes;
let c10;
let c9;
let unpackModuleId;
function PlayableGameScreenBody(navigation) {
  let _undefined;
  let c4;
  let items10;
  let items11;
  let str;
  let tmp11;
  let tmp33Result5;
  let tmp33Result6;
  let tmp8;
  let tmp9;
  navigation = navigation.navigation;
  const route = navigation.route;
  react = undefined;
  let stateFromStores;
  let stateFromStores1;
  let callback1;
  const params = route.params;
  const frameId = params.frameId;
  const playableId = params.playableId;
  let tmp = route;
  let tmp2 = frameId;
  const tmp3 = callback1(route(frameId[11])().top);
  let tmp4 = navigation;
  let obj = navigation(frameId[12]);
  const isFocused = obj.useIsFocused();
  react.useRef(null);
  let tmp7 = playableId(react.useState(false), 2);
  [tmp8, tmp9] = tmp7;
  [tmp11, c4] = playableId(react.useState(false), 2);
  const tmp10 = playableId(react.useState(false), 2);
  const tmp12 = playableId(react.useState(false), 2);
  let closure_5 = tmp12[1];
  const items = [navigation];
  const first = tmp12[0];
  const effect = react.useEffect(() => waitForPlayableOpenTransitionDefault(navigation, closure_5), items);
  const items1 = [stateFromStores];
  const items2 = [frameId];
  const obj3 = navigation(frameId[14]);
  stateFromStores = obj3.useStateFromStores(items1, () => FramesStore.getFrame(frameId), items2);
  const items3 = [stateFromStores1];
  const items4 = [frameId];
  const obj4 = navigation(frameId[14]);
  stateFromStores1 = obj4.useStateFromStores(items3, () => PlayableStore.getLaunchedPlayableForFrame(frameId), items4);
  const obj5 = navigation(frameId[15]);
  const alertStore = obj5.useAlertStore((alerts) => alerts.alerts.length > 0);
  const tmp18 = playableId(react.useState(false), 2);
  const first1 = tmp18[0];
  let closure_9 = tmp18[1];
  const ref = react.useRef(false);
  const ref2 = react.useRef(false);
  const key = react.useRef(false);
  let tmp20 = isFocused && !alertStore && !first1 && null != stateFromStores;
  const items5 = [frameId];
  const presentation = obj2.useCallback(() => {
    if (!ref.current) {
      tmp.current = true;
      const obj = useAlertStore;
      obj.dismissAlert(c12);
      const tmp2 = require;
      const tmp7 = frameId;
      if (null != FramesStore.getFrame(frameId)) {
        const tmp2Result = tmp2(7813);
        tmp2Result.leaveFrame(tmp7);
      }
    }
  }, items5);
  const items6 = [presentation];
  callback1 = obj2.useCallback(() => {
    closure_9(true);
    callback();
  }, items6);
  const items7 = [frameId, playableId, callback1];
  const callback2 = obj2.useCallback(() => {
    let intl;
    let intl2;
    let intl3;
    let intl4;
    const current = ref.current || ref2.current || null == FramesStore.getFrame(frameId);
    if (!current) {
      if (PlayableStore.isPlayableCompleted(playableId)) {
        ref2.current = true;
        const obj = {
          key,
          title: intl.string(intl5.t.sfp1IW),
          content: intl2.string(intl5.t.N9rsFG),
          confirmText: intl3.string(intl5.t["Hi1/aQ"]),
          cancelText: intl4.string(intl5.t.DvApnG),
          onConfirm: callback1,
          onCloseCallback() {
                ref2.current = false;
              }
        };
        const showConfirmModal = AlertModal.showConfirmModal;
        AlertModal;
        intl = intl5.intl;
        intl2 = intl5.intl;
        intl3 = intl5.intl;
        intl4 = intl5.intl;
        showConfirmModal(obj);
      } else {
        callback1();
      }
    }
  }, items7);
  let tmp25 = null != stateFromStores;
  const usePreventRemove = tmp4(tmp2[12]).usePreventRemove;
  tmp4(tmp2[12]);
  if (tmp25) {
    tmp25 = null != stateFromStores1;
  }
  if (tmp25) {
    tmp25 = !first1;
  }
  const preventRemove = usePreventRemove(tmp25, callback2);
  const items8 = [stateFromStores, stateFromStores1, first1, presentation, navigation, route.key];
  const effect1 = obj2.useEffect(() => {
    let current = key.current;
    const tmp = key;
    if (!current) {
      current = null != stateFromStores && null != stateFromStores1 && !first1;
      const tmp4 = null != stateFromStores && null != stateFromStores1 && !first1;
    }
    if (!current) {
      tmp.current = true;
      callback();
      const dispatch = navigation.dispatch;
      const obj = { source: route.key };
      const CommonActions = Link.CommonActions;
      const merged = Object.assign(CommonActions.goBack());
      dispatch(obj);
    }
  }, items8);
  const items9 = [presentation];
  const effect2 = obj2.useEffect(() => callback, items9);
  let tmp31 = null;
  const obj6 = { style: tmp3.container, children: items10 };
  if (isFocused) {
    tmp31 = ref(tmp(tmp2[19]), { barStyle: "light-content" });
  }
  items10 = [tmp31, ref(tmp(tmp2[20]), { wakeLockKey: "PlayableGame" }), , ];
  const obj7 = { style: tmp3.game, importantForAccessibility: str, accessibilityElementsHidden: tmp8, children: items11 };
  str = "auto";
  if (tmp8) {
    str = "no-hide-descendants";
  }
  let tmp33Result = null;
  if (closure_9(stateFromStores)) {
    const obj8 = { frameId, level: tmp4(tmp2[22]).FrameStackLevel.AboveAppContent, presentation };
    const tmpResult = tmp(tmp2[21]);
    tmp33Result = tmp33(tmpResult, obj8);
  }
  items11 = [tmp33Result, , , ];
  let tmp33Result4 = null;
  if (null != stateFromStores1) {
    const obj9 = { playable: stateFromStores1 };
    tmp33Result4 = tmp33(tmp(tmp2[23]), obj9);
  }
  items11[1] = tmp33Result4;
  const obj10 = { style: tmp3.header, pointerEvents: "box-none", children: tmp33Result5 };
  tmp33Result5 = null;
  if (null != stateFromStores1) {
    const obj11 = {
      playable: stateFromStores1,
      onClose: callback2,
      timerRef: ref,
      onTimerLayout() {
          return _undefined(true);
        }
    };
    tmp33Result5 = tmp33(tmp(tmp2[24]), obj11);
  }
  items11[2] = ref(closure_5, obj10);
  const obj12 = { frameId, visible: tmp20, children: tmp33Result6 };
  tmp33Result6 = null;
  const tmpResult3 = tmp(tmp2[25]);
  if (tmp20) {
    const obj13 = { frameId };
    tmp33Result6 = tmp33(tmp(tmp2[26]), obj13);
  }
  items11[3] = ref(tmpResult3, obj12);
  items10[2] = ref2(closure_5, obj7);
  const obj14 = { frameId, anchorRef: ref, onPresentationChange: tmp9, ready: tmp20 };
  const tmpResult4 = tmp(tmp2[27]);
  if (tmp20) {
    tmp20 = tmp11;
  }
  if (tmp20) {
    tmp20 = first;
  }
  items10[3] = ref(tmpResult4, obj14);
  return ref2(closure_5, obj6);
}
let react = react_mod;
const View = react_native.View;
const ThemeTypes = Constants.ThemeTypes;
const DEFAULT_PORTRAIT_SAFE_AREAS_CONFIG = ActivityPanelNativeConstants.DEFAULT_PORTRAIT_SAFE_AREAS_CONFIG;
({ isLaunched: c9, FrameLayoutModes } = FramesConstants);
({ jsx: c10, jsxs: unpackModuleId } = Fragment);
let c12 = "playable-leave-game-confirm";
let closure_13 = { layoutMode: FrameLayoutModes.FOCUSED, portraitSafeAreasConfig: DEFAULT_PORTRAIT_SAFE_AREAS_CONFIG };
let closure_14 = createStyles.createStyles((paddingTop) => {
  const obj = { container: { flex: 1, paddingTop, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST }, game: { flex: 1, overflow: "hidden", borderTopStartRadius: nativeDefault.radii.xl, borderTopEndRadius: nativeDefault.radii.xl }, header: { position: "absolute", top: 0, left: 0, right: 0, zIndex: 2 } };
  ({ flex: 1, paddingTop, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST });
  ({ flex: 1, overflow: "hidden", borderTopStartRadius: nativeDefault.radii.xl, borderTopEndRadius: nativeDefault.radii.xl });
  return obj;
});
const result = size.fileFinishedImporting("modules/quests/native/PlayableGameScreen.tsx");

export default function PlayableGameScreen(arg0) {
  let obj2;
  const obj = { theme: ThemeTypes.DARK, children: authStore(PlayableGameScreenBody, obj2) };
  obj2 = {};
  const ThemeContextProvider = native.ThemeContextProvider;
  const merged = Object.assign(arg0);
  return authStore(ThemeContextProvider, obj);
};
