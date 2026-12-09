// Module ID: 16858
// Function ID: 16859
// Name: shareGuardianConnectLink
// Dependencies: [8301, 8962, 1113, 2877, 2]
// Exports: shareGuardianConnectLink

// Module 16858 (shareGuardianConnectLink)
import intl2 from "intl" /* 1113 */;
import _modDef2877 from "module_2877" /* 2877 */;
import FamilyCenterConstants from "FamilyCenterConstants" /* 8301 */;
import showShareActionSheet2 from "showShareActionSheet" /* 8962 */;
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
  const obj = { message: intl.formatToPlainString(_modDef2877.lVD5Nd, { username, url: tmp }) };
  const showShareActionSheet = showShareActionSheet2.showShareActionSheet;
  showShareActionSheet2;
  intl = intl2.intl;
  showShareActionSheet(obj, "Family Center Connect Guardian");
}
