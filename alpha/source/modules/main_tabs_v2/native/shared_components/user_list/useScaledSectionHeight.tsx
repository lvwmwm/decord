// Module ID: 10712
// Function ID: 10713
// Name: useScaledSectionHeight
// Dependencies: [10708, 5867, 2]
// Exports: default

// Module 10712 (useScaledSectionHeight)
import useFontScale from "useFontScale" /* 5867 */;
import UsersFastListConstants from "UsersFastListConstants" /* 10708 */;
import size from "module_2" /* 2 */;

let c2;
let c3;
({ USERS_LIST_SECTION_HEIGHT: c2, USERS_LIST_SECTION_TEXT_HEIGHT: c3 } = UsersFastListConstants);
const result = size.fileFinishedImporting("modules/main_tabs_v2/native/shared_components/user_list/useScaledSectionHeight.tsx");

export default function useScaledSectionHeight() {
  const obj = useFontScale;
  return React2 + Math.max(Math.min(obj.useFontScale(), 2) * _false - _false, 0);
};
