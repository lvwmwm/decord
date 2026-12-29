// Module ID: 21184
// Function ID: 21185
// Name: GameOrganizationGenericErrorActionSheet
// Dependencies: [21159, 21, 11008, 7818, 1114, 2771, 21185, 5940, 5835, 2]
// Exports: default

// Module 21184 (GameOrganizationGenericErrorActionSheet)
import Fragment from "Fragment" /* 21 */;
import intl4 from "intl" /* 1114 */;
import _modDef2771 from "module_2771" /* 2771 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import PromoSheet2 from "PromoSheet" /* 11008 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21159 */;
import getGameOrganizationServerErrorMessageDefault from "getGameOrganizationServerErrorMessage" /* 21185 */;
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
  const Button = tmp2(5940).Button;
  intl3 = tmp2(1114).intl;
  return <PromoSheet header={null} title={intl.string(_modDef2771["qt/+EX"])} description={stringResult} actions={null} />;
};
