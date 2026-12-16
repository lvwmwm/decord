// Module ID: 17451
// Function ID: 17452
// Name: QuestDockEnrolledBody
// Dependencies: [5, 19, 17, 9781, 17330, 6176, 17332, 21, 5310, 575, 17336, 17333, 8998, 17326, 17368, 6179, 17405, 17362, 17366, 9955, 5845, 1114, 10879, 9819, 9921, 6183, 9831, 5740, 17362, 2126, 17365, 1635, 17331, 9828, 2]

// Module 17451 (QuestDockEnrolledBody)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1635 */;
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import QuestTypes from "QuestTypes" /* 6179 */;
import AdCreativeType from "AdCreativeType" /* 6183 */;
import captureAdUserAction from "captureAdUserAction" /* 9819 */;
import AnalyticsTypes from "AnalyticsTypes" /* 9831 */;
import captureAdUserActionTypes from "captureAdUserActionTypes" /* 9921 */;
import QuestDockUtils from "QuestDockUtils" /* 17331 */;
import QuestBottomSheet from "QuestBottomSheet" /* 17362 */;
import QuestBottomSheetFooterDefault from "QuestBottomSheetFooter" /* 17366 */;
import QuestBottomSheetHeaderDefault from "QuestBottomSheetHeader" /* 17405 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import QuestStore from "QuestStore" /* 9781 */;
import QuestDockStore from "QuestDockStore" /* 17330 */;
import QuestConstants from "QuestConstants" /* 6176 */;
import QuestDockConstants from "QuestDockConstants" /* 17332 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

let c1, c2, dependencyMap;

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
let obj6;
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
            return { value: "IconComponent", done: "IconComponent" };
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
            return { value: "IconComponent", done: "IconComponent" };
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
  let Button;
  let closure_2;
  let intl;
  let items1;
  let obj3;
  let obj7;
  let tmp6Result;
  let tmp9;
  quest = quest.quest;
  dependencyMap = undefined;
  const setRestingQuestDockMode = react.useContext(quest(17336).QuestDockExternalCoordinationContext).setRestingQuestDockMode;
  let obj = quest(9955);
  dependencyMap = obj.useGetQuestImpressionId();
  let tmp3 = closure_15();
  let obj2 = { style: tmp3.headerWrapper, children: closure_12(tmp9, obj3) };
  obj3 = { quest, step: quest(17362).QuestBottomSheetStep.TASK_STATUS, withActionSheet: true, location: constants2.QUESTS_BAR_MOBILE };
  tmp9 = setRestingQuestDockMode(17405);
  const items = [closure_12(View, obj2), ];
  const userStatus = quest.userStatus;
  let completedAt;
  const obj4 = { style: tmp3.footerWrapper, children: tmp6Result };
  const tmp4 = closure_14;
  const tmp5 = closure_13;
  if (userStatus != null) {
    completedAt = userStatus.completedAt;
  }
  if (null != completedAt) {
    const obj5 = { quest, step: quest(17362).QuestBottomSheetStep.TASK_STATUS, style: tmp3.footer, withSafeArea: false, sourceQuestContent: quest(6179).QuestContent.QUEST_BAR_MOBILE };
    const tmp8Result = setRestingQuestDockMode(17366);
    tmp6Result = tmp6(tmp8Result, obj5);
  } else {
    const obj6 = { style: items1, children: closure_12(Button, obj7) };
    items1 = [, ];
    ({ footer: arr2[0], joinServerFooter: arr2[1] } = tmp3);
    obj7 = {
      grow: true,
      size: "lg",
      text: intl.string(quest(1114).t.bnuYkB),
      icon: setRestingQuestDockMode(10879),
      onPress() {
          const obj = captureAdUserAction;
          const obj2 = { type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL, adCreativeType: AdCreativeType.AdCreativeType.QUEST, adCreativeId: quest.id, questContentCTA: AnalyticsTypes.QuestContentCTA.VIEW_REQUIREMENTS, surfaceId: QuestTypes.QuestContent.QUEST_BAR_MOBILE, sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE, impressionId: closure_2() };
          obj.captureAdUserAction(obj2);
          const openLazy = ActionSheetActionCreatorsDefault.openLazy;
          const obj3 = { questId: quest.id, sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE };
          ActionSheetActionCreatorsDefault;
          const tmp3 = asyncRequire(17362, dependencyMap.paths);
          openLazy(tmp3, "QuestBottomSheet", obj3);
          setRestingQuestDockMode(metroImportAll.COLLAPSED);
        }
    };
    Button = tmp(5845).Button;
    intl = tmp(1114).intl;
    tmp6Result = tmp6(tmp7, obj6);
  }
  const obj8 = { children: items };
  items[1] = closure_12(View, obj4);
  return tmp4(tmp5, obj8);
}
const View = react_native.View;
({ QuestDockMode: metroImportAll, QuestsExperimentLocations: c9 } = QuestConstants);
({ QUEST_DOCK_LANDSCAPE_MEDIA_EXPANDED_HEIGHT: c10, QUEST_DOCK_EXPANDED_PADDING_BOTTOM } = QuestDockConstants);
({ QUEST_DOCK_EXPANDED_PADDING_HORIZONTAL, QUEST_DOCK_EXPANDED_ENROLLED_PADDING_TOP } = QuestDockConstants);
({ jsx: closure_12, Fragment: map1, jsxs: closure_14 } = Fragment);
let createStyles = createStyles_mod;
let obj = { wrapper: { flexGrow: 0, flexShrink: 0, paddingBottom: QUEST_DOCK_EXPANDED_PADDING_BOTTOM, paddingTop: QUEST_DOCK_EXPANDED_ENROLLED_PADDING_TOP, paddingHorizontal: QUEST_DOCK_EXPANDED_PADDING_HORIZONTAL }, headerWrapper: obj2, contentWrapper: obj3, footer: obj4, footerWrapper: obj5, joinServerFooter: obj6 };
obj2 = { marginBottom: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { display: "flex", gap: nativeDefault.space.PX_16, flexGrow: 0, flexShrink: 0 };
obj4 = { marginTop: nativeDefault.space.PX_16 };
obj5 = { marginLeft: -1 * QUEST_DOCK_EXPANDED_PADDING_HORIZONTAL, marginRight: -1 * QUEST_DOCK_EXPANDED_PADDING_HORIZONTAL };
obj6 = { paddingHorizontal: nativeDefault.space.PX_16 };
let closure_15 = createStyles(obj);
const memoResult = react.memo(function QuestDockEnrolledBody() {
  let items2;
  let minExpandedContentHeight;
  let tmp7Result;
  const tmp = minExpandedContentHeight;
  let obj = minExpandedContentHeight(17365);
  const questDockQuest = obj.useQuestDockQuest();
  const tmp4 = closure_15();
  minExpandedContentHeight = react.useContext(minExpandedContentHeight(17333).QuestDockGestureContext).minExpandedContentHeight;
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
  const obj4 = minExpandedContentHeight(9828);
  const tmp8 = View;
  if (obj4.hasAchievementInPlatformTask(questDockQuest) === true) {
    const obj5 = { quest: questDockQuest };
    tmp7Result = tmp7(JoinServerDockBody, obj5);
  } else {
    const tmpResult = tmp(9828);
    if (tmpResult.hasWatchVideoTasks(questDockQuest) === true) {
      const obj6 = { quest: questDockQuest };
      tmp7Result = tmp7(EnrolledBodyWatchTask, obj6);
    } else {
      const obj7 = { quest: questDockQuest };
      tmp7Result = tmp7(EnrolledBodyPlayStreamTask, obj7);
    }
  }
  return closure_12(tmp8, obj2);
});
let result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockEnrolledBody.tsx");

export default memoResult;
