// Module ID: 14417
// Function ID: 14418
// Name: BadgeSocialComparison
// Dependencies: [19, 17, 1392, 9095, 21, 5398, 575, 8980, 14418, 1114, 2162, 14391, 5925, 6121, 14419, 1662, 504, 14392, 2]
// Exports: default

// Module 14417 (BadgeSocialComparison)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _modDef1662 from "module_1662" /* 1662 */;
import StringUtils from "StringUtils" /* 2162 */;
import Text_Text from "Text/Text" /* 5925 */;
import FastImageDefault from "FastImage" /* 6121 */;
import BadgeId from "BadgeId" /* 8980 */;
import BadgeArtImageDefault from "BadgeArtImage" /* 14391 */;
import BadgeUtils from "BadgeUtils" /* 14392 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1392 */;
import BadgeDirectoryStore from "BadgeDirectoryStore" /* 9095 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;

let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let size;
function getActivityStatCount(badge) {
  const badge_id = badge.badge_id;
  const tmp3 = badge_id === BadgeId.BadgeId.GAME_VARIETY || badge_id === BadgeId.BadgeId.STREAMING || badge_id === BadgeId.BadgeId.GAME_TIME;
  if (tmp3) {
    if (badge.badge_id === BadgeId.BadgeId.GAME_VARIETY) {
      let HOURS = tmp(14418).BadgeUnit.GAMES;
    } else {
      HOURS = tmp(14418).BadgeUnit.HOURS;
    }
    const stats = badge.stats;
    let value;
    if (stats != null) {
      const iter = stats.find((unit) => unit.unit === HOURS);
      if (iter != null) {
        value = iter.value;
      }
    }
    let tmp6;
    if (null != value) {
      const _Number = Number;
      if (Number.isFinite(value)) {
        if (value >= 0) {
          tmp6 = value;
        }
      }
    }
    return tmp6;
  }
}
function EligibleBadgeSocialComparison(arg0) {
  let avatarURL;
  let avatarURL1;
  let badge;
  let contentOpacity;
  let displayedTier;
  let displayedUserId;
  let isContentShown;
  let items6;
  let items7;
  let obj4;
  let str;
  let targetUsername;
  let tmp15;
  let tmp16;
  let tmp5;
  let tmp6;
  let viewerBadge;
  let viewerTier;
  ({ badge, viewerBadge, displayedUserId } = arg0);
  ({ targetUsername, isContentShown } = arg0);
  ({ contentOpacity, viewerTier, displayedTier } = arg0);
  const tmp = closure_8();
  let tmp3 = dependencyMap;
  let obj = displayedUserId(14419);
  const badgeSocialComparisonMobileEnabled = obj.useBadgeSocialComparisonMobileEnabled({ location: "BadgeSocialComparisonMobile" });
  const items = [closure_11, contentOpacity];
  let c0;
  [tmp5, tmp6] = items;
  const obj2 = displayedUserId(1662);
  class BadgeSocialComparisonTsx1 {
    constructor() {
      const obj = { opacity: _undefined.get() };
      return obj;
    }
  }
  const items1 = [tmp6];
  BadgeSocialComparisonTsx1.__closure = items1;
  BadgeSocialComparisonTsx1.__workletHash = 17178513634755;
  BadgeSocialComparisonTsx1.__initData = tmp5;
  const animatedStyle = obj2.useAnimatedStyle(BadgeSocialComparisonTsx1);
  const items2 = [UserStore];
  const tmp2Result = displayedUserId(504);
  const stateFromStores = tmp2Result.useStateFromStores(items2, () => currentUser.getCurrentUser());
  const items3 = [UserStore];
  const items4 = [displayedUserId];
  const tmp2Result3 = displayedUserId(504);
  const stateFromStores1 = tmp2Result3.useStateFromStores(items3, () => UserStore.getUser(displayedUserId), items4);
  displayedUserId(504);
  const items5 = [BadgeDirectoryStore, UserStore];
  [][0] = displayedUserId;
  let tmp13Result = null;
  if (badgeSocialComparisonMobileEnabled) {
    tmp13Result = null;
    if (tmp9) {
      const badge_id = badge.badge_id;
      const tmp11 = badge_id === displayedUserId(8980).BadgeId.GAME_VARIETY || badge_id === displayedUserId(8980).BadgeId.STREAMING || badge_id === displayedUserId(8980).BadgeId.GAME_TIME;
      if (!tmp11) {
        const obj3 = { style: items6, pointerEvents: str, "aria-hidden": !isContentShown, children: tmp15(tmp16, obj4) };
        items6 = [tmp.wrapper, animatedStyle];
        str = "none";
        View = _modDef1662.View;
        if (isContentShown) {
          str = "auto";
        }
        const obj5 = { badge: viewerBadge, tier: viewerTier, avatarUrl: avatarURL, username: null };
        avatarURL = undefined;
        obj4 = { style: tmp.comparison, children: items7 };
        tmp15 = closure_7;
        tmp16 = View;
        if (stateFromStores != null) {
          avatarURL = stateFromStores.getAvatarURL(undefined, 32, false);
        }
        const string = tmp2(1114).intl.string;
        class BadgeSocialComparisonTsx1 {
          constructor() {
            const obj = { opacity: _undefined.get() };
            return obj;
          }
        }
        items7 = [closure_6(closure_10, obj5), ];
        const obj6 = { badge, tier: displayedTier, avatarUrl: avatarURL1, username: targetUsername };
        avatarURL1 = undefined;
        if (stateFromStores1 != null) {
          avatarURL1 = stateFromStores1.getAvatarURL(undefined, 32, false);
        }
        if (targetUsername == null) {
          let username;
          if (stateFromStores1 != null) {
            username = stateFromStores1.username;
          }
          targetUsername = username;
        }
        if (targetUsername == null) {
          const intl = tmp2(1114).intl;
          targetUsername = intl.string(tmp2(1114).t.KD6OJJ);
        }
        items7[1] = closure_6(closure_10, obj6);
        tmp13Result = tmp13(View, obj3);
      } else {
        tmp13Result = null;
        if (null != getActivityStatCount(viewerBadge)) {
          tmp13Result = null;
        }
      }
    }
  }
  return tmp13Result;
}
let View = react_native.View;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let createStyles = createStyles_mod;
let obj = { wrapper: obj2, comparison: obj3, card: obj4, label: { width: "100%", alignItems: "center" }, metric: { textAlign: "center" }, user: obj5, username: { flexShrink: 1, minWidth: 0 }, avatar: size };
obj2 = { marginBottom: -nativeDefault.space.PX_12 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", gap: nativeDefault.space.PX_12 };
obj4 = { flex: 1, minWidth: 0, alignItems: "center", gap: nativeDefault.space.PX_4, paddingHorizontal: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_8, borderRadius: nativeDefault.radii.md, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED };
obj5 = { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_4, maxWidth: "100%", minWidth: 0 };
size = { width: 16, height: 16, borderRadius: nativeDefault.radii.round };
let closure_8 = createStyles(obj);
let closure_10 = react.memo(function ComparisonCard(arg0) {
  let avatarUrl;
  let badge;
  let items;
  let items1;
  let items2;
  let obj13;
  let tier;
  let username;
  ({ badge, tier, avatarUrl, username } = arg0);
  const tmp = closure_8();
  let complex_icon_static_url = tier.simple_icon_url;
  if (complex_icon_static_url == null) {
    complex_icon_static_url = tier.simple_icon_raster_url;
  }
  if (complex_icon_static_url == null) {
    complex_icon_static_url = tier.complex_icon_static_url;
  }
  if (complex_icon_static_url == null) {
    complex_icon_static_url = badge.simple_icon_url;
  }
  if (complex_icon_static_url == null) {
    complex_icon_static_url = badge.complex_icon_static_url;
  }
  let formatToPlainStringResult;
  if (badge.badge_id === BadgeId.BadgeId.ORB_VOID) {
    const stats = badge.stats;
    let value;
    if (stats != null) {
      const iter = stats.find((unit) => unit.unit === require("BadgeUnit").BadgeUnit.BURNT_ORBS);
      if (iter != null) {
        value = iter.value;
      }
    }
    if (null != value) {
      const intl = tmp2(1114).intl;
      const obj = { count: value };
      formatToPlainStringResult = intl.formatToPlainString(tmp2(1114).t.IMO6EL, obj);
    }
  }
  if (null == formatToPlainStringResult) {
    if (badge.badge_id === BadgeId.BadgeId.PREMIUM_TENURE) {
      if (null != badge.obtained_at) {
        const _Date = Date;
        const self = this;
        const self2 = this;
        const date = new Date(badge.obtained_at);
        const _Number = Number;
        const tmp8 = date;
        if (!Number.isNaN(date.getTime())) {
          const _Date2 = Date;
          const self3 = this;
          const self4 = this;
          const date1 = new Date();
          const uTCFullYear = date1.getUTCFullYear();
          const result = 12 * (uTCFullYear - date.getUTCFullYear());
          const sum = result + date1.getUTCMonth();
          const diff = sum - date.getUTCMonth();
          const _Date3 = Date;
          const self5 = this;
          const self6 = this;
          const date2 = new Date(tmp8);
          date2.setUTCDate(1);
          date2.setUTCMonth(date.getUTCMonth() + diff);
          const _Date4 = Date;
          const _Date5 = Date;
          const uTCFullYear1 = date2.getUTCFullYear();
          const self7 = this;
          const self8 = this;
          const _Math = Math;
          const date3 = new Date(UTC(uTCFullYear1, date2.getUTCMonth() + 1, 0));
          const uTCDate = date3.getUTCDate();
          date2.setUTCDate(Math.min(date.getUTCDate(), uTCDate));
          let diff1 = diff;
          if (date1 < date2) {
            diff1 = diff - 1;
          }
          if (diff1 >= 0) {
            const _Math2 = Math;
            const rounded = Math.floor(diff1 / 12);
            const result1 = diff1 % 12;
            if (rounded > 0) {
              if (0 < result1) {
                const intl5 = tmp2(1114).intl;
                const obj2 = { years: rounded, months: result1 };
                intl5.formatToPlainString(tmp2(1114).t.X3Qd8c, obj2);
              }
            }
            if (rounded > 0) {
              const intl4 = tmp2(1114).intl;
              const obj3 = { years: rounded };
              intl4.formatToPlainString(tmp2(1114).t.PClsrw, obj3);
            } else if (0 < result1) {
              const intl3 = tmp2(1114).intl;
              const obj4 = { months: result1 };
              intl3.formatToPlainString(tmp2(1114).t.kridzK, obj4);
            } else {
              const intl2 = tmp2(1114).intl;
              intl2.string(tmp2(1114).t["0GsO43"]);
            }
          }
        }
      }
    }
    formatToPlainStringResult = tmp6;
    if (null == tmp6) {
      const tmp35 = getActivityStatCount(badge);
      if (null == tmp35) {
        let info_label;
        const tmp2Result = StringUtils;
        if (tmp2Result.isNullOrEmpty(badge.info_label)) {
          let name = tier.milestone_text;
          if (name == null) {
            name = tier.name;
          }
          if (name == null) {
            name = badge.name;
          }
          info_label = name;
        } else {
          info_label = badge.info_label;
        }
        formatToPlainStringResult = info_label;
      } else {
        const badge_id = badge.badge_id;
        if (BadgeId.BadgeId.GAME_VARIETY === badge_id) {
          const intl7 = tmp2(1114).intl;
          const obj5 = { count: tmp35 };
          formatToPlainStringResult = intl7.formatToPlainString(tmp2(1114).t["r/EUap"], obj5);
        } else {
          const intl6 = tmp2(1114).intl;
          const obj6 = { hours: tmp35 };
          formatToPlainStringResult = intl6.formatToPlainString(tmp2(1114).t.xCjYxK, obj6);
        }
      }
    }
  }
  let tmp26 = null != complex_icon_static_url;
  const obj7 = { style: tmp.card, accessible: true, accessibilityLabel: "" + username + ", " + formatToPlainStringResult, children: items };
  if (tmp26) {
    const obj8 = { url: complex_icon_static_url, height: 40 };
    tmp26 = metroRequire(BadgeArtImageDefault, obj8);
  }
  items = [tmp26, ];
  const obj9 = { style: tmp.label, children: items1 };
  items1 = [, ];
  const obj10 = { variant: "body-sm/medium", color: "text-default", lineClamp: 2, style: tmp.metric, children: formatToPlainStringResult };
  items1[0] = metroRequire(Text_Text.Text, obj10);
  let tmp29Result = null != avatarUrl;
  const obj11 = { style: tmp.user, children: items2 };
  if (tmp29Result) {
    const obj12 = { source: obj13, style: tmp.avatar, accessible: false, enableAnimation: false };
    obj13 = { uri: avatarUrl };
    tmp29Result = tmp29(FastImageDefault, obj12);
  }
  items2 = [tmp29Result, ];
  const obj14 = { variant: "body-sm/medium", color: "text-subtle", lineClamp: 1, style: tmp.username, children: username };
  items2[1] = metroRequire(Text_Text.Text, obj14);
  items1[1] = metroImportDefault(View, obj11);
  items[1] = metroImportDefault(View, obj9);
  return metroImportDefault(View, obj7);
});
let closure_11 = { code: "(function BadgeSocialComparisonTsx1(){let[contentOpacity]=this.__closure;return{opacity:contentOpacity.get()};})" };
size = size_mod;
let result = size.fileFinishedImporting("modules/badges/native/BadgeSocialComparison.tsx");

export default function BadgeSocialComparison(arg0) {
  let badge;
  let viewerBadge;
  ({ badge, viewerBadge } = arg0);
  const obj = BadgeUtils;
  const findTierResult = obj.findTier(viewerBadge, viewerBadge.current_tier);
  const obj2 = BadgeUtils;
  const findTierResult1 = obj2.findTier(badge, badge.current_tier);
  let tmp3 = null;
  if (viewerBadge.owned) {
    tmp3 = null;
    if (badge.owned) {
      tmp3 = null;
      if (null != findTierResult) {
        tmp3 = null;
        if (null != findTierResult1) {
          const obj3 = { viewerTier: findTierResult, displayedTier: findTierResult1 };
          const merged = Object.assign(arg0);
          tmp3 = metroRequire(EligibleBadgeSocialComparison, obj3);
        }
      }
    }
  }
  return tmp3;
};
