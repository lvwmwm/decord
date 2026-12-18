// Module ID: 20161
// Function ID: 20162
// Name: PlayableGameScreen
// Dependencies: [32, 19, 17, 5508, 17481, 1071, 5509, 21, 5327, 575, 1636, 17395, 20162, 20164, 1509, 20165, 504, 5777, 7951, 5781, 1114, 10045, 13860, 12592, 12596, 20166, 20168, 20169, 5360, 2]
// Exports: default

// Module 20161 (PlayableGameScreen)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl5 from "intl" /* 1114 */;
import Link from "Link" /* 1509 */;
import native from "native" /* 5360 */;
import useAlertStore from "useAlertStore" /* 5777 */;
import AlertModal from "AlertModal" /* 5781 */;
import PlayableGameHeader from "PlayableGameHeader" /* 20162 */;
import PlayableFrameBanner from "PlayableFrameBanner" /* 20164 */;
import waitForPlayableOpenTransitionDefault from "waitForPlayableOpenTransition" /* 20165 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import FramesStore from "FramesStore" /* 5508 */;
import PlayableStore from "PlayableStore" /* 17481 */;
import FramesConstants from "FramesConstants" /* 5509 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5327 */;
import size from "module_2" /* 2 */;

let c10;
let c9;
let closure_12;
let unpackModuleId;
function PlayableGameScreenBody(navigation) {
  let _undefined;
  let c6;
  let items11;
  let items12;
  let str;
  let tmp12;
  let tmp13;
  let tmp15;
  let tmp37Result5;
  let tmp37Result6;
  navigation = navigation.navigation;
  const route = navigation.route;
  c6 = undefined;
  let ref2;
  const params = route.params;
  const frameId = params.frameId;
  const playableId = params.playableId;
  let tmp = route;
  let tmp2 = frameId;
  let rect = route(frameId[10])();
  const tmp3 = ref2(rect.top);
  let obj = rect;
  let tmp4 = navigation;
  const tmp5 = playableId(rect.useState(navigation(frameId[11]).ADVERTISER_CTA_BANNER_MIN_HEIGHT), 2);
  const first = tmp5[0];
  const items = [rect.bottom, first];
  let tmp7 = tmp5[1];
  const memo = rect.useMemo(() => {
    const obj = { layoutMode: stateFromStores1.FOCUSED, portraitSafeAreasConfig: rect };
    rect = { top: { disable: false, override: PlayableGameHeader.PLAYABLE_HEADER_HEIGHT }, bottom: { disable: false, override: Math.max(rect.bottom, PlayableFrameBanner.PLAYABLE_BANNER_MIN_BOTTOM_OFFSET) + first } };
    ({ disable: false, override: PlayableGameHeader.PLAYABLE_HEADER_HEIGHT });
    ({ disable: false, override: Math.max(rect.bottom, PlayableFrameBanner.PLAYABLE_BANNER_MIN_BOTTOM_OFFSET) + first });
    return obj;
  }, items);
  const obj2 = navigation(frameId[14]);
  const isFocused = obj2.useIsFocused();
  rect.useRef(null);
  [tmp12, tmp13] = playableId(rect.useState(false), 2);
  const tmp11 = playableId(rect.useState(false), 2);
  [tmp15, c6] = playableId(rect.useState(false), 2);
  const tmp14 = playableId(rect.useState(false), 2);
  const tmp16 = playableId(rect.useState(false), 2);
  let closure_7 = tmp16[1];
  const items1 = [navigation];
  const first1 = tmp16[0];
  const effect = rect.useEffect(() => waitForPlayableOpenTransitionDefault(navigation, closure_7), items1);
  const obj3 = navigation(frameId[16]);
  const items2 = [c6];
  const items3 = [frameId];
  const stateFromStores = obj3.useStateFromStores(items2, () => FramesStore.getFrame(frameId), items3);
  const items4 = [closure_7];
  const items5 = [frameId];
  const obj4 = navigation(frameId[16]);
  const stateFromStores1 = obj4.useStateFromStores(items4, () => PlayableStore.getLaunchedPlayableForFrame(frameId), items5);
  const obj5 = navigation(frameId[17]);
  const alertStore = obj5.useAlertStore((alerts) => alerts.alerts.length > 0);
  const tmp22 = playableId(rect.useState(false), 2);
  const first2 = tmp22[0];
  let closure_11 = tmp22[1];
  const ref = rect.useRef(false);
  const key = rect.useRef(false);
  ref2 = rect.useRef(false);
  let tmp24 = isFocused && !alertStore && !first2 && null != stateFromStores;
  const items6 = [frameId];
  const callback = obj.useCallback(() => {
    if (!ref.current) {
      tmp.current = true;
      const obj = useAlertStore;
      obj.dismissAlert(c13);
      const tmp2 = require;
      const tmp7 = frameId;
      if (null != FramesStore.getFrame(frameId)) {
        const tmp2Result = tmp2(7951);
        tmp2Result.leaveFrame(tmp7);
      }
    }
  }, items6);
  const items7 = [callback];
  const callback1 = obj.useCallback(() => {
    closure_11(true);
    callback();
  }, items7);
  const items8 = [frameId, playableId, callback1];
  const callback2 = obj.useCallback(() => {
    let intl;
    let intl2;
    let intl3;
    let intl4;
    const current = ref.current || key.current || null == FramesStore.getFrame(frameId);
    if (!current) {
      if (PlayableStore.isPlayableCompleted(playableId)) {
        key.current = true;
        const obj = {
          key,
          title: intl.string(intl5.t.sfp1IW),
          content: intl2.string(intl5.t.N9rsFG),
          confirmText: intl3.string(intl5.t["Hi1/aQ"]),
          cancelText: intl4.string(intl5.t.DvApnG),
          onConfirm: callback1,
          onCloseCallback() {
                key.current = false;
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
  }, items8);
  let tmp29 = null != stateFromStores;
  const usePreventRemove = tmp4(tmp2[14]).usePreventRemove;
  tmp4(tmp2[14]);
  if (tmp29) {
    tmp29 = null != stateFromStores1;
  }
  if (tmp29) {
    tmp29 = !first2;
  }
  const preventRemove = usePreventRemove(tmp29, callback2);
  const items9 = [stateFromStores, stateFromStores1, first2, callback, navigation, route.key];
  const effect1 = obj.useEffect(() => {
    let current = ref2.current;
    const tmp = ref2;
    if (!current) {
      current = null != stateFromStores && null != stateFromStores1 && !first2;
      const tmp4 = null != stateFromStores && null != stateFromStores1 && !first2;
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
  }, items9);
  const items10 = [callback];
  const effect2 = obj.useEffect(() => callback, items10);
  let tmp35 = null;
  const obj6 = { style: tmp3.container, children: items11 };
  if (isFocused) {
    tmp35 = closure_11(tmp(tmp2[21]), { barStyle: "light-content" });
  }
  items11 = [tmp35, closure_11(tmp(tmp2[22]), { wakeLockKey: "PlayableGame" }), , ];
  const obj7 = { style: tmp3.game, importantForAccessibility: str, accessibilityElementsHidden: tmp12, children: items12 };
  str = "auto";
  if (tmp12) {
    str = "no-hide-descendants";
  }
  let tmp37Result = null;
  if (first2(stateFromStores)) {
    const obj8 = { frameId, level: tmp4(tmp2[24]).FrameStackLevel.AboveAppContent, presentation: memo };
    const tmpResult = tmp(tmp2[23]);
    tmp37Result = tmp37(tmpResult, obj8);
  }
  items12 = [tmp37Result, , , ];
  let tmp37Result4 = null;
  if (null != stateFromStores1) {
    const obj9 = { playable: stateFromStores1 };
    tmp37Result4 = tmp37(tmp(tmp2[25]), obj9);
  }
  items12[1] = tmp37Result4;
  const obj10 = { style: tmp3.header, pointerEvents: "box-none", children: tmp37Result5 };
  tmp37Result5 = null;
  if (null != stateFromStores1) {
    const obj11 = {
      playable: stateFromStores1,
      onClose: callback2,
      timerRef: ref,
      onTimerLayout() {
          return _undefined(true);
        }
    };
    tmp37Result5 = tmp37(tmp(tmp2[12]), obj11);
  }
  items12[2] = closure_11(first, obj10);
  const obj12 = { frameId, visible: tmp24, children: tmp37Result6 };
  tmp37Result6 = null;
  const tmpResult3 = tmp(tmp2[26]);
  if (tmp24) {
    const obj13 = { frameId, onHeightChange: tmp7 };
    tmp37Result6 = tmp37(tmp(tmp2[13]), obj13);
  }
  items12[3] = closure_11(tmpResult3, obj12);
  items11[2] = ref(first, obj7);
  const obj14 = { frameId, anchorRef: ref, onPresentationChange: tmp13, ready: tmp24 };
  const tmpResult4 = tmp(tmp2[27]);
  if (tmp24) {
    tmp24 = tmp15;
  }
  if (tmp24) {
    tmp24 = first1;
  }
  items11[3] = closure_11(tmpResult4, obj14);
  return ref(first, obj6);
}
const View = react_native.View;
const ThemeTypes = Constants.ThemeTypes;
({ FrameLayoutModes: c9, isLaunched: c10 } = FramesConstants);
({ jsx: unpackModuleId, jsxs: closure_12 } = Fragment);
let c13 = "playable-leave-game-confirm";
let closure_14 = createStyles.createStyles((paddingTop) => {
  const obj = { container: { flex: 1, paddingTop, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST }, game: { flex: 1, overflow: "hidden", borderTopStartRadius: nativeDefault.radii.xl, borderTopEndRadius: nativeDefault.radii.xl }, header: { position: "absolute", top: 0, left: 0, right: 0, zIndex: 2 } };
  ({ flex: 1, paddingTop, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST });
  ({ flex: 1, overflow: "hidden", borderTopStartRadius: nativeDefault.radii.xl, borderTopEndRadius: nativeDefault.radii.xl });
  return obj;
});
const result = size.fileFinishedImporting("modules/quests/native/PlayableGameScreen.tsx");

export default function PlayableGameScreen(arg0) {
  let obj2;
  const obj = { theme: ThemeTypes.DARK, children: unpackModuleId(PlayableGameScreenBody, obj2) };
  obj2 = {};
  const ThemeContextProvider = native.ThemeContextProvider;
  const merged = Object.assign(arg0);
  return unpackModuleId(ThemeContextProvider, obj);
};
