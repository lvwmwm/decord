// Module ID: 15296
// Function ID: 15297
// Name: CollectiblesProductOptionTile
// Dependencies: [19, 1392, 21, 504, 2183, 8921, 8536, 8917, 2]
// Exports: CollectiblesProductOptionTile

// Module 15296 (CollectiblesProductOptionTile)
import Fragment from "Fragment" /* 21 */;
import get_initialized from "get initialized" /* 504 */;
import PremiumUtilsDefault from "PremiumUtils" /* 2183 */;
import CollectiblesUtils from "CollectiblesUtils" /* 8536 */;
import useCollectiblesDataDefault from "useCollectiblesData" /* 8921 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1392 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/CollectiblesProductOptionTile.tsx");

export function CollectiblesProductOptionTile(skuId) {
  let currentUser;
  let name;
  let product;
  let purchase;
  let str;
  skuId = skuId.skuId;
  const merged = Object.assign(skuId, Object.assign({ skuId: 0 }));
  const items = [UserStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => currentUser.getCurrentUser());
  const obj2 = PremiumUtilsDefault;
  const canUseCollectiblesResult = obj2.canUseCollectibles(stateFromStores);
  ({ product, purchase } = useCollectiblesDataDefault(skuId));
  useCollectiblesDataDefault(skuId);
  const obj3 = CollectiblesUtils;
  let result = obj3.isPremiumCollectiblesProduct(product);
  if (!result) {
    const tmp2Result = CollectiblesUtils;
    result = tmp2Result.isPremiumCollectiblesPurchase(purchase);
  }
  if (null != purchase) {
    let tmp8 = !result;
    if (result) {
      tmp8 = null != purchase && canUseCollectiblesResult;
    }
    if (!tmp8) {
      str = "nitro";
    }
  } else {
    str = "locked";
  }
  const obj4 = { name, badge: str };
  const CollectiblesOptionTile = tmp2(8917).CollectiblesOptionTile;
  const merged1 = Object.assign(merged);
  name = undefined;
  const tmp10 = jsx;
  if (product != null) {
    name = product.name;
  }
  if (name == null) {
    let name1;
    if (purchase != null) {
      name1 = purchase.name;
    }
    name = name1;
  }
  return tmp10(CollectiblesOptionTile, obj4);
}
