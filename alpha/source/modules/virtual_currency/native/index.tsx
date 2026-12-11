// Module ID: 10441
// Function ID: 10442
// Name: BalanceWidgetPill
// Dependencies: [2, 10442, 10452, 10450, 10453]

// Module 10441 (BalanceWidgetPill)
import virtual_currency_BalanceWidgetPill from "virtual_currency/BalanceWidgetPill" /* 10442 */;
import BalanceCounter from "BalanceCounter" /* 10450 */;
import BalanceWidgetPillButton from "BalanceWidgetPillButton" /* 10452 */;
import BalanceWidgetActionSheetDefault from "BalanceWidgetActionSheet" /* 10453 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/virtual_currency/native/index.tsx");
const BalanceWidgetPillButton_export = BalanceWidgetPillButton.BalanceWidgetPillButton;
const BalanceCounter_export = BalanceCounter.BalanceCounter;

export const BalanceWidgetPill = virtual_currency_BalanceWidgetPill.BalanceWidgetPill;
export { BalanceWidgetPillButton_export as BalanceWidgetPillButton };
export { BalanceCounter_export as BalanceCounter };
export const BalanceWidgetActionSheet = BalanceWidgetActionSheetDefault;
