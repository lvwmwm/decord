// Module ID: 16657
// Function ID: 16658
// Name: DismissibleBadgeUtils
// Dependencies: [32, 19, 5035, 21, 9652, 16656, 2]
// Exports: createDismissibleBadgePreNavigationAction, createDismissibleBadgeRouteProps

// Module 16657 (DismissibleBadgeUtils)
import Fragment from "Fragment" /* 21 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5035 */;
import DismissiblePremiumNewBadgeDefault from "DismissiblePremiumNewBadge" /* 16656 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

function useAlwaysShow() {
  return true;
}
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
const jsx = Fragment.jsx;
let closure_7 = [];
const result = size.fileFinishedImporting("modules/user_settings/defs/native/DismissibleBadgeUtils.tsx");

export function createDismissibleBadgePreNavigationAction(CUSTOM_TYPING_INDICATOR_MOBILE_NEW_BADGE_PROFILE_PAGE, useShouldShowAgeNotice) {
  let closure_0 = CUSTOM_TYPING_INDICATOR_MOBILE_NEW_BADGE_PROFILE_PAGE;
  let tmp = useShouldShowAgeNotice;
  if (useShouldShowAgeNotice === undefined) {
    tmp = useAlwaysShow;
  }
  let closure_1 = tmp;
  return function usePreNavigationAction() {
    let first;
    let tmp3;
    const tmp = closure_1();
    const useSelectedDismissibleContent = closure_0(closure_1_2[4]).useSelectedDismissibleContent;
    const tmp2 = closure_0(closure_1_2[4]);
    if (tmp) {
      const items = [first];
      tmp3 = items;
    } else {
      tmp3 = closure_1_7;
    }
    const tmp5 = closure_1_3(useSelectedDismissibleContent(tmp3), 2);
    first = tmp5[0];
    closure_1 = tmp7;
    const items1 = [first, tmp5[1]];
    return React.useCallback(() => {
      if (first === closure_0) {
        closure_1(constants.TAKE_ACTION);
      }
      return true;
    }, items1);
  };
}
export function createDismissibleBadgeRouteProps(CUSTOM_APP_ICONS_NEW_BADGE) {
  let constants;
  const dismissibleContent = CUSTOM_APP_ICONS_NEW_BADGE;
  let closure_1 = useAlwaysShow;
  return {
    useTrailing() {
      return jsx(DismissiblePremiumNewBadgeDefault, { dismissibleContent, newPremiumStyle: true });
    },
    usePreNavigationAction() {
      let first;
      let tmp3;
      const tmp = closure_1();
      const useSelectedDismissibleContent = closure_0(closure_1_2[4]).useSelectedDismissibleContent;
      const tmp2 = closure_0(closure_1_2[4]);
      if (tmp) {
        const items = [first];
        tmp3 = items;
      } else {
        tmp3 = closure_1_7;
      }
      const tmp5 = closure_1_3(useSelectedDismissibleContent(tmp3), 2);
      first = tmp5[0];
      closure_1 = tmp7;
      const items1 = [first, tmp5[1]];
      return React.useCallback(() => {
        if (first === closure_0) {
          closure_1(constants.TAKE_ACTION);
        }
        return true;
      }, items1);
    }
  };
}
