// Module ID: 9502
// Function ID: 9503
// Name: BalanceWidgetPill
// Dependencies: [2, 9503, 9513, 9511, 9517]

// Module 9502 (BalanceWidgetPill)
import virtual_currency_BalanceWidgetPill from "virtual_currency/BalanceWidgetPill" /* 9503 */;
import BalanceCounter from "BalanceCounter" /* 9511 */;
import BalanceWidgetPillButton from "BalanceWidgetPillButton" /* 9513 */;
import BalanceWidgetActionSheetDefault from "BalanceWidgetActionSheet" /* 9517 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/virtual_currency/native/index.tsx");
const BalanceWidgetPillButton_export = BalanceWidgetPillButton.BalanceWidgetPillButton;
const BalanceCounter_export = BalanceCounter.BalanceCounter;

export const BalanceWidgetPill = virtual_currency_BalanceWidgetPill.BalanceWidgetPill;
export { BalanceWidgetPillButton_export as BalanceWidgetPillButton };
export { BalanceCounter_export as BalanceCounter };
export const BalanceWidgetActionSheet = BalanceWidgetActionSheetDefault;
