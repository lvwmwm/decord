// Module ID: 16636
// Function ID: 16637
// Name: UserProfilePremiumTryItOutUpsell
// Dependencies: [19, 7679, 21, 5204, 16581, 16637, 1113, 2]
// Exports: default

// Module 16636 (UserProfilePremiumTryItOutUpsell)
import Fragment from "Fragment" /* 21 */;
import intl3 from "intl" /* 1113 */;
import Constants from "Constants" /* 7679 */;
import UserProfileUpsellCardV2 from "UserProfileUpsellCardV2" /* 16581 */;
import UserProfileAnimatedFloatingUpsellDefault from "UserProfileAnimatedFloatingUpsell" /* 16637 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5204 */;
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
