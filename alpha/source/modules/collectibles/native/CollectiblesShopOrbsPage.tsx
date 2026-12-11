// Module ID: 18048
// Function ID: 18049
// Name: CollectiblesShopOrbsPage
// Dependencies: [19, 17, 8341, 1073, 21, 5238, 7661, 8734, 18013, 5668, 8716, 18018, 1188, 11535, 1113, 18047, 2]
// Exports: default

// Module 18048 (CollectiblesShopOrbsPage)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import CollectiblesShopConstants from "CollectiblesShopConstants" /* 1073 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import openProductDetailsActionSheet2 from "openProductDetailsActionSheet" /* 8716 */;
import ShopBlockItemDefault from "ShopBlockItem" /* 18018 */;
import react from "react" /* 19 */;
import CollectiblesCategoryStore from "CollectiblesCategoryStore" /* 8341 */;
import createStyles from "createStyles" /* 5238 */;
import size from "module_2" /* 2 */;

const View = react_native.View;
let closure_6 = CollectiblesShopConstants.CollectiblesMobileShopScreen;
const jsx = Fragment.jsx;
let closure_8 = createStyles.createStyles({ container: { display: "flex", flex: 1 } });
let result = size.fileFinishedImporting("modules/collectibles/native/CollectiblesShopOrbsPage.tsx");

export default function _default(arg0) {
  let constants;
  let fetchShopHomeError;
  let getItemType;
  let intl;
  let onRenderFirstOrbsItem;
  let shopBlocks;
  ({ shopBlocks, onRenderFirstOrbsItem } = arg0);
  let analyticsLocations;
  let collectiblesAnalyticsContext;
  ({ fetchShopHomeError, getItemType } = arg0);
  const tmp = closure_8();
  const tmp2 = analyticsLocations;
  analyticsLocations = analyticsLocations(collectiblesAnalyticsContext[6])().analyticsLocations;
  let obj = onRenderFirstOrbsItem(collectiblesAnalyticsContext[7]);
  collectiblesAnalyticsContext = obj.useCollectiblesAnalyticsContext();
  let obj2 = onRenderFirstOrbsItem(collectiblesAnalyticsContext[8]);
  const collectiblesShopDeepLinkProps = obj2.useCollectiblesShopDeepLinkProps({});
  const initialProductSkuId = collectiblesShopDeepLinkProps.initialProductSkuId;
  const initialVariantIndex = collectiblesShopDeepLinkProps.initialVariantIndex;
  const initialCategorySkuId = collectiblesShopDeepLinkProps.initialCategorySkuId;
  const items = [initialProductSkuId, initialVariantIndex, initialCategorySkuId, analyticsLocations, collectiblesAnalyticsContext];
  const effect = initialProductSkuId.useEffect(() => {
    let tmp9;
    if (null != initialProductSkuId) {
      if (null != initialCategorySkuId) {
        const category = CollectiblesCategoryStore.getCategory(tmp11);
        let found;
        if (category != null) {
          const products = category.products;
          found = products.find((skuId) => skuId.skuId === initialProductSkuId);
        }
        if (null != found) {
          const obj = ActionSheetActionCreatorsDefault;
          obj.hideActionSheet();
          const obj2 = { product: found, initialVariantIndex, analyticsLocations, shopAnalyticsContext: tmp9 };
          const openProductDetailsActionSheet = openProductDetailsActionSheet2.openProductDetailsActionSheet;
          openProductDetailsActionSheet2;
          const result = openProductDetailsActionSheet(obj2);
          tmp9 = collectiblesAnalyticsContext;
        }
      }
    }
  }, items);
  [][0] = onRenderFirstOrbsItem;
  if (null === fetchShopHomeError) {
    let tmp10;
    if (0 !== shopBlocks.length) {
      let tmp9 = jsx;
      tmp10 = jsx(tmp2(tmp3[15]), { data: shopBlocks, renderItem: tmp8, getItemType });
    }
    return tmp10;
  }
  ({ style: { marginTop: 42 }, Illustration: onRenderFirstOrbsItem(collectiblesAnalyticsContext[13]).NoResults, body: intl.string(onRenderFirstOrbsItem(collectiblesAnalyticsContext[14]).t.eAn6z2) });
  const EmptyState = tmp4(tmp3[12]).EmptyState;
  intl = tmp4(tmp3[14]).intl;
  tmp10 = <initialVariantIndex style={tmp.container}>{null}</initialVariantIndex>;
};
