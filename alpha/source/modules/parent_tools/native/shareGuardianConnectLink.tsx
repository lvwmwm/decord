// Module ID: 15659
// Function ID: 15660
// Name: shareGuardianConnectLink
// Dependencies: [8417, 9090, 1114, 2870, 2]
// Exports: shareGuardianConnectLink

// Module 15659 (shareGuardianConnectLink)
import intl2 from "intl" /* 1114 */;
import _modDef2870 from "module_2870" /* 2870 */;
import FamilyCenterConstants from "FamilyCenterConstants" /* 8417 */;
import showShareActionSheet2 from "showShareActionSheet" /* 9090 */;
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
  const obj = { message: intl.formatToPlainString(_modDef2870.lVD5Nd, { username, url: tmp }) };
  const showShareActionSheet = showShareActionSheet2.showShareActionSheet;
  showShareActionSheet2;
  intl = intl2.intl;
  showShareActionSheet(obj, "Family Center Connect Guardian");
}
