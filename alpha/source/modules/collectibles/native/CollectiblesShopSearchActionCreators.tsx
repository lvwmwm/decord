// Module ID: 18548
// Function ID: 18549
// Name: CollectiblesShopSearchActionCreators
// Dependencies: [5, 5973, 18549, 2128, 2]

// Module 18548 (CollectiblesShopSearchActionCreators)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const CollectiblesShopSearchModal = "CollectiblesShopSearchModal";
let obj = {
  open(merged) {
    let paths;
    const obj = ModalActionCreatorsDefault;
    obj.pushLazy(_asyncToGenerator(async () => {
      let c0;
      let c1;
      await require("asyncRequire")(paths[2], paths.paths);
      return arg1.default;
    }), merged, CollectiblesShopSearchModal, { presentation: "fullScreenModal" });
  },
  close() {
    const obj = ModalActionCreatorsDefault;
    obj.popWithKey(CollectiblesShopSearchModal);
  }
};
const result = size.fileFinishedImporting("modules/collectibles/native/CollectiblesShopSearchActionCreators.tsx");

export default obj;
