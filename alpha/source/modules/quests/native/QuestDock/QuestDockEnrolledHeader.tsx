// Module ID: 17341
// Function ID: 17342
// Name: QuestDockEnrolledHeader
// Dependencies: [32, 19, 17, 17235, 21, 575, 5244, 17269, 9735, 14606, 6109, 17309, 5800, 17279, 5762, 2]

// Module 17341 (QuestDockEnrolledHeader)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import useScaledTextLineHeight from "useScaledTextLineHeight" /* 5800 */;
import QuestTypes from "QuestTypes" /* 6109 */;
import hooks_QuestHooks from "hooks/QuestHooks" /* 9735 */;
import QuestCopyHooks from "QuestCopyHooks" /* 14606 */;
import QuestDockConstants from "QuestDockConstants" /* 17235 */;
import QuestDockCreativeContext from "QuestDockCreativeContext" /* 17269 */;
import QuestProgressIndicatorDefault from "QuestProgressIndicator" /* 17279 */;
import useQuestJoinServerBarCopy from "useQuestJoinServerBarCopy" /* 17309 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5244 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
const View = react_native.View;
const QUEST_DOCK_COLLAPSED_HEIGHT = QuestDockConstants.QUEST_DOCK_COLLAPSED_HEIGHT;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
const PX_8 = nativeDefault.space.PX_8;
let c7 = "heading-sm/semibold";
let c8 = "body-sm/medium";
let closure_9 = QUEST_DOCK_COLLAPSED_HEIGHT - 2 * PX_8;
let obj = { wrapper: { alignItems: "center", display: "flex", flexDirection: "row", flexGrow: 1, flexShrink: 1, gap: 8, justifyContent: "center", padding: PX_8 }, progressIndicatorWrapper: { flexGrow: 0, flexShrink: 0 }, copy: { flexGrow: 1, flexShrink: 1, minWidth: 0 } };
let closure_10 = createStyles.createStyles(obj);
const memoResult = react.memo(function QuestDockEnrolledHeader() {
  let items;
  let items1;
  let obj12;
  let progress;
  let subtitle;
  let title;
  let tmp17;
  const obj = QuestDockCreativeContext;
  const questDockQuest = obj.useQuestDockQuest();
  const tmp4 = closure_10();
  const obj2 = hooks_QuestHooks;
  const questTaskDetails = obj2.useQuestTaskDetails(questDockQuest);
  const obj3 = hooks_QuestHooks;
  const first = _slicedToArray(obj3.useTaskPlatformScreen(questDockQuest, questTaskDetails), 1)[0];
  const obj4 = QuestCopyHooks;
  const questBarTitle = obj4.useQuestBarTitle(questDockQuest);
  const obj5 = QuestCopyHooks;
  const obj6 = { quest: questDockQuest, isExpanded: false, activeScreen: first, sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE };
  const questBarSubtitle = obj5.useQuestBarSubtitle(obj6);
  const obj7 = useQuestJoinServerBarCopy;
  const questJoinServerBarCopy = obj7.useQuestJoinServerBarCopy(questDockQuest);
  const obj8 = useScaledTextLineHeight;
  const scaledTextLineHeight = obj8.useScaledTextLineHeight(c7);
  const obj10 = { style: tmp4.wrapper, children: items };
  const obj11 = { style: tmp4.progressIndicatorWrapper, children: hasOwnProperty(tmp17, obj12) };
  const obj9 = useScaledTextLineHeight;
  const scaledTextLineHeight1 = obj9.useScaledTextLineHeight(c8);
  obj12 = { quest: questDockQuest, size: "x-sm", progress, loading: false, hasConfetti: true };
  progress = undefined;
  const tmp10 = c7;
  const tmp12 = c8;
  tmp17 = QuestProgressIndicatorDefault;
  if (questJoinServerBarCopy != null) {
    progress = questJoinServerBarCopy.progress;
  }
  if (progress == null) {
    progress = questTaskDetails.percentComplete;
  }
  items = [hasOwnProperty(View, obj11), ];
  const obj14 = { variant: tmp10, color: "mobile-text-heading-primary", lineClamp: 1, maxFontSizeMultiplier: 2, children: title };
  title = undefined;
  const obj13 = { style: tmp4.copy, children: items1 };
  const Text = tmp(5762).Text;
  if (questJoinServerBarCopy != null) {
    title = questJoinServerBarCopy.title;
  }
  if (title == null) {
    title = questBarTitle;
  }
  items1 = [hasOwnProperty(Text, obj14), ];
  let tmp16Result = null;
  if (scaledTextLineHeight + scaledTextLineHeight1 <= closure_9) {
    const obj15 = { variant: tmp12, color: "text-muted", lineClamp: 1, children: subtitle };
    subtitle = undefined;
    const Text2 = tmp(5762).Text;
    if (questJoinServerBarCopy != null) {
      subtitle = questJoinServerBarCopy.subtitle;
    }
    if (subtitle == null) {
      subtitle = questBarSubtitle;
    }
    tmp16Result = tmp16(Text2, obj15);
  }
  items1[1] = tmp16Result;
  items[1] = metroRequire(View, obj13);
  return metroRequire(View, obj10);
});
const result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockEnrolledHeader.tsx");

export default memoResult;
