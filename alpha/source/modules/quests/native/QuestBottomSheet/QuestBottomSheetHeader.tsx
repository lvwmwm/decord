// Module ID: 17753
// Function ID: 17754
// Name: QuestBottomSheetHeader
// Dependencies: [32, 19, 17, 1392, 21, 5398, 575, 9931, 9945, 17673, 504, 10052, 9943, 17754, 1114, 17709, 6274, 17713, 17676, 5908, 5918, 5925, 7031, 8089, 2]
// Exports: default

// Module 17753 (QuestBottomSheetHeader)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import react_native2 from "react-native" /* 5918 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1392 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
const View = react_native.View;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: obj2, containerWithActionSheet: obj3, title: { textAlign: "center" }, titleWithActionSheet: { textAlign: "left", flex: 1 }, actionSheetButton: { flexGrow: 0, flexShrink: 0 } };
obj2 = { display: "flex", gap: 6, paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj3 = { alignItems: "center", flexDirection: "row", paddingHorizontal: nativeDefault.space.PX_8 };
let closure_9 = createStyles(obj);
let result = size.fileFinishedImporting("modules/quests/native/QuestBottomSheet/QuestBottomSheetHeader.tsx");

export default function QuestBottomSheetHeader(onNavigateAway) {
  let MoreHorizontalIcon;
  let currentUser;
  let intl;
  let items5;
  let items6;
  let menuButtonRef;
  let obj6;
  let onPress;
  let quest;
  let step;
  let withActionSheet;
  ({ quest, step, withActionSheet } = onNavigateAway);
  if (withActionSheet === undefined) {
    withActionSheet = false;
  }
  let isScreenReaderEnabled;
  let ref;
  onNavigateAway = onNavigateAway.onNavigateAway;
  let tmp = closure_9();
  let tmp2 = isScreenReaderEnabled;
  let obj = isScreenReaderEnabled(17713);
  const questCreative = obj.useQuestCreative(quest);
  let obj2 = isScreenReaderEnabled(17676);
  let closure_2;
  let gameTitle;
  let c4;
  let c5;
  let first;
  let targetMinutes;
  let memo;
  let hasWatchVideoOnMobileTasks;
  let defaultRewardNameWithArticle;
  let c11;
  let title;
  const userStatus = quest.userStatus;
  let completedAt;
  ({ onPress, menuButtonRef } = obj2.useActionSheetPressHandlerWithFocus(questCreative, undefined, { onNavigateAway }));
  obj2.useActionSheetPressHandlerWithFocus(questCreative, undefined, { onNavigateAway });
  if (userStatus != null) {
    completedAt = userStatus.completedAt;
  }
  let tmp7 = null != completedAt;
  closure_2 = tmp7;
  gameTitle = quest.config.messages.gameTitle;
  const tmp2Result = tmp2(9931);
  const questTaskDetails = tmp2Result.useQuestTaskDetails(quest);
  const tmp2Result10 = tmp2(9945);
  const hasWatchVideoTasksResult = tmp2Result10.hasWatchVideoTasks(quest);
  c4 = hasWatchVideoTasksResult;
  const tmp2Result11 = tmp2(9945);
  const isInGameQuestResult = tmp2Result11.isInGameQuest(quest);
  c5 = isInGameQuestResult;
  const tmp2Result12 = tmp2(9931);
  first = _slicedToArray(tmp2Result12.useTaskPlatformScreen(quest, questTaskDetails), 1)[0];
  targetMinutes = questTaskDetails.targetMinutes;
  const items = [quest];
  memo = react.useMemo(() => {
    const obj = isScreenReaderEnabled(dependencyMap[8]);
    const obj2 = { quest };
    return obj.hasStreamOnDesktopTask(obj2);
  }, items);
  const tmp2Result13 = tmp2(17673);
  hasWatchVideoOnMobileTasks = tmp2Result13.useHasWatchVideoOnMobileTasks(quest.config);
  const items1 = [UserStore];
  const tmp2Result14 = tmp2(504);
  const stateFromStores = tmp2Result14.useStateFromStores(items1, () => currentUser.getCurrentUser());
  const tmp2Result15 = tmp2(10052);
  defaultRewardNameWithArticle = tmp2Result15.getDefaultRewardNameWithArticle(quest.config, stateFromStores);
  const tmp2Result16 = tmp2(9943);
  const isSponsoredPlayQuestResult = tmp2Result16.isSponsoredPlayQuest(quest);
  c11 = isSponsoredPlayQuestResult;
  const tmp2Result17 = tmp2(17754);
  const questJoinServerBarCopy = tmp2Result17.useQuestJoinServerBarCopy(quest);
  title = undefined;
  if (questJoinServerBarCopy != null) {
    title = questJoinServerBarCopy.title;
  }
  const items2 = [title, tmp7, hasWatchVideoTasksResult, step, first, memo, gameTitle, defaultRewardNameWithArticle, targetMinutes, hasWatchVideoOnMobileTasks, isInGameQuestResult, isSponsoredPlayQuestResult, quest.config];
  const memo1 = obj7.useMemo(() => {
    if (null != title) {
      return title;
    } else {
      const tmp55 = closure_2;
      if (tmp55) {
        const intl7 = isScreenReaderEnabled(dependencyMap[14]).intl;
        return intl7.string(isScreenReaderEnabled(dependencyMap[14]).t["ij5E/5"]);
      } else {
        const tmp = c4;
        if (tmp) {
          let formatToPlainStringResult;
          const intl6 = isScreenReaderEnabled(dependencyMap[14]).intl;
          const formatToPlainString = intl6.formatToPlainString;
          const t = isScreenReaderEnabled(dependencyMap[14]).t;
          if (hasWatchVideoOnMobileTasks) {
            const obj2 = { reward: defaultRewardNameWithArticle };
            formatToPlainStringResult = formatToPlainString(t.ttFsLj, obj2);
          } else {
            const obj3 = { questReward: defaultRewardNameWithArticle };
            formatToPlainStringResult = formatToPlainString(t.IpoqqA, obj3);
          }
          return formatToPlainStringResult;
        } else {
          let stringResult;
          const tmp2 = c5;
          if (tmp2) {
            const obj = isScreenReaderEnabled(dependencyMap[8]);
            const defaultInGameTask = obj.getDefaultInGameTask(quest.config);
            if (null != defaultInGameTask) {
              return defaultInGameTask.messages.taskDescription;
            }
          }
          const tmp7 = step;
          if (step === isScreenReaderEnabled(dependencyMap[15]).QuestBottomSheetStep.TASK_SELECT) {
            const intl5 = isScreenReaderEnabled(dependencyMap[14]).intl;
            stringResult = intl5.string(isScreenReaderEnabled(dependencyMap[14]).t.drVw4T);
          } else if (tmp7 === isScreenReaderEnabled(dependencyMap[15]).QuestBottomSheetStep.CONSOLE_CONNECT) {
            const intl4 = isScreenReaderEnabled(dependencyMap[14]).intl;
            stringResult = intl4.string(isScreenReaderEnabled(dependencyMap[14]).t.svdwbA);
          } else {
            const tmp58 = c11;
            if (tmp58) {
              const intl3 = isScreenReaderEnabled(dependencyMap[14]).intl;
              const obj4 = { targetMinutes, rewardNameWithArticle: defaultRewardNameWithArticle };
              stringResult = intl3.formatToPlainString(isScreenReaderEnabled(dependencyMap[14]).t["2GJLK2"], obj4);
            } else {
              if (first === isScreenReaderEnabled(dependencyMap[16]).TaskPlatformScreen.DESKTOP) {
                const tmp13 = memo;
                if (tmp13) {
                  const intl2 = isScreenReaderEnabled(dependencyMap[14]).intl;
                  const obj5 = { gameTitle, questReward: defaultRewardNameWithArticle, streamingDurationRequirement: targetMinutes };
                  stringResult = intl2.formatToPlainString(isScreenReaderEnabled(dependencyMap[14]).t["hkJ+Gs"], obj5);
                }
              }
              const intl = isScreenReaderEnabled(dependencyMap[14]).intl;
              const obj6 = { gameTitle, rewardNameWithArticle: defaultRewardNameWithArticle, targetMinutes };
              stringResult = intl.formatToPlainString(isScreenReaderEnabled(dependencyMap[14]).t.NIimTt, obj6);
            }
          }
          return stringResult;
        }
      }
    }
  }, items2);
  const tmp2Result18 = tmp2(5908);
  isScreenReaderEnabled = tmp2Result18.useIsScreenReaderEnabled();
  ref = obj7.useRef(null);
  const items3 = [isScreenReaderEnabled];
  const effect = obj7.useEffect(() => {
    const tmp = isScreenReaderEnabled && null != ref.current;
    if (tmp) {
      const obj2 = { ref, delay: 100 };
      const obj = react_native2;
      const result = obj.setAccessibilityFocus(obj2);
    }
  }, items3);
  const items4 = [tmp.container, ];
  let containerWithActionSheet = withActionSheet;
  const tmp23 = closure_8;
  const tmp24 = View;
  if (withActionSheet) {
    containerWithActionSheet = tmp.containerWithActionSheet;
  }
  let obj3 = { style: items4, children: items6 };
  items4[1] = containerWithActionSheet;
  let tmp26Result = null != memo1;
  if (tmp26Result) {
    let obj4 = { ref, variant: "heading-md/semibold", color: "mobile-text-heading-primary", accessibilityRole: "header", style: items5, children: memo1 };
    items5 = [tmp.title, ];
    let titleWithActionSheet = withActionSheet;
    const Text = tmp2(5925).Text;
    const tmp26 = closure_7;
    if (withActionSheet) {
      titleWithActionSheet = tmp.titleWithActionSheet;
    }
    items5[1] = titleWithActionSheet;
    tmp26Result = tmp26(Text, obj4);
  }
  items6 = [tmp26Result, ];
  if (withActionSheet) {
    let obj5 = { ref: menuButtonRef, accessibilityRole: "button", accessibilityLabel: intl.string(tmp2(1114).t["UKOtz+"]), onPress, style: tmp.actionSheetButton, children: closure_7(MoreHorizontalIcon, obj6) };
    const PressableOpacity = tmp2(7031).PressableOpacity;
    intl = tmp2(1114).intl;
    obj6 = { color: ref(575).colors.INTERACTIVE_TEXT_DEFAULT };
    MoreHorizontalIcon = tmp2(8089).MoreHorizontalIcon;
    withActionSheet = closure_7(PressableOpacity, obj5);
  }
  items6[1] = withActionSheet;
  return tmp23(tmp24, obj3);
};
