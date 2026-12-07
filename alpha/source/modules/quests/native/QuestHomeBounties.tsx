// Module ID: 17013
// Function ID: 17014
// Name: QuestHomeBounties
// Dependencies: [32, 19, 17, 9661, 5032, 21, 5186, 575, 5019, 9644, 17014, 572, 17020, 9659, 504, 17027, 17032, 2]

// Module 17013 (QuestHomeBounties)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import nativeDefault from "native" /* 575 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5032 */;
import BountiesCtaHeaderDefault from "BountiesCtaHeader" /* 17027 */;
import QuestHomeOrbShopCarouselDefault from "QuestHomeOrbShopCarousel" /* 17032 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import BountyStore from "BountyStore" /* 9661 */;
import createStyles from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const View = react_native.View;
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
const jsx = Fragment.jsx;
let closure_9 = createStyles.createStyles(() => {
  const obj = { container: { marginBottom: nativeDefault.space.PX_48 } };
  ({ marginBottom: nativeDefault.space.PX_48 });
  return obj;
});
const memoResult = react.memo(function QuestHomeBounties(arg0) {
  let items1;
  let obtainableOrbRewards;
  let orbShopProducts;
  let showOrbShopPlaceholderCarousel;
  ({ orbShopProducts, obtainableOrbRewards, showOrbShopPlaceholderCarousel } = arg0);
  if (showOrbShopPlaceholderCarousel === undefined) {
    showOrbShopPlaceholderCarousel = false;
  }
  let questHomeBounties;
  let tmp = questHomeBounties;
  let obj = questHomeBounties(9659);
  questHomeBounties = obj.useQuestHomeBounties().questHomeBounties;
  const tmp3 = closure_9();
  let first;
  let closure_1;
  let closure_2;
  if (questHomeBounties.length > 0) {
    const items = [tmp(5019).DismissibleContent.BOUNTIES_NUX_PROMO_SHEET];
    items1 = items;
  } else {
    items1 = [];
  }
  const tmpResult = tmp(9644);
  const tmp4 = _slicedToArray(tmpResult.useSelectedDismissibleContent(items1), 2);
  first = tmp4[0];
  closure_1 = tmp6;
  closure_2 = react.useRef(false);
  const items2 = [first];
  const effect = react.useEffect(() => {
    let current = first !== questHomeBounties(dependencyMap[8]).DismissibleContent.BOUNTIES_NUX_PROMO_SHEET;
    const tmp = dependencyMap;
    if (!current) {
      current = ref.current;
    }
    if (!current) {
      ref.current = true;
      require("openBountiesNuxPromoSheet")();
    }
  }, items2);
  const items3 = [first, tmp4[1]];
  const effect1 = react.useEffect(() => {
    function handleHide(key) {
      if (key.key === first(ref[10]).PROMO_SHEET_KEY) {
        closure_1_1(constants.USER_DISMISS);
      }
    }
    const tmp = ref;
    if (handleHide === first(ref[8]).DismissibleContent.BOUNTIES_NUX_PROMO_SHEET) {
      let obj = closure_1(tmp[11]);
      const subscription = obj.subscribe("HIDE_ACTION_SHEET", handleHide);
      return () => {
        const obj = DispatcherDefault;
        obj.unsubscribe("HIDE_ACTION_SHEET", handleHide);
      };
    }
  }, items3);
  const items4 = [BountyStore];
  const items5 = [questHomeBounties];
  const length = questHomeBounties.length;
  const tmpResult2 = tmp(504);
  if (0 !== length) {
    if (!tmpResult2.useStateFromStores(items4, () => {
      let bountyCompleted;
      const tmp = questHomeBounties.length > 0 && questHomeBounties.every((id) => bountyCompleted.isBountyCompleted(id.id));
      return tmp;
    }, items5)) {
      let tmp9 = obtainableOrbRewards > 0;
      if (tmp9) {
        tmp9 = orbShopProducts.length >= tmp(17020).MIN_PRODUCTS_FOR_ORB_SHOP_CAROUSEL || showOrbShopPlaceholderCarousel;
        orbShopProducts.length >= tmp(17020).MIN_PRODUCTS_FOR_ORB_SHOP_CAROUSEL || showOrbShopPlaceholderCarousel;
      }
      if (tmp9) {
        const tmp11 = jsx(QuestHomeOrbShopCarouselDefault, { orbShopProducts, obtainableOrbRewards, showOrbShopPlaceholderCarousel });
      }
      return <View style={tmp3.container}>{null}</View>;
    }
  }
  return <View style={tmp3.container}>{jsx(BountiesCtaHeaderDefault, { bounties: questHomeBounties, isEmptyOrCompleted: true })}</View>;
});
const result = size.fileFinishedImporting("modules/quests/native/QuestHomeBounties.tsx");

export default memoResult;
