// Module ID: 15618
// Function ID: 15619
// Name: useBadgeDirectoryNuxCoachmarkVariant
// Dependencies: [32, 19, 15619, 2]
// Exports: useBadgeDirectoryNuxCoachmarkVariant

// Module 15618 (useBadgeDirectoryNuxCoachmarkVariant)
import useBadgeDirectoryNuxPopoverVariant from "useBadgeDirectoryNuxPopoverVariant" /* 15619 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let closure_4 = { variantProps: null, isPending: false };
let closure_5 = { variantProps: null, isPending: true };
const result = size.fileFinishedImporting("modules/badges/native/useBadgeDirectoryNuxCoachmarkVariant.tsx");

export function useBadgeDirectoryNuxCoachmarkVariant(enabled) {
  let fetchCatalog;
  let isPending;
  let tmp5;
  let tmp6;
  let userId;
  let variantProps;
  enabled = enabled.enabled;
  ({ userId, fetchCatalog } = enabled);
  let tmp2 = null;
  const useBadgeDirectoryNuxPopoverState = useBadgeDirectoryNuxPopoverVariant.useBadgeDirectoryNuxPopoverState;
  useBadgeDirectoryNuxPopoverVariant;
  if (enabled) {
    tmp2 = userId;
  }
  const badgeDirectoryNuxPopoverState = useBadgeDirectoryNuxPopoverState({ currentUserId: tmp2, fetchCatalog });
  ({ variantProps, isPending } = badgeDirectoryNuxPopoverState);
  [tmp5, tmp6] = react.useState(null);
  _slicedToArray(react.useState(null), 2);
  if (enabled) {
    if (null != tmp5) {
      return tmp5;
    } else if (isPending) {
      return closure_5;
    } else {
      const obj = { variantProps, isPending: false };
      tmp6(obj);
      return obj;
    }
  } else {
    if (null != tmp5) {
      tmp6(null);
    }
    return closure_4;
  }
}
