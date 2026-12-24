// Module ID: 12877
// Function ID: 12878
// Name: openConjureSharedProjectRemixSheet
// Dependencies: [19, 21, 11269, 5834, 11021, 2]
// Exports: default

// Module 12877 (openConjureSharedProjectRemixSheet)
import Fragment from "Fragment" /* 21 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5834 */;
import ConjureRemixSheet from "ConjureRemixSheet" /* 11021 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11269 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const ConjureRemixSheetDefault = ConjureRemixSheet;

function openRemixed(arg0) {
  openConjureHomeScreenDefault(arg0, { entryPoint: "remix" });
}
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/conjure/share/native/openConjureSharedProjectRemixSheet.tsx");

export default function openConjureSharedProjectRemixSheet(project, currentGuildId, arg2, stackingBehavior) {
  let closeParentSheet;
  let obj2;
  let str;
  let tmp4;
  let tmp5;
  let tmp = arg2;
  if (arg2 === undefined) {
    tmp = null;
  }
  const tmp3 = ActionSheetActionCreators;
  const showActionSheet = tmp3.showActionSheet;
  const obj = { key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY, stackingBehavior: str, content: tmp4(tmp5, obj2) };
  str = undefined;
  if (stackingBehavior != null) {
    str = stackingBehavior.stackingBehavior;
  }
  if (str == null) {
    str = "replaceTopSheet";
  }
  obj2 = { project, currentGuildId, onRemixed: openRemixed, closeParentSheet, shareTicket: tmp };
  closeParentSheet = undefined;
  tmp4 = jsx;
  tmp5 = ConjureRemixSheetDefault;
  if (stackingBehavior != null) {
    closeParentSheet = stackingBehavior.closeParentSheet;
  }
  showActionSheet(obj);
};
