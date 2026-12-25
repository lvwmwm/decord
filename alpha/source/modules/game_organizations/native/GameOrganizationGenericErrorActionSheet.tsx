// Module ID: 21155
// Function ID: 21156
// Name: GameOrganizationGenericErrorActionSheet
// Dependencies: [21130, 21, 11007, 7817, 1114, 2771, 21156, 5939, 5834, 2]
// Exports: default

// Module 21155 (GameOrganizationGenericErrorActionSheet)
import Fragment from "Fragment" /* 21 */;
import intl4 from "intl" /* 1114 */;
import _modDef2771 from "module_2771" /* 2771 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import PromoSheet2 from "PromoSheet" /* 11007 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21130 */;
import getGameOrganizationServerErrorMessageDefault from "getGameOrganizationServerErrorMessage" /* 21156 */;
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
  const Button = tmp2(5939).Button;
  intl3 = tmp2(1114).intl;
  return <PromoSheet header={null} title={intl.string(_modDef2771["qt/+EX"])} description={stringResult} actions={null} />;
};
