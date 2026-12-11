// Module ID: 17285
// Function ID: 17286
// Name: QuestDockBountyIllustration
// Dependencies: [19, 17, 5239, 17183, 21, 5238, 504, 17286, 17180, 5955, 17287, 2]

// Module 17285 (QuestDockBountyIllustration)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import get_initialized from "get initialized" /* 504 */;
import FastImageDefault from "FastImage" /* 5955 */;
import QuestDockHooks from "QuestDockHooks" /* 17180 */;
import useIsQuestDockContentVisibleDefault from "useIsQuestDockContentVisible" /* 17286 */;
import _modDef17287 from "module_17287" /* 17287 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5239 */;
import QuestDockConstants from "QuestDockConstants" /* 17183 */;
import createStyles from "createStyles" /* 5238 */;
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
  const obj5 = { uri: _modDef17287 };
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
