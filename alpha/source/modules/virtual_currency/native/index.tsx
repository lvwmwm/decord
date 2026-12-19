// Module ID: 10529
// Function ID: 10530
// Name: BalanceWidgetPill
// Dependencies: [2, 10530, 10540, 10538, 10541]

// Module 10529 (BalanceWidgetPill)
import virtual_currency_BalanceWidgetPill from "virtual_currency/BalanceWidgetPill" /* 10530 */;
import BalanceCounter from "BalanceCounter" /* 10538 */;
import BalanceWidgetPillButton from "BalanceWidgetPillButton" /* 10540 */;
import BalanceWidgetActionSheetDefault from "BalanceWidgetActionSheet" /* 10541 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/virtual_currency/native/index.tsx");
const BalanceWidgetPillButton_export = BalanceWidgetPillButton.BalanceWidgetPillButton;
const BalanceCounter_export = BalanceCounter.BalanceCounter;

export const BalanceWidgetPill = virtual_currency_BalanceWidgetPill.BalanceWidgetPill;
export { BalanceWidgetPillButton_export as BalanceWidgetPillButton };
export { BalanceCounter_export as BalanceCounter };
export const BalanceWidgetActionSheet = BalanceWidgetActionSheetDefault;
