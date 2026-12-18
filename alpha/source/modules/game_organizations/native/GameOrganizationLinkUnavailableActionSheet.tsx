// Module ID: 12570
// Function ID: 12571
// Name: GameOrganizationLinkUnavailableActionSheet
// Dependencies: [21, 10916, 7747, 1114, 2704, 2]
// Exports: default

// Module 12570 (GameOrganizationLinkUnavailableActionSheet)
import Fragment from "Fragment" /* 21 */;
import intl3 from "intl" /* 1114 */;
import _modDef2704 from "module_2704" /* 2704 */;
import PromoSheet2 from "PromoSheet" /* 10916 */;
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
    formatToPlainStringResult = intl2.formatToPlainString(_modDef2704.yoPvEj, obj2);
  }
  return tmp(PromoSheet, obj);
};
