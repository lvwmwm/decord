// Module ID: 17046
// Function ID: 17047
// Name: QuestHomeOrbShopCarousel
// Dependencies: [32, 19, 17, 9669, 9634, 6055, 21, 575, 17034, 504, 5711, 1113, 9509, 7573, 9467, 9673, 9684, 8682, 17047, 5250, 16564, 2]
// Exports: default, useQuestHomeOrbShopCarouselData

// Module 17046 (QuestHomeOrbShopCarousel)
import react_native from "react-native" /* 17 */;
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import intl3 from "intl" /* 1113 */;
import Text_Text from "Text/Text" /* 5711 */;
import QuestConstants from "QuestConstants" /* 6055 */;
import CollectiblesAnalyticsContext from "CollectiblesAnalyticsContext" /* 8682 */;
import SkeletonCardDefault from "SkeletonCard" /* 9509 */;
import AnalyticsActions from "AnalyticsActions" /* 9673 */;
import useRecentOrbShopProducts from "useRecentOrbShopProducts" /* 17034 */;
import QuestHomeOrbShopRewardCardDefault from "QuestHomeOrbShopRewardCard" /* 17047 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import BountyStore from "BountyStore" /* 9669 */;
import QuestStore from "QuestStore" /* 9634 */;
import Fragment from "Fragment" /* 21 */;
import size_mod from "module_2" /* 2 */;

let dependencyMap;

let c10;
let c9;
function ListEdgeSpacer(width) {
  const obj = { style: { width: width.width } };
  return React4(View, obj);
}
function ItemSeparator() {
  let obj2;
  const obj = { style: obj2 };
  obj2 = { width: PX_12 };
  return React4(View, obj);
}
function QuestHomeOrbShopCarouselHeading(orbRewardAmount) {
  let Heading;
  let format;
  let intl2;
  let kJtgUW;
  let obj3;
  let obj4;
  orbRewardAmount = orbRewardAmount.orbRewardAmount;
  const obj = { style: { paddingHorizontal: PX_20, marginTop: 0, marginBottom: nativeDefault.space.PX_8 }, children: React4(Heading, obj3) };
  obj3 = { variant: "body-sm/semibold", color: "text-strong", children: format(kJtgUW, obj4) };
  ({ paddingHorizontal: PX_20, marginTop: 0, marginBottom: nativeDefault.space.PX_8 });
  Heading = Text_Text.Heading;
  const intl = intl3.intl;
  format = intl.format;
  obj4 = { orbAmount: orbRewardAmount, productNamePlural: intl2.string(intl3.t["JDvNF+"]) };
  kJtgUW = intl3.t.kJtgUW;
  intl2 = intl3.intl;
  return React4(View, obj);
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
    return React4(SkeletonCardDefault, size);
  }, items);
  const items1 = [listEdgeSpacing];
  const callback1 = react.useCallback((arg0) => "placeholder-" + arg0, []);
  const items2 = [listEdgeSpacing];
  const callback2 = react.useCallback(() => {
    const obj = { width: listEdgeSpacing };
    return React4(ListEdgeSpacer, obj);
  }, items1);
  const callback3 = react.useCallback(() => {
    const obj = { width: listEdgeSpacing };
    return React4(ListEdgeSpacer, obj);
  }, items2);
  let obj = { horizontal: true, accessibilityRole: "list", accessibilityLabel: intl.string(cardWidth(listEdgeSpacing[11]).t.hVV8Wi), accessibilityState: { busy: true }, data, keyExtractor: callback1, renderItem: callback, style: items3, contentContainerStyle, decelerationRate: "fast", snapToInterval: cardStride, showsHorizontalScrollIndicator: false, ListHeaderComponent: callback2, ListFooterComponent: callback3, ItemSeparatorComponent: ItemSeparator };
  const FlashList = cardWidth(listEdgeSpacing[13]).FlashList;
  intl = cardWidth(listEdgeSpacing[11]).intl;
  items3 = [listStyle, contentContainerStyle];
  return closure_9(FlashList, obj);
}
const View = react_native.View;
const BOUNTY_ORB_AMOUNT = QuestConstants.BOUNTY_ORB_AMOUNT;
({ jsx: c9, jsxs: c10 } = Fragment);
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
  dependencyMap = PX_20;
  const tmp2 = obtainableOrbRewards;
  const tmp3 = dependencyMap;
  let tmp = PX_20;
  const COLLECTIBLES_SHOP_CARD_WIDTH = obtainableOrbRewards(9467).COLLECTIBLES_SHOP_CARD_WIDTH;
  const COLLECTIBLES_SHOP_CARD_HEIGHT = obtainableOrbRewards(9467).COLLECTIBLES_SHOP_CARD_HEIGHT;
  const sum = COLLECTIBLES_SHOP_CARD_WIDTH + PX_12;
  let c5 = sum;
  let obj = COLLECTIBLES_SHOP_CARD_HEIGHT;
  const items = [COLLECTIBLES_SHOP_CARD_HEIGHT];
  const memo = COLLECTIBLES_SHOP_CARD_HEIGHT.useMemo(() => ({ height: COLLECTIBLES_SHOP_CARD_HEIGHT }), items);
  const items1 = [PX_20];
  const items2 = [PX_20];
  const callback = COLLECTIBLES_SHOP_CARD_HEIGHT.useCallback(() => {
    const obj = { width };
    return React4(ListEdgeSpacer, obj);
  }, items1);
  const callback1 = COLLECTIBLES_SHOP_CARD_HEIGHT.useCallback(() => {
    const obj = { width };
    return React4(ListEdgeSpacer, obj);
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
        LEFT = tmp3(9684).HorizontalScrollingDirection.RIGHT;
      } else {
        LEFT = tmp3(9684).HorizontalScrollingDirection.LEFT;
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
    const obj = { newValue: { tilePosition: index, pageSection: "quest_home_orb_shop" }, children: React4(QuestHomeOrbShopRewardCardDefault, obj2) };
    const CollectiblesAnalyticsProvider = CollectiblesAnalyticsContext.CollectiblesAnalyticsProvider;
    obj2 = { product: item, cardWidth: COLLECTIBLES_SHOP_CARD_WIDTH, cardHeight: COLLECTIBLES_SHOP_CARD_HEIGHT };
    return React4(CollectiblesAnalyticsProvider, obj);
  }, items5);
  let tmp17Result2 = null;
  if (tmp10) {
    let obj2 = { theme: tmp2(16564).ThemeTypes.ONYX, children: tmp18(c5, obj7) };
    const ThemeContextProvider = tmp2(5250).ThemeContextProvider;
    const obj3 = { orbRewardAmount: obtainableOrbRewards };
    const items6 = [ref(QuestHomeOrbShopCarouselHeading, obj3), ];
    const obj4 = { style: memo, children: tmp17Result };
    tmp18 = closure_10;
    if (flag) {
      const obj5 = { listStyle: memo, cardWidth: COLLECTIBLES_SHOP_CARD_WIDTH, cardHeight: COLLECTIBLES_SHOP_CARD_HEIGHT, cardStride: sum, listEdgeSpacing: tmp };
      tmp17Result = tmp17(QuestHomeOrbShopCarouselPlaceholder, obj5);
    } else {
      const obj6 = { horizontal: true, accessibilityRole: "list", accessibilityLabel: intl.string(tmp2(1113).t.hVV8Wi), data: orbShopProducts, keyExtractor: tmp15, renderItem: callback3, style: items7, contentContainerStyle, decelerationRate: "fast", snapToInterval: sum, showsHorizontalScrollIndicator: false, ListHeaderComponent: callback, ListFooterComponent: callback1, ItemSeparatorComponent: ItemSeparator, onMomentumScrollEnd: callback2 };
      const FlashList = tmp2(7573).FlashList;
      intl = tmp2(1113).intl;
      items7 = [memo, contentContainerStyle];
      tmp17Result = tmp17(FlashList, obj6);
    }
    obj7 = { children: items6 };
    items6[1] = ref(c5, obj4);
    tmp17Result2 = tmp17(ThemeContextProvider, obj2);
  }
  return tmp17Result2;
};
export function useQuestHomeOrbShopCarouselData(enabled) {
  let adContentDismissed;
  let bountyCompleted;
  enabled = enabled.enabled;
  const items = [BountyStore, QuestStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => {
    let num = 0;
    const questHomeBounties = bountyCompleted.questHomeBounties;
    for (const item10008 of questHomeBounties) {
      let tmp = item10008;
      let isAdContentDismissedResult = adContentDismissed.isAdContentDismissed(item10008.id);
      if (!isAdContentDismissedResult) {
        isAdContentDismissedResult = bountyCompleted.isBountyCompleted(tmp.id);
      }
      if (!isAdContentDismissedResult) {
        num = num + BOUNTY_ORB_AMOUNT;
      }
      continue;
    }
    return num;
  });
  const obj2 = useRecentOrbShopProducts;
  const recentOrbShopProducts = obj2.useRecentOrbShopProducts({ enabled });
  return { products: recentOrbShopProducts.products, obtainableOrbRewards: stateFromStores, showPlaceholderCarousel: recentOrbShopProducts.showPlaceholderCarousel };
}
