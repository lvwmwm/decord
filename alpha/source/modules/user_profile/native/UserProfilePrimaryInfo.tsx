// Module ID: 14814
// Function ID: 14815
// Name: UserProfilePrimaryInfo
// Dependencies: [32, 19, 17, 8901, 1389, 8785, 7718, 1071, 8438, 8903, 21, 575, 5242, 1381, 5762, 10462, 10463, 9296, 6865, 12938, 14815, 5418, 14817, 1113, 14819, 8786, 5958, 14043, 8268, 5953, 8885, 9734, 9835, 6109, 8837, 504, 13952, 8899, 14039, 14040, 14024, 14820, 8820, 13817, 8716, 9377, 5297, 2]
// Exports: default

// Module 14814 (UserProfilePrimaryInfo)
import nativeDefault from "native" /* 575 */;
import Constants2 from "Constants" /* 1071 */;
import UserUtilsDefault from "UserUtils" /* 5297 */;
import Text_Text from "Text/Text" /* 5762 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5953 */;
import QuestTypes from "QuestTypes" /* 6109 */;
import openUserSettings from "openUserSettings" /* 8268 */;
import GuildTagConstants from "GuildTagConstants" /* 8438 */;
import GuildTagUtils from "GuildTagUtils" /* 8716 */;
import Constants3 from "Constants" /* 8785 */;
import BadgeId from "BadgeId" /* 8786 */;
import ClipView from "ClipView" /* 8837 */;
import useBadges from "useBadges" /* 8885 */;
import Constants4 from "Constants" /* 8903 */;
import BotTagDefault from "BotTag" /* 9296 */;
import GuildTagDefault from "GuildTag" /* 9377 */;
import captureAdUserAction2 from "captureAdUserAction" /* 9734 */;
import captureAdUserActionTypes from "captureAdUserActionTypes" /* 9835 */;
import UsernameWithEffectsDefault from "UsernameWithEffects" /* 10462 */;
import types from "types" /* 10463 */;
import BadgeUtils from "BadgeUtils" /* 14024 */;
import trackBadgeDirectoryActionDefault from "trackBadgeDirectoryAction" /* 14039 */;
import openBadgeDirectoryScreen from "openBadgeDirectoryScreen" /* 14040 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import BadgeDirectoryStore from "BadgeDirectoryStore" /* 8901 */;
import UserStore from "UserStore" /* 1389 */;
import Constants from "Constants" /* 7718 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let dependencyMap;

let StyleSheet;
let UserProfileThemeTypes;
let c10;
let closure_14;
let closure_15;
let closure_16;
let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let tmp4;
const PlatformUtils = tmp4(1381);
class DisplayName {
  constructor(accessibilityHint) {
    let accessibilityRole;
    let guildId;
    let items;
    let items1;
    let name;
    let onPress;
    let pendingDisplayNameStyles;
    let showChevron;
    let stableHeight;
    let systemUser;
    let themeType;
    let tmp13Result;
    ({ user: require, guildId: importDefault, name } = accessibilityHint);
    ({ themeType, onPress, showChevron } = accessibilityHint);
    accessibilityHint = accessibilityHint.accessibilityHint;
    if (showChevron === undefined) {
      showChevron = false;
    }
    ({ pendingDisplayNameStyles: _slicedToArray, displayNameAccessibilityRole: react, stableHeight } = accessibilityHint);
    if (stableHeight === undefined) {
      stableHeight = false;
    }
    let headingVariant;
    let container;
    let tmp = closure_19();
    let closure_6 = tmp;
    let tmp2;
    if (null != themeType) {
      let tmp3 = closure_21;
      tmp2 = closure_21[themeType];
    }
    if (tmp2 == null) {
      tmp2 = closure_20;
    }
    headingVariant = tmp2.headingVariant;
    let tmp5 = name;
    const tmp6 = require("Text/Text").TextStyleSheet[headingVariant];
    let num = tmp6.fontSize;
    const getMaxDisplayNameLineHeight = require("UsernameWithEffects").getMaxDisplayNameLineHeight;
    const tmp7 = closure_22;
    const tmp8 = require("UsernameWithEffects");
    if (num == null) {
      num = 0;
    }
    function renderDisplayName() {
      const obj = { userId: require.id, guildId: importDefault, userName: name, variant: headingVariant, effectDisplayType: types.EffectDisplayType.STATIC, lineClamp: 2, pendingDisplayNameStyles: _slicedToArray, defaultColor: "mobile-text-heading-primary", accessibilityRole: react, style: null, containerStyle: null };
      ({ displayNameText: obj.style, displayNameText: obj.containerStyle } = metroRequire);
      const tmp2 = UsernameWithEffectsDefault;
      const tmp3 = gesture(tmp2, obj);
      let tmpResult = tmp3;
      const tmp = gesture;
      if (stableHeight) {
        const obj2 = { style: container.container, children: tmp3 };
        tmpResult = tmp(metroRequire, obj2);
      }
      return tmpResult;
    }
    function renderBotTag() {
      let tmp;
      if (require.isSystemUser()) {
        const obj2 = { style: closure_6.botTag, type: BotTagDefault.Types.SYSTEM_DM, verified: require.isVerifiedBot() };
        const tmp12 = BotTagDefault;
        tmp = gesture(tmp12, obj2);
      } else {
        tmp = null;
        if (require.bot) {
          const obj3 = { style: closure_6.botTag, type: BotTagDefault.Types.BOT, verified: require.isVerifiedBot() };
          const tmp5 = BotTagDefault;
          tmp = gesture(tmp5, obj3);
        }
      }
      return tmp;
    }
    container = tmp7(getMaxDisplayNameLineHeight(num, tmp6.lineHeight));
    if (null == onPress) {
      let tmp12 = closure_6;
      let obj = { children: items };
      items = [renderDisplayName(), renderBotTag()];
      tmp13Result = closure_15(closure_6, obj);
    } else {
      let obj2 = { onPress, accessibilityRole: "button", accessibilityLabel: name, accessibilityHint, style: tmp.displayName, children: items1 };
      const PressableOpacity = tmp4(tmp5[18]).PressableOpacity;
      items1 = [renderDisplayName(), renderBotTag(), ];
      const tmp13 = closure_15;
      if (showChevron) {
        showChevron = closure_14(tmp4(tmp5[19]).ChevronSmallDownIcon, { size: "sm", color: "icon-muted" });
      }
      items1[2] = showChevron;
      tmp13Result = tmp13(PressableOpacity, obj2);
    }
    return tmp13Result;
  }
}
class UserTagAndPronouns {
  constructor(userTag) {
    let items1;
    let obj4;
    let obj6;
    let onPressPronouns;
    let onPressUserTag;
    let pronouns;
    let pronounsAccessibilityHint;
    let text;
    let themeType;
    userTag = userTag.userTag;
    ({ pronouns, themeType, onPressUserTag } = userTag);
    const userTagAccessibilityHint = userTag.userTagAccessibilityHint;
    let textVariant;
    react = undefined;
    ({ onPressPronouns, pronounsAccessibilityHint } = userTag);
    let tmp8Result = null != pronouns;
    const tmp = closure_19();
    if (tmp8Result) {
      tmp8Result = pronouns.length > 0;
    }
    let tmp3;
    if (null != themeType) {
      tmp3 = closure_21[themeType];
    }
    if (tmp3 == null) {
      tmp3 = closure_20;
    }
    textVariant = tmp3.textVariant;
    const tmp5 = userTag;
    let tmp6 = userTagAccessibilityHint;
    const tmp7 = closure_23(userTag(userTagAccessibilityHint[14]).TextStyleSheet[textVariant].lineHeight);
    react = tmp7;
    const items = [onPressUserTag, tmp7.text, textVariant, userTag, userTagAccessibilityHint];
    let obj = { style: tmp.detailsText, children: items1 };
    items1 = [
      react.useCallback(() => {
        if (null == userTag) {
          return null;
        } else {
          let tmp5Result;
          const obj2 = { variant: textVariant, color: "mobile-text-heading-primary", lineClamp: 2, style: text.text, children: userTag };
          const tmp10 = gesture(Text_Text.Text, obj2);
          const tmp6 = require;
          if (null != onPressUserTag) {
            const obj3 = { onPress: tmp11, accessibilityRole: "button", accessibilityLabel: userTag, accessibilityHint: userTagAccessibilityHint, children: tmp10 };
            tmp5Result = tmp5(tmp6(6865).PressableOpacity, obj3);
          } else {
            const obj = { children: tmp10 };
            tmp5Result = tmp5(metroRequire, obj);
          }
          return tmp5Result;
        }
      }, items)(),

    ];
    if (tmp8Result) {
      let tmp11Result;
      const tmp11 = closure_14;
      let tmp10 = closure_16;
      let obj2 = { variant: textVariant, color: "mobile-text-heading-primary", style: tmp7.text, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children };
      const items2 = [closure_14(tmp5(tmp6[14]).Text, obj2), ];
      if (null != onPressUserTag) {
        let obj3 = { onPress: onPressPronouns, accessibilityRole: "button", accessibilityLabel: pronouns, accessibilityHint: pronounsAccessibilityHint, children: tmp11(tmp5(tmp6[14]).Text, obj4) };
        const PressableOpacity = tmp5(tmp6[18]).PressableOpacity;
        obj4 = { variant: textVariant, color: "mobile-text-heading-primary", lineClamp: 1, style: tmp7.text, children: pronouns };
        tmp11Result = tmp11(PressableOpacity, obj3);
      } else {
        const obj5 = { children: tmp11(tmp5(tmp6[14]).Text, obj6) };
        obj6 = { variant: textVariant, color: "mobile-text-heading-primary", lineClamp: 1, style: tmp7.text, children: pronouns };
        tmp11Result = tmp11(tmp9, obj5);
      }
      const obj7 = { children: items2 };
      items2[1] = tmp11Result;
      tmp8Result = tmp8(tmp10, obj7);
    }
    items1[1] = tmp8Result;
    return closure_15(closure_6, obj);
  }
}
function ProfileBadge(source) {
  let badgeSize;
  let catalogBadge;
  let id;
  let items;
  let items2;
  let showToastOnPress;
  let themeType;
  let tmp25Result;
  let tmp25Result2;
  let tmp30;
  source = source.source;
  ({ catalogBadge, id } = source);
  const label = source.label;
  ({ badgeSize, themeType, showToastOnPress } = source);
  const userId = source.userId;
  if (showToastOnPress === undefined) {
    showToastOnPress = true;
  }
  let closure_3;
  const tmp = closure_19();
  if (null != badgeSize) {
    size = { width: badgeSize, height: badgeSize };
  }
  const ref = react.useRef(null);
  let obj2 = source(label[20]);
  closure_3 = obj2.useTieredTenureBadgeClickHandler(id, userId, themeType);
  let obj3 = source(label[21]);
  const rootNavigationRef = obj3.getRootNavigationRef();
  let currentRoute;
  if (null != rootNavigationRef) {
    if (rootNavigationRef.isReady()) {
      currentRoute = rootNavigationRef.getCurrentRoute();
    }
  }
  let flag;
  if (currentRoute != null) {
    const params = currentRoute.params;
    if (params != null) {
      flag = params.showOrbsBadgeCoachmark;
    }
  }
  if (flag == null) {
    flag = false;
  }
  let obj = { disabled: !flag };
  const tmp4Result = source(label[22]);
  const orbsBadgeCoachmark = tmp4Result.useOrbsBadgeCoachmark(obj);
  const intl = tmp4(tmp5[23]).intl;
  const formatToPlainStringResult = intl.formatToPlainString(source(label[23]).t.A0LN9t, { badgeLabel: label });
  let tmp10 = themeType === UserProfileThemeTypes.YOU_SCREEN;
  const tmp9 = UserProfileThemeTypes;
  if (tmp10) {
    tmp10 = typeof id === "string";
  }
  let tmp11 = null;
  if (tmp10) {
    let obj4 = { targetRef: ref, badgeId: id };
    tmp11 = closure_14(id(tmp5[24]), obj4);
  }
  let tmp14 = themeType !== tmp9.YOU_SCREEN || typeof id !== "string";
  if (!tmp14) {
    let tmp15 = "orb_profile_badge" !== id;
    if (tmp15) {
      let tmp16 = getBadgeName;
      tmp15 = id !== getBadgeName(tmp4(tmp5[25]).BadgeId.ORB_PROFILE);
    }
    tmp14 = tmp15;
  }
  if (!tmp14) {
    tmp14 = null == orbsBadgeCoachmark;
  }
  let tmp17 = null;
  if (!tmp14) {
    let tmp19 = id;
    const obj5 = { badgeRef: ref };
    const tmp20 = id(label[22]);
    const merged = Object.assign(orbsBadgeCoachmark.props);
    tmp17 = closure_14(tmp20, obj5);
  }
  const obj6 = { children: null };
  const tmp23 = closure_15;
  const tmp24 = closure_16;
  if (showToastOnPress) {
    const obj7 = {
      accessibilityRole: "image",
      accessibilityLabel: formatToPlainStringResult,
      onPress: function showToast() {
          let tmp19;
          if (null == closure_3) {
            const tmp3 = id;
            if (id !== getBadgeName(BadgeId.BadgeId.GIFTING)) {
              let tmp10;
              if (null != source) {
                const assetSource = hasOwnProperty.resolveAssetSource(tmp9);
                let uri;
                if (assetSource != null) {
                  uri = assetSource.uri;
                }
                tmp10 = uri;
              }
              const _HermesInternal = HermesInternal;
              const open = ToastActionCreatorsDefault.open;
              const obj = { text: label, icon: tmp19 };
              tmp19 = undefined;
              ToastActionCreatorsDefault;
              const combined = "PROFILE_BADGE-" + label;
              const tmp16 = label;
              if (null != tmp10) {
                if ("" !== tmp10) {
                  tmp19 = { type: "image", src: tmp10, alt: tmp16 };
                  const obj2 = { type: "image", src: tmp10, alt: tmp16 };
                }
              }
              open(combined, obj);
              if (tmp3 === useBadges.QUEST_COMPLETED_BADGE) {
                const obj3 = { type: captureAdUserActionTypes.AdUserActionType.VIEW_INTERNAL_SURFACE_IMPRESSION, surfaceId: QuestTypes.QuestContent.QUEST_BADGE, isTargeted: false };
                const captureAdUserAction = captureAdUserAction2.captureAdUserAction;
                captureAdUserAction2;
                captureAdUserAction(obj3);
              }
            } else {
              const obj4 = { screen: UserSettingsSections.PREMIUM_GIFTING, params: {} };
              const tmp5Result2 = openUserSettings;
              tmp5Result2.openUserSettings(obj4);
            }
          } else {
            tmp();
          }
        },
      ref,
      children: tmp25Result
    };
    const PressableOpacity = tmp4(tmp5[18]).PressableOpacity;
    if (null != source) {
      const obj8 = { style: items, source };
      items = [tmp.badge, tmp2];
      tmp25Result = tmp25(id(tmp5[26]), obj8);
    } else {
      tmp25Result = null;
      if (null != catalogBadge) {
        const obj9 = { badge: catalogBadge, size: badgeSize };
        tmp25Result = tmp25(id(tmp5[27]), obj9);
      }
    }
    const items1 = [closure_14(PressableOpacity, obj7), tmp11, tmp17];
    obj6.children = items1;
    tmp30 = obj6;
  } else {
    const obj10 = { accessible: true, accessibilityRole: "image", accessibilityLabel: formatToPlainStringResult, ref, children: tmp25Result2 };
    const tmp26 = closure_6;
    if (null != source) {
      const obj11 = { style: items2, source };
      items2 = [tmp.badge, tmp2];
      tmp25Result2 = tmp25(id(tmp5[26]), obj11);
    } else {
      tmp25Result2 = null;
      if (null != catalogBadge) {
        const obj12 = { badge: catalogBadge, size: badgeSize };
        tmp25Result2 = tmp25(id(tmp5[27]), obj12);
      }
    }
    const items3 = [closure_14(tmp26, obj10), tmp11, tmp17];
    obj6.children = items3;
    tmp30 = obj6;
  }
  return tmp23(tmp24, tmp30);
}
function UnreadDotCutoutLayer(showDot) {
  let closure_2;
  let first;
  let items1;
  let obj2;
  showDot = showDot.showDot;
  first = undefined;
  dependencyMap = undefined;
  const style = showDot.style;
  let tmp = closure_19();
  [first, dependencyMap] = react.useState(null);
  let items = [showDot, first];
  const callback = react.useCallback((nativeEvent) => closure_2(nativeEvent.nativeEvent.layout.width), []);
  const memo = react.useMemo(() => {
    let tmp;
    if (showDot) {
      if (null != first) {
        const point = { shape: ClipView.CutoutShape.Circle, x: tmp2 - 1 - PX_6 - 2, y: -1, size };
        const items = [point];
        tmp = items;
      }
    }
    return tmp;
  }, items);
  const obj = { style: tmp.cutoutLayer, cutouts: memo, onLayout: callback, pointerEvents: "none", children: closure_14(closure_6, obj2) };
  obj2 = { style: items1 };
  items1 = [tmp.cutoutLayerFill, style];
  const tmp6 = first(8837);
  return closure_14(tmp6, obj);
}
class ProfileBadgeRows {
  constructor(userId) {
    let badgeDirectoryEntryPointRef;
    let badgeRowHorizontalPadding;
    let canOpenBadgeDirectory;
    let catalogBadges;
    let combined;
    let combined1;
    let date;
    let formatToPlainString;
    let intl4;
    let intl9;
    let isTryItOut;
    let items6;
    let items7;
    let items8;
    let items9;
    let obj15;
    let obj4;
    let onOpenBadgeDirectory;
    let style;
    let textVariant;
    let themeType;
    let tmp49Result2;
    let v8zbGNR;
    userId = userId.userId;
    const badges = userId.badges;
    ({ catalogBadges, isTryItOut, canOpenBadgeDirectory } = userId);
    if (canOpenBadgeDirectory === undefined) {
      canOpenBadgeDirectory = false;
    }
    ({ badgeDirectoryEntryPointRef, onOpenBadgeDirectory } = userId);
    let flag = userId.showsUnreadDot;
    if (flag === undefined) {
      flag = false;
    }
    ({ style, themeType } = userId);
    let flag2 = userId.showToastOnPress;
    if (flag2 === undefined) {
      flag2 = true;
    }
    let badgeSize;
    let showToastOnPress;
    let closure_6;
    let closure_7;
    let stateFromStores;
    let trackUserProfileAction;
    let ref;
    let closure_11;
    let closure_12;
    let tmp = closure_19();
    let tmp2;
    if (null != themeType) {
      let tmp3 = closure_21;
      tmp2 = closure_21[themeType];
    }
    if (tmp2 == null) {
      tmp2 = closure_20;
    }
    badgeSize = tmp2.badgeSize;
    ({ badgeRowHorizontalPadding, textVariant } = tmp2);
    if (canOpenBadgeDirectory) {
      canOpenBadgeDirectory = flag2;
    }
    let tmp4 = !canOpenBadgeDirectory && flag2;
    showToastOnPress = tmp4;
    const currentUser = stateFromStores.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    closure_6 = tmp7;
    let tmp8 = tmp7;
    if (tmp8) {
      tmp8 = canOpenBadgeDirectory || flag;
    }
    closure_7 = tmp8;
    let obj = userId(onOpenBadgeDirectory[35]);
    const items = [closure_7];
    const items1 = [tmp8, userId];
    stateFromStores = obj.useStateFromStores(items, () => {
      const tmp = closure_7 && BadgeDirectoryStore.getUnreadBadges(userId).length > 0;
      return tmp;
    }, items1);
    let obj2 = userId(onOpenBadgeDirectory[36]);
    if (stateFromStores) {
      stateFromStores = obj2.useIsBadgeUnreadStateEnabled({ location: "ProfileBadgeRows", hasUnread: stateFromStores });
    }
    const tmp10Result = userId(onOpenBadgeDirectory[37]);
    trackUserProfileAction = tmp10Result.useUserProfileAnalyticsContext().trackUserProfileAction;
    ref = badgeSize.useRef(false);
    const items2 = [stateFromStores, trackUserProfileAction];
    const effect = badgeSize.useEffect(() => {
      const tmp = stateFromStores && !ref.current;
      if (tmp) {
        ref.current = true;
        trackUserProfileAction({ action: "VIEW_BADGES_UNREAD_INDICATOR" });
      }
    }, items2);
    const items3 = [stateFromStores, userId === id, userId, onOpenBadgeDirectory];
    const callback = badgeSize.useCallback(() => {
      if (onOpenBadgeDirectory != null) {
        tmp();
      }
      const obj = { actionName: "badge_directory_opened", displayedUserId: userId, isSociallyNavigated: !closure_6, hasUnreadIndicator: stateFromStores, source: "profile_badge_row" };
      trackBadgeDirectoryActionDefault(obj);
      const obj2 = openBadgeDirectoryScreen;
      const obj3 = { targetUserId: userId };
      const result = obj2.openBadgeDirectoryScreen(obj3);
    }, items3);
    const items4 = [badges];
    closure_11 = badgeSize.useMemo(() => {
      const obj = BadgeUtils;
      return obj.getLegacyIconUrlByBadgeId(badges);
    }, items4);
    const items5 = [badges];
    closure_12 = badgeSize.useMemo(() => {
      const obj = BadgeUtils;
      return obj.getLegacyDescriptionByBadgeId(badges);
    }, items5);
    const mapped = badges.map((id) => {
      let obj2;
      let obj3;
      let obj4;
      const obj = { id: id.id, userId, source: obj2, label: obj4.getProfileBadgeLabel(id.description), badgeSize, themeType, showToastOnPress };
      obj2 = { uri: obj3.getProfileBadgeIconUrl(id) };
      obj3 = BadgeUtils;
      obj4 = BadgeUtils;
      return gesture(ProfileBadge, obj, id.id);
    });
    if (isTryItOut) {
      isTryItOut = null == badges.find((id) => "premium" === id.id);
    }
    if (isTryItOut) {
      let obj3 = { source: badges(onOpenBadgeDirectory[41]), id: "premium", userId, label: formatToPlainString(v8zbGNR, obj4), badgeSize, showToastOnPress: tmp4 };
      const push = mapped.push;
      const intl = tmp10(tmp11[23]).intl;
      formatToPlainString = intl.formatToPlainString;
      obj4 = { date };
      const _Date = Date;
      const self = this;
      const self2 = this;
      v8zbGNR = tmp10(tmp11[23]).t["8zbGNR"];
      date = new Date();
      push(closure_14(ProfileBadge, obj3));
    }
    let mapped1;
    if (catalogBadges != null) {
      const substr = catalogBadges.slice(0, tmp10(tmp11[40]).MAX_DISPLAYED_PROFILE_BADGES);
      mapped1 = substr.map((badge_id) => {
        let obj4;
        let tmp5;
        const value = closure_11.get(badge_id.badge_id);
        let obj = getBadgeName(badge_id.badge_id);
        const tmp2 = gesture;
        const tmp3 = ProfileBadge;
        const tmp4 = DEFAULT_PREMIUM_BADGE_ID;
        if (obj.startsWith(DEFAULT_PREMIUM_BADGE_ID)) {
          obj = tmp4;
        }
        const obj2 = { id: obj, userId, catalogBadge: badge_id, source: tmp5, label: obj4.getProfileBadgeLabel(closure_12.get(badge_id.badge_id), badge_id), badgeSize, themeType, showToastOnPress };
        tmp5 = undefined;
        if (null != value) {
          tmp5 = { uri: value };
          const obj3 = { uri: value };
        }
        obj4 = BadgeUtils;
        return tmp2(tmp3, obj2, badge_id.badge_id);
      });
    }
    if (mapped1 == null) {
      mapped1 = mapped.slice(0, tmp10(tmp11[40]).MAX_DISPLAYED_PROFILE_BADGES);
    }
    let length;
    if (catalogBadges != null) {
      length = catalogBadges.length;
    }
    if (length == null) {
      length = mapped.length;
    }
    const diff = length - mapped1.length;
    let tmp27Result = null;
    if (stateFromStores) {
      const obj5 = { style: tmp.unreadDot, pointerEvents: "none", accessible: !canOpenBadgeDirectory, accessibilityLabel: combined, children: closure_14(userId(onOpenBadgeDirectory[42]).IndicatorDot, { size: "sm" }) };
      combined = undefined;
      const tmp28 = closure_6;
      if (!canOpenBadgeDirectory) {
        const intl2 = tmp10(tmp11[23]).intl;
        const stringResult = intl2.string(userId(onOpenBadgeDirectory[23]).t.l6w3Vj);
        const intl3 = tmp10(tmp11[23]).intl;
        const _HermesInternal = HermesInternal;
        combined = "" + stringResult + ", " + intl3.string(tmp10(tmp11[23]).t.y2b7CA);
      }
      tmp27Result = tmp27(tmp28, obj5);
    }
    if (0 === mapped1.length) {
      let tmp40Result = null;
      if (canOpenBadgeDirectory) {
        tmp40Result = null;
        if (userId === id) {
          const obj6 = { ref: badgeDirectoryEntryPointRef, accessibilityRole: "button", accessibilityLabel: combined1, onPress: callback, style: items6, children: items7 };
          const PressableOpacity2 = tmp10(tmp11[18]).PressableOpacity;
          const intl7 = tmp10(tmp11[23]).intl;
          const stringResult1 = intl7.string(userId(onOpenBadgeDirectory[23]).t.l6w3Vj);
          const tmp40 = closure_15;
          if (stateFromStores) {
            const intl8 = tmp10(tmp11[23]).intl;
            const _HermesInternal4 = HermesInternal;
            combined1 = "" + stringResult1 + ", " + intl8.string(tmp10(tmp11[23]).t.y2b7CA);
          } else {
            combined1 = stringResult1;
          }
          items6 = [, , ];
          ({ addBadgesChip: arr10[0], cutoutEntry: arr10[1] } = tmp);
          const obj7 = { minHeight: badgeSize + 6 };
          items6[2] = obj7;
          const obj8 = { showDot: stateFromStores, style };
          items7 = [closure_14(UnreadDotCutoutLayer, obj8), , , ];
          const obj9 = { size: "xs", color: badges(onOpenBadgeDirectory[11]).colors.TEXT_STRONG };
          const PlusMediumIcon = tmp10(tmp11[43]).PlusMediumIcon;
          items7[1] = closure_14(PlusMediumIcon, obj9);
          const obj10 = { variant: "body-xs/normal", color: "text-strong", children: intl9.string(userId(onOpenBadgeDirectory[23]).t.l6w3Vj) };
          const Text2 = tmp10(tmp11[14]).Text;
          intl9 = tmp10(tmp11[23]).intl;
          items7[2] = closure_14(Text2, obj10);
          items7[3] = tmp27Result;
          tmp40Result = tmp40(PressableOpacity2, obj6);
        }
      }
      return tmp40Result;
    } else {
      const obj11 = { style: items8, children: items9 };
      items8 = [, , , ];
      ({ badgeRow: arr12[0], limitedBadgeRow: arr12[1], cutoutEntry: arr12[2] } = tmp);
      const obj12 = { paddingHorizontal: badgeRowHorizontalPadding };
      items8[3] = obj12;
      const obj13 = { showDot: stateFromStores, style };
      items9 = [closure_14(UnreadDotCutoutLayer, obj13), mapped1, , ];
      let tmp49Result = diff > 0;
      const tmp47 = closure_15;
      if (tmp49Result) {
        const obj14 = { variant: textVariant, color: "mobile-text-heading-primary", accessibilityLabel: intl4.formatToPlainString(userId(onOpenBadgeDirectory[23]).t.eIHfGZ, obj15), children: "+" + diff };
        const Text = tmp10(tmp11[14]).Text;
        intl4 = tmp10(tmp11[23]).intl;
        const _HermesInternal2 = HermesInternal;
        obj15 = { overflow_count: diff };
        tmp49Result = tmp49(Text, obj14);
      }
      items9[2] = tmp49Result;
      items9[3] = tmp27Result;
      const tmp47Result = tmp47(closure_6, obj11);
      const obj16 = { style: tmp.badges, ref: badgeDirectoryEntryPointRef, collapsable: false, children: tmp49Result2 };
      tmp49Result2 = tmp47Result;
      if (canOpenBadgeDirectory) {
        let combined2;
        const PressableOpacity = tmp10(tmp11[18]).PressableOpacity;
        const intl5 = tmp10(tmp11[23]).intl;
        const stringResult2 = intl5.string(userId(onOpenBadgeDirectory[23]).t.PEjP4L);
        if (stateFromStores) {
          const intl6 = tmp10(tmp11[23]).intl;
          const _HermesInternal3 = HermesInternal;
          combined2 = "" + stringResult2 + ", " + intl6.string(tmp10(tmp11[23]).t.y2b7CA);
        } else {
          combined2 = stringResult2;
        }
        const obj17 = { accessibilityRole: "button", accessibilityLabel: combined2, onPress: callback, children: tmp47Result };
        tmp49Result2 = tmp49(PressableOpacity, obj17);
      }
      return closure_14(closure_6, obj16);
    }
  }
}
function GuildTag(style) {
  let badgeSize;
  let guildId;
  let guildTagBadgeSize;
  let guildTagHorizontalPadding;
  let guildTagTextVariant;
  let items;
  let obj4;
  let obj5;
  let showToastOnPress;
  let tag;
  let themeType;
  let user;
  ({ user, themeType, showToastOnPress } = style);
  style = style.style;
  if (showToastOnPress === undefined) {
    showToastOnPress = false;
  }
  let primaryGuildOverride = style.primaryGuildOverride;
  const tmp = closure_19();
  if (undefined === primaryGuildOverride) {
    let primaryGuild;
    if (user != null) {
      primaryGuild = user.primaryGuild;
    }
    primaryGuildOverride = primaryGuild;
  }
  const obj = GuildTagUtils;
  const userPrimaryGuild = obj.getUserPrimaryGuild(primaryGuildOverride);
  let tmp7;
  ({ tag, guildId } = userPrimaryGuild);
  if (null != themeType) {
    tmp7 = closure_21[themeType];
  }
  if (tmp7 == null) {
    tmp7 = closure_20;
  }
  ({ guildTagTextVariant, badgeSize, guildTagBadgeSize, guildTagHorizontalPadding } = tmp7);
  PlatformUtils;
  let tmp10 = null;
  if (null != tag) {
    tmp10 = null;
    if (null != guildId) {
      const obj2 = { style: items, children: gesture(GuildTagDefault, obj4) };
      items = [tmp.guildTag, , ];
      const obj3 = { minHeight: badgeSize + 6, paddingHorizontal: guildTagHorizontalPadding };
      items[1] = obj3;
      items[2] = style;
      obj4 = { primaryGuild: primaryGuildOverride, disabledTooltip: !showToastOnPress, containerStyles: tmp.transparentBackground, textStyle: obj5, badgeSize: guildTagBadgeSize, textVariant: guildTagTextVariant };
      obj5 = { lineHeight: tmp9 };
      tmp10 = gesture(metroRequire, obj2);
    }
  }
  return tmp10;
}
let react = react_mod;
({ Image: hasOwnProperty, View: metroRequire, StyleSheet } = react_native);
const getBadgeName = Constants3.getBadgeName;
({ DIVIDER_DOT: c10, UserProfileThemeTypes } = Constants);
const UserSettingsSections = Constants2.UserSettingsSections;
const GuildTagBadgeSize = GuildTagConstants.GuildTagBadgeSize;
const DEFAULT_PREMIUM_BADGE_ID = Constants4.DEFAULT_PREMIUM_BADGE_ID;
({ jsx: closure_14, jsxs: closure_15, Fragment: closure_16 } = Fragment);
const PX_6 = nativeDefault.space.PX_6;
let closure_18 = PX_6 + 4;
let createStyles = createStyles_mod;
let obj = { container: { flexDirection: "column" }, displayName: { flexDirection: "row", alignItems: "center", columnGap: 4 }, displayNameText: { flexShrink: 1, minWidth: 0 }, details: { flexDirection: "row", flexWrap: "wrap", gap: 8 }, detailsText: { flexDirection: "row", flexWrap: "wrap", alignContent: "center", paddingVertical: 2 }, botTag: { marginLeft: 4 }, guildTag: obj2, transparentBackground: { backgroundColor: "transparent" }, badge: { resizeMode: "contain" }, badges: { alignSelf: "center", flexDirection: "column", justifyContent: "flex-start", rowGap: 8 }, badgeRow: obj3, limitedBadgeRow: { alignItems: "center" }, unreadDot: { position: "absolute", top: 0, right: 0 }, cutoutEntry: { borderColor: "transparent" }, cutoutLayer: { position: "absolute", top: -1, right: -1, bottom: -1, left: -1 }, cutoutLayerFill: obj4, addBadgesChip: obj5 };
obj2 = { alignSelf: "center", justifyContent: "center", borderRadius: nativeDefault.radii.sm, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_MUTED, columnGap: 4 };
createStyles = createStyles.createStyles;
obj3 = { borderRadius: nativeDefault.radii.sm, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_MUTED, paddingVertical: 2, justifyContent: "flex-start", flexDirection: "row", marginRight: "auto", columnGap: 4 };
obj4 = { borderRadius: nativeDefault.radii.sm, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_MUTED };
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj5 = { flexDirection: "row", alignItems: "center", alignSelf: "center", columnGap: 2, paddingHorizontal: nativeDefault.space.PX_6, borderRadius: nativeDefault.radii.sm, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_MUTED };
let closure_19 = createStyles(obj);
let closure_20 = { headingVariant: "heading-xl/semibold", textVariant: "body-md/normal", badgeSize: 20, badgeRowHorizontalPadding: 7, guildTagBadgeSize: GuildTagBadgeSize.SIZE_16, guildTagTextVariant: "body-sm/medium", guildTagHorizontalPadding: 8 };
let obj6 = { headingVariant: "heading-lg/semibold", textVariant: "body-sm/normal", badgeSize: 16, badgeRowHorizontalPadding: 6, guildTagBadgeSize: GuildTagBadgeSize.SIZE_12, guildTagTextVariant: "body-xs/medium", guildTagHorizontalPadding: 6 };
let closure_21 = { [UserProfileThemeTypes.PREVIEW]: obj6 };
createStyles = createStyles_mod;
let closure_22 = createStyles.createStyles((minHeight) => {
  const obj = { container: obj2 };
  return obj;
});
createStyles = createStyles_mod;
const sidebars = createStyles.createStyles((arg0) => {
  let sum = arg0;
  const obj = PlatformUtils;
  if (obj.isIOS()) {
    sum = arg0 + 2;
  }
  return { text: { lineHeight: sum } };
});
let size = size_mod;
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfilePrimaryInfo.tsx");

export default function UserProfilePrimaryInfo(stableDisplayNameHeight) {
  let badgeContainerBackground;
  let badgeDirectoryEntryPointRef;
  let badges;
  let canOpenBadgeDirectory;
  let catalogBadges;
  let displayName;
  let displayNameAccessibilityHint;
  let displayNameAccessibilityRole;
  let guildId;
  let hideBadges;
  let items;
  let items1;
  let items2;
  let onOpenBadgeDirectory;
  let onPressDisplayName;
  let onPressPronouns;
  let onPressUserTag;
  let pendingDisplayNameStyles;
  let primaryGuildOverride;
  let pronouns;
  let pronounsAccessibilityHint;
  let showBadgeToastOnPress;
  let showChevron;
  let showsBadgeUnreadDot;
  let style;
  let themeType;
  let tmp8;
  let user;
  let userTagAccessibilityHint;
  ({ user, displayName, themeType, showBadgeToastOnPress, hideBadges } = stableDisplayNameHeight);
  ({ guildId, pronouns, style, badges, catalogBadges, badgeContainerBackground, onPressDisplayName, displayNameAccessibilityHint, displayNameAccessibilityRole, onPressUserTag, userTagAccessibilityHint, onPressPronouns, pronounsAccessibilityHint, showChevron, canOpenBadgeDirectory, badgeDirectoryEntryPointRef, onOpenBadgeDirectory, showsBadgeUnreadDot, pendingDisplayNameStyles, primaryGuildOverride } = stableDisplayNameHeight);
  if (hideBadges === undefined) {
    hideBadges = false;
  }
  let flag = stableDisplayNameHeight.stableDisplayNameHeight;
  if (flag === undefined) {
    flag = false;
  }
  const tmp = closure_19();
  const obj = { backgroundColor: badgeContainerBackground };
  const obj2 = UserUtilsDefault;
  const name = obj2.useName(user);
  const obj4 = { style: items, children: items1 };
  items = [tmp.container, style];
  const obj5 = { user, guildId, name: tmp8, themeType, onPress: onPressDisplayName, accessibilityHint: displayNameAccessibilityHint, displayNameAccessibilityRole, showChevron, pendingDisplayNameStyles, stableHeight: flag };
  tmp8 = name;
  const obj3 = UserUtilsDefault;
  const userTag = obj3.useUserTag(user);
  const tmp7 = DisplayName;
  if ("" !== displayName) {
    if (displayName == null) {
      displayName = name;
    }
    tmp8 = displayName;
  }
  items1 = [gesture(tmp7, obj5), ];
  let tmp11 = null;
  const obj6 = { style: tmp.details, children: items2 };
  const tmp10 = UserTagAndPronouns;
  if (!user.isProvisional) {
    tmp11 = userTag;
  }
  items2 = [gesture(tmp10, { userTag: tmp11, pronouns, themeType, onPressUserTag, userTagAccessibilityHint, onPressPronouns, pronounsAccessibilityHint }), gesture(GuildTag, { user, themeType, style: obj, showToastOnPress: showBadgeToastOnPress, primaryGuildOverride }), ];
  let tmp6Result = !hideBadges;
  if (tmp6Result) {
    const obj7 = { userId: user.id, badges, catalogBadges, canOpenBadgeDirectory, badgeDirectoryEntryPointRef, onOpenBadgeDirectory, showsUnreadDot: showsBadgeUnreadDot, style: obj, themeType, showToastOnPress: showBadgeToastOnPress };
    tmp6Result = tmp6(ProfileBadgeRows, obj7);
  }
  items2[2] = tmp6Result;
  items1[1] = closure_15(metroRequire, obj6);
  return closure_15(metroRequire, obj4);
};
export { DisplayName };
export { UserTagAndPronouns };
export { ProfileBadgeRows };
