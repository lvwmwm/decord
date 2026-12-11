// Module ID: 17150
// Function ID: 17151
// Name: QuestHomeOrbShopCarousel
// Dependencies: [32, 19, 17, 9731, 6106, 21, 575, 17138, 9729, 504, 5762, 1113, 9571, 7626, 9530, 9735, 9746, 8745, 17151, 5302, 16676, 2]
// Exports: default, useQuestHomeOrbShopCarouselData

// Module 17150 (QuestHomeOrbShopCarousel)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl3 from "intl" /* 1113 */;
import Text_Text from "Text/Text" /* 5762 */;
import QuestConstants from "QuestConstants" /* 6106 */;
import CollectiblesAnalyticsContext from "CollectiblesAnalyticsContext" /* 8745 */;
import SkeletonCardDefault from "SkeletonCard" /* 9571 */;
import AnalyticsActions from "AnalyticsActions" /* 9735 */;
import useRecentOrbShopProducts from "useRecentOrbShopProducts" /* 17138 */;
import QuestHomeOrbShopRewardCardDefault from "QuestHomeOrbShopRewardCard" /* 17151 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import BountyStore from "BountyStore" /* 9731 */;
import Fragment from "Fragment" /* 21 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap;

let c9;
let metroImportAll;
function ListEdgeSpacer(width) {
  const obj = { style: { width: width.width } };
  return metroImportAll(View, obj);
}
function ItemSeparator() {
  let obj2;
  const obj = { style: obj2 };
  obj2 = { width: PX_12 };
  return metroImportAll(View, obj);
}
function QuestHomeOrbShopCarouselHeading(orbRewardAmount) {
  let Heading;
  let format;
  let intl2;
  let kJtgUW;
  let obj3;
  let obj4;
  orbRewardAmount = orbRewardAmount.orbRewardAmount;
  const obj = { style: { paddingHorizontal: PX_20, marginTop: 0, marginBottom: nativeDefault.space.PX_8 }, children: metroImportAll(Heading, obj3) };
  obj3 = { variant: "body-sm/semibold", color: "text-strong", children: format(kJtgUW, obj4) };
  ({ paddingHorizontal: PX_20, marginTop: 0, marginBottom: nativeDefault.space.PX_8 });
  Heading = Text_Text.Heading;
  const intl = intl3.intl;
  format = intl.format;
  obj4 = { orbAmount: orbRewardAmount, productNamePlural: intl2.string(intl3.t["JDvNF+"]) };
  kJtgUW = intl3.t.kJtgUW;
  intl2 = intl3.intl;
  return metroImportAll(View, obj);
}
function QuestHomeOrbShopCarouselPlaceholder(cardWidth) {
  let cardStride;
  let intl;
  let items3;
  let listStyle;
  cardWidth = cardWidth.cardWidth;
  const cardHeight = cardWidth.cardHeight;
  const listEdgeSpacing = cardWidth.listEdgeSpacing;
  const items = [cardWidth, cardHeight];
  ({ listStyle, cardStride } = cardWidth);
  const callback = react.useCallback(() => {
    size = { width: cardWidth, height: cardHeight };
    return metroImportAll(SkeletonCardDefault, size);
  }, items);
  const items1 = [listEdgeSpacing];
  const callback1 = react.useCallback((arg0) => "placeholder-" + arg0, []);
  const items2 = [listEdgeSpacing];
  const callback2 = react.useCallback(() => {
    const obj = { width: listEdgeSpacing };
    return metroImportAll(ListEdgeSpacer, obj);
  }, items1);
  const callback3 = react.useCallback(() => {
    const obj = { width: listEdgeSpacing };
    return metroImportAll(ListEdgeSpacer, obj);
  }, items2);
  let obj = { horizontal: true, accessibilityRole: "list", accessibilityLabel: intl.string(cardWidth(listEdgeSpacing[11]).t.hVV8Wi), accessibilityState: { busy: true }, data, keyExtractor: callback1, renderItem: callback, style: items3, contentContainerStyle, decelerationRate: "fast", snapToInterval: cardStride, showsHorizontalScrollIndicator: false, ListHeaderComponent: callback2, ListFooterComponent: callback3, ItemSeparatorComponent: ItemSeparator };
  const FlashList = cardWidth(listEdgeSpacing[13]).FlashList;
  intl = cardWidth(listEdgeSpacing[11]).intl;
  items3 = [listStyle, contentContainerStyle];
  return closure_8(FlashList, obj);
}
const View = react_native.View;
const BOUNTY_ORB_AMOUNT = QuestConstants.BOUNTY_ORB_AMOUNT;
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
const PX_20 = nativeDefault.space.PX_20;
const PX_12 = nativeDefault.space.PX_12;
const contentContainerStyle = { backgroundColor: "transparent" };
let obj = { length: useRecentOrbShopProducts.MIN_PRODUCTS_FOR_ORB_SHOP_CAROUSEL };
const data = Array.from(obj, (arg0, arg1) => arg1);
let size = size_mod;
let result = size.fileFinishedImporting("modules/quests/native/QuestHomeOrbShopCarousel.tsx");

export default function QuestHomeOrbShopCarousel(showOrbShopPlaceholderCarousel) {
  let intl;
  let items7;
  let obj7;
  let obtainableOrbRewards;
  let orbShopProducts;
  let tmp17Result;
  let tmp18;
  let width;
  ({ orbShopProducts, obtainableOrbRewards } = showOrbShopPlaceholderCarousel);
  let flag = showOrbShopPlaceholderCarousel.showOrbShopPlaceholderCarousel;
  if (flag === undefined) {
    flag = false;
  }
  let closure_10;
  dependencyMap = closure_10;
  const tmp2 = obtainableOrbRewards;
  const tmp3 = dependencyMap;
  let tmp = closure_10;
  const COLLECTIBLES_SHOP_CARD_WIDTH = obtainableOrbRewards(9530).COLLECTIBLES_SHOP_CARD_WIDTH;
  const COLLECTIBLES_SHOP_CARD_HEIGHT = obtainableOrbRewards(9530).COLLECTIBLES_SHOP_CARD_HEIGHT;
  const sum = COLLECTIBLES_SHOP_CARD_WIDTH + PX_12;
  let c5 = sum;
  let obj = COLLECTIBLES_SHOP_CARD_HEIGHT;
  const items = [COLLECTIBLES_SHOP_CARD_HEIGHT];
  const memo = COLLECTIBLES_SHOP_CARD_HEIGHT.useMemo(() => ({ height: COLLECTIBLES_SHOP_CARD_HEIGHT }), items);
  const items1 = [closure_10];
  const items2 = [closure_10];
  const callback = COLLECTIBLES_SHOP_CARD_HEIGHT.useCallback(() => {
    const obj = { width };
    return metroImportAll(ListEdgeSpacer, obj);
  }, items1);
  const callback1 = COLLECTIBLES_SHOP_CARD_HEIGHT.useCallback(() => {
    const obj = { width };
    return metroImportAll(ListEdgeSpacer, obj);
  }, items2);
  const tmp8 = COLLECTIBLES_SHOP_CARD_WIDTH(COLLECTIBLES_SHOP_CARD_HEIGHT.useState(0), 2);
  const first = tmp8[0];
  let closure_7 = tmp8[1];
  const length = orbShopProducts.length;
  const ref = COLLECTIBLES_SHOP_CARD_HEIGHT.useRef(false);
  let tmp10 = obtainableOrbRewards > 0;
  if (tmp10) {
    tmp10 = flag || length > 0;
  }
  closure_10 = tmp10;
  const items3 = [length, tmp10, obtainableOrbRewards, flag];
  const effect = obj.useEffect(() => {
    let current = ref.current;
    const tmp = ref;
    if (!current) {
      current = !closure_10;
    }
    if (!current) {
      current = flag;
    }
    if (!current) {
      tmp.current = true;
      const obj2 = { obtainableOrbRewards, carouselSize: length, isPlaceholderCarousel: false };
      const obj = AnalyticsActions;
      const result = obj.trackQuestHomeOrbShopCarouselViewed(obj2);
    }
  }, items3);
  const items4 = [first, sum, length];
  const items5 = [COLLECTIBLES_SHOP_CARD_HEIGHT, COLLECTIBLES_SHOP_CARD_WIDTH];
  const callback2 = obj.useCallback((nativeEvent) => {
    const rounded = Math.round(nativeEvent.nativeEvent.contentOffset.x / c5);
    if (rounded !== first) {
      let LEFT;
      const trackQuestHomeOrbShopCarouselScroll = AnalyticsActions.trackQuestHomeOrbShopCarouselScroll;
      AnalyticsActions;
      if (rounded > tmp2) {
        LEFT = tmp3(9746).HorizontalScrollingDirection.RIGHT;
      } else {
        LEFT = tmp3(9746).HorizontalScrollingDirection.LEFT;
      }
      const obj = { scrollingDirection: LEFT, carouselPosition: rounded, carouselSize: length };
      const result = trackQuestHomeOrbShopCarouselScroll(obj);
      closure_7(rounded);
    }
  }, items4);
  const callback3 = obj.useCallback((arg0) => {
    let index;
    let item;
    let obj2;
    ({ item, index } = arg0);
    const obj = { newValue: { tilePosition: index, pageSection: "quest_home_orb_shop" }, children: metroImportAll(QuestHomeOrbShopRewardCardDefault, obj2) };
    const CollectiblesAnalyticsProvider = CollectiblesAnalyticsContext.CollectiblesAnalyticsProvider;
    obj2 = { product: item, cardWidth: COLLECTIBLES_SHOP_CARD_WIDTH, cardHeight: COLLECTIBLES_SHOP_CARD_HEIGHT };
    return metroImportAll(CollectiblesAnalyticsProvider, obj);
  }, items5);
  let tmp17Result2 = null;
  if (tmp10) {
    let obj2 = { theme: tmp2(16676).ThemeTypes.ONYX, children: tmp18(c5, obj7) };
    const ThemeContextProvider = tmp2(5302).ThemeContextProvider;
    const obj3 = { orbRewardAmount: obtainableOrbRewards };
    const items6 = [length(QuestHomeOrbShopCarouselHeading, obj3), ];
    const obj4 = { style: memo, children: tmp17Result };
    tmp18 = ref;
    if (flag) {
      const obj5 = { listStyle: memo, cardWidth: COLLECTIBLES_SHOP_CARD_WIDTH, cardHeight: COLLECTIBLES_SHOP_CARD_HEIGHT, cardStride: sum, listEdgeSpacing: tmp };
      tmp17Result = tmp17(QuestHomeOrbShopCarouselPlaceholder, obj5);
    } else {
      const obj6 = { horizontal: true, accessibilityRole: "list", accessibilityLabel: intl.string(tmp2(1113).t.hVV8Wi), data: orbShopProducts, keyExtractor: tmp15, renderItem: callback3, style: items7, contentContainerStyle, decelerationRate: "fast", snapToInterval: sum, showsHorizontalScrollIndicator: false, ListHeaderComponent: callback, ListFooterComponent: callback1, ItemSeparatorComponent: ItemSeparator, onMomentumScrollEnd: callback2 };
      const FlashList = tmp2(7626).FlashList;
      intl = tmp2(1113).intl;
      items7 = [memo, contentContainerStyle];
      tmp17Result = tmp17(FlashList, obj6);
    }
    obj7 = { children: items6 };
    items6[1] = length(c5, obj4);
    tmp17Result2 = tmp17(ThemeContextProvider, obj2);
  }
  return tmp17Result2;
};
export function useQuestHomeOrbShopCarouselData(enabled) {
  _require = BOUNTY_ORB_AMOUNT;
  enabled = enabled.enabled;
  const obj = require("hooks/QuestHooks");
  const questHomeBounties = obj.useQuestHomeBounties().questHomeBounties;
  const items = [BountyStore];
  const items1 = [questHomeBounties, BOUNTY_ORB_AMOUNT];
  const obj2 = require("get initialized");
  const stateFromStores = obj2.useStateFromStores(items, () => {
    let bountyCompleted;
    return questHomeBounties.filter((id) => !bountyCompleted.isBountyCompleted(id.id)).length * BOUNTY_ORB_AMOUNT;
  }, items1);
  const obj3 = require("useRecentOrbShopProducts");
  const recentOrbShopProducts = obj3.useRecentOrbShopProducts({ enabled });
  return { products: recentOrbShopProducts.products, obtainableOrbRewards: stateFromStores, showPlaceholderCarousel: recentOrbShopProducts.showPlaceholderCarousel };
}
