// Module ID: 10373
// Function ID: 10374
// Name: BalanceWidgetPill
// Dependencies: [2, 10374, 10384, 10382, 10385]

// Module 10373 (BalanceWidgetPill)
import virtual_currency_BalanceWidgetPill from "virtual_currency/BalanceWidgetPill" /* 10374 */;
import BalanceCounter from "BalanceCounter" /* 10382 */;
import BalanceWidgetPillButton from "BalanceWidgetPillButton" /* 10384 */;
import BalanceWidgetActionSheetDefault from "BalanceWidgetActionSheet" /* 10385 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/virtual_currency/native/index.tsx");
const BalanceWidgetPillButton_export = BalanceWidgetPillButton.BalanceWidgetPillButton;
const BalanceCounter_export = BalanceCounter.BalanceCounter;

export const BalanceWidgetPill = virtual_currency_BalanceWidgetPill.BalanceWidgetPill;
export { BalanceWidgetPillButton_export as BalanceWidgetPillButton };
export { BalanceCounter_export as BalanceCounter };
export const BalanceWidgetActionSheet = BalanceWidgetActionSheetDefault;
