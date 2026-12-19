// Module ID: 17662
// Function ID: 17663
// Name: QuestDockEnrolledBody
// Dependencies: [5, 19, 17, 9779, 17540, 6173, 17542, 21, 5299, 575, 17546, 17543, 8995, 17536, 17579, 6176, 17616, 17572, 17577, 17539, 1636, 17574, 17541, 7091, 1661, 17576, 9826, 2]

// Module 17662 (QuestDockEnrolledBody)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1636 */;
import QuestTypes from "QuestTypes" /* 6176 */;
import LegacyBaseButton from "LegacyBaseButton" /* 7091 */;
import QuestDockUtils from "QuestDockUtils" /* 17541 */;
import QuestBottomSheet from "QuestBottomSheet" /* 17572 */;
import QuestBottomSheetFooterDefault from "QuestBottomSheetFooter" /* 17577 */;
import QuestBottomSheetHeaderDefault from "QuestBottomSheetHeader" /* 17616 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import QuestStore from "QuestStore" /* 9779 */;
import QuestDockStore from "QuestDockStore" /* 17540 */;
import QuestConstants from "QuestConstants" /* 6173 */;
import QuestDockConstants from "QuestDockConstants" /* 17542 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

let c2, dependencyMap, set;

let QUEST_DOCK_EXPANDED_ENROLLED_PADDING_TOP;
let QUEST_DOCK_EXPANDED_PADDING_BOTTOM;
let QUEST_DOCK_EXPANDED_PADDING_HORIZONTAL;
let c10;
let c9;
let closure_12;
let closure_14;
let map1;
let metroImportAll;
let obj2;
let obj3;
let obj4;
let obj5;
function EnrolledBodyWatchTask(quest) {
  let QuestBottomSheetContent;
  let hasWatchVideoOnMobileTasks;
  let items1;
  let obj4;
  let obj6;
  let obj8;
  let questDockWrapperSpecs;
  let tmp6Result;
  let tmp6Result2;
  quest = quest.quest;
  let tmp = closure_15();
  const tmp3 = quest;
  const context = hasWatchVideoOnMobileTasks.useContext(quest(questDockWrapperSpecs[10]).QuestDockExternalCoordinationContext);
  const setRestingQuestDockMode = context.setRestingQuestDockMode;
  const restingQuestDockMode = context.restingQuestDockMode;
  questDockWrapperSpecs = hasWatchVideoOnMobileTasks.useContext(quest(questDockWrapperSpecs[11]).QuestDockGestureContext).questDockWrapperSpecs;
  const tmp7 = setRestingQuestDockMode(questDockWrapperSpecs[12])(restingQuestDockMode);
  let closure_3 = tmp7;
  let obj = quest(questDockWrapperSpecs[13]);
  hasWatchVideoOnMobileTasks = obj.useHasWatchVideoOnMobileTasks(quest.config);
  const items = [tmp7, questDockWrapperSpecs, quest.id, setRestingQuestDockMode, hasWatchVideoOnMobileTasks, ];
  let userStatus = quest.userStatus;
  let completedAt;
  const useEffect = hasWatchVideoOnMobileTasks.useEffect;
  if (userStatus != null) {
    completedAt = userStatus.completedAt;
  }
  items[5] = completedAt;
  const effect = useEffect(() => {
    function maybeOpenVideoQuestModal() {
      return obj(...arguments);
    }
    let obj = function _maybeOpenVideoQuestModal() {
      obj = _asyncToGenerator(async (arg0, value) => {
        let closure_0;
        let v1;
        if (c2 === 2) {
          c2 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj2 = { value, done: true };
            return obj2;
          } else {
            return { value: "JSON", done: "+95" };
          }
        } else {
          try {
            c2 = 2;
            if (0 === c1) {
              if (arg0 === 1) {
                c2 = 3;
                throw value;
              } else if (arg0 === 2) {
                c2 = 3;
                const obj3 = { value, done: true };
                return obj3;
              } else {
                let tmp11 = c2.get().prevDeltaY < 0 && closure_1_3 === constants.RESET_TO_PREVIOUS && closure_2_7.prevRestingQuestDockMode === constants.EXPANDED;
                if (tmp11) {
                  let tmp15 = !closure_2_6.isQuestAccessSuspended;
                  if (!tmp15) {
                    const userStatus = tmp.userStatus;
                    let completedAt;
                    if (userStatus != null) {
                      completedAt = userStatus.completedAt;
                    }
                    tmp15 = null != completedAt;
                  }
                  tmp11 = tmp15;
                }
                if (tmp11) {
                  const obj4 = { questId: tmp.id, sourceQuestContent: closure_2_0(questDockWrapperSpecs[15]).QuestContent.QUEST_BAR_MOBILE };
                  const tmp21 = setRestingQuestDockMode(questDockWrapperSpecs[14]);
                  c1 = 1;
                  c2 = 1;
                  const obj5 = { value: tmp21(obj4), done: false };
                  return obj5;
                }
              }
            } else if (arg0 === 1) {
              c2 = 3;
              throw value;
            } else if (arg0 === 2) {
              c2 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              c1(constants.COLLAPSED);
            }
            c2 = 3;
            return { value: "JSON", done: "+95" };
          } catch (tmp24) {
            c2 = 3;
            throw tmp24;
          }
        }
      });
      return obj(...arguments);
    };
    const tmp = hasWatchVideoOnMobileTasks;
    if (tmp) {
      maybeOpenVideoQuestModal();
    }
  }, items);
  let obj2 = { children: items1 };
  let obj3 = { style: tmp.headerWrapper, children: closure_12(tmp6Result, obj4) };
  obj4 = { quest, step: tmp3(tmp4[17]).QuestBottomSheetStep.TASK_STATUS, withActionSheet: true, location: constants2.QUESTS_BAR_MOBILE };
  tmp6Result = setRestingQuestDockMode(questDockWrapperSpecs[16]);
  items1 = [closure_12(View, obj3), , ];
  let obj5 = { style: tmp.contentWrapper, children: closure_12(QuestBottomSheetContent, obj6) };
  obj6 = { quest, location: constants2.QUESTS_BAR_MOBILE, step: tmp3(questDockWrapperSpecs[17]).QuestBottomSheetStep.TASK_STATUS, sourceQuestContent: tmp3(questDockWrapperSpecs[15]).QuestContent.QUEST_BAR_MOBILE };
  QuestBottomSheetContent = tmp3(tmp4[17]).QuestBottomSheetContent;
  items1[1] = closure_12(View, obj5);
  const obj7 = { style: tmp.footerWrapper, children: closure_12(tmp6Result2, obj8) };
  obj8 = { quest, step: tmp3(questDockWrapperSpecs[17]).QuestBottomSheetStep.TASK_STATUS, style: tmp.footer, withSafeArea: false, sourceQuestContent: tmp3(questDockWrapperSpecs[15]).QuestContent.QUEST_BAR_MOBILE };
  tmp6Result2 = setRestingQuestDockMode(questDockWrapperSpecs[18]);
  items1[2] = closure_12(View, obj7);
  return closure_14(closure_13, obj2);
}
function EnrolledBodyPlayStreamTask(quest) {
  let QuestBottomSheetContent;
  let defibrillator;
  let handleTaskSelect;
  let items;
  let obj5;
  let obj7;
  let obj9;
  let showMicrophone;
  let step;
  let stepActions;
  let tmp3;
  quest = quest.quest;
  const tmp = closure_15();
  const obj = QuestBottomSheet;
  const obj2 = { quest, location: constants2.QUESTS_BAR_MOBILE, sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE };
  const enrolledQuestContentProps = obj.useEnrolledQuestContentProps(obj2);
  ({ step, defibrillator, stepActions } = enrolledQuestContentProps);
  const obj3 = { children: items };
  ({ handleTaskSelect, showMicrophone } = enrolledQuestContentProps);
  const obj4 = { style: tmp.headerWrapper, children: authStore2(QuestBottomSheetHeaderDefault, obj5) };
  obj5 = { quest, step, withActionSheet: true, location: constants2.QUESTS_BAR_MOBILE };
  items = [authStore2(View, obj4), , ];
  const obj6 = { style: tmp.contentWrapper, children: authStore2(QuestBottomSheetContent, obj7) };
  obj7 = { defibrillator, quest, handleTaskSelect, location: constants2.QUESTS_BAR_MOBILE, showMicrophone, step, sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE };
  QuestBottomSheetContent = QuestBottomSheet.QuestBottomSheetContent;
  items[1] = authStore2(View, obj6);
  const obj8 = { style: tmp.footerWrapper, children: authStore2(tmp3, obj9) };
  obj9 = { quest, step, isDefibrilating: defibrillator.isActive, onBack: stepActions.onBack, onDefib: defibrillator.start, onConnectConsoleNext: stepActions.onNext, style: tmp.footer, withSafeArea: false, sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE };
  tmp3 = QuestBottomSheetFooterDefault;
  items[2] = authStore2(View, obj8);
  return gesture(map1, obj3);
}
function JoinServerDockBody(quest) {
  let items1;
  let left;
  let obj3;
  let obj6;
  let obj8;
  let right;
  let tmp13;
  let tmp5Result;
  let tmp5Result3;
  let tmp5Result4;
  let tmpResult;
  quest = quest.quest;
  const setRestingQuestDockMode = react.useContext(quest(17546).QuestDockExternalCoordinationContext).setRestingQuestDockMode;
  const tmp3 = closure_15();
  const obj = quest(17539);
  const isQuestDockExpanded = obj.useIsQuestDockExpanded();
  const width = setRestingQuestDockMode(8995)(react.useContext(quest(17543).QuestDockGestureContext).windowDimensions).width;
  const items = [setRestingQuestDockMode, quest.id];
  ({ left, right } = setRestingQuestDockMode(1636)());
  setRestingQuestDockMode(1636)();
  const callback = react.useCallback(() => {
    setRestingQuestDockMode(metroImportAll.COLLAPSED, quest.id);
  }, items);
  const userStatus = quest.userStatus;
  let completedAt;
  if (userStatus != null) {
    completedAt = userStatus.completedAt;
  }
  if (null == completedAt) {
    const obj2 = { style: tmp3.footerWrapper, children: closure_12(tmp5Result, obj3, "" + quest.id + ":" + isQuestDockExpanded) };
    obj3 = { quest, width: tmpResult.getQuestDockExpandedWidth(width, left, right), questContent: quest(6176).QuestContent.QUEST_BAR_MOBILE, sourceQuestContent: quest(6176).QuestContent.QUEST_BAR_MOBILE, onNavigateAway: callback };
    tmp5Result = setRestingQuestDockMode(17574);
    const _HermesInternal = HermesInternal;
    tmpResult = quest(17541);
    tmp13 = closure_12(View, obj2);
  } else {
    const obj4 = { children: items1 };
    const obj5 = { style: tmp3.headerWrapper, children: closure_12(tmp5Result3, obj6) };
    obj6 = { quest, step: quest(17572).QuestBottomSheetStep.TASK_STATUS, withActionSheet: true, location: constants2.QUESTS_BAR_MOBILE, onNavigateAway: callback };
    tmp5Result3 = setRestingQuestDockMode(17616);
    items1 = [closure_12(View, obj5), ];
    const obj7 = { style: tmp3.footerWrapper, children: closure_12(tmp5Result4, obj8) };
    obj8 = { quest, step: quest(17572).QuestBottomSheetStep.TASK_STATUS, style: tmp3.footer, withSafeArea: false, sourceQuestContent: quest(6176).QuestContent.QUEST_BAR_MOBILE };
    tmp5Result4 = setRestingQuestDockMode(17577);
    items1[1] = closure_12(View, obj7);
    tmp13 = closure_14(closure_13, obj4);
  }
  return tmp13;
}
function JoinServerDockScrollView(children) {
  let ScrollView;
  let closure_2;
  let items4;
  let minExpandedContentHeight;
  let obj4;
  let str;
  let tmp13;
  let tmp14;
  let tmp15;
  let windowDimensions;
  let contentScrollOffset;
  children = children.children;
  let tmp = closure_15();
  const context = react.useContext(contentScrollOffset(17543).QuestDockGestureContext);
  contentScrollOffset = context.contentScrollOffset;
  const panGestureRef = context.panGestureRef;
  ({ windowDimensions, minExpandedContentHeight } = context);
  const height = panGestureRef(8995)(windowDimensions).height;
  const tmp6 = panGestureRef(8995)(minExpandedContentHeight);
  const top = panGestureRef(1636)().top;
  const obj2 = contentScrollOffset(17539);
  const isQuestDockExpanded = obj2.useIsQuestDockExpanded();
  const diff = height - top;
  dependencyMap = tmp9;
  const ref = obj.useRef(null);
  const items = [panGestureRef, isQuestDockExpanded && tmp6 > diff];
  const items1 = [contentScrollOffset, isQuestDockExpanded && tmp6 > diff];
  const memo = obj.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    const NativeResult = Gesture.Native();
    const enabledResult = NativeResult.enabled(closure_2);
    return enabledResult.requireExternalGestureToFail(panGestureRef);
  }, items);
  const effect = obj.useEffect(() => {
    let num = null;
    set = contentScrollOffset.set;
    if (closure_2) {
      num = 0;
    }
    const result = set(num);
    if (!closure_2) {
      const current = ref.current;
      if (current != null) {
        current.scrollTo({ y: 0, animated: false });
      }
    }
    return () => contentScrollOffset.set(null);
  }, items1);
  const items2 = [closure_19, isQuestDockExpanded && tmp6 > diff, contentScrollOffset];
  let c0;
  let c1;
  [tmp13, tmp14, tmp15] = items2;
  const tmp2Result = contentScrollOffset(1661);
  const tmp5 = panGestureRef;
  class QuestDockEnrolledBodyTsx1 {
    constructor(contentOffset) {
      const tmp = c0;
      if (tmp) {
        const _Math = Math;
        const result = _undefined.set(Math.max(0, contentOffset.contentOffset.y));
      }
    }
  }
  const items3 = [tmp14, tmp15];
  QuestDockEnrolledBodyTsx1.__closure = items3;
  QuestDockEnrolledBodyTsx1.__workletHash = 13780117457877;
  QuestDockEnrolledBodyTsx1.__initData = tmp13;
  const obj3 = { gesture: memo, children: closure_12(ScrollView, obj4) };
  const animatedScrollHandler = tmp2Result.useAnimatedScrollHandler(QuestDockEnrolledBodyTsx1);
  const GestureDetector = tmp2(7091).GestureDetector;
  obj4 = { ref, pointerEvents: str, style: items4, scrollEnabled: isQuestDockExpanded && tmp6 > diff, disableScrollViewPanResponder: !(isQuestDockExpanded && tmp6 > diff), bounces: false, automaticallyAdjustContentInsets: false, contentInsetAdjustmentBehavior: "never", overScrollMode: "never", showsVerticalScrollIndicator: false, showsHorizontalScrollIndicator: false, scrollEventThrottle: 16, onScroll: animatedScrollHandler, children };
  str = "none";
  ScrollView = tmp5(1661).ScrollView;
  if (isQuestDockExpanded) {
    str = "auto";
  }
  items4 = [tmp.scroller, { maxHeight: diff }];
  return closure_12(GestureDetector, obj3);
}
const View = react_native.View;
({ QuestDockMode: metroImportAll, QuestsExperimentLocations: c9 } = QuestConstants);
({ QUEST_DOCK_LANDSCAPE_MEDIA_EXPANDED_HEIGHT: c10, QUEST_DOCK_EXPANDED_PADDING_BOTTOM } = QuestDockConstants);
({ QUEST_DOCK_EXPANDED_PADDING_HORIZONTAL, QUEST_DOCK_EXPANDED_ENROLLED_PADDING_TOP } = QuestDockConstants);
({ jsx: closure_12, Fragment: map1, jsxs: closure_14 } = Fragment);
let createStyles = createStyles_mod;
let obj = { scroller: { flexGrow: 0 }, wrapper: { flexGrow: 0, flexShrink: 0, paddingBottom: QUEST_DOCK_EXPANDED_PADDING_BOTTOM, paddingTop: QUEST_DOCK_EXPANDED_ENROLLED_PADDING_TOP, paddingHorizontal: QUEST_DOCK_EXPANDED_PADDING_HORIZONTAL }, headerWrapper: obj2, contentWrapper: obj3, footer: obj4, footerWrapper: obj5 };
obj2 = { marginBottom: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { display: "flex", gap: nativeDefault.space.PX_16, flexGrow: 0, flexShrink: 0 };
obj4 = { marginTop: nativeDefault.space.PX_16 };
obj5 = { marginLeft: -1 * QUEST_DOCK_EXPANDED_PADDING_HORIZONTAL, marginRight: -1 * QUEST_DOCK_EXPANDED_PADDING_HORIZONTAL };
let closure_15 = createStyles(obj);
let closure_19 = { code: "(function QuestDockEnrolledBodyTsx1(event){let[scrollEnabled,contentScrollOffset]=this.__closure;if(scrollEnabled)contentScrollOffset.set(Math.max(0,event.contentOffset.y));})" };
const memoResult = react.memo(function QuestDockEnrolledBody() {
  let items2;
  let minExpandedContentHeight;
  let tmp7Result;
  const tmp = minExpandedContentHeight;
  let obj = minExpandedContentHeight(17576);
  const questDockQuest = obj.useQuestDockQuest();
  const tmp4 = closure_15();
  minExpandedContentHeight = react.useContext(minExpandedContentHeight(17543).QuestDockGestureContext).minExpandedContentHeight;
  const items = [minExpandedContentHeight];
  const bottom = useSafeAreaInsetsDefault().bottom;
  const items1 = [minExpandedContentHeight];
  const callback = react.useCallback((nativeEvent) => {
    const obj = QuestDockUtils;
    const roundToNearestPixelResult = obj.roundToNearestPixel(nativeEvent.nativeEvent.layout.height);
    const obj2 = minExpandedContentHeight;
    if (minExpandedContentHeight.get() !== roundToNearestPixelResult) {
      const result = obj2.set(roundToNearestPixelResult);
    }
  }, items);
  const effect = react.useEffect(() => () => {
    const obj = minExpandedContentHeight;
    if (minExpandedContentHeight.get() !== closure_2_10) {
      const result = obj.set(tmp);
    }
  }, items1);
  let obj2 = { style: items2, onLayout: callback, children: tmp7Result };
  items2 = [tmp4.wrapper, { paddingBottom: Math.max(bottom, QUEST_DOCK_EXPANDED_PADDING_BOTTOM) }];
  ({ paddingBottom: Math.max(bottom, QUEST_DOCK_EXPANDED_PADDING_BOTTOM) });
  const obj4 = minExpandedContentHeight(9826);
  const tmp8 = View;
  if (obj4.hasAchievementInPlatformTask(questDockQuest) === true) {
    const obj5 = { quest: questDockQuest };
    tmp7Result = tmp7(JoinServerDockBody, obj5);
  } else {
    const tmpResult = tmp(9826);
    if (tmpResult.hasWatchVideoTasks(questDockQuest) === true) {
      const obj6 = { quest: questDockQuest };
      tmp7Result = tmp7(EnrolledBodyWatchTask, obj6);
    } else {
      const obj7 = { quest: questDockQuest };
      tmp7Result = tmp7(EnrolledBodyPlayStreamTask, obj7);
    }
  }
  const tmp7Result3 = closure_12(tmp8, obj2);
  let tmp7Result4 = tmp7Result3;
  const tmpResult2 = tmp(9826);
  if (tmpResult2.hasAchievementInPlatformTask(questDockQuest)) {
    const userStatus = questDockQuest.userStatus;
    let completedAt;
    if (userStatus != null) {
      completedAt = userStatus.completedAt;
    }
    tmp7Result4 = tmp7Result3;
    if (null == completedAt) {
      const obj8 = { children: tmp7Result3 };
      tmp7Result4 = tmp7(JoinServerDockScrollView, obj8, questDockQuest.id);
    }
  }
  return tmp7Result4;
});
let result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockEnrolledBody.tsx");

export default memoResult;
