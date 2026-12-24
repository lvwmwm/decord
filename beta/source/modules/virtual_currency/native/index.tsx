// Module ID: 10642
// Function ID: 10643
// Name: BalanceWidgetPill
// Dependencies: [2, 10643, 10653, 10651, 10654]

// Module 10642 (BalanceWidgetPill)
import virtual_currency_BalanceWidgetPill from "virtual_currency/BalanceWidgetPill" /* 10643 */;
import BalanceCounter from "BalanceCounter" /* 10651 */;
import BalanceWidgetPillButton from "BalanceWidgetPillButton" /* 10653 */;
import BalanceWidgetActionSheetDefault from "BalanceWidgetActionSheet" /* 10654 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/virtual_currency/native/index.tsx");
const BalanceWidgetPillButton_export = BalanceWidgetPillButton.BalanceWidgetPillButton;
const BalanceCounter_export = BalanceCounter.BalanceCounter;

export const BalanceWidgetPill = virtual_currency_BalanceWidgetPill.BalanceWidgetPill;
export { BalanceWidgetPillButton_export as BalanceWidgetPillButton };
export { BalanceCounter_export as BalanceCounter };
export const BalanceWidgetActionSheet = BalanceWidgetActionSheetDefault;
