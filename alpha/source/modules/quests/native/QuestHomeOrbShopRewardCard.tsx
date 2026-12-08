// Module ID: 17047
// Function ID: 17048
// Name: QuestHomeOrbShopRewardCard
// Dependencies: [19, 17, 1389, 21, 5189, 575, 9467, 504, 2179, 8300, 9500, 17048, 9483, 2]
// Exports: default

// Module 17047 (QuestHomeOrbShopRewardCard)
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import CollectiblesProductUtils from "CollectiblesProductUtils" /* 8300 */;
import CollectiblesShopCardV2 from "CollectiblesShopCardV2" /* 9467 */;
import getProductName from "getProductName" /* 9500 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import UserStore from "UserStore" /* 1389 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5189 */;
import size_mod from "module_2" /* 2 */;

let StyleSheet;
let closure_4;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
({ View: closure_4, StyleSheet } = react_native);
({ jsx: metroRequire, Fragment: metroImportDefault, jsxs: metroImportAll } = Fragment);
let createStyles = createStyles_mod;
let obj = { card: obj2, assetTile: obj3 };
obj2 = { overflow: "hidden", backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, borderRadius: nativeDefault.radii.sm, position: "relative" };
createStyles = createStyles.createStyles;
obj3 = {};
const merged = Object.assign(StyleSheet.absoluteFillObject);
let closure_9 = createStyles(obj);
let size = size_mod;
const result = size.fileFinishedImporting("modules/quests/native/QuestHomeOrbShopRewardCard.tsx");

export default function QuestHomeOrbShopRewardCard(product) {
  let currentUser;
  let items3;
  let obj4;
  product = product.product;
  require = product;
  let COLLECTIBLES_SHOP_CARD_WIDTH = product.cardWidth;
  if (COLLECTIBLES_SHOP_CARD_WIDTH === undefined) {
    COLLECTIBLES_SHOP_CARD_WIDTH = CollectiblesShopCardV2.COLLECTIBLES_SHOP_CARD_WIDTH;
  }
  let COLLECTIBLES_SHOP_CARD_HEIGHT = product.cardHeight;
  if (COLLECTIBLES_SHOP_CARD_HEIGHT === undefined) {
    COLLECTIBLES_SHOP_CARD_HEIGHT = CollectiblesShopCardV2.COLLECTIBLES_SHOP_CARD_HEIGHT;
  }
  const tmp5 = closure_9();
  let obj = get_initialized;
  const items = [UserStore];
  const stateFromStores = obj.useStateFromStores(items, () => {
    const obj = stateFromStores(dependencyMap[8]);
    return obj.canUseShopDiscounts(currentUser.getCurrentUser());
  });
  const items1 = [product, stateFromStores];
  const memo = react.useMemo(() => {
    const obj = CollectiblesProductUtils;
    const obj2 = { product: require, hasShopDiscount: stateFromStores };
    return obj.getProductOrbPrice(obj2);
  }, items1);
  getProductName;
  if (null == memo) {
    return null;
  } else {
    const items2 = [tmp5.card, ];
    size = { width: COLLECTIBLES_SHOP_CARD_WIDTH, height: COLLECTIBLES_SHOP_CARD_HEIGHT };
    items2[1] = size;
    let obj2 = { children: items3 };
    const obj3 = { style: tmp5.assetTile, children: closure_6(stateFromStores(17048), obj4) };
    obj4 = { product, cardWidth: COLLECTIBLES_SHOP_CARD_WIDTH, cardHeight: COLLECTIBLES_SHOP_CARD_HEIGHT };
    items3 = [closure_6(closure_4, obj3), ];
    const obj5 = { product, collectibleProductState: null, hidePrice: true };
    items3[1] = closure_6(stateFromStores(9483), obj5);
    const obj6 = { style: items2, accessible: true, accessibilityRole: "text", accessibilityLabel: tmp10, children: closure_8(closure_7, obj2) };
    return closure_6(closure_4, obj6);
  }
};
