// Module ID: 10646
// Function ID: 10647
// Name: BalanceWidgetPill
// Dependencies: [2, 10647, 10657, 10655, 10658]

// Module 10646 (BalanceWidgetPill)
import virtual_currency_BalanceWidgetPill from "virtual_currency/BalanceWidgetPill" /* 10647 */;
import BalanceCounter from "BalanceCounter" /* 10655 */;
import BalanceWidgetPillButton from "BalanceWidgetPillButton" /* 10657 */;
import BalanceWidgetActionSheetDefault from "BalanceWidgetActionSheet" /* 10658 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/virtual_currency/native/index.tsx");
const BalanceWidgetPillButton_export = BalanceWidgetPillButton.BalanceWidgetPillButton;
const BalanceCounter_export = BalanceCounter.BalanceCounter;

export const BalanceWidgetPill = virtual_currency_BalanceWidgetPill.BalanceWidgetPill;
export { BalanceWidgetPillButton_export as BalanceWidgetPillButton };
export { BalanceCounter_export as BalanceCounter };
export const BalanceWidgetActionSheet = BalanceWidgetActionSheetDefault;
