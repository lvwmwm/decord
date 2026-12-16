// Module ID: 10526
// Function ID: 10527
// Name: BalanceWidgetPill
// Dependencies: [2, 10527, 10537, 10535, 10538]

// Module 10526 (BalanceWidgetPill)
import virtual_currency_BalanceWidgetPill from "virtual_currency/BalanceWidgetPill" /* 10527 */;
import BalanceCounter from "BalanceCounter" /* 10535 */;
import BalanceWidgetPillButton from "BalanceWidgetPillButton" /* 10537 */;
import BalanceWidgetActionSheetDefault from "BalanceWidgetActionSheet" /* 10538 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/virtual_currency/native/index.tsx");
const BalanceWidgetPillButton_export = BalanceWidgetPillButton.BalanceWidgetPillButton;
const BalanceCounter_export = BalanceCounter.BalanceCounter;

export const BalanceWidgetPill = virtual_currency_BalanceWidgetPill.BalanceWidgetPill;
export { BalanceWidgetPillButton_export as BalanceWidgetPillButton };
export { BalanceCounter_export as BalanceCounter };
export const BalanceWidgetActionSheet = BalanceWidgetActionSheetDefault;
