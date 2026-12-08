// Module ID: 13961
// Function ID: 13962
// Name: BadgeDirectoryView
// Dependencies: [19, 17, 10380, 1389, 8838, 1071, 21, 5189, 575, 1499, 5711, 9100, 1113, 13962, 1633, 504, 8843, 13943, 13871, 13964, 13959, 8211, 13940, 5725, 6648, 2]
// Exports: default

// Module 13961 (BadgeDirectoryView)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import Text_Text from "Text/Text" /* 5711 */;
import BadgeDirectoryActionCreators from "BadgeDirectoryActionCreators" /* 8843 */;
import native from "native" /* 9100 */;
import openBadgeDetailsSheet from "openBadgeDetailsSheet" /* 13940 */;
import BadgeUtils from "BadgeUtils" /* 13943 */;
import BadgeCatalogIconDefault from "BadgeCatalogIcon" /* 13962 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import ProfileCustomizationNavigationStore from "ProfileCustomizationNavigationStore" /* 10380 */;
import UserStore from "UserStore" /* 1389 */;
import BadgeDirectoryStore from "BadgeDirectoryStore" /* 8838 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5189 */;
import size_mod from "module_2" /* 2 */;

let currentUser, dependencyMap, set;

let c10;
let closure_4;
let hasOwnProperty;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let size;
let unpackModuleId;
function BadgeSection(title) {
  let badges;
  let emptyText;
  let items;
  let tmp3Result;
  ({ badges, tileSize: require, emptyText, onPressBadge: importDefault, badgeIndicatorIds: dependencyMap } = title);
  title = title.title;
  const tmp = closure_12();
  const tile = tmp;
  if (0 !== badges.length) {
    let tmp5Result;
    const tmp4 = closure_5;
    let obj = { style: tmp.section, children: items };
    let tmp5 = closure_10;
    const tmp3 = closure_11;
    let obj2 = { variant: "body-md/medium", color: "text-strong", children: title };
    items = [closure_10(Text_Text.Heading, obj2), ];
    const tmp6 = require;
    if (badges.length > 0) {
      let obj3 = {
        style: tmp.grid,
        children: badges.map((badge) => {
              let combined;
              let items;
              let items1;
              const height = badge;
              let hasItem = dependencyMap.has(badge.badge_id);
              const obj = {
                style: items,
                accessibilityLabel: combined,
                onPress() {
                  return importDefault(badge);
                },
                children: items1
              };
              items = [tile.tile, ];
              size = { width: height, height };
              items[1] = size;
              const name = badge.name;
              const PressableScale = native.PressableScale;
              const tmp2 = closure_1_11;
              const tmp5 = tile;
              if (hasItem) {
                const intl = tmp3(tmp4[12]).intl;
                const _HermesInternal = HermesInternal;
                combined = "" + name + ", " + intl.string(tmp3(tmp4[12]).t.y2b7CA);
              } else {
                combined = name;
              }
              items1 = [, ];
              const obj2 = { badge, size: 44 };
              items1[0] = closure_1_10(BadgeCatalogIconDefault, obj2);
              const tmp8 = closure_1_10;
              if (hasItem) {
                const obj3 = { style: tmp5.badgeIndicator, "aria-hidden": true };
                hasItem = tmp8(closure_1_5, obj3);
              }
              items1[1] = hasItem;
              return tmp2(PressableScale, obj, badge.badge_id);
            })
      };
      tmp5Result = tmp5(tmp4, obj3);
    } else {
      const obj4 = { variant: "body-md/medium", color: "text-muted", children: emptyText };
      tmp5Result = tmp5(tmp6(5711).Text, obj4);
    }
    items[1] = tmp5Result;
    tmp3Result = tmp3(tmp4, obj);
  } else {
    tmp3Result = null;
  }
  return tmp3Result;
}
({ ScrollView: closure_4, View: hasOwnProperty } = react_native);
const UserSettingsSections = Constants.UserSettingsSections;
({ jsx: c10, jsxs: unpackModuleId } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: obj2, content: obj3, centered: obj4, section: obj5, grid: obj6, tile: obj7, badgeIndicator: size, footer: obj8 };
obj2 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
createStyles = createStyles.createStyles;
obj3 = { paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_24, gap: nativeDefault.space.PX_48 };
obj4 = { flex: 1, alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_16, padding: nativeDefault.space.PX_32 };
obj5 = { gap: nativeDefault.space.PX_16 };
obj6 = { flexDirection: "row", flexWrap: "wrap", gap: nativeDefault.space.PX_12 };
obj7 = { alignItems: "center", justifyContent: "center", borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
size = { position: "absolute", top: nativeDefault.space.PX_6, right: nativeDefault.space.PX_6, width: 8, height: 8, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BADGE_PRIMARY_BACKGROUND };
obj8 = { paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_16 };
let closure_12 = createStyles(obj);
size = size_mod;
let result = size.fileFinishedImporting("modules/badges/native/BadgeDirectoryView.tsx");

export default function BadgeDirectoryView(arg0) {
  let Button2;
  let Button3;
  let constants;
  let earnable;
  let intl3;
  let intl4;
  let intl5;
  let intl7;
  let intl8;
  let intl9;
  let isViewingOtherUser;
  let items14;
  let items15;
  let items16;
  let obj14;
  let obj16;
  let owned;
  let stringResult;
  let targetUserId;
  let targetUsername;
  ({ targetUserId, targetUsername } = arg0);
  let stateFromStores;
  dependencyMap = undefined;
  targetUserId = undefined;
  let stateFromStoresArray;
  let isBadgeUnreadStateEnabled;
  let badgeIndicatorIds;
  let tmp = closure_12();
  let tmp2 = dependencyMap;
  const diff = stateFromStores(1499)().width - 2 * stateFromStores(575).space.PX_16;
  let result = 3 * stateFromStores(575).space.PX_12;
  let items = [tmp.footer, ];
  let obj = { paddingBottom: stateFromStores(1633)().bottom + stateFromStores(575).space.PX_16 };
  items[1] = obj;
  let tmp5 = targetUsername;
  let obj2 = targetUsername(504);
  const items1 = [UserStore];
  stateFromStores = obj2.useStateFromStores(items1, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  dependencyMap = tmp7;
  let tmp8 = stateFromStores;
  if (null != targetUserId && targetUserId !== stateFromStores) {
    tmp8 = targetUserId;
  }
  targetUserId = tmp8;
  const items2 = [BadgeDirectoryStore];
  const items3 = [tmp8];
  const tmp5Result = tmp5(504);
  stateFromStoresArray = tmp5Result.useStateFromStoresArray(items2, () => {
    let badges;
    if (null != targetUserId) {
      badges = BadgeDirectoryStore.getBadges(tmp);
    } else {
      badges = [];
    }
    return badges;
  }, items3);
  const items4 = [BadgeDirectoryStore];
  const items5 = [tmp8];
  const tmp5Result5 = tmp5(504);
  const stateFromStores1 = tmp5Result5.useStateFromStores(items4, () => {
    const hasCatalogForResult = null != targetUserId && BadgeDirectoryStore.hasCatalogFor(tmp);
    return hasCatalogForResult;
  }, items5);
  const items6 = [BadgeDirectoryStore];
  const items7 = [tmp8];
  const items8 = [tmp8];
  const tmp5Result6 = tmp5(504);
  const stateFromStores2 = tmp5Result6.useStateFromStores(items6, () => BadgeDirectoryStore.hasCatalogFetchErrorFor(targetUserId), items7);
  const effect = targetUserId.useEffect(() => {
    if (null != targetUserId) {
      const tmp2 = BadgeDirectoryStore.hasCatalogFor(targetUserId) && !BadgeDirectoryStore.isCatalogStaleFor(targetUserId);
      if (!tmp2) {
        const obj2 = BadgeDirectoryActionCreators;
        const badgeDirectory = obj2.fetchBadgeDirectory(tmp);
      }
    }
  }, items8);
  const items9 = [stateFromStores, tmp7];
  const effect1 = targetUserId.useEffect(() => {
    const tmp = isViewingOtherUser && null != stateFromStores;
    if (tmp) {
      const tmp5 = stateFromStores;
      if (!BadgeDirectoryStore.hasCatalogFor(stateFromStores)) {
        const obj = BadgeDirectoryActionCreators;
        const badgeDirectory = obj.fetchBadgeDirectory(tmp5);
      }
    }
  }, items9);
  const items10 = [stateFromStoresArray];
  const memo = targetUserId.useMemo(() => {
    const obj = BadgeUtils;
    return obj.getDirectoryBadges(stateFromStoresArray);
  }, items10);
  ({ owned, earnable } = memo);
  let tmp35Result = !tmp7;
  let someResult = tmp35Result;
  const useIsBadgeUnreadStateEnabled = tmp5(13871).useIsBadgeUnreadStateEnabled;
  tmp5(13871);
  if (!(null != targetUserId && targetUserId !== stateFromStores)) {
    someResult = stateFromStoresArray.some((has_updates) => true === has_updates.has_updates);
  }
  isBadgeUnreadStateEnabled = useIsBadgeUnreadStateEnabled({ location: "BadgeDirectoryView", hasUnread: someResult });
  const tmp5Result8 = tmp5(13964);
  badgeIndicatorIds = tmp5Result8.useBadgeDirectoryBadgeIndicators({ badges: stateFromStoresArray, enabled: tmp35Result }).badgeIndicatorIds;
  const items11 = [stateFromStoresArray, isBadgeUnreadStateEnabled, tmp7, badgeIndicatorIds];
  const memo1 = obj7.useMemo(function() {
    const tmp2 = isViewingOtherUser;
    if (!tmp2) {
      const tmp3 = isBadgeUnreadStateEnabled;
      if (tmp3) {
        const found = stateFromStoresArray.filter((has_updates) => true === has_updates.has_updates);
        const mapped = found.map((badge_id) => badge_id.badge_id);
        const _Set = Set;
        const items = [];
        HermesBuiltin.arraySpread(items, mapped, HermesBuiltin.arraySpread(items, badgeIndicatorIds, 0));
        const self = this;
        const self2 = this;
        set = new Set(items);
        return set;
      }
    }
    return badgeIndicatorIds;
  }, items11);
  if (null != targetUserId && targetUserId !== stateFromStores) {
    let formatToPlainStringResult;
    let tmp32Result;
    if (null != targetUsername) {
      const intl2 = tmp5(1113).intl;
      let obj3 = { username: targetUsername };
      formatToPlainStringResult = intl2.formatToPlainString(tmp5(1113).t.EIcwoe, obj3);
    }
    const items12 = [tmp8];
    const callback = obj7.useCallback(() => {
      if (null != targetUserId) {
        const obj = BadgeDirectoryActionCreators;
        const badgeDirectory = obj.fetchBadgeDirectory(tmp, { isRetry: true });
      }
    }, items12);
    const items13 = [tmp8, tmp7, targetUsername];
    const callback1 = obj7.useCallback(() => {
      const obj = targetUsername(isViewingOtherUser[20]);
      const result = obj.closeBadgeDirectoryScreen();
      badgeIndicatorIds.setState({ pendingCustomizeBadgesSheet: true });
      const obj2 = targetUsername(isViewingOtherUser[21]);
      const obj3 = { screen: constants.PROFILE_CUSTOMIZATION };
      obj2.openUserSettings(obj3);
    }, []);
    const callback2 = obj7.useCallback((badge_id) => {
      if (null != targetUserId) {
        const obj2 = { badgeId: badge_id.badge_id, displayedUserId: tmp, isViewingOtherUser, targetUsername, source: "directory" };
        const obj = openBadgeDetailsSheet;
        const result = obj.openBadgeDetailsSheet(obj2);
      }
    }, items13);
    const callback3 = obj7.useCallback(() => {
      const obj = targetUsername(isViewingOtherUser[20]);
      const result = obj.closeBadgeDirectoryScreen();
      const obj2 = targetUsername(isViewingOtherUser[20]);
      const result1 = obj2.openBadgeDirectoryScreen();
    }, []);
    if (!stateFromStores1) {
      let tmp27;
      if (stateFromStores2) {
        const obj4 = { style: tmp.centered, children: items14 };
        const obj5 = { variant: "body-md/semibold", children: intl3.string(tmp5(1113).t.iufib1) };
        const Text = tmp5(5711).Text;
        intl3 = tmp5(1113).intl;
        items14 = [closure_10(Text, obj5), , ];
        const obj6 = { variant: "body-md/normal", color: "text-subtle", children: intl4.string(tmp5(1113).t.eAn6z2) };
        const Text2 = tmp5(5711).Text;
        intl4 = tmp5(1113).intl;
        items14[1] = closure_10(Text2, obj6);
        const obj8 = { variant: "secondary", size: "sm", onPress: callback, text: intl5.string(tmp5(1113).t["7NqTJn"]) };
        const Button = tmp5(5725).Button;
        intl5 = tmp5(1113).intl;
        items14[2] = closure_10(Button, obj8);
        tmp27 = closure_11(isBadgeUnreadStateEnabled, obj4);
      }
      return tmp27;
    }
    if (stateFromStores1) {
      let tmp35Result2;
      let result1 = (diff - result) / 4;
      const obj11 = { title: formatToPlainStringResult, badges: owned, tileSize: result1, emptyText: stringResult, onPressBadge: callback2, badgeIndicatorIds: memo1 };
      stringResult = undefined;
      const obj10 = { alwaysBounceVertical: false, contentContainerStyle: tmp.content, children: items15 };
      const obj9 = { style: tmp.container, children: items16 };
      const tmp34 = stateFromStoresArray;
      if (!(null != targetUserId && targetUserId !== stateFromStores)) {
        const intl6 = tmp5(1113).intl;
        stringResult = intl6.string(tmp5(1113).t.Qno0jg);
      }
      items15 = [closure_10(BadgeSection, obj11), ];
      if (!(null != targetUserId && targetUserId !== stateFromStores)) {
        const obj12 = { title: intl7.string(tmp5(1113).t["0YzU//"]), badges: earnable, tileSize: result1, onPressBadge: callback2, badgeIndicatorIds: memo1 };
        intl7 = tmp5(1113).intl;
        tmp35Result = tmp35(tmp36, obj12);
      }
      items15[1] = tmp35Result;
      items16 = [closure_11(tmp34, obj10), ];
      if (null != targetUserId && targetUserId !== stateFromStores) {
        const obj13 = { style: items, children: closure_10(Button3, obj14) };
        obj14 = { variant: "secondary", onPress: callback3, text: intl9.string(tmp5(1113).t.msyp90) };
        Button3 = tmp5(5725).Button;
        intl9 = tmp5(1113).intl;
        tmp35Result2 = tmp35(tmp33, obj13);
      } else {
        tmp35Result2 = owned.length > 0;
        if (tmp35Result2) {
          const obj15 = { style: items, children: closure_10(Button2, obj16) };
          obj16 = { variant: "secondary", onPress: callback1, text: intl8.string(tmp5(1113).t["6CLLyH"]) };
          Button2 = tmp5(5725).Button;
          intl8 = tmp5(1113).intl;
          tmp35Result2 = tmp35(tmp33, obj15);
        }
      }
      items16[1] = tmp35Result2;
      tmp32Result = tmp32(tmp33, obj9);
    } else {
      const obj17 = { style: tmp.centered, children: closure_10(tmp5(6648).ActivityIndicator, {}) };
      tmp32Result = closure_10(isBadgeUnreadStateEnabled, obj17);
    }
    tmp27 = tmp32Result;
  }
  const intl = tmp5(1113).intl;
  formatToPlainStringResult = intl.string(tmp5(1113).t.UqnlQF);
};
