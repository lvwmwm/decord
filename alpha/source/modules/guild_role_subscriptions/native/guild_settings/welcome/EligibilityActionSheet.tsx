// Module ID: 20816
// Function ID: 20817
// Name: EligibilityActionSheet
// Dependencies: [19, 1071, 21, 5242, 5671, 9246, 8268, 20817, 7652, 5762, 1113, 20821, 2]
// Exports: default

// Module 20816 (EligibilityActionSheet)
import Constants from "Constants" /* 1071 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import useCreatorMonetizationEligibilityItemsDefault from "useCreatorMonetizationEligibilityItems" /* 20817 */;
import EligibilityChecklistDefault from "EligibilityChecklist" /* 20821 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
const UserSettingsSections = Constants.UserSettingsSections;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
const EligibilityActionSheet_str = "EligibilityActionSheet";
let closure_8 = createStyles.createStyles({ container: { flex: 1, paddingHorizontal: 0 }, title: { marginHorizontal: 24, marginTop: 16 } });
const result = size.fileFinishedImporting("modules/guild_role_subscriptions/native/guild_settings/welcome/EligibilityActionSheet.tsx");

export default function EligibilityActionSheet(onRequireModeratorMFAClick) {
  let intl;
  let items1;
  onRequireModeratorMFAClick = onRequireModeratorMFAClick.onRequireModeratorMFAClick;
  const eligibility = onRequireModeratorMFAClick.eligibility;
  const tmp = closure_8();
  const items = [onRequireModeratorMFAClick];
  const memo = react.useMemo(() => {
    let constants;
    let obj = {
      actions: {
        onEnableMFAClick() {
          const obj = closure_1_1(closure_1_2[4]);
          obj.hideActionSheet(closure_1_7);
          const obj2 = closure_1_1(closure_1_2[5]);
          obj2.close();
          const obj3 = onRequireModeratorMFAClick(closure_1_2[6]);
          const obj4 = { screen: constants.ACCOUNT };
          obj3.openUserSettings(obj4);
        },
        onRequireModeratorMFAClick() {
          const obj = ActionSheetActionCreatorsDefault;
          obj.hideActionSheet(EligibilityActionSheet_str);
          onRequireModeratorMFAClick();
        }
      },
      sortedByIneligible: true
    };
    return obj;
  }, items);
  let obj = { startExpanded: true, children: items1 };
  const tmp3 = useCreatorMonetizationEligibilityItemsDefault(eligibility, memo);
  const BottomSheet = onRequireModeratorMFAClick(7652).BottomSheet;
  let obj2 = { style: tmp.title, variant: "heading-lg/semibold", color: "mobile-text-heading-primary", children: intl.string(onRequireModeratorMFAClick(1113).t["3s47iN"]) };
  const Heading = onRequireModeratorMFAClick(5762).Heading;
  intl = onRequireModeratorMFAClick(1113).intl;
  items1 = [closure_5(Heading, obj2), ];
  let obj3 = { style: tmp.container, items: tmp3 };
  items1[1] = closure_5(EligibilityChecklistDefault, obj3);
  return closure_6(BottomSheet, obj);
};
export const ELIGIBILITY_ACTION_SHEET_KEY = "EligibilityActionSheet";
