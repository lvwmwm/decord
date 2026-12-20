// Module ID: 17576
// Function ID: 17577
// Name: QuestJoinServerSheet
// Dependencies: [19, 21, 5299, 575, 8799, 7720, 7725, 1114, 17577, 2]
// Exports: default

// Module 17576 (QuestJoinServerSheet)
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1114 */;
import Sheet_BottomSheet from "Sheet/BottomSheet" /* 7720 */;
import ActionSheetHeaderBar2 from "ActionSheetHeaderBar" /* 7725 */;
import react2 from "react" /* 8799 */;
import QuestJoinServerContentDefault from "QuestJoinServerContent" /* 17577 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let obj2;
({ jsx: c3, jsxs: closure_4 } = Fragment);
let obj = { surface: obj2 };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
let closure_5 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/quests/native/QuestJoinServer/QuestJoinServerSheet.tsx");

export default function QuestJoinServerSheet(quest) {
  let bottomSheetClose;
  let bottomSheetRef;
  let intl;
  let items;
  quest = quest.quest;
  const sourceQuestContent = quest.sourceQuestContent;
  const tmp = closure_5();
  const obj = react2;
  const bottomSheetRef1 = obj.useBottomSheetRef();
  ({ bottomSheetRef, bottomSheetClose } = bottomSheetRef1);
  const obj2 = Sheet_BottomSheet;
  const bottomSheetWidth = obj2.useBottomSheetWidth();
  const obj3 = { ref: bottomSheetRef, handleDisabled: true, startExpanded: true, backgroundStyles: tmp.surface, children: items };
  const BottomSheet = Sheet_BottomSheet.BottomSheet;
  const obj4 = { accessibilityLabel: intl.string(intl2.t.vYpV58), onPress: bottomSheetClose };
  const ActionSheetHeaderBar = ActionSheetHeaderBar2.ActionSheetHeaderBar;
  intl = intl2.intl;
  items = [_false(ActionSheetHeaderBar, obj4), _false(QuestJoinServerContentDefault, { quest, sourceQuestContent, width: bottomSheetWidth }, quest.id)];
  return React3(BottomSheet, obj3);
};
