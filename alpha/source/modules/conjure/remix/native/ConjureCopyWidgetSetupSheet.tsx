// Module ID: 10883
// Function ID: 10884
// Name: ConjureCopyWidgetSetupSheet
// Dependencies: [19, 21, 5671, 7656, 10842, 10873, 7709, 7652, 1113, 4381, 6702, 2]
// Exports: showConjureCopyWidgetSetupSheet

// Module 10883 (ConjureCopyWidgetSetupSheet)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5671 */;
import BottomSheetTitleHeader2 from "BottomSheetTitleHeader" /* 7652 */;
import reactDefault from "react" /* 7656 */;
import ActionSheet2 from "ActionSheet" /* 7709 */;
import useConjureCopyWidgetSetupDefault from "useConjureCopyWidgetSetup" /* 10842 */;
import openConjureDestination from "openConjureDestination" /* 10873 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const ActionSheetActionCreatorsDefault = ActionSheetActionCreators;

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
    tmpResult(projectId, tmp6, close, openConjureDestination.openOwnProfileWidgets);
    const ActionSheet = ActionSheet2.ActionSheet;
    ({ title: intl.string(_modDef4381.k3tQjA) });
    const BottomSheetTitleHeader = BottomSheetTitleHeader2.BottomSheetTitleHeader;
    intl = intl2.intl;
    return <ActionSheet header={null}>{null}</ActionSheet>;
  }
}
const jsx = Fragment.jsx;
const ConjureCopyWidgetSetupSheet_str = "ConjureCopyWidgetSetupSheet";
const result = size.fileFinishedImporting("modules/conjure/remix/native/ConjureCopyWidgetSetupSheet.tsx");

export default ConjureCopyWidgetSetupSheet;
export function showConjureCopyWidgetSetupSheet(projectId) {
  const obj = { key: ConjureCopyWidgetSetupSheet_str, content: null };
  const showActionSheet = ActionSheetActionCreators.showActionSheet;
  ActionSheetActionCreators;
  showActionSheet(obj);
}
