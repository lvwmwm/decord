// Module ID: 20263
// Function ID: 20264
// Name: PlayableGameScreen
// Dependencies: [32, 19, 17, 5579, 17675, 1071, 5580, 21, 5398, 575, 1637, 17589, 20264, 20266, 1510, 20267, 504, 5847, 20268, 8025, 5851, 1114, 10136, 14101, 7189, 12849, 12853, 20269, 20271, 20272, 5431, 2]
// Exports: default

// Module 20263 (PlayableGameScreen)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl5 from "intl" /* 1114 */;
import Link from "Link" /* 1510 */;
import native from "native" /* 5431 */;
import useAlertStore from "useAlertStore" /* 5847 */;
import AlertModal from "AlertModal" /* 5851 */;
import PlayableGameHeader from "PlayableGameHeader" /* 20264 */;
import PlayableFrameBanner from "PlayableFrameBanner" /* 20266 */;
import waitForPlayableOpenTransitionDefault from "waitForPlayableOpenTransition" /* 20267 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import FramesStore from "FramesStore" /* 5579 */;
import PlayableStore from "PlayableStore" /* 17675 */;
import FramesConstants from "FramesConstants" /* 5580 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let c10;
let c9;
let closure_12;
let unpackModuleId;
function PlayableGameScreenBody(navigation) {
  let _undefined;
  let c6;
  let items12;
  let items13;
  let obj10;
  let obj11;
  let str;
  let tmp12;
  let tmp13;
  let tmp15;
  let tmp41Result5;
  let tmp41Result6;
  let tmpResult4;
  navigation = navigation.navigation;
  const route = navigation.route;
  c6 = undefined;
  let ref2;
  let callback;
  let callback1;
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
  const items6 = [closure_7];
  const obj5 = navigation(frameId[16]);
  const stateFromStores2 = obj5.useStateFromStores(items6, () => PlayableStore.isAwaitingEngagement(frameId));
  const obj6 = navigation(frameId[17]);
  const alertStore = obj6.useAlertStore((alerts) => alerts.alerts.length > 0);
  const tmp23 = playableId(rect.useState(false), 2);
  const first2 = tmp23[0];
  let closure_11 = tmp23[1];
  const ref = rect.useRef(false);
  const key = rect.useRef(false);
  ref2 = rect.useRef(false);
  let tmp25 = isFocused && !alertStore && !first2 && null != stateFromStores;
  let tmp27 = tmp25;
  const tmpResult = tmp(tmp2[18]);
  if (tmp25) {
    tmp27 = !tmp12;
  }
  if (tmp27) {
    tmp27 = stateFromStores2;
  }
  const items7 = [frameId];
  const tmpResultResult = tmpResult(frameId, tmp27);
  callback = obj.useCallback(() => {
    if (!ref.current) {
      tmp.current = true;
      const obj = useAlertStore;
      obj.dismissAlert(c13);
      const tmp2 = require;
      const tmp7 = frameId;
      if (null != FramesStore.getFrame(frameId)) {
        const tmp2Result = tmp2(8025);
        tmp2Result.leaveFrame(tmp7);
      }
    }
  }, items7);
  const items8 = [callback];
  callback1 = obj.useCallback(() => {
    closure_11(true);
    callback();
  }, items8);
  const items9 = [frameId, playableId, callback1];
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
  }, items9);
  let tmp33 = null != stateFromStores;
  const usePreventRemove = tmp4(tmp2[14]).usePreventRemove;
  tmp4(tmp2[14]);
  if (tmp33) {
    tmp33 = null != stateFromStores1;
  }
  if (tmp33) {
    tmp33 = !first2;
  }
  const preventRemove = usePreventRemove(tmp33, callback2);
  const items10 = [stateFromStores, stateFromStores1, first2, callback, navigation, route.key];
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
  }, items10);
  const items11 = [callback];
  const effect2 = obj.useEffect(() => callback, items11);
  let tmp39 = null;
  const obj7 = { style: tmp3.container, children: items12 };
  if (isFocused) {
    tmp39 = closure_11(tmp(tmp2[22]), { barStyle: "light-content" });
  }
  items12 = [tmp39, closure_11(tmp(tmp2[23]), { wakeLockKey: "PlayableGame" }), , ];
  const obj8 = { style: tmp3.game, importantForAccessibility: str, accessibilityElementsHidden: tmp12, children: items13 };
  str = "auto";
  if (tmp12) {
    str = "no-hide-descendants";
  }
  let tmp41Result = null;
  if (first2(stateFromStores)) {
    const obj9 = { gesture: tmpResultResult, children: closure_11(first, obj10) };
    obj10 = { style: tmp3.frame, collapsable: false, children: closure_11(tmpResult4, obj11) };
    const GestureDetector = tmp4(tmp2[24]).GestureDetector;
    obj11 = { frameId, level: tmp4(tmp2[26]).FrameStackLevel.AboveAppContent, presentation: memo };
    tmpResult4 = tmp(tmp2[25]);
    tmp41Result = tmp41(GestureDetector, obj9);
  }
  items13 = [tmp41Result, , , ];
  let tmp41Result4 = null;
  if (null != stateFromStores1) {
    const obj12 = { playable: stateFromStores1 };
    tmp41Result4 = tmp41(tmp(tmp2[27]), obj12);
  }
  items13[1] = tmp41Result4;
  const obj13 = { style: tmp3.header, pointerEvents: "box-none", children: tmp41Result5 };
  tmp41Result5 = null;
  if (null != stateFromStores1) {
    const obj14 = {
      playable: stateFromStores1,
      onClose: callback2,
      timerRef: ref,
      onTimerLayout() {
          return _undefined(true);
        }
    };
    tmp41Result5 = tmp41(tmp(tmp2[12]), obj14);
  }
  items13[2] = closure_11(first, obj13);
  const obj15 = { frameId, visible: tmp25, children: tmp41Result6 };
  tmp41Result6 = null;
  const tmpResult5 = tmp(tmp2[28]);
  if (tmp25) {
    const obj16 = { frameId, onHeightChange: tmp7 };
    tmp41Result6 = tmp41(tmp(tmp2[13]), obj16);
  }
  items13[3] = closure_11(tmpResult5, obj15);
  items12[2] = ref(first, obj8);
  const obj17 = { frameId, anchorRef: ref, onPresentationChange: tmp13, ready: tmp25 };
  const tmpResult6 = tmp(tmp2[29]);
  if (tmp25) {
    tmp25 = tmp15;
  }
  if (tmp25) {
    tmp25 = first1;
  }
  items12[3] = closure_11(tmpResult6, obj17);
  return ref(first, obj7);
}
const View = react_native.View;
const ThemeTypes = Constants.ThemeTypes;
({ FrameLayoutModes: c9, isLaunched: c10 } = FramesConstants);
({ jsx: unpackModuleId, jsxs: closure_12 } = Fragment);
let c13 = "playable-leave-game-confirm";
let closure_14 = createStyles.createStyles((paddingTop) => {
  const obj = { container: { flex: 1, paddingTop, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST }, game: { flex: 1, overflow: "hidden", borderTopStartRadius: nativeDefault.radii.xl, borderTopEndRadius: nativeDefault.radii.xl }, header: { position: "absolute", top: 0, left: 0, right: 0, zIndex: 2 }, frame: { flex: 1 } };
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
