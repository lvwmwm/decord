// Module ID: 10219
// Function ID: 10220
// Name: BalanceWidgetPill
// Dependencies: [2, 10220, 10230, 10228, 10231]

// Module 10219 (BalanceWidgetPill)
import virtual_currency_BalanceWidgetPill from "virtual_currency/BalanceWidgetPill" /* 10220 */;
import BalanceCounter from "BalanceCounter" /* 10228 */;
import BalanceWidgetPillButton from "BalanceWidgetPillButton" /* 10230 */;
import BalanceWidgetActionSheetDefault from "BalanceWidgetActionSheet" /* 10231 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/virtual_currency/native/index.tsx");
const BalanceWidgetPillButton_export = BalanceWidgetPillButton.BalanceWidgetPillButton;
const BalanceCounter_export = BalanceCounter.BalanceCounter;

export const BalanceWidgetPill = virtual_currency_BalanceWidgetPill.BalanceWidgetPill;
export { BalanceWidgetPillButton_export as BalanceWidgetPillButton };
export { BalanceCounter_export as BalanceCounter };
export const BalanceWidgetActionSheet = BalanceWidgetActionSheetDefault;
