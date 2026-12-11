// Module ID: 17275
// Function ID: 17276
// Name: QuestBottomSheetTaskSelect
// Dependencies: [19, 6106, 21, 6947, 6856, 9585, 1113, 7919, 2]
// Exports: default

// Module 17275 (QuestBottomSheetTaskSelect)
import QuestConstants from "QuestConstants" /* 6106 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
const QuestTaskPlatform = QuestConstants.QuestTaskPlatform;
({ jsx: c3, jsxs: closure_4 } = Fragment);
const result = size.fileFinishedImporting("modules/quests/native/QuestBottomSheet/QuestBottomSheetTaskSelect.tsx");

export default function QuestBottomSheetTaskSelect(onTaskSelect) {
  let intl;
  let intl2;
  let items;
  onTaskSelect = onTaskSelect.onTaskSelect;
  const obj = { hasIcons: true, children: items };
  const TableRowGroup = onTaskSelect(6947).TableRowGroup;
  const obj2 = {
    arrow: true,
    icon: closure_3(onTaskSelect(9585).ScreenIcon, {}),
    label: intl.string(onTaskSelect(1113).t["QXc01+"]),
    onPress() {
      let tmpResult;
      if (onTaskSelect != null) {
        tmpResult = tmp(QuestTaskPlatform.DESKTOP);
      }
      return tmpResult;
    }
  };
  const TableRow = onTaskSelect(6856).TableRow;
  intl = onTaskSelect(1113).intl;
  items = [closure_3(TableRow, obj2), ];
  const obj3 = {
    arrow: true,
    icon: closure_3(onTaskSelect(7919).GameControllerIcon, {}),
    label: intl2.string(onTaskSelect(1113).t["8lAfuB"]),
    onPress() {
      let tmpResult;
      if (onTaskSelect != null) {
        tmpResult = tmp(QuestTaskPlatform.CONSOLE);
      }
      return tmpResult;
    }
  };
  const TableRow2 = onTaskSelect(6856).TableRow;
  intl2 = onTaskSelect(1113).intl;
  items[1] = closure_3(TableRow2, obj3);
  return closure_4(TableRowGroup, obj);
};
