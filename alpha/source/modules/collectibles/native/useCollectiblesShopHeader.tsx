// Module ID: 18416
// Function ID: 18417
// Name: useCollectiblesShopHeader
// Dependencies: [19, 17, 1391, 1073, 1071, 6173, 8863, 21, 5299, 575, 13477, 5827, 1114, 504, 18417, 9634, 9804, 17389, 8421, 7761, 7703, 1259, 5736, 9809, 6176, 5875, 5879, 18418, 10529, 8173, 7489, 8859, 10131, 18434, 1508, 2]
// Exports: default

// Module 18416 (useCollectiblesShopHeader)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl4 from "intl" /* 1114 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import Text_Text from "Text/Text" /* 5827 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5875 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5879 */;
import QuestConstants from "QuestConstants" /* 6173 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7761 */;
import Constants2 from "Constants" /* 8863 */;
import ShopIcon from "ShopIcon" /* 13477 */;
import CollectiblesShopSearchActionCreatorsDefault from "CollectiblesShopSearchActionCreators" /* 18418 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1391 */;
import CollectiblesShopConstants from "CollectiblesShopConstants" /* 1073 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

let navigation;

let c10;
let c9;
let closure_14;
let map1;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let tmp;
const CheckmarkSmallIcon3 = tmp(7703);
function CollectiblesShopHeaderTitle(currentScreen) {
  let items;
  let stringResult;
  currentScreen = currentScreen.currentScreen;
  const tmp = closure_15();
  const obj = { style: tmp.headerTitleContainer, children: items };
  items = [map1(ShopIcon.ShopIcon, { size: "md", color: "icon-strong" }), ];
  const obj2 = { variant: "heading-md/semibold", color: "mobile-text-heading-primary", maxFontSizeMultiplier: 2, lineClamp: 1, style: tmp.headerTitle, children: stringResult };
  const Heading = Text_Text.Heading;
  const tmp2 = gesture;
  const tmp3 = View;
  const tmp4 = map1;
  if (currentScreen === metroRequire.ORBS) {
    const intl2 = tmp5(1114).intl;
    stringResult = intl2.string(tmp5(1114).t.ElYQFS);
  } else {
    const intl = tmp5(1114).intl;
    stringResult = intl.string(tmp5(1114).t.pWG4ze);
  }
  items[1] = tmp4(Heading, obj2);
  return tmp2(tmp3, obj);
}
function CollectiblesShopHeaderRight(currentScreen) {
  let hasUnreadUpdate;
  let intl;
  let intl2;
  let intl3;
  let isOrbchievementsEnabled;
  currentScreen = currentScreen.currentScreen;
  const sessionId = currentScreen.sessionId;
  let isMobileShopSearchEnabled;
  let memo;
  let callback1;
  let tmp2 = currentScreen;
  let tmp3 = isMobileShopSearchEnabled;
  let tmp = closure_15();
  let obj = currentScreen(isMobileShopSearchEnabled[13]);
  let items = [memo];
  const stateFromStores = obj.useStateFromStores(items, () => memo.getCurrentUser(), []);
  let obj2 = currentScreen(isMobileShopSearchEnabled[14]);
  isMobileShopSearchEnabled = obj2.useIsMobileShopSearchEnabled("collectibles_shop_header");
  let obj3 = currentScreen(isMobileShopSearchEnabled[15]);
  const balance = obj3.useFetchVirtualCurrencyBalance().balance;
  let obj4 = currentScreen(isMobileShopSearchEnabled[16]);
  const isEligibleForQuests = obj4.getIsEligibleForQuests();
  let obj5 = currentScreen(isMobileShopSearchEnabled[17]);
  const orbBalanceEntrypoint = obj5.useOrbBalanceEntrypoint({ location: "MobileCollectiblesShopHeader" });
  const openBalanceWidgetActionSheet = orbBalanceEntrypoint.openBalanceWidgetActionSheet;
  const items1 = [currentScreen];
  ({ isOrbchievementsEnabled, hasUnreadUpdate } = orbBalanceEntrypoint);
  memo = balance.useMemo(() => {
    let CheckmarkSmallIcon;
    let CheckmarkSmallIcon1;
    let CheckmarkSmallIcon2;
    let intl;
    let intl2;
    let intl3;
    let obj = {
      label: intl.string(intl4.t["xNiB/O"]),
      action() {
        let items;
        const obj = { analyticsLocations: items, analyticsSource: sessionId(isMobileShopSearchEnabled[19]).COLLECTIBLES_SHOP_MOBILE_FEATURED_PAGE_MENU_ITEM, screen: constants.FEATURED_PAGE };
        const openCollectiblesShopMobile = currentScreen(isMobileShopSearchEnabled[18]).openCollectiblesShopMobile;
        items = [];
        currentScreen(isMobileShopSearchEnabled[18]);
        items[0] = sessionId(isMobileShopSearchEnabled[19]).COLLECTIBLES_SHOP_MOBILE_FEATURED_PAGE_MENU_ITEM;
        const result = openCollectiblesShopMobile(obj);
      },
      trailingIndicator: CheckmarkSmallIcon
    };
    intl = intl4.intl;
    CheckmarkSmallIcon = undefined;
    if (currentScreen === metroRequire.FEATURED_PAGE) {
      CheckmarkSmallIcon = CheckmarkSmallIcon3.CheckmarkSmallIcon;
    }
    let items = [obj, , ];
    const obj2 = {
      label: intl2.string(intl4.t.RSyoZu),
      action() {
        let items;
        const obj = { analyticsLocations: items, analyticsSource: sessionId(isMobileShopSearchEnabled[19]).COLLECTIBLES_SHOP_MOBILE_SHOP_ALL_MENU_ITEM, screen: constants.SHOP_ALL };
        const openCollectiblesShopMobile = currentScreen(isMobileShopSearchEnabled[18]).openCollectiblesShopMobile;
        items = [];
        currentScreen(isMobileShopSearchEnabled[18]);
        items[0] = sessionId(isMobileShopSearchEnabled[19]).COLLECTIBLES_SHOP_MOBILE_SHOP_ALL_MENU_ITEM;
        const result = openCollectiblesShopMobile(obj);
      },
      trailingIndicator: CheckmarkSmallIcon1
    };
    intl2 = intl4.intl;
    CheckmarkSmallIcon1 = undefined;
    if (currentScreen === metroRequire.SHOP_ALL) {
      CheckmarkSmallIcon1 = CheckmarkSmallIcon3.CheckmarkSmallIcon;
    }
    items[1] = obj2;
    const obj3 = {
      label: intl3.string(intl4.t.fG3RIg),
      action() {
        let items;
        const obj = { analyticsLocations: items, analyticsSource: sessionId(isMobileShopSearchEnabled[19]).COLLECTIBLES_SHOP_MOBILE_ORBS_MENU_ITEM, screen: constants.ORBS };
        const openCollectiblesShopMobile = currentScreen(isMobileShopSearchEnabled[18]).openCollectiblesShopMobile;
        items = [];
        currentScreen(isMobileShopSearchEnabled[18]);
        items[0] = sessionId(isMobileShopSearchEnabled[19]).COLLECTIBLES_SHOP_MOBILE_ORBS_MENU_ITEM;
        const result = openCollectiblesShopMobile(obj);
      },
      trailingIndicator: CheckmarkSmallIcon2
    };
    intl3 = intl4.intl;
    CheckmarkSmallIcon2 = undefined;
    if (currentScreen === metroRequire.ORBS) {
      CheckmarkSmallIcon2 = CheckmarkSmallIcon3.CheckmarkSmallIcon;
    }
    items[2] = obj3;
    return items;
  }, items1);
  const items2 = [balance, currentScreen, openBalanceWidgetActionSheet];
  let id;
  const callback = balance.useCallback(() => {
    let COLLECTIBLES_SHOP;
    let intl;
    let intl2;
    let obj2;
    let obj3;
    let obj = { balance, primaryButtonConfig: obj2, secondaryButtonConfig: obj3, source: AnalyticsLocationDefault.COLLECTIBLES_SHOP, analyticsPage: COLLECTIBLES_SHOP, openCtaObject: AnalyticsLocationDefault.ORB_WALLET_OPEN_FROM_BALANCE_PILL };
    obj2 = {
      buttonText: intl.string(intl4.t.SymzJC),
      onButtonPress() {
        const obj = sessionId(isMobileShopSearchEnabled[21]);
        const obj2 = { type: "GO_TO_QUEST_HOME", source: sessionId(isMobileShopSearchEnabled[19]).COLLECTIBLES_SHOP, balance };
        obj.track(constants.ORB_BALANCE_ACTION_SHEET_ACTION, obj2);
        const obj3 = sessionId(isMobileShopSearchEnabled[22]);
        obj3.hideActionSheet();
        const obj4 = currentScreen(isMobileShopSearchEnabled[23]);
        const obj5 = { mergeExistingRoutes: true, filter: constants2.VIRTUAL_CURRENCY, fromContent: currentScreen(isMobileShopSearchEnabled[24]).QuestContent.ORBS_BALANCE_MENU };
        obj4.openQuestHome(obj5);
      }
    };
    intl = intl4.intl;
    obj3 = {
      buttonText: intl2.string(intl4.t["/g10LC"]),
      onButtonPress() {
        const obj = sessionId(isMobileShopSearchEnabled[21]);
        const obj2 = { type: "GO_BACK", source: sessionId(isMobileShopSearchEnabled[19]).COLLECTIBLES_SHOP, balance };
        obj.track(constants.ORB_BALANCE_ACTION_SHEET_ACTION, obj2);
        const obj3 = sessionId(isMobileShopSearchEnabled[22]);
        obj3.hideActionSheet();
      }
    };
    intl2 = intl4.intl;
    const tmp = openBalanceWidgetActionSheet;
    if (currentScreen === metroRequire.ORBS) {
      COLLECTIBLES_SHOP = constants2.SHOP_ORBS_TAB;
    } else {
      COLLECTIBLES_SHOP = constants2.COLLECTIBLES_SHOP;
    }
    tmp(obj);
  }, items2);
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  const items3 = [currentScreen, id];
  callback1 = obj6.useCallback(() => {
    let items;
    if (null != id) {
      const obj2 = { cta_name: "wishlist header button", page_type: currentScreen };
      const obj = AnalyticsUtilsDefault;
      obj.track(constants.COLLECTIBLES_SHOP_ELEMENT_CLICKED, obj2);
      const obj3 = ModalActionCreatorsDefault;
      obj3.popAll();
      const obj4 = { userId: tmp, sourceAnalyticsLocations: items, initialSection: UserProfileSections.WISHLIST };
      items = [];
      const tmp8 = showUserProfileActionSheetDefault;
      items[0] = AnalyticsLocationDefault.COLLECTIBLES_SHOP;
      tmp8(obj4);
    }
  }, items3);
  const items4 = [currentScreen, sessionId];
  const items5 = [id, isMobileShopSearchEnabled, memo, callback1];
  const callback2 = obj6.useCallback(() => {
    const obj = AnalyticsUtilsDefault;
    const obj2 = { collectibles_shop_session_id: sessionId, cta_name: metroImportDefault.SEARCH_ICON, page_type: currentScreen, tile_type: metroImportAll.SEARCH };
    obj.track(constants.COLLECTIBLES_SHOP_ELEMENT_CLICKED, obj2);
    const obj3 = CollectiblesShopSearchActionCreatorsDefault;
    const obj4 = { shopSessionId: sessionId };
    obj3.open(obj4);
  }, items4);
  const obj7 = { style: tmp.headerRightContainer, children: null };
  if (!isEligibleForQuests) {
    let tmp16;
    let tmp17;
    let tmp16Result;
    if (!isOrbchievementsEnabled) {
      tmp16 = closure_13;
      const obj8 = { balance };
      tmp17 = closure_13(tmp2(tmp3[28]).BalanceWidgetPill, obj8);
    }
    const items6 = [tmp17, , ];
    if (isMobileShopSearchEnabled) {
      const obj9 = { accessibilityLabel: intl2.string(tmp2(tmp3[12]).t["5h0QOP"]), variant: "tertiary", size: "sm", icon: tmp16(tmp2(tmp3[30]).MagnifyingGlassIcon, { size: "sm", color: "redesign-button-tertiary-text" }), onPress: callback2 };
      const IconButton2 = tmp2(tmp3[29]).IconButton;
      intl2 = tmp2(tmp3[12]).intl;
      tmp16Result = tmp16(IconButton2, obj9);
    } else {
      tmp16Result = null != stateFromStores;
      if (tmp16Result) {
        const obj10 = { accessibilityLabel: intl.string(tmp2(tmp3[12]).t["7lZ31J"]), variant: "tertiary", size: "sm", icon: tmp16(tmp2(tmp3[31]).HeartIcon, { size: "sm", color: "redesign-button-tertiary-text" }), onPress: callback1 };
        let IconButton = tmp2(tmp3[29]).IconButton;
        intl = tmp2(tmp3[12]).intl;
        tmp16Result = tmp16(IconButton, obj10);
      }
    }
    items6[1] = tmp16Result;
    const obj11 = {
      items: tmp13,
      align: "below",
      title: intl3.string(tmp2(tmp3[12]).t.nSFuC0),
      keyboardShouldPersistTaps: "handled",
      children(ref) {
          let intl;
          ref = ref.ref;
          const merged = Object.assign(ref, Object.assign({ ref: 0 }));
          const obj = { ref, variant: "tertiary", accessibilityLabel: intl.string(currentScreen(isMobileShopSearchEnabled[12]).t.nSFuC0), size: "sm", icon: closure_1_13(currentScreen(isMobileShopSearchEnabled[33]).MenuIcon, { size: "sm", color: "redesign-button-tertiary-text" }) };
          const IconButton = currentScreen(isMobileShopSearchEnabled[29]).IconButton;
          const merged1 = Object.assign(merged);
          intl = currentScreen(isMobileShopSearchEnabled[12]).intl;
          return closure_1_13(IconButton, obj);
        }
    };
    const ContextMenu = tmp2(tmp3[32]).ContextMenu;
    intl3 = tmp2(tmp3[12]).intl;
    items6[2] = tmp16(ContextMenu, obj11, currentScreen);
    obj7.children = items6;
    return tmp14(tmp15, obj7);
  }
  tmp17 = closure_13(tmp2(tmp3[28]).BalanceWidgetPillButton, { balance, onPress: callback, showNotificationBadge: hasUnreadUpdate });
  tmp16 = closure_13;
}
const View = react_native.View;
({ CollectiblesMobileShopScreen: metroRequire, CollectiblesSearchBarCTAName: metroImportDefault, CollectiblesSearchBarTileType: metroImportAll } = CollectiblesShopConstants);
({ AnalyticEvents: c9, AnalyticsPages: c10 } = Constants);
const RewardFilterTypes = QuestConstants.RewardFilterTypes;
const UserProfileSections = Constants2.UserProfileSections;
({ jsx: map1, jsxs: closure_14 } = Fragment);
let createStyles = createStyles_mod;
let obj = { headerTitleContainer: obj2, headerTitle: { flexShrink: 1 }, headerRightContainer: obj3 };
obj2 = { width: "100%", flexDirection: "row", alignItems: "center", marginTop: nativeDefault.space.PX_8, paddingLeft: nativeDefault.space.PX_8, gap: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", justifyContent: "flex-end", alignItems: "center", gap: nativeDefault.space.PX_8, marginTop: nativeDefault.space.PX_8 };
let closure_15 = createStyles(obj);
let result = size.fileFinishedImporting("modules/collectibles/native/useCollectiblesShopHeader.tsx");

export default function useCollectiblesShopHeader() {
  let obj = arg0;
  if (arg0 === undefined) {
    obj = {};
  }
  const currentScreen = obj.currentScreen;
  const sessionId = obj.sessionId;
  navigation = undefined;
  const obj2 = currentScreen(navigation[34]);
  navigation = obj2.useNavigation();
  const items = [navigation, currentScreen, sessionId];
  const layoutEffect = react.useLayoutEffect(() => {
    let obj = {
      headerTitle() {
        const obj = { currentScreen };
        return closure_2_13(CollectiblesShopHeaderTitle, obj);
      },
      headerRight() {
        const obj = { currentScreen, sessionId };
        return closure_2_13(CollectiblesShopHeaderRight, obj);
      }
    };
    navigation.setOptions(obj);
  }, items);
};
