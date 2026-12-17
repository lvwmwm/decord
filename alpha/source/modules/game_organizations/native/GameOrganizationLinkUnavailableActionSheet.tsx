// Module ID: 12540
// Function ID: 12541
// Name: GameOrganizationLinkUnavailableActionSheet
// Dependencies: [21, 10898, 7737, 1114, 2696, 2]
// Exports: default

// Module 12540 (GameOrganizationLinkUnavailableActionSheet)
import Fragment from "Fragment" /* 21 */;
import intl3 from "intl" /* 1114 */;
import _modDef2696 from "module_2696" /* 2696 */;
import PromoSheet2 from "PromoSheet" /* 10898 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/game_organizations/native/GameOrganizationLinkUnavailableActionSheet.tsx");

export default function GameOrganizationLinkUnavailableActionSheet(arg0) {
  let formatToPlainStringResult;
  let gameName;
  let intl;
  let status;
  ({ gameName, status } = arg0);
  const obj = { header: null, title: intl.string(intl3.t.R0RpRX), description: formatToPlainStringResult };
  const PromoSheet = PromoSheet2.PromoSheet;
  intl = intl3.intl;
  formatToPlainStringResult = undefined;
  const tmp = jsx;
  if ("link_unavailable" === status) {
    const intl2 = intl3.intl;
    const obj2 = { gameName };
    formatToPlainStringResult = intl2.formatToPlainString(_modDef2696.yoPvEj, obj2);
  }
  return tmp(PromoSheet, obj);
};
