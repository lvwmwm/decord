// Module ID: 19850
// Function ID: 19851
// Name: PlayableFrameBanner
// Dependencies: [5, 32, 19, 17199, 1071, 21, 3, 575, 5242, 1634, 504, 9869, 5982, 1108, 572, 9858, 9871, 6113, 9746, 6109, 17112, 17111, 2]
// Exports: default

// Module 19850 (PlayableFrameBanner)
import LoggerDefault from "Logger" /* 3 */;
import Fragment from "Fragment" /* 21 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import ComponentDispatchUtils from "ComponentDispatchUtils" /* 1108 */;
import QuestTypes from "QuestTypes" /* 6109 */;
import PlayableTypes from "PlayableTypes" /* 9858 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import PlayableStore from "PlayableStore" /* 17199 */;
import createStyles from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let ref2;

let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
const ComponentActions = Constants.ComponentActions;
const jsx = Fragment.jsx;
let tmp2 = new LoggerDefault("PlayableFrameBanner");
let closure_9 = tmp2;
const PX_32 = nativeDefault.space.PX_32;
let closure_11 = createStyles.createStyles((arg0) => {
  const obj = { banner: { bottom: Math.max(arg0, PX_32), paddingBottom: nativeDefault.space.PX_0, paddingHorizontal: nativeDefault.space.PX_24 } };
  ({ bottom: Math.max(arg0, PX_32), paddingBottom: nativeDefault.space.PX_0, paddingHorizontal: nativeDefault.space.PX_24 });
  return obj;
});
const result = size.fileFinishedImporting("modules/quests/native/PlayableFrameBanner.tsx");

export default function PlayableFrameBanner(frameId) {
  let c4;
  let closure_5;
  let tmp5Result;
  let tmp9;
  frameId = frameId.frameId;
  const onHeightChange = frameId.onHeightChange;
  let stateFromStores;
  _slicedToArray = undefined;
  react = undefined;
  let closure_6;
  let isInAppBrowserOpen;
  let callback1;
  let obj = react;
  const items = [onHeightChange];
  const tmp3 = stateFromStores;
  const callback = react.useCallback((nativeEvent) => onHeightChange(nativeEvent.nativeEvent.layout.height), items);
  const tmp4 = closure_11(onHeightChange(stateFromStores[9])().bottom);
  let obj2 = frameId(stateFromStores[10]);
  const items1 = [closure_6];
  const items2 = [frameId];
  stateFromStores = obj2.useStateFromStores(items1, () => PlayableStore.getPlayableForFrame(frameId), items2);
  let obj3 = frameId(stateFromStores[11]);
  const getQuestImpressionId = obj3.useGetQuestImpressionId();
  [tmp9, c4] = _slicedToArray(react.useState(false), 2);
  const tmp8 = _slicedToArray(react.useState(false), 2);
  react = react.useRef(0);
  closure_6 = react.useRef(false);
  let obj4 = frameId(stateFromStores[12]);
  const tmp2 = onHeightChange;
  const tmp5 = frameId;
  if (!isInAppBrowserOpen) {
    isInAppBrowserOpen = obj4.useIsInAppBrowserOpen();
  }
  const effect = obj.useEffect(() => {
    let ref;
    function handleStoreSheetFinished() {
      ref.current = ref.current + 1;
      closure_1_4(false);
    }
    let ComponentDispatch = frameId(stateFromStores[13]).ComponentDispatch;
    const subscription = ComponentDispatch.subscribe(isInAppBrowserOpen.QUEST_APP_STORE_OVERLAY_FINISHED, handleStoreSheetFinished);
    return () => {
      const ComponentDispatch = ComponentDispatchUtils.ComponentDispatch;
      ComponentDispatch.unsubscribe(ComponentActions.QUEST_APP_STORE_OVERLAY_FINISHED, handleStoreSheetFinished);
    };
  }, []);
  const items3 = [frameId, isInAppBrowserOpen];
  const effect1 = obj.useEffect(() => {
    if (isInAppBrowserOpen) {
      let obj = { type: "PLAYABLE_TIMER_PAUSE", frameId, reason: PlayableTypes.PlayableTimerPauseReason.EXTERNAL_LINK };
      const dispatch = DispatcherDefault.dispatch;
      DispatcherDefault;
      dispatch(obj);
      return () => {
        const obj = onHeightChange(stateFromStores[14]);
        const obj2 = { type: "PLAYABLE_TIMER_RESUME", frameId, reason: frameId(stateFromStores[15]).PlayableTimerPauseReason.EXTERNAL_LINK };
        obj.dispatch(obj2);
      };
    }
  }, items3);
  const useCallback = obj.useCallback;
  let closure_0 = getQuestImpressionId(function*(arg0, value) {
    let closure_3;
    let v0;
    closure_0 = arg0;
    if (ref2 === 2) {
      ref2 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        let current;
        let closure_1;
        let closure_2;
        let openAdGameLinkDirectly;
        ref2 = 2;
        if (0 === ref) {
          if (arg0 === 1) {
            ref2 = 3;
            throw value;
          } else if (arg0 === 2) {
            ref2 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            current = undefined;
            closure_1 = undefined;
            closure_2 = undefined;
            if (null != closure_2) {
              if (!ref2.current) {
                ref2.current = true;
                current = ref.current;
                c4 = 2;
                openAdGameLinkDirectly = closure_0(stateFromStores[16]).openAdGameLinkDirectly;
                const obj4 = { adContentId: closure_2.id, adCreativeType: closure_0(stateFromStores[17]).AdCreativeType.PLAYABLE, cta: closure_2.cta };
                const tmp33 = closure_0(stateFromStores[16]);
                const obj5 = { content: tmp42, ctaContent: closure_0(stateFromStores[18]).QuestContentCTA.OPEN_GAME_LINK, impressionId: tmp35(), sourceQuestContent: closure_0(stateFromStores[19]).QuestContent.QUEST_BAR_MOBILE };
                ref = 3;
                ref2 = 1;
                const obj6 = { value: openAdGameLinkDirectly(obj4, obj5), done: false };
                return obj6;
              }
            }
          }
        } else if (1 === ref) {
          c4 = 0;
          ref2.current = false;
          throw tmp35;
        } else {
          if (2 === ref) {
            c4 = 1;
            openAdGameLinkDirectly = logger;
            logger.error("Failed to open playable game link", tmp35);
          } else if (arg0 === 1) {
            ref2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            ref2.current = false;
            ref2 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            closure_1 = value;
            closure_2 = ref.current !== current;
            const tmp10 = false === closure_1 || closure_2;
            if (!tmp10) {
              c4(true);
            }
            c4 = 1;
          }
          c4 = 0;
          ref2.current = false;
        }
        ref2 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp35) {
        if (0 === c4) {
          ref2 = 3;
          throw tmp35;
        } else if (1 === tmp37) {
          ref = 1;
        } else {
          ref = 2;
        }
      }
    }
  });
  const items4 = [stateFromStores, getQuestImpressionId];
  callback1 = useCallback(function() {
    return closure_0(...arguments);
  }, items4);
  const items5 = [callback1];
  [][0] = callback1;
  const callback2 = obj.useCallback(() => {
    callback1(QuestTypes.QuestContent.PLAYABLE_SHEET_MOBILE);
  }, items5);
  let tmp15 = null;
  if (null != stateFromStores) {
    let obj5 = { style: tmp4.banner, onLayout: callback, ctaInfo: tmp5Result.getAdvertiserCtaInfo(stateFromStores), onContainerPress: callback2, onButtonPress: tmp14 };
    const tmp2Result = tmp2(tmp3[20]);
    tmp5Result = tmp5(tmp3[21]);
    tmp15 = callback1(tmp2Result, obj5);
  }
  return tmp15;
};
export const PLAYABLE_BANNER_MIN_BOTTOM_OFFSET = PX_32;
