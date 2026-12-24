// Module ID: 15789
// Function ID: 15790
// Name: shareGuardianConnectLink
// Dependencies: [8519, 9211, 1114, 2935, 2]
// Exports: shareGuardianConnectLink

// Module 15789 (shareGuardianConnectLink)
import intl2 from "intl" /* 1114 */;
import _modDef2935 from "module_2935" /* 2935 */;
import FamilyCenterConstants from "FamilyCenterConstants" /* 8519 */;
import showShareActionSheet2 from "showShareActionSheet" /* 9211 */;
import size from "module_2" /* 2 */;

let closure_3 = FamilyCenterConstants.FAMILY_CENTER_REQUEST_QR_CODE_URL;
const result = size.fileFinishedImporting("modules/parent_tools/native/shareGuardianConnectLink.tsx");

export function shareGuardianConnectLink(stateFromStores, linkCode) {
  let intl;
  let username = stateFromStores.globalName;
  const tmp = closure_3(stateFromStores.id, linkCode);
  if (username == null) {
    username = stateFromStores.username;
  }
  const obj = { message: intl.formatToPlainString(_modDef2935.lVD5Nd, { username, url: tmp }) };
  const showShareActionSheet = showShareActionSheet2.showShareActionSheet;
  showShareActionSheet2;
  intl = intl2.intl;
  showShareActionSheet(obj, "Family Center Connect Guardian");
}
