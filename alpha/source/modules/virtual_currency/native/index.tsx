// Module ID: 10556
// Function ID: 10557
// Name: BalanceWidgetPill
// Dependencies: [2, 10557, 10567, 10565, 10568]

// Module 10556 (BalanceWidgetPill)
import virtual_currency_BalanceWidgetPill from "virtual_currency/BalanceWidgetPill" /* 10557 */;
import BalanceCounter from "BalanceCounter" /* 10565 */;
import BalanceWidgetPillButton from "BalanceWidgetPillButton" /* 10567 */;
import BalanceWidgetActionSheetDefault from "BalanceWidgetActionSheet" /* 10568 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/virtual_currency/native/index.tsx");
const BalanceWidgetPillButton_export = BalanceWidgetPillButton.BalanceWidgetPillButton;
const BalanceCounter_export = BalanceCounter.BalanceCounter;

export const BalanceWidgetPill = virtual_currency_BalanceWidgetPill.BalanceWidgetPill;
export { BalanceWidgetPillButton_export as BalanceWidgetPillButton };
export { BalanceCounter_export as BalanceCounter };
export const BalanceWidgetActionSheet = BalanceWidgetActionSheetDefault;
