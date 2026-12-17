// Module ID: 21003
// Function ID: 21004
// Name: GameOrganizationGenericErrorActionSheet
// Dependencies: [20978, 21, 10898, 7737, 1114, 2698, 21004, 5860, 5755, 2]
// Exports: default

// Module 21003 (GameOrganizationGenericErrorActionSheet)
import Fragment from "Fragment" /* 21 */;
import intl4 from "intl" /* 1114 */;
import _modDef2698 from "module_2698" /* 2698 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import PromoSheet2 from "PromoSheet" /* 10898 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20978 */;
import getGameOrganizationServerErrorMessageDefault from "getGameOrganizationServerErrorMessage" /* 21004 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.GAME_ORGANIZATION_GENERIC_ERROR_ACTION_SHEET_KEY;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/game_organizations/native/GameOrganizationGenericErrorActionSheet.tsx");

export default function GameOrganizationGenericErrorActionSheet(error) {
  let intl3;
  error = error.error;
  const PromoSheet = PromoSheet2.PromoSheet;
  const intl = intl4.intl;
  let stringResult = getGameOrganizationServerErrorMessageDefault(error);
  if (stringResult == null) {
    const intl2 = tmp2(1114).intl;
    stringResult = intl2.string(tmp2(1114).t.ZUEGFn);
  }
  ({
    text: intl3.string(intl4.t.cpT0Cq),
    size: "lg",
    onPress() {
      const obj = ActionSheetActionCreatorsDefault;
      return obj.hideActionSheet(closure_1_3);
    }
  });
  const Button = tmp2(5860).Button;
  intl3 = tmp2(1114).intl;
  return <PromoSheet header={null} title={intl.string(_modDef2698["qt/+EX"])} description={stringResult} actions={null} />;
};
