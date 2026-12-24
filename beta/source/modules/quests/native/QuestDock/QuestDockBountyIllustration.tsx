// Module ID: 17776
// Function ID: 17777
// Name: QuestDockBountyIllustration
// Dependencies: [19, 17, 5397, 17665, 21, 5396, 504, 17777, 17662, 6119, 17778, 2]

// Module 17776 (QuestDockBountyIllustration)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import get_initialized from "get initialized" /* 504 */;
import FastImageDefault from "FastImage" /* 6119 */;
import QuestDockHooks from "QuestDockHooks" /* 17662 */;
import useIsQuestDockContentVisibleDefault from "useIsQuestDockContentVisible" /* 17777 */;
import _modDef17778 from "module_17778" /* 17778 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5397 */;
import QuestDockConstants from "QuestDockConstants" /* 17665 */;
import createStyles from "createStyles" /* 5396 */;
import size_mod from "module_2" /* 2 */;

let QUEST_DOCK_COLLAPSED_HEADER_PADDING_RIGHT;
let QUEST_DOCK_COLLAPSED_HEIGHT;
let size;
const View = react_native.View;
({ QUEST_DOCK_COLLAPSED_HEADER_PADDING_RIGHT, QUEST_DOCK_COLLAPSED_HEIGHT } = QuestDockConstants);
const jsx = Fragment.jsx;
let obj = { illustration: size, fill: { flex: 1 } };
size = { marginRight: -QUEST_DOCK_COLLAPSED_HEADER_PADDING_RIGHT + 5, width: 120, height: 70, marginBottom: QUEST_DOCK_COLLAPSED_HEIGHT - 70 };
let closure_6 = createStyles.createStyles(obj);
const memoResult = react.memo(function QuestDockBountyIllustration() {
  let useReducedMotion;
  const tmp = closure_6();
  const items = [AccessibilityStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  let tmp3 = useIsQuestDockContentVisibleDefault();
  const obj2 = QuestDockHooks;
  const isQuestDockExpanded = obj2.useIsQuestDockExpanded();
  const obj5 = { uri: _modDef17778 };
  FastImageDefault;
  if (tmp3) {
    tmp3 = !isQuestDockExpanded;
  }
  if (tmp3) {
    tmp3 = !stateFromStores;
  }
  return <tmp6 style={tmp.illustration} pointerEvents="none" accessible={false} importantForAccessibility="no-hide-descendants">{null}</tmp6>;
});
size = size_mod;
const result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockBountyIllustration.tsx");

export default memoResult;
export const QUEST_DOCK_BOUNTY_ILLUSTRATION_RESERVED_WIDTH = 95;
