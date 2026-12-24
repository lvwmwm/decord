// Module ID: 20270
// Function ID: 20271
// Name: PlayableCoachmark
// Dependencies: [32, 19, 17, 2127, 17674, 1071, 5245, 21, 5398, 575, 572, 10061, 7056, 1114, 4947, 20271, 11984, 504, 1091, 12851, 9916, 5234, 7826, 2]
// Exports: default

// Module 20270 (PlayableCoachmark)
import DispatcherDefault from "Dispatcher" /* 572 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import ConstantsIOS from "ConstantsIOS" /* 1091 */;
import intl4 from "intl" /* 1114 */;
import _modDef4947 from "module_4947" /* 4947 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5245 */;
import PlayableTypes from "PlayableTypes" /* 10061 */;
import FramePoolManagerDefault from "FramePoolManager" /* 12851 */;
import _modDef20271 from "module_20271" /* 20271 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AppStateStore from "AppStateStore" /* 2127 */;
import PlayableStore from "PlayableStore" /* 17674 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let StyleSheet;
let closure_12;
let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
let unpackModuleId;
function SelectedCoachmark(frameId) {
  frameId = frameId.frameId;
  const onDismiss = frameId.onDismiss;
  let onPresentationChange = frameId.onPresentationChange;
  const anchorRef = frameId.anchorRef;
  if (onPresentationChange === undefined) {
    onPresentationChange = NOOP;
  }
  const items = [frameId, onPresentationChange];
  const effect = react.useEffect(() => {
    onPresentationChange(true);
    let obj = DispatcherDefault;
    let obj2 = { type: "PLAYABLE_TIMER_PAUSE", frameId, reason: PlayableTypes.PlayableTimerPauseReason.COACHMARK };
    obj.dispatch(obj2);
    return () => {
      closure_1_2(false);
      const obj = onDismiss(onPresentationChange[10]);
      const obj2 = { type: "PLAYABLE_TIMER_RESUME", frameId, reason: frameId(onPresentationChange[11]).PlayableTimerPauseReason.COACHMARK };
      obj.dispatch(obj2);
    };
  }, items);
  let obj = frameId(onPresentationChange[12]);
  const items1 = [onDismiss];
  obj.useNavigatorBackPressHandler(react.useCallback(() => {
    onDismiss();
    return true;
  }, items1));
  const items2 = [onDismiss];
  const memo = react.useMemo(() => {
    let intl;
    let intl2;
    let intl3;
    let obj2;
    const obj = { visible: true, position: "bottom", title: intl.string(_modDef4947.YMCuYt), description: intl2.string(_modDef4947["Ss+LJZ"]), buttonLabel: intl3.string(_modDef4947.sf26RQ), buttonVariant: "primary", onButtonPress: onDismiss, onDismiss, graphic: obj2 };
    intl = intl4.intl;
    intl2 = intl4.intl;
    intl3 = intl4.intl;
    obj2 = { type: "image", src: { uri: _modDef20271 }, aspectRatio: "16/9" };
    ({ uri: _modDef20271 });
    return obj;
  }, items2);
  let obj2 = frameId(onPresentationChange[16]);
  const coachmark = obj2.useCoachmark(anchorRef, memo);
  return null;
}
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
({ Pressable: hasOwnProperty, StyleSheet, View: metroRequire } = react_native);
const NOOP = Constants.NOOP;
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
({ jsx: unpackModuleId, jsxs: closure_12 } = Fragment);
let createStyles = createStyles_mod;
let obj = { overlay: obj2, scrim: obj3 };
obj2 = {};
createStyles = createStyles.createStyles;
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj3 = { backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM };
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
let closure_13 = createStyles(obj);
const result = size.fileFinishedImporting("modules/quests/native/PlayableCoachmark.tsx");

export default function PlayableCoachmark(frameId) {
  let LayerScope;
  let _undefined;
  let c3;
  let c4;
  let items5;
  let obj4;
  let onPresentationChange;
  let ready;
  let tmp11;
  let tmp8;
  let tmp9;
  frameId = frameId.frameId;
  const anchorRef = frameId.anchorRef;
  let stateFromStores;
  _slicedToArray = undefined;
  react = undefined;
  let ref;
  let closure_6;
  let tmp = frameId;
  let tmp2 = stateFromStores;
  ({ ready, onPresentationChange } = frameId);
  let obj = frameId(stateFromStores[17]);
  let items = [PlayableStore, AppStateStore];
  const items1 = [frameId];
  stateFromStores = obj.useStateFromStores(items, () => {
    const playableForFrame = PlayableStore.getPlayableForFrame(frameId);
    let tmp2 = null != playableForFrame;
    if (tmp2) {
      const timerState = obj.getTimerState(playableForFrame.id);
      let rewardReached;
      if (timerState != null) {
        rewardReached = timerState.rewardReached;
      }
      tmp2 = !rewardReached;
    }
    if (tmp2) {
      tmp2 = !obj.isPlayableCompleted(playableForFrame.id);
    }
    if (tmp2) {
      const state = AppStateStore.getState();
      tmp2 = state === ConstantsIOS.AppStates.ACTIVE;
    }
    return tmp2;
  }, items1);
  const syncExternalStore = react.useSyncExternalStore(anchorRef(stateFromStores[19]).subscribe, () => {
    const obj = FramePoolManagerDefault;
    const frameEntry = obj.getFrameEntry(frameId);
    let isWebViewLoadedResult = null != frameEntry;
    const tmp3 = frameId;
    if (isWebViewLoadedResult) {
      const tmpResult = FramePoolManagerDefault;
      isWebViewLoadedResult = tmpResult.isWebViewLoaded(tmp3, frameEntry);
    }
    return isWebViewLoadedResult;
  });
  const tmp5 = closure_13();
  if (stateFromStores) {
    stateFromStores = syncExternalStore;
  }
  if (stateFromStores) {
    stateFromStores = ready;
  }
  [tmp8, tmp9] = _slicedToArray(obj2.useState(false), 2);
  const tmp6 = _slicedToArray;
  const tmp7 = _slicedToArray(obj2.useState(false), 2);
  _slicedToArray = tmp9;
  [tmp11, c4] = react.useState(false);
  _slicedToArray(react.useState(false), 2);
  ref = obj2.useRef(false);
  const tmp12 = !stateFromStores && tmp8;
  if (tmp12) {
    tmp9(false);
  }
  const items2 = [stateFromStores, frameId, anchorRef];
  const effect = obj2.useEffect(() => {
    let current;
    let c0 = true;
    current = current.current;
    const tmp = stateFromStores;
    if (tmp) {
      if (null != current) {
        try {
          current.measureInWindow((arg0, arg1, arg2, arg3) => {
            let everyResult = c0 && anchorRef.current === current;
            if (everyResult) {
              const items = [arg0, arg1, arg2, arg3];
              const _Number = Number;
              everyResult = items.every(Number.isFinite);
            }
            if (everyResult) {
              everyResult = arg2 > 0;
            }
            if (everyResult) {
              everyResult = arg3 > 0;
            }
            if (everyResult) {
              c3(true);
            }
          });
        } catch (err) {
        }
      }
    }
    return () => {
      c0 = false;
    };
  }, items2);
  let tmpResult = tmp(tmp2[20]);
  if (stateFromStores) {
    if (tmp8) {
      let items3;
      if (!tmp11) {
        items3 = [tmp(tmp2[21]).DismissibleContent.PLAYABLE_INTRO_COACHMARK];
      }
      const tmp6Result = tmp6(tmp16(items3), 2);
      closure_6 = tmp19;
      const items4 = [tmp6Result[1]];
      const first = tmp6Result[0];
      const callback = obj2.useCallback(() => {
        if (!ref.current) {
          tmp.current = true;
          closure_6(ContentDismissActionType.USER_DISMISS);
          _undefined(true);
        }
      }, items4);
      let tmp21 = null;
      if (stateFromStores) {
        tmp21 = null;
        if (!tmp11) {
          tmp21 = null;
          if (first === tmp(tmp2[21]).DismissibleContent.PLAYABLE_INTRO_COACHMARK) {
            const obj3 = { style: tmp5.overlay, accessibilityViewIsModal: true, onAccessibilityEscape: callback, children: closure_12(LayerScope, obj4) };
            obj4 = { children: items5 };
            const obj5 = { style: tmp5.scrim, onPress: callback, accessible: false };
            LayerScope = tmp(tmp2[22]).LayerScope;
            items5 = [closure_11(ref, obj5), ];
            const obj6 = { frameId, anchorRef, onDismiss: callback, onPresentationChange };
            items5[1] = closure_11(SelectedCoachmark, obj6);
            tmp21 = closure_11(closure_6, obj3);
          }
        }
      }
      return tmp21;
    }
  }
  items3 = [];
};
