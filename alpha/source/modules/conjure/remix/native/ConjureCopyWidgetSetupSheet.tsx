// Module ID: 10859
// Function ID: 10860
// Name: ConjureCopyWidgetSetupSheet
// Dependencies: [19, 502, 8774, 21, 5810, 5668, 7650, 10824, 7703, 7646, 1113, 4379, 6696, 2]
// Exports: showConjureCopyWidgetSetupSheet

// Module 10859 (ConjureCopyWidgetSetupSheet)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef4379 from "module_4379" /* 4379 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5668 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5810 */;
import BottomSheetTitleHeader2 from "BottomSheetTitleHeader" /* 7646 */;
import reactDefault from "react" /* 7650 */;
import ActionSheet2 from "ActionSheet" /* 7703 */;
import Constants from "Constants" /* 8774 */;
import useConjureCopyWidgetSetupDefault from "useConjureCopyWidgetSetup" /* 10824 */;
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
    ({ title: intl.string(_modDef4379.k3tQjA) });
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
