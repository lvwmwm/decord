// Module ID: 17604
// Function ID: 17605
// Name: ShelfBlock
// Dependencies: [19, 17, 6369, 1073, 1071, 21, 5101, 575, 1502, 11324, 11273, 17578, 6437, 6438, 504, 17580, 16660, 1257, 6368, 11270, 5788, 5692, 5699, 1112, 5679, 7540, 2]
// Exports: default

// Module 17604 (ShelfBlock)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import CollectiblesShopConstants from "CollectiblesShopConstants" /* 1073 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1257 */;
import CollectiblesActionCreators from "CollectiblesActionCreators" /* 6368 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 6438 */;
import CollectiblesShopCardV2Default from "CollectiblesShopCardV2" /* 11270 */;
import CollectiblesAnalyticsContext from "CollectiblesAnalyticsContext" /* 11273 */;
import react from "react" /* 19 */;
import CollectiblesCategoryStore from "CollectiblesCategoryStore" /* 6369 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5101 */;
import size from "module_2" /* 2 */;

let navigation;

let c10;
let c9;
let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
function ListEdgeSpacer() {
  const obj = { style: closure_11().listEdgeSpacer };
  return React4(View, obj);
}
function ListItemSeparator() {
  const obj = { style: closure_11().listItemSeparator };
  return React4(View, obj);
}
const View = react_native.View;
let closure_6 = CollectiblesShopConstants.CollectiblesMobileShopScreen;
({ AnalyticEvents: metroImportDefault, UserSettingsSections: metroImportAll } = Constants);
({ jsx: c9, jsxs: c10 } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: obj2, containerWithBackground: obj3, backgroundImage: { position: "absolute", top: 0, left: 0, bottom: 0, minWidth: "100%", aspectRatio: 2.5, resizeMode: "cover" }, header: obj4, headingWrapper: { flexShrink: 1 }, listEdgeSpacer: obj5, listItemSeparator: obj6 };
obj2 = { width: "100%", paddingTop: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { marginTop: nativeDefault.space.PX_24, paddingTop: nativeDefault.space.PX_24, paddingBottom: nativeDefault.space.PX_24, overflow: "hidden" };
obj4 = { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_16, marginBottom: nativeDefault.space.PX_16, zIndex: 1 };
obj5 = { width: nativeDefault.space.PX_16 };
obj6 = { width: nativeDefault.space.PX_12 };
let closure_11 = createStyles(obj);
let result = size.fileFinishedImporting("modules/collectibles/native/ShelfBlock.tsx");

export default function _default(block) {
  let FlashList;
  let Heading;
  let intl;
  let items5;
  let items6;
  let obj10;
  let obj14;
  let obj17;
  let obj8;
  block = block.block;
  const screen = block.screen;
  const preferVCPrice = block.preferVCPrice;
  const tmp = closure_11();
  const tmp3 = preferVCPrice;
  let obj = block(preferVCPrice[8]);
  navigation = obj.useNavigation();
  let obj2 = block(preferVCPrice[9]);
  let isInImprovedMobileShopLoading = obj2.useIsInImprovedMobileShopLoading();
  let obj3 = block(preferVCPrice[10]);
  const collectiblesAnalyticsContext = obj3.useCollectiblesAnalyticsContext();
  let obj4 = block(preferVCPrice[11]);
  const tmp7 = screen;
  const handleDismissCoachmarkOnScroll = obj4.useCollectiblesCoachmarkScrollDismissContext().handleDismissCoachmarkOnScroll;
  const tmp8 = screen(preferVCPrice[12]);
  const analyticsLocations = tmp8(screen(preferVCPrice[13]).COLLECTIBLES_SHOP_SHELF).analyticsLocations;
  let items = [collectiblesAnalyticsContext];
  const obj5 = block(preferVCPrice[14]);
  const stateFromStores = obj5.useStateFromStores(items, () => {
    let category;
    if (null != block.categorySkuId) {
      category = CollectiblesCategoryStore.getCategory(tmp.categorySkuId);
    }
    return category;
  });
  const tmp10 = screen(preferVCPrice[15])();
  let closure_8 = tmp10;
  const items1 = [block.rankedSkuIds, tmp10];
  const memo = navigation.useMemo(() => closure_8(block.rankedSkuIds), items1);
  const obj6 = block(preferVCPrice[16]);
  const filteredAndSortedProducts = obj6.useFilteredAndSortedProducts({ products: memo });
  const items2 = [stateFromStores, navigation, collectiblesAnalyticsContext, isInImprovedMobileShopLoading, , , , ];
  ({ categorySkuId: arr4[4], name: arr4[5] } = block);
  items2[6] = screen;
  items2[7] = analyticsLocations;
  const items3 = [block.name, preferVCPrice];
  const callback = navigation.useCallback(() => {
    let items;
    let name;
    let pageSection;
    let sessionId;
    const track = AnalyticsUtilsDefault.track;
    const COLLECTIBLES_SHOP_ELEMENT_CLICKED = metroImportDefault.COLLECTIBLES_SHOP_ELEMENT_CLICKED;
    AnalyticsUtilsDefault;
    if (collectiblesAnalyticsContext != null) {
      sessionId = tmp4.sessionId;
    }
    const obj = { collectibles_shop_session_id: sessionId, page_type: screen, page_section: pageSection, page_category: name, location_stack: analyticsLocations, cta_name: "shelf header shop all" };
    pageSection = undefined;
    if (collectiblesAnalyticsContext != null) {
      pageSection = tmp4.pageSection;
    }
    name = undefined;
    if (stateFromStores != null) {
      name = tmp7.name;
    }
    if (name == null) {
      name = block.name;
    }
    track(COLLECTIBLES_SHOP_ELEMENT_CLICKED, obj);
    if (null != stateFromStores) {
      if (stateFromStores.isOrbsExclusive) {
        const obj3 = { analyticsLocations: items, analyticsSource: AnalyticsLocationDefault.COLLECTIBLES_SHOP, screen: analyticsLocations.ORBS };
        const openCollectiblesShopMobile = CollectiblesActionCreators.openCollectiblesShopMobile;
        items = [];
        CollectiblesActionCreators;
        items[0] = AnalyticsLocationDefault.COLLECTIBLES_SHOP;
        const result = openCollectiblesShopMobile(obj3);
      } else {
        const obj4 = { category: stateFromStores, analyticsContext: collectiblesAnalyticsContext };
        navigation.navigate(metroImportAll.COLLECTIBLES_SHOP_VIEW_ALL_CATEGORY_ITEMS, obj4);
      }
    } else {
      const tmp11 = isInImprovedMobileShopLoading && null != block.categorySkuId && "" !== block.categorySkuId;
      if (tmp11) {
        const obj7 = { categorySkuId: null, categoryName: null, analyticsContext: collectiblesAnalyticsContext };
        ({ categorySkuId: obj2.categorySkuId, name: obj2.categoryName } = block);
        navigation.navigate(metroImportAll.COLLECTIBLES_SHOP_VIEW_ALL_CATEGORY_ITEMS, obj7);
      }
    }
  }, items2);
  const callback1 = navigation.useCallback((arg0) => {
    let index;
    let item;
    let obj2;
    let obj3;
    ({ item, index } = arg0);
    const obj = { newValue: obj2, children: React4(CollectiblesShopCardV2Default, obj3) };
    obj2 = { tilePosition: index, pageSection: block.name };
    const CollectiblesAnalyticsProvider = CollectiblesAnalyticsContext.CollectiblesAnalyticsProvider;
    obj3 = { product: item, preferVCPrice };
    return React4(CollectiblesAnalyticsProvider, obj);
  }, items3);
  if (0 === filteredAndSortedProducts.length) {
    return null;
  } else {
    const items4 = [tmp.container, null != block.mobileBackgroundImage && tmp.containerWithBackground];
    let obj7 = { value: analyticsLocations, children: tmp16(isInImprovedMobileShopLoading, obj8) };
    let tmp15Result = tmp25;
    obj8 = { style: items4, children: items5 };
    const AnalyticsLocationProvider = tmp2(tmp3[12]).AnalyticsLocationProvider;
    if (null != block.mobileBackgroundImage) {
      tmp15Result = null != block.mobileBackgroundImage;
    }
    if (tmp15Result) {
      const obj9 = { style: tmp.backgroundImage, source: obj10 };
      obj10 = { uri: block.mobileBackgroundImage };
      tmp15Result = tmp15(tmp7(tmp3[20]), obj9);
    }
    items5 = [tmp15Result, , ];
    const obj11 = { style: tmp.header, children: items6 };
    let tmp19;
    const obj12 = { style: tmp.headingWrapper, children: closure_9(Heading, obj14) };
    Heading = tmp2(tmp3[21]).Heading;
    if (null != block.mobileBackgroundImage) {
      let str = block.titleColor;
      if (str == null) {
        str = "#ffffff";
      }
      tmp19 = { color: str };
      const obj13 = { color: str };
    }
    obj14 = { variant: "body-md/semibold", style: tmp19, children: block.name };
    items6 = [tmp15(isInImprovedMobileShopLoading, obj12), ];
    let showButton = block.showButton;
    if (showButton) {
      let tmp20 = null != stateFromStores;
      if (!tmp20) {
        if (isInImprovedMobileShopLoading) {
          isInImprovedMobileShopLoading = null != block.categorySkuId;
        }
        if (isInImprovedMobileShopLoading) {
          isInImprovedMobileShopLoading = "" !== block.categorySkuId;
        }
        tmp20 = isInImprovedMobileShopLoading;
      }
      showButton = tmp20;
    }
    if (showButton) {
      let str3 = "secondary";
      const Button = tmp2(tmp3[22]).Button;
      if (null != block.mobileBackgroundImage) {
        str3 = "primary-overlay";
      }
      const obj15 = { variant: str3, size: "sm", shrink: true, grow: false, text: intl.string(block(tmp3[23]).t.xFcotU), onPress: callback };
      intl = tmp2(tmp3[23]).intl;
      showButton = tmp15(Button, obj15);
    }
    items6[1] = showButton;
    items5[1] = closure_10(isInImprovedMobileShopLoading, obj11);
    const obj16 = { children: closure_9(FlashList, obj17) };
    const LayerScope = tmp2(tmp3[24]).LayerScope;
    obj17 = { horizontal: true, accessibilityRole: "list", accessibilityLabel: block.name, data: filteredAndSortedProducts, keyExtractor: tmp14, onScroll: handleDismissCoachmarkOnScroll, renderItem: callback1, decelerationRate: "fast", snapToInterval: block(tmp3[19]).COLLECTIBLES_SHOP_CARD_WIDTH + tmp7(tmp3[7]).space.PX_12, showsHorizontalScrollIndicator: false, ListHeaderComponent: ListEdgeSpacer, ListFooterComponent: ListEdgeSpacer, ItemSeparatorComponent: ListItemSeparator };
    FlashList = tmp2(tmp3[25]).FlashList;
    items5[2] = closure_9(LayerScope, obj16);
    return closure_9(AnalyticsLocationProvider, obj7);
  }
};
