// Module ID: 18200
// Function ID: 18201
// Name: useCollectiblesShopHeader
// Dependencies: [19, 17, 1390, 1073, 1071, 6176, 8866, 21, 5310, 575, 13269, 5831, 1114, 504, 18201, 9634, 9804, 17167, 8424, 7764, 7706, 1259, 5740, 9809, 6179, 5878, 5882, 18202, 10526, 8178, 7492, 8862, 10129, 18212, 1507, 2]
// Exports: default

// Module 18200 (useCollectiblesShopHeader)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import CollectiblesShopConstants from "CollectiblesShopConstants" /* 1073 */;
import intl4 from "intl" /* 1114 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import Text_Text from "Text/Text" /* 5831 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5882 */;
import QuestConstants from "QuestConstants" /* 6176 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7764 */;
import Constants2 from "Constants" /* 8866 */;
import ShopIcon from "ShopIcon" /* 13269 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1390 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

let navigation;

let closure_12;
let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
let tmp;
let unpackModuleId;
const CheckmarkSmallIcon3 = tmp(7706);
function CollectiblesShopHeaderTitle(currentScreen) {
  let items;
  let stringResult;
  currentScreen = currentScreen.currentScreen;
  const tmp = closure_13();
  const obj = { style: tmp.headerTitleContainer, children: items };
  items = [unpackModuleId(ShopIcon.ShopIcon, { size: "md", color: "icon-strong" }), ];
  const obj2 = { variant: "heading-md/semibold", color: "mobile-text-heading-primary", maxFontSizeMultiplier: 2, lineClamp: 1, style: tmp.headerTitle, children: stringResult };
  const Heading = Text_Text.Heading;
  const tmp2 = authStore2;
  const tmp3 = View;
  const tmp4 = unpackModuleId;
  if (currentScreen === constants.ORBS) {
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
  let balance;
  let id;
  let callback1;
  let tmp2 = currentScreen;
  let tmp3 = balance;
  let tmp = closure_13();
  let obj = currentScreen(balance[13]);
  let items = [id];
  const stateFromStores = obj.useStateFromStores(items, () => id.getCurrentUser(), []);
  let obj2 = currentScreen(balance[14]);
  const isMobileShopSearchEnabled = obj2.useIsMobileShopSearchEnabled("collectibles_shop_header");
  let obj3 = currentScreen(balance[15]);
  balance = obj3.useFetchVirtualCurrencyBalance().balance;
  let obj4 = currentScreen(balance[16]);
  const isEligibleForQuests = obj4.getIsEligibleForQuests();
  let obj5 = currentScreen(balance[17]);
  const orbBalanceEntrypoint = obj5.useOrbBalanceEntrypoint({ location: "MobileCollectiblesShopHeader" });
  const openBalanceWidgetActionSheet = orbBalanceEntrypoint.openBalanceWidgetActionSheet;
  const items1 = [currentScreen];
  ({ isOrbchievementsEnabled, hasUnreadUpdate } = orbBalanceEntrypoint);
  const memo = openBalanceWidgetActionSheet.useMemo(() => {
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
        const obj = { analyticsLocations: items, analyticsSource: isMobileShopSearchEnabled(balance[19]).COLLECTIBLES_SHOP_MOBILE_FEATURED_PAGE_MENU_ITEM, screen: constants.FEATURED_PAGE };
        const openCollectiblesShopMobile = currentScreen(balance[18]).openCollectiblesShopMobile;
        items = [];
        currentScreen(balance[18]);
        items[0] = isMobileShopSearchEnabled(balance[19]).COLLECTIBLES_SHOP_MOBILE_FEATURED_PAGE_MENU_ITEM;
        const result = openCollectiblesShopMobile(obj);
      },
      trailingIndicator: CheckmarkSmallIcon
    };
    intl = intl4.intl;
    CheckmarkSmallIcon = undefined;
    if (currentScreen === callback1.FEATURED_PAGE) {
      CheckmarkSmallIcon = CheckmarkSmallIcon3.CheckmarkSmallIcon;
    }
    let items = [obj, , ];
    const obj2 = {
      label: intl2.string(intl4.t.RSyoZu),
      action() {
        let items;
        const obj = { analyticsLocations: items, analyticsSource: isMobileShopSearchEnabled(balance[19]).COLLECTIBLES_SHOP_MOBILE_SHOP_ALL_MENU_ITEM, screen: constants.SHOP_ALL };
        const openCollectiblesShopMobile = currentScreen(balance[18]).openCollectiblesShopMobile;
        items = [];
        currentScreen(balance[18]);
        items[0] = isMobileShopSearchEnabled(balance[19]).COLLECTIBLES_SHOP_MOBILE_SHOP_ALL_MENU_ITEM;
        const result = openCollectiblesShopMobile(obj);
      },
      trailingIndicator: CheckmarkSmallIcon1
    };
    intl2 = intl4.intl;
    CheckmarkSmallIcon1 = undefined;
    if (currentScreen === callback1.SHOP_ALL) {
      CheckmarkSmallIcon1 = CheckmarkSmallIcon3.CheckmarkSmallIcon;
    }
    items[1] = obj2;
    const obj3 = {
      label: intl3.string(intl4.t.fG3RIg),
      action() {
        let items;
        const obj = { analyticsLocations: items, analyticsSource: isMobileShopSearchEnabled(balance[19]).COLLECTIBLES_SHOP_MOBILE_ORBS_MENU_ITEM, screen: constants.ORBS };
        const openCollectiblesShopMobile = currentScreen(balance[18]).openCollectiblesShopMobile;
        items = [];
        currentScreen(balance[18]);
        items[0] = isMobileShopSearchEnabled(balance[19]).COLLECTIBLES_SHOP_MOBILE_ORBS_MENU_ITEM;
        const result = openCollectiblesShopMobile(obj);
      },
      trailingIndicator: CheckmarkSmallIcon2
    };
    intl3 = intl4.intl;
    CheckmarkSmallIcon2 = undefined;
    if (currentScreen === callback1.ORBS) {
      CheckmarkSmallIcon2 = CheckmarkSmallIcon3.CheckmarkSmallIcon;
    }
    items[2] = obj3;
    return items;
  }, items1);
  const items2 = [balance, currentScreen, openBalanceWidgetActionSheet];
  id = undefined;
  const callback = openBalanceWidgetActionSheet.useCallback(() => {
    let COLLECTIBLES_SHOP;
    let intl;
    let intl2;
    let obj2;
    let obj3;
    let obj = { balance, primaryButtonConfig: obj2, secondaryButtonConfig: obj3, source: AnalyticsLocationDefault.COLLECTIBLES_SHOP, analyticsPage: COLLECTIBLES_SHOP, openCtaObject: AnalyticsLocationDefault.ORB_WALLET_OPEN_FROM_BALANCE_PILL };
    obj2 = {
      buttonText: intl.string(intl4.t.SymzJC),
      onButtonPress() {
        const obj = isMobileShopSearchEnabled(balance[21]);
        const obj2 = { type: "GO_TO_QUEST_HOME", source: isMobileShopSearchEnabled(balance[19]).COLLECTIBLES_SHOP, balance };
        obj.track(constants.ORB_BALANCE_ACTION_SHEET_ACTION, obj2);
        const obj3 = isMobileShopSearchEnabled(balance[22]);
        obj3.hideActionSheet();
        const obj4 = currentScreen(balance[23]);
        const obj5 = { mergeExistingRoutes: true, filter: constants2.VIRTUAL_CURRENCY, fromContent: currentScreen(balance[24]).QuestContent.ORBS_BALANCE_MENU };
        obj4.openQuestHome(obj5);
      }
    };
    intl = intl4.intl;
    obj3 = {
      buttonText: intl2.string(intl4.t["/g10LC"]),
      onButtonPress() {
        const obj = isMobileShopSearchEnabled(balance[21]);
        const obj2 = { type: "GO_BACK", source: isMobileShopSearchEnabled(balance[19]).COLLECTIBLES_SHOP, balance };
        obj.track(constants.ORB_BALANCE_ACTION_SHEET_ACTION, obj2);
        const obj3 = isMobileShopSearchEnabled(balance[22]);
        obj3.hideActionSheet();
      }
    };
    intl2 = intl4.intl;
    const tmp = openBalanceWidgetActionSheet;
    if (currentScreen === callback1.ORBS) {
      COLLECTIBLES_SHOP = metroImportAll.SHOP_ORBS_TAB;
    } else {
      COLLECTIBLES_SHOP = metroImportAll.COLLECTIBLES_SHOP;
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
      obj.track(metroImportDefault.COLLECTIBLES_SHOP_ELEMENT_CLICKED, obj2);
      const obj3 = ModalActionCreatorsDefault;
      obj3.popAll();
      const obj4 = { userId: tmp, sourceAnalyticsLocations: items, initialSection: UserProfileSections.WISHLIST };
      items = [];
      const tmp8 = showUserProfileActionSheetDefault;
      items[0] = AnalyticsLocationDefault.COLLECTIBLES_SHOP;
      tmp8(obj4);
    }
  }, items3);
  const items4 = [id, isMobileShopSearchEnabled, memo, callback1];
  const callback2 = obj6.useCallback(() => {
    const obj = isMobileShopSearchEnabled(balance[27]);
    obj.open();
  }, []);
  const obj7 = { style: tmp.headerRightContainer, children: null };
  if (!isEligibleForQuests) {
    let tmp16;
    let tmp17;
    let tmp16Result;
    if (!isOrbchievementsEnabled) {
      tmp16 = closure_11;
      const obj8 = { balance };
      tmp17 = closure_11(tmp2(tmp3[28]).BalanceWidgetPill, obj8);
    }
    const items5 = [tmp17, , ];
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
    items5[1] = tmp16Result;
    const obj11 = {
      items: tmp13,
      align: "below",
      title: intl3.string(tmp2(tmp3[12]).t.nSFuC0),
      keyboardShouldPersistTaps: "handled",
      children(ref) {
          let intl;
          ref = ref.ref;
          const merged = Object.assign(ref, Object.assign({ ref: 0 }));
          const obj = { ref, variant: "tertiary", accessibilityLabel: intl.string(currentScreen(balance[12]).t.nSFuC0), size: "sm", icon: closure_1_11(currentScreen(balance[33]).MenuIcon, { size: "sm", color: "redesign-button-tertiary-text" }) };
          const IconButton = currentScreen(balance[29]).IconButton;
          const merged1 = Object.assign(merged);
          intl = currentScreen(balance[12]).intl;
          return closure_1_11(IconButton, obj);
        }
    };
    const ContextMenu = tmp2(tmp3[32]).ContextMenu;
    intl3 = tmp2(tmp3[12]).intl;
    items5[2] = tmp16(ContextMenu, obj11, currentScreen);
    obj7.children = items5;
    return tmp14(tmp15, obj7);
  }
  tmp17 = closure_11(tmp2(tmp3[28]).BalanceWidgetPillButton, { balance, onPress: callback, showNotificationBadge: hasUnreadUpdate });
  tmp16 = closure_11;
}
const View = react_native.View;
const constants = CollectiblesShopConstants.CollectiblesMobileShopScreen;
({ AnalyticEvents: metroImportDefault, AnalyticsPages: metroImportAll } = Constants);
const RewardFilterTypes = QuestConstants.RewardFilterTypes;
const UserProfileSections = Constants2.UserProfileSections;
({ jsx: unpackModuleId, jsxs: closure_12 } = Fragment);
let createStyles = createStyles_mod;
let obj = { headerTitleContainer: obj2, headerTitle: { flexShrink: 1 }, headerRightContainer: obj3 };
obj2 = { width: "100%", flexDirection: "row", alignItems: "center", marginTop: nativeDefault.space.PX_8, paddingLeft: nativeDefault.space.PX_8, gap: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", justifyContent: "flex-end", alignItems: "center", gap: nativeDefault.space.PX_8, marginTop: nativeDefault.space.PX_8 };
let closure_13 = createStyles(obj);
let result = size.fileFinishedImporting("modules/collectibles/native/useCollectiblesShopHeader.tsx");

export default function useCollectiblesShopHeader() {
  let obj = arg0;
  if (arg0 === undefined) {
    obj = {};
  }
  const currentScreen = obj.currentScreen;
  const obj2 = currentScreen(1507);
  navigation = obj2.useNavigation();
  const items = [navigation, currentScreen];
  const layoutEffect = react.useLayoutEffect(() => {
    let obj = {
      headerTitle() {
        const obj = { currentScreen };
        return closure_2_11(CollectiblesShopHeaderTitle, obj);
      },
      headerRight() {
        const obj = { currentScreen };
        return closure_2_11(CollectiblesShopHeaderRight, obj);
      }
    };
    navigation.setOptions(obj);
  }, items);
};
