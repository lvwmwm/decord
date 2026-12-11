// Module ID: 10432
// Function ID: 10433
// Name: BalanceWidgetPill
// Dependencies: [2, 10433, 10443, 10441, 10444]

// Module 10432 (BalanceWidgetPill)
import virtual_currency_BalanceWidgetPill from "virtual_currency/BalanceWidgetPill" /* 10433 */;
import BalanceCounter from "BalanceCounter" /* 10441 */;
import BalanceWidgetPillButton from "BalanceWidgetPillButton" /* 10443 */;
import BalanceWidgetActionSheetDefault from "BalanceWidgetActionSheet" /* 10444 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/virtual_currency/native/index.tsx");
const BalanceWidgetPillButton_export = BalanceWidgetPillButton.BalanceWidgetPillButton;
const BalanceCounter_export = BalanceCounter.BalanceCounter;

export const BalanceWidgetPill = virtual_currency_BalanceWidgetPill.BalanceWidgetPill;
export { BalanceWidgetPillButton_export as BalanceWidgetPillButton };
export { BalanceCounter_export as BalanceCounter };
export const BalanceWidgetActionSheet = BalanceWidgetActionSheetDefault;
