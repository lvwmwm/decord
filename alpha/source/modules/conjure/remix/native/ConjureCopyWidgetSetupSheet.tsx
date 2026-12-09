// Module ID: 10822
// Function ID: 10823
// Name: ConjureCopyWidgetSetupSheet
// Dependencies: [19, 502, 8738, 21, 5776, 5634, 7616, 10787, 7669, 7612, 1113, 4345, 6662, 2]
// Exports: showConjureCopyWidgetSetupSheet

// Module 10822 (ConjureCopyWidgetSetupSheet)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef4345 from "module_4345" /* 4345 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5634 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5776 */;
import BottomSheetTitleHeader2 from "BottomSheetTitleHeader" /* 7612 */;
import reactDefault from "react" /* 7616 */;
import ActionSheet2 from "ActionSheet" /* 7669 */;
import Constants from "Constants" /* 8738 */;
import useConjureCopyWidgetSetupDefault from "useConjureCopyWidgetSetup" /* 10787 */;
import react from "react" /* 19 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import size from "module_2" /* 2 */;

const ActionSheetActionCreatorsDefault = ActionSheetActionCreators;

function openOwnProfileWidgets() {
  const obj = { userId: AuthenticationStore.getId(), initialSection: UserProfileSections.WIDGETS };
  const tmp = showUserProfileActionSheetDefault;
  tmp(obj);
}
function close() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet(ConjureCopyWidgetSetupSheet_str);
}
class ConjureCopyWidgetSetupSheet {
  constructor(projectId) {
    let intl;
    projectId = projectId.projectId;
    const context = react.useContext(reactDefault);
    let transitionState;
    if (context != null) {
      transitionState = context.transitionState;
    }
    let tmp6 = null == transitionState;
    const tmpResult = useConjureCopyWidgetSetupDefault;
    if (!tmp6) {
      tmp6 = "visible" === transitionState;
    }
    tmpResult(projectId, tmp6, close, openOwnProfileWidgets);
    const ActionSheet = ActionSheet2.ActionSheet;
    ({ title: intl.string(_modDef4345.k3tQjA) });
    const BottomSheetTitleHeader = BottomSheetTitleHeader2.BottomSheetTitleHeader;
    intl = intl2.intl;
    return <ActionSheet header={null}>{null}</ActionSheet>;
  }
}
const UserProfileSections = Constants.UserProfileSections;
const jsx = Fragment.jsx;
const ConjureCopyWidgetSetupSheet_str = "ConjureCopyWidgetSetupSheet";
const result = size.fileFinishedImporting("modules/conjure/remix/native/ConjureCopyWidgetSetupSheet.tsx");

export default ConjureCopyWidgetSetupSheet;
export { openOwnProfileWidgets };
export function showConjureCopyWidgetSetupSheet(projectId) {
  const obj = { key: ConjureCopyWidgetSetupSheet_str, content: null };
  const showActionSheet = ActionSheetActionCreators.showActionSheet;
  ActionSheetActionCreators;
  showActionSheet(obj);
}
