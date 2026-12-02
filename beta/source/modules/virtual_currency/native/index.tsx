// Module ID: 9501
// Function ID: 9502
// Name: BalanceWidgetPill
// Dependencies: [2, 9502, 9512, 9510, 9516]

// Module 9501 (BalanceWidgetPill)
import virtual_currency_BalanceWidgetPill from "virtual_currency/BalanceWidgetPill" /* 9502 */;
import BalanceCounter from "BalanceCounter" /* 9510 */;
import BalanceWidgetPillButton from "BalanceWidgetPillButton" /* 9512 */;
import BalanceWidgetActionSheetDefault from "BalanceWidgetActionSheet" /* 9516 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/virtual_currency/native/index.tsx");
const BalanceWidgetPillButton_export = BalanceWidgetPillButton.BalanceWidgetPillButton;
const BalanceCounter_export = BalanceCounter.BalanceCounter;

export const BalanceWidgetPill = virtual_currency_BalanceWidgetPill.BalanceWidgetPill;
export { BalanceWidgetPillButton_export as BalanceWidgetPillButton };
export { BalanceCounter_export as BalanceCounter };
export const BalanceWidgetActionSheet = BalanceWidgetActionSheetDefault;
