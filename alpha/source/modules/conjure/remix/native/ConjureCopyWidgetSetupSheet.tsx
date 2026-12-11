// Module ID: 10870
// Function ID: 10871
// Name: ConjureCopyWidgetSetupSheet
// Dependencies: [19, 502, 8785, 21, 5813, 5671, 7655, 10833, 7708, 7651, 1113, 4381, 6701, 2]
// Exports: showConjureCopyWidgetSetupSheet

// Module 10870 (ConjureCopyWidgetSetupSheet)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5671 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5813 */;
import BottomSheetTitleHeader2 from "BottomSheetTitleHeader" /* 7651 */;
import reactDefault from "react" /* 7655 */;
import ActionSheet2 from "ActionSheet" /* 7708 */;
import Constants from "Constants" /* 8785 */;
import useConjureCopyWidgetSetupDefault from "useConjureCopyWidgetSetup" /* 10833 */;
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
    ({ title: intl.string(_modDef4381.k3tQjA) });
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
