// Module ID: 18571
// Function ID: 18572
// Name: CollectiblesShopSearchModal
// Dependencies: [19, 21, 18569, 18570, 18572, 2]
// Exports: default

// Module 18571 (CollectiblesShopSearchModal)
import Fragment from "Fragment" /* 21 */;
import CollectiblesShopSearchActionCreatorsDefault from "CollectiblesShopSearchActionCreators" /* 18570 */;
import CollectiblesShopSearchDefault from "CollectiblesShopSearch" /* 18572 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/collectibles/native/CollectiblesShopSearchModal.tsx");

export default function _default(shopSessionId) {
  let isMobileShopSearchEnabled;
  shopSessionId = shopSessionId.shopSessionId;
  let tmp = dependencyMap;
  let obj = isMobileShopSearchEnabled(18569);
  isMobileShopSearchEnabled = obj.useIsMobileShopSearchEnabled("collectibles_shop_search_screen", { autoTrackExposure: false });
  const items = [isMobileShopSearchEnabled];
  const effect = react.useEffect(() => {
    const tmp = isMobileShopSearchEnabled;
    if (!tmp) {
      const obj = CollectiblesShopSearchActionCreatorsDefault;
      obj.close();
    }
  }, items);
  let tmp4 = null;
  if (isMobileShopSearchEnabled) {
    tmp4 = jsx(CollectiblesShopSearchDefault, { shopSessionId });
  }
  return tmp4;
};
