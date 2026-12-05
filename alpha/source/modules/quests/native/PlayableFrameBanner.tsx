// Module ID: 19663
// Function ID: 19664
// Name: PlayableFrameBanner
// Dependencies: [5, 32, 19, 17059, 1071, 21, 3, 575, 5186, 1633, 504, 9800, 5927, 1108, 572, 9789, 9802, 6058, 9676, 6054, 16945, 16944, 2]
// Exports: default

// Module 19663 (PlayableFrameBanner)
import LoggerDefault from "Logger" /* 3 */;
import Fragment from "Fragment" /* 21 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import ComponentDispatchUtils from "ComponentDispatchUtils" /* 1108 */;
import QuestTypes from "QuestTypes" /* 6054 */;
import PlayableTypes from "PlayableTypes" /* 9789 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import PlayableStore from "PlayableStore" /* 17059 */;
import createStyles from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

let c6, ref2;

let _asyncToGenerator = _asyncToGenerator_mod;
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
const ComponentActions = Constants.ComponentActions;
const jsx = Fragment.jsx;
const tmp2 = new LoggerDefault("PlayableFrameBanner");
let closure_9 = tmp2;
const PX_32 = nativeDefault.space.PX_32;
let closure_11 = createStyles.createStyles((arg0) => {
  const obj = { banner: { bottom: Math.max(arg0, PX_32), paddingBottom: nativeDefault.space.PX_0, paddingHorizontal: nativeDefault.space.PX_24 } };
  ({ bottom: Math.max(arg0, PX_32), paddingBottom: nativeDefault.space.PX_0, paddingHorizontal: nativeDefault.space.PX_24 });
  return obj;
});
const result = size.fileFinishedImporting("modules/quests/native/PlayableFrameBanner.tsx");

export default function PlayableFrameBanner(frameId) {
  let c3;
  let closure_4;
  let closure_5;
  let tmp8;
  frameId = frameId.frameId;
  let stateFromStores;
  let getQuestImpressionId;
  _asyncToGenerator = undefined;
  _slicedToArray = undefined;
  react = undefined;
  let isInAppBrowserOpen;
  let callback;
  let tmp = stateFromStores;
  const tmp3 = closure_11(stateFromStores(getQuestImpressionId[9])().bottom);
  let obj = frameId(getQuestImpressionId[10]);
  const items = [isInAppBrowserOpen];
  const items1 = [frameId];
  stateFromStores = obj.useStateFromStores(items, () => PlayableStore.getPlayableForFrame(frameId), items1);
  let obj2 = frameId(getQuestImpressionId[11]);
  getQuestImpressionId = obj2.useGetQuestImpressionId();
  let obj3 = react;
  [tmp8, c3] = _slicedToArray(react.useState(false), 2);
  const tmp7 = _slicedToArray(react.useState(false), 2);
  _slicedToArray = react.useRef(0);
  react = react.useRef(false);
  let obj4 = frameId(getQuestImpressionId[12]);
  const tmp4 = frameId;
  if (!isInAppBrowserOpen) {
    isInAppBrowserOpen = obj4.useIsInAppBrowserOpen();
  }
  const effect = obj3.useEffect(() => {
    let ref;
    function handleStoreSheetFinished() {
      ref.current = ref.current + 1;
      closure_1_3(false);
    }
    let ComponentDispatch = frameId(getQuestImpressionId[13]).ComponentDispatch;
    const subscription = ComponentDispatch.subscribe(callback.QUEST_APP_STORE_OVERLAY_FINISHED, handleStoreSheetFinished);
    return () => {
      const ComponentDispatch = ComponentDispatchUtils.ComponentDispatch;
      ComponentDispatch.unsubscribe(ComponentActions.QUEST_APP_STORE_OVERLAY_FINISHED, handleStoreSheetFinished);
    };
  }, []);
  const items2 = [frameId, isInAppBrowserOpen];
  const effect1 = obj3.useEffect(() => {
    if (isInAppBrowserOpen) {
      let obj = { type: "PLAYABLE_TIMER_PAUSE", frameId, reason: PlayableTypes.PlayableTimerPauseReason.EXTERNAL_LINK };
      const dispatch = DispatcherDefault.dispatch;
      DispatcherDefault;
      dispatch(obj);
      return () => {
        const obj = stateFromStores(getQuestImpressionId[14]);
        const obj2 = { type: "PLAYABLE_TIMER_RESUME", frameId, reason: frameId(getQuestImpressionId[15]).PlayableTimerPauseReason.EXTERNAL_LINK };
        obj.dispatch(obj2);
      };
    }
  }, items2);
  const useCallback = obj3.useCallback;
  let closure_0 = _asyncToGenerator(async (arg0, value) => {
    let closure_2;
    let closure_3;
    let openAdGameLinkDirectly;
    closure_0 = arg0;
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "JSON" };
      }
    } else {
      try {
        let current;
        let closure_1;
        let tmp;
        c6 = 2;
        if (0 === ref2) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            current = undefined;
            closure_1 = undefined;
            tmp = undefined;
            if (null != openAdGameLinkDirectly) {
              if (!ref2.current) {
                ref2.current = true;
                current = ref.current;
                ref = 2;
                openAdGameLinkDirectly = closure_0(getQuestImpressionId[16]).openAdGameLinkDirectly;
                const obj4 = { adContentId: openAdGameLinkDirectly.id, adCreativeType: closure_0(getQuestImpressionId[17]).AdCreativeType.PLAYABLE, cta: openAdGameLinkDirectly.cta };
                const tmp33 = closure_0(getQuestImpressionId[16]);
                const obj5 = { content: tmp42, ctaContent: closure_0(getQuestImpressionId[18]).QuestContentCTA.OPEN_GAME_LINK, impressionId: tmp(), sourceQuestContent: closure_0(getQuestImpressionId[19]).QuestContent.QUEST_BAR_MOBILE };
                ref2 = 3;
                c6 = 1;
                const obj6 = { value: openAdGameLinkDirectly(obj4, obj5), done: false };
                return obj6;
              }
            }
          }
        } else if (1 === ref2) {
          ref = 0;
          ref2.current = false;
          throw tmp35;
        } else {
          if (2 === ref2) {
            ref = 1;
            openAdGameLinkDirectly = logger;
            logger.error("Failed to open playable game link", tmp35);
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            ref = 0;
            ref2.current = false;
            c6 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            closure_1 = value;
            tmp = ref.current !== current;
            const tmp10 = false === closure_1 || tmp;
            if (!tmp10) {
              tmp35(true);
            }
            ref = 1;
          }
          ref = 0;
          ref2.current = false;
        }
        c6 = 3;
        return { value: "JSON", done: "JSON" };
      } catch (tmp35) {
        if (0 === ref) {
          c6 = 3;
          throw tmp35;
        } else if (1 === tmp37) {
          ref2 = 1;
        } else {
          ref2 = 2;
        }
      }
    }
  });
  const items3 = [stateFromStores, getQuestImpressionId];
  callback = useCallback(function() {
    return closure_0(...arguments);
  }, items3);
  const items4 = [callback];
  [][0] = callback;
  const callback1 = obj3.useCallback(() => {
    callback(QuestTypes.QuestContent.PLAYABLE_SHEET_MOBILE);
  }, items4);
  let tmp14 = null;
  if (null != stateFromStores) {
    tmp(getQuestImpressionId[20]);
    tmp14 = <tmpResult style={tmp3.banner} ctaInfo={tmp4(getQuestImpressionId[21]).getAdvertiserCtaInfo(stateFromStores)} onContainerPress={callback1} onButtonPress={tmp13} />;
    const tmp4Result = tmp4(getQuestImpressionId[21]);
  }
  return tmp14;
};
