// Module ID: 16451
// Function ID: 16452
// Name: shareGuardianConnectLink
// Dependencies: [8272, 8749, 1112, 2867, 2]
// Exports: shareGuardianConnectLink

// Module 16451 (shareGuardianConnectLink)
import intl2 from "intl" /* 1112 */;
import _modDef2867 from "module_2867" /* 2867 */;
import FamilyCenterConstants from "FamilyCenterConstants" /* 8272 */;
import showShareActionSheet2 from "showShareActionSheet" /* 8749 */;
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
  const obj = { message: intl.formatToPlainString(_modDef2867.lVD5Nd, { username, url: tmp }) };
  const showShareActionSheet = showShareActionSheet2.showShareActionSheet;
  showShareActionSheet2;
  intl = intl2.intl;
  showShareActionSheet(obj, "Family Center Connect Guardian");
}
