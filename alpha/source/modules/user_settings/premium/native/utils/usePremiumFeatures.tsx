// Module ID: 10073
// Function ID: 10074
// Name: usePremiumFeatures
// Dependencies: [19, 1391, 2193, 1402, 10074, 5905, 1113, 3756, 10075, 2179, 9460, 10077, 8696, 7862, 10079, 10081, 575, 2]
// Exports: default

// Module 10073 (usePremiumFeatures)
import intl11 from "intl" /* 1113 */;
import user from "user" /* 1402 */;
import PremiumUtils from "PremiumUtils" /* 2179 */;
import PremiumGroupConstants from "PremiumGroupConstants" /* 2193 */;
import _modDef3756 from "module_3756" /* 3756 */;
import FriendsIcon from "FriendsIcon" /* 5905 */;
import ScreenStreamIcon from "ScreenStreamIcon" /* 7862 */;
import NitroWheelIcon from "NitroWheelIcon" /* 8696 */;
import ReactionIcon from "ReactionIcon" /* 9460 */;
import UploadIcon from "UploadIcon" /* 10075 */;
import SuperReactionIcon from "SuperReactionIcon" /* 10077 */;
import BoostGemIcon from "BoostGemIcon" /* 10079 */;
import UserSquareIcon from "UserSquareIcon" /* 10081 */;
import react from "react" /* 19 */;
import PremiumConstants from "PremiumConstants" /* 1391 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, premiumGroupRoles, premiumTypes;

let closure_4;
let hasOwnProperty;
({ NUM_FREE_GUILD_BOOSTS_WITH_PREMIUM: closure_4, PremiumTypes: hasOwnProperty } = PremiumConstants);
const TOTAL_PREMIUM_GROUP_USERS = PremiumGroupConstants.TOTAL_PREMIUM_GROUP_USERS;
const result = size.fileFinishedImporting("modules/user_settings/premium/native/utils/usePremiumFeatures.tsx");

export default function usePremiumFeatures(arg0) {
  let closure_0;
  _require = arg0;
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  let UNSPECIFIED = arg2;
  if (arg2 === undefined) {
    UNSPECIFIED = require("user").PremiumSubscriptionGroupRole.UNSPECIFIED;
  }
  let obj = arg3;
  if (arg3 === undefined) {
    obj = {};
  }
  let flag2 = obj.showEclairUploadLimit;
  if (flag2 === undefined) {
    flag2 = false;
  }
  let isEclairRaisedForViewer;
  const useIsEclairRaisedForViewer = require("useIsEclairRaisedForViewer").useIsEclairRaisedForViewer;
  require("useIsEclairRaisedForViewer");
  if (flag2) {
    flag2 = arg0 === TIER_0.TIER_0;
  }
  isEclairRaisedForViewer = useIsEclairRaisedForViewer("usePremiumFeatures", { showEclairUploadLimit: flag2 });
  let items = [arg0, flag, UNSPECIFIED, isEclairRaisedForViewer];
  return isEclairRaisedForViewer.useMemo(() => {
    let formatToPlainString;
    let intl;
    let intl10;
    let intl2;
    let intl4;
    let intl5;
    let intl6;
    let intl7;
    let intl8;
    let intl9;
    let items;
    let items1;
    let items10;
    let items11;
    let items12;
    let items13;
    let items14;
    let items15;
    let items16;
    let items17;
    let items18;
    let items19;
    let items20;
    let items3;
    let items4;
    let items5;
    let items6;
    let items7;
    let items8;
    let items9;
    let oEudy7;
    let obj13;
    let obj15;
    let obj2;
    let obj5;
    let obj6;
    let obj7;
    let obj = { IconComponent: FriendsIcon.FriendsIcon, label: intl.formatToPlainString(_modDef3756.gsE005, obj2), premiumTypes: new Set(items), premiumGroupRoles: items1, availableOnFractional: false };
    intl = intl11.intl;
    items = [hasOwnProperty.TIER_2];
    items1 = [];
    obj2 = { totalSeats: TOTAL_PREMIUM_GROUP_USERS };
    new Set(items);
    items1[0] = user.PremiumSubscriptionGroupRole.PRIMARY;
    const items2 = [obj, , , , , , , , , ];
    const obj3 = { IconComponent: FriendsIcon.FriendsIcon, label: intl2.string(_modDef3756["G6K/+s"]), premiumTypes: new Set(items3), premiumGroupRoles: items4, availableOnFractional: false };
    intl2 = intl11.intl;
    items3 = [hasOwnProperty.TIER_2];
    items4 = [];
    new Set(items3);
    items4[0] = user.PremiumSubscriptionGroupRole.MEMBER;
    items2[1] = obj3;
    const obj4 = { IconComponent: UploadIcon.UploadIcon, label: formatToPlainString(oEudy7, obj5), premiumTypes: new Set(items5), premiumGroupRoles: items6, availableOnFractional: true, showBetaBadge: isEclairRaisedForViewer };
    const intl3 = intl11.intl;
    formatToPlainString = intl3.formatToPlainString;
    obj5 = { uploadSize: obj6.getMaxFileSizeForPremiumType(closure_0, obj7) };
    oEudy7 = intl11.t.oEudy7;
    items5 = [, ];
    obj7 = { useSpace: false, isEclairUploadLimitRaised: isEclairRaisedForViewer };
    ({ TIER_0: arr6[0], TIER_2: arr6[1] } = hasOwnProperty);
    items6 = [, ];
    obj6 = PremiumUtils;
    new Set(items5);
    items6[0] = user.PremiumSubscriptionGroupRole.UNSPECIFIED;
    items6[1] = user.PremiumSubscriptionGroupRole.PRIMARY;
    items2[2] = obj4;
    const obj8 = { IconComponent: ReactionIcon.ReactionIcon, label: intl4.string(intl11.t.E1NP2x), premiumTypes: new Set(items7), premiumGroupRoles: items8, availableOnFractional: true };
    intl4 = intl11.intl;
    items7 = [, ];
    ({ TIER_0: arr8[0], TIER_2: arr8[1] } = hasOwnProperty);
    items8 = [, , ];
    new Set(items7);
    items8[0] = user.PremiumSubscriptionGroupRole.UNSPECIFIED;
    items8[1] = user.PremiumSubscriptionGroupRole.PRIMARY;
    items8[2] = user.PremiumSubscriptionGroupRole.MEMBER;
    items2[3] = obj8;
    const obj9 = { IconComponent: SuperReactionIcon.SuperReactionIcon, label: intl5.string(intl11.t["taMwg/"]), premiumTypes: new Set(items9), premiumGroupRoles: items10, availableOnFractional: true };
    intl5 = intl11.intl;
    items9 = [hasOwnProperty.TIER_2];
    items10 = [, , ];
    new Set(items9);
    items10[0] = user.PremiumSubscriptionGroupRole.UNSPECIFIED;
    items10[1] = user.PremiumSubscriptionGroupRole.PRIMARY;
    items10[2] = user.PremiumSubscriptionGroupRole.MEMBER;
    items2[4] = obj9;
    const obj10 = { IconComponent: NitroWheelIcon.NitroWheelIcon, label: intl6.string(intl11.t.oyfAMZ), premiumTypes: new Set(items11), premiumGroupRoles: items12, availableOnFractional: true };
    intl6 = intl11.intl;
    items11 = [hasOwnProperty.TIER_0];
    items12 = [];
    new Set(items11);
    items12[0] = user.PremiumSubscriptionGroupRole.UNSPECIFIED;
    items2[5] = obj10;
    const obj11 = { IconComponent: ScreenStreamIcon.ScreenStreamIcon, label: intl7.string(intl11.t.myyAEr), premiumTypes: new Set(items13), premiumGroupRoles: items14, availableOnFractional: true };
    intl7 = intl11.intl;
    items13 = [hasOwnProperty.TIER_2];
    items14 = [, , ];
    new Set(items13);
    items14[0] = user.PremiumSubscriptionGroupRole.UNSPECIFIED;
    items14[1] = user.PremiumSubscriptionGroupRole.PRIMARY;
    items14[2] = user.PremiumSubscriptionGroupRole.MEMBER;
    items2[6] = obj11;
    const obj12 = { IconComponent: BoostGemIcon.BoostGemIcon, label: intl8.formatToPlainString(_modDef3756.HVCRVf, obj13), premiumTypes: new Set(items15), premiumGroupRoles: items16, availableOnFractional: false };
    intl8 = intl11.intl;
    items15 = [hasOwnProperty.TIER_2];
    items16 = [];
    obj13 = { numBoosts };
    new Set(items15);
    items16[0] = user.PremiumSubscriptionGroupRole.PRIMARY;
    items2[7] = obj12;
    const obj14 = { IconComponent: BoostGemIcon.BoostGemIcon, label: intl9.formatToPlainString(intl11.t.DbkNFj, obj15), premiumTypes: new Set(items17), premiumGroupRoles: items18, availableOnFractional: false };
    intl9 = intl11.intl;
    items17 = [hasOwnProperty.TIER_2];
    items18 = [];
    obj15 = { numBoosts };
    new Set(items17);
    items18[0] = user.PremiumSubscriptionGroupRole.UNSPECIFIED;
    items2[8] = obj14;
    const obj16 = { IconComponent: UserSquareIcon.UserSquareIcon, label: intl10.string(intl11.t.vlHicE), premiumTypes: new Set(items19), premiumGroupRoles: items20, availableOnFractional: true };
    intl10 = intl11.intl;
    items19 = [hasOwnProperty.TIER_2];
    items20 = [, , ];
    new Set(items19);
    items20[0] = user.PremiumSubscriptionGroupRole.UNSPECIFIED;
    items20[1] = user.PremiumSubscriptionGroupRole.PRIMARY;
    items20[2] = user.PremiumSubscriptionGroupRole.MEMBER;
    items2[9] = obj16;
    const found = items2.filter((premiumTypes) => {
      premiumTypes = premiumTypes.premiumTypes;
      let hasItem = premiumTypes.has(closure_1_0);
      if (hasItem) {
        let availableOnFractional = !flag;
        if (flag) {
          availableOnFractional = premiumTypes.availableOnFractional;
        }
        hasItem = availableOnFractional;
      }
      return hasItem;
    });
    const found1 = found.filter((premiumGroupRoles) => {
      premiumGroupRoles = premiumGroupRoles.premiumGroupRoles;
      return premiumGroupRoles.includes(UNSPECIFIED);
    });
    return found1.map((item) => {
      const obj = { color: flag(UNSPECIFIED[16]).unsafe_rawColors.WHITE };
      const merged = Object.assign(item);
      return obj;
    });
  }, items);
};
