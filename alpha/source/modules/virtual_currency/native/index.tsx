// Module ID: 10337
// Function ID: 10338
// Name: BalanceWidgetPill
// Dependencies: [2, 10338, 10348, 10346, 10349]

// Module 10337 (BalanceWidgetPill)
import virtual_currency_BalanceWidgetPill from "virtual_currency/BalanceWidgetPill" /* 10338 */;
import BalanceCounter from "BalanceCounter" /* 10346 */;
import BalanceWidgetPillButton from "BalanceWidgetPillButton" /* 10348 */;
import BalanceWidgetActionSheetDefault from "BalanceWidgetActionSheet" /* 10349 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/virtual_currency/native/index.tsx");
const BalanceWidgetPillButton_export = BalanceWidgetPillButton.BalanceWidgetPillButton;
const BalanceCounter_export = BalanceCounter.BalanceCounter;

export const BalanceWidgetPill = virtual_currency_BalanceWidgetPill.BalanceWidgetPill;
export { BalanceWidgetPillButton_export as BalanceWidgetPillButton };
export { BalanceCounter_export as BalanceCounter };
export const BalanceWidgetActionSheet = BalanceWidgetActionSheetDefault;
