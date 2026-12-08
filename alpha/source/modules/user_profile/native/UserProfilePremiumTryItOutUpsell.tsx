// Module ID: 16601
// Function ID: 16602
// Name: UserProfilePremiumTryItOutUpsell
// Dependencies: [19, 7665, 21, 5189, 16531, 16602, 1113, 2]
// Exports: default

// Module 16601 (UserProfilePremiumTryItOutUpsell)
import Fragment from "Fragment" /* 21 */;
import intl3 from "intl" /* 1113 */;
import Constants from "Constants" /* 7665 */;
import UserProfileUpsellCardV2 from "UserProfileUpsellCardV2" /* 16531 */;
import UserProfileAnimatedFloatingUpsellDefault from "UserProfileAnimatedFloatingUpsell" /* 16602 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5189 */;
import size from "module_2" /* 2 */;

const UserProfileUpsellCardV2Default = UserProfileUpsellCardV2;

let obj2;
const PROFILE_SIDE_PADDING = Constants.PROFILE_SIDE_PADDING;
const jsx = Fragment.jsx;
const obj = { card: obj2 };
obj2 = { marginHorizontal: PROFILE_SIDE_PADDING - UserProfileUpsellCardV2.GRADIENT_BORDER_WIDTH };
let closure_4 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfilePremiumTryItOutUpsell.tsx");

export default function UserProfilePremiumTryItOutUpsell(arg0) {
  let intl;
  let intl2;
  let isVisible;
  let onPreviewPremium;
  ({ isVisible, onPreviewPremium } = arg0);
  const tmp = closure_4();
  ({ style: tmp.card, text: intl.string(intl3.t["MswR/h"]), buttonText: intl2.string(intl3.t.PxUx8e), onButtonPress: onPreviewPremium, buttonVariant: "primary" });
  UserProfileAnimatedFloatingUpsellDefault;
  UserProfileUpsellCardV2Default;
  intl = intl3.intl;
  intl2 = intl3.intl;
  return <tmp2 isVisible={isVisible}>{null}</tmp2>;
};
