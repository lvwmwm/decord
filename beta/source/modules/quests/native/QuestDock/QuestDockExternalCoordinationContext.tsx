// Module ID: 17669
// Function ID: 17670
// Name: QuestDockExternalCoordinationContext
// Dependencies: [19, 6269, 17665, 21, 1088, 7607, 1662, 9929, 1383, 17670, 1715, 2]
// Exports: useExternalScrollEventHandler

// Module 17669 (QuestDockExternalCoordinationContext)
import Fragment from "Fragment" /* 21 */;
import DurationsDefault from "Durations" /* 1088 */;
import QuestActionCreators from "QuestActionCreators" /* 9929 */;
import QuestDockConstants from "QuestDockConstants" /* 17665 */;
import react from "react" /* 19 */;
import QuestConstants from "QuestConstants" /* 6269 */;
import "ReanimatedHelperTypes";
import ReanimatedHelperTypes_mod from "ReanimatedHelperTypes" /* 7607 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import size from "module_2" /* 2 */;

let ReanimatedHelperTypes;
let c10;
let c9;
let metroImportAll;
let metroImportDefault;
const QuestDockMode = QuestConstants.QuestDockMode;
let QuestsExperimentLocations = QuestConstants.QuestsExperimentLocations;
let closure_5 = QuestDockConstants.QUEST_DOCK_EXTERNAL_SCROLL_DELTA_THRESHOLD;
const jsx = Fragment.jsx;
({ CLOSED: metroImportDefault, COLLAPSED: metroImportAll, EXPANDED: c9, SOFT_DISMISSED: c10 } = QuestDockMode);
const SECOND = DurationsDefault.Millis.SECOND;
let obj = {
  restingQuestDockMode: ReanimatedHelperTypes.createFakeSharedValue(QuestDockMode.COLLAPSED),
  setRestingQuestDockMode() {

  },
  lastScrollEventSourceId: ReanimatedHelperTypes.createFakeSharedValue(null),
  questDockOffset: ReanimatedHelperTypes.createFakeSharedValue(0)
};
const createContext = react.createContext;
ReanimatedHelperTypes = ReanimatedHelperTypes_mod;
let context = createContext(obj);
const memoResult = react.memo(function QuestDockExternalCoordinationContextProviderInner(children) {
  let setRestingQuestDockMode;
  let sharedValue;
  let sharedValue1;
  let obj = sharedValue(sharedValue1[6]);
  sharedValue = obj.useSharedValue(null);
  const obj2 = sharedValue(sharedValue1[6]);
  sharedValue1 = obj2.useSharedValue(0);
  const obj3 = sharedValue(sharedValue1[6]);
  const sharedValue2 = obj3.useSharedValue(setRestingQuestDockMode.COLLAPSED);
  const items = [sharedValue2, sharedValue1];
  setRestingQuestDockMode = sharedValue2.useCallback((mode, creativeId) => {
    const result = sharedValue1.set(0);
    const result1 = sharedValue2.set(mode);
    if (mode !== QuestDockMode.RESET_TO_PREVIOUS) {
      const obj = QuestActionCreators;
      const result2 = obj.updatePrevRestingQuestDockMode(mode, creativeId);
    }
  }, items);
  const items1 = [sharedValue, sharedValue2, setRestingQuestDockMode, sharedValue1];
  return <context.Provider value={sharedValue2.useMemo(() => ({ lastScrollEventSourceId: sharedValue, restingQuestDockMode: sharedValue2, setRestingQuestDockMode, questDockOffset: sharedValue1 }), items1)}>{arg0.children}</context.Provider>;
});
let closure_13 = PlatformUtils.isAndroid();
let closure_14 = { code: "(function QuestDockExternalCoordinationContextTsx1(){let[restingQuestDockMode]=this.__closure;return restingQuestDockMode.get();})" };
let closure_15 = { code: "(function QuestDockExternalCoordinationContextTsx2(nextMode,prevMode){let[scheduleOnRN,cancelReopenQuestDock]=this.__closure;if(nextMode!==prevMode){scheduleOnRN(cancelReopenQuestDock);}})" };
let closure_16 = { code: "(function QuestDockExternalCoordinationContextTsx3(contentOffsetY,contentHeight,layoutHeight){let[isScrollHandlerEnabled,restingQuestDockMode,QUEST_DOCK_MODE_SOFT_DISMISSED,QUEST_DOCK_MODE_EXPANDED,lastContentOffsetY,lastScrollEventSourceId,id,scheduleOnRN,cancelReopenQuestDock,IS_ANDROID,QUEST_DOCK_MODE_CLOSED,scheduleReopenQuestDock,setRestingQuestDockMode,QUEST_DOCK_MODE_COLLAPSED,autoCloseEnabledSharedValue,QUEST_DOCK_EXTERNAL_SCROLL_DELTA_THRESHOLD]=this.__closure;if(!isScrollHandlerEnabled.get())return;if(restingQuestDockMode.get()===QUEST_DOCK_MODE_SOFT_DISMISSED||restingQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED){return;}const lastContentOffsetYValue=lastContentOffsetY.get();lastContentOffsetY.set(contentOffsetY);if(lastContentOffsetYValue===contentOffsetY)return;const lastSourceId=lastScrollEventSourceId.get();if(id!=='guilds'){lastScrollEventSourceId.set(id);}const isFirstScrollEvent=id!=='guilds'&&id!==lastSourceId;if(isFirstScrollEvent)return;const isOverscrollingAtTop=contentOffsetY<0&&lastContentOffsetYValue<0;if(isOverscrollingAtTop){scheduleOnRN(cancelReopenQuestDock);return;}const hasLayoutData=layoutHeight!=null&&contentHeight!=null;const isOverscrollingAtBottom=hasLayoutData&&contentOffsetY+layoutHeight>=contentHeight;if(isOverscrollingAtBottom)return;const isScrolledToTop=contentOffsetY<=0&&(IS_ANDROID||lastContentOffsetYValue<=0);if(isScrolledToTop&&restingQuestDockMode.get()===QUEST_DOCK_MODE_CLOSED){if(IS_ANDROID){scheduleOnRN(scheduleReopenQuestDock);}else{scheduleOnRN(setRestingQuestDockMode,QUEST_DOCK_MODE_COLLAPSED);}return;}const isScrollingDown=contentOffsetY>lastContentOffsetYValue&&contentOffsetY>0&&lastContentOffsetYValue>0;const isScrollingUp=contentOffsetY<lastContentOffsetYValue;const scrollDistance=Math.abs(lastContentOffsetYValue-contentOffsetY);if(autoCloseEnabledSharedValue.get()&&isScrollingDown&&restingQuestDockMode.get()===QUEST_DOCK_MODE_COLLAPSED){scheduleOnRN(setRestingQuestDockMode,QUEST_DOCK_MODE_CLOSED);}else if(isScrollingUp&&restingQuestDockMode.get()===QUEST_DOCK_MODE_CLOSED&&scrollDistance>=QUEST_DOCK_EXTERNAL_SCROLL_DELTA_THRESHOLD){scheduleOnRN(scheduleReopenQuestDock);}})" };
let result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockExternalCoordinationContext.tsx");

export const QuestDockExternalCoordinationContext = context;
export const QuestDockExternalCoordinationContextProvider = memoResult;
export function useExternalScrollEventHandler(id) {
  let ref;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp13;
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
  let tmp9;
  id = id.id;
  let autoCloseEnabled;
  QuestsExperimentLocations = undefined;
  let sharedValue2;
  const obj = autoCloseEnabled;
  context = autoCloseEnabled.useContext(context);
  const setRestingQuestDockMode = context.setRestingQuestDockMode;
  const restingQuestDockMode = context.restingQuestDockMode;
  const lastScrollEventSourceId = context.lastScrollEventSourceId;
  const tmp2 = setRestingQuestDockMode;
  const MobileQuestDockClosedStateExperiment = setRestingQuestDockMode(restingQuestDockMode[9]).MobileQuestDockClosedStateExperiment;
  let obj2 = { location: QuestsExperimentLocations.QUESTS_BAR_MOBILE };
  autoCloseEnabled = MobileQuestDockClosedStateExperiment.useConfig(obj2, { autoTrackExposure: false }).autoCloseEnabled;
  const obj3 = setRestingQuestDockMode(restingQuestDockMode[6]);
  const sharedValue = obj3.useSharedValue(autoCloseEnabled);
  const items = [autoCloseEnabled, sharedValue];
  const effect = autoCloseEnabled.useEffect(() => {
    const result = sharedValue.set(autoCloseEnabled);
  }, items);
  QuestsExperimentLocations = autoCloseEnabled.useRef(-1);
  const items1 = [setRestingQuestDockMode, restingQuestDockMode];
  const callback = autoCloseEnabled.useCallback(() => {
    const tmp = ref;
    if (-1 !== ref.current) {
      const _window = window;
      window.clearTimeout(tmp.current);
    }
    tmp.current = window.setTimeout(() => {
      if (restingQuestDockMode.get() !== sharedValue.EXPANDED) {
        setRestingQuestDockMode(tmp.COLLAPSED);
      }
    }, 500);
  }, items1);
  const callback1 = autoCloseEnabled.useCallback(() => {
    if (-1 !== ref.current) {
      const _window = window;
      window.clearTimeout(tmp.current);
    }
  }, []);
  const items2 = [closure_14, restingQuestDockMode];
  let c0;
  [tmp9, tmp10] = items2;
  const tmp8 = setRestingQuestDockMode(restingQuestDockMode[6]);
  class QuestDockExternalCoordinationContextTsx1 {
    constructor() {
      return _undefined.get();
    }
  }
  const items3 = [tmp10];
  QuestDockExternalCoordinationContextTsx1.__closure = items3;
  QuestDockExternalCoordinationContextTsx1.__workletHash = 4531016347305;
  QuestDockExternalCoordinationContextTsx1.__initData = tmp9;
  const items4 = [closure_15, , ];
  const useAnimatedReaction = tmp8.useAnimatedReaction;
  items4[1] = tmp2(restingQuestDockMode[10]).scheduleOnRN;
  items4[2] = callback1;
  c0 = undefined;
  let c1;
  [tmp11, tmp12, tmp13] = items4;
  class QuestDockExternalCoordinationContextTsx2 {
    constructor(arg0, arg1) {
      if (arg0 !== arg1) {
        _undefined(c1);
      }
    }
  }
  const items5 = [tmp12, tmp13];
  QuestDockExternalCoordinationContextTsx2.__closure = items5;
  QuestDockExternalCoordinationContextTsx2.__workletHash = 3450868736561;
  QuestDockExternalCoordinationContextTsx2.__initData = tmp11;
  const animatedReaction = useAnimatedReaction(QuestDockExternalCoordinationContextTsx1, QuestDockExternalCoordinationContextTsx2);
  const tmp2Result = tmp2(restingQuestDockMode[6]);
  const sharedValue1 = tmp2Result.useSharedValue(0);
  const tmp2Result2 = tmp2(restingQuestDockMode[6]);
  sharedValue2 = tmp2Result2.useSharedValue(false);
  const items6 = [sharedValue2];
  const effect1 = obj.useEffect(() => {
    let closure_0;
    const timeout = setTimeout(() => {
      const result = sharedValue2.set(true);
    }, SECOND);
    return () => {
      clearTimeout(closure_0);
    };
  }, items6);
  const items7 = [closure_16, sharedValue2, restingQuestDockMode, closure_10, closure_9, sharedValue1, lastScrollEventSourceId, id, , , , , , , , , ];
  const useCallback = obj.useCallback;
  items7[8] = tmp2(restingQuestDockMode[10]).scheduleOnRN;
  items7[9] = callback1;
  items7[10] = closure_13;
  items7[11] = closure_7;
  items7[12] = callback;
  items7[13] = setRestingQuestDockMode;
  items7[14] = closure_8;
  items7[15] = sharedValue;
  items7[16] = sharedValue2;
  c0 = undefined;
  c1 = undefined;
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
  [tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33, tmp34] = items7;
  class QuestDockExternalCoordinationContextTsx3 {
    constructor(arg0, arg1, arg2) {
      if (_undefined.get()) {
        if (_undefined2.get() !== c2) {
          if (_undefined2.get() !== c3) {
            const value = _undefined3.get();
            const result = _undefined3.set(arg0);
            if (value !== arg0) {
              const value2 = _undefined4.get();
              const obj2 = _undefined4;
              if ("guilds" !== c6) {
                const result1 = obj2.set(tmp37);
              }
              if ("guilds" === c6) {
                if (arg0 < 0) {
                  if (value < 0) {
                    _undefined5(c8);
                  }
                }
                if (arg0 <= 0) {
                  if (c9) {
                    if (_undefined2.get() === c10) {
                      if (tmp6) {
                        _undefined5(c11);
                      } else {
                        _undefined5(c12, c13);
                      }
                    }
                  }
                }
                const _Math = Math;
                const absolute = Math.abs(value - arg0);
                if (_undefined6.get()) {
                  if (arg0 > value) {
                    if (arg0 > 0) {
                      if (value > 0) {
                        if (_undefined2.get() === c13) {
                          _undefined5(c12, c10);
                        }
                      }
                    }
                  }
                }
                const tmp12 = arg0 < value && obj.get() === c10 && absolute >= c15;
                if (tmp12) {
                  _undefined5(c11);
                }
              }
            }
          }
        }
      }
    }
  }
  const items8 = [tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33, tmp34];
  QuestDockExternalCoordinationContextTsx3.__closure = items8;
  QuestDockExternalCoordinationContextTsx3.__workletHash = 4901223930452;
  QuestDockExternalCoordinationContextTsx3.__initData = tmp18;
  const items9 = [id, sharedValue, sharedValue1, lastScrollEventSourceId, restingQuestDockMode, callback, setRestingQuestDockMode, callback1, sharedValue2];
  return useCallback(QuestDockExternalCoordinationContextTsx3, items9);
}
