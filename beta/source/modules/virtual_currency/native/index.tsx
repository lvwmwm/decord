// Module ID: 10449
// Function ID: 10450
// Name: BalanceWidgetPill
// Dependencies: [2, 10450, 10460, 10458, 10461]

// Module 10449 (BalanceWidgetPill)
import virtual_currency_BalanceWidgetPill from "virtual_currency/BalanceWidgetPill" /* 10450 */;
import BalanceCounter from "BalanceCounter" /* 10458 */;
import BalanceWidgetPillButton from "BalanceWidgetPillButton" /* 10460 */;
import BalanceWidgetActionSheetDefault from "BalanceWidgetActionSheet" /* 10461 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/virtual_currency/native/index.tsx");
const BalanceWidgetPillButton_export = BalanceWidgetPillButton.BalanceWidgetPillButton;
const BalanceCounter_export = BalanceCounter.BalanceCounter;

export const BalanceWidgetPill = virtual_currency_BalanceWidgetPill.BalanceWidgetPill;
export { BalanceWidgetPillButton_export as BalanceWidgetPillButton };
export { BalanceCounter_export as BalanceCounter };
export const BalanceWidgetActionSheet = BalanceWidgetActionSheetDefault;
