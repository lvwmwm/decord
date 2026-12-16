// Module ID: 10528
// Function ID: 10529
// Name: BalanceWidgetPill
// Dependencies: [2, 10529, 10539, 10537, 10540]

// Module 10528 (BalanceWidgetPill)
import virtual_currency_BalanceWidgetPill from "virtual_currency/BalanceWidgetPill" /* 10529 */;
import BalanceCounter from "BalanceCounter" /* 10537 */;
import BalanceWidgetPillButton from "BalanceWidgetPillButton" /* 10539 */;
import BalanceWidgetActionSheetDefault from "BalanceWidgetActionSheet" /* 10540 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/virtual_currency/native/index.tsx");
const BalanceWidgetPillButton_export = BalanceWidgetPillButton.BalanceWidgetPillButton;
const BalanceCounter_export = BalanceCounter.BalanceCounter;

export const BalanceWidgetPill = virtual_currency_BalanceWidgetPill.BalanceWidgetPill;
export { BalanceWidgetPillButton_export as BalanceWidgetPillButton };
export { BalanceCounter_export as BalanceCounter };
export const BalanceWidgetActionSheet = BalanceWidgetActionSheetDefault;
