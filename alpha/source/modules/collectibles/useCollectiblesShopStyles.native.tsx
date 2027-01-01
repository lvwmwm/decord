// Module ID: 10632
// Function ID: 10633
// Name: useCollectiblesShopStyles
// Dependencies: [8533, 575, 10633, 2]

// Module 10632 (useCollectiblesShopStyles)
import nativeDefault from "native" /* 575 */;
import createUseCollectiblesShopStylesDefault from "createUseCollectiblesShopStyles" /* 10633 */;
import module_8533_mod from "module_8533" /* 8533 */;
import size from "module_2" /* 2 */;

let module_8533 = module_8533_mod;
const importDefaultResultResult = module_8533(nativeDefault.unsafe_rawColors.WHITE);
const saturateResult = importDefaultResultResult.saturate(1);
module_8533 = module_8533_mod;
const importDefaultResult1Result = module_8533(nativeDefault.unsafe_rawColors.BLACK);
const saturateResult1 = importDefaultResult1Result.saturate(1);
const tmp6 = createUseCollectiblesShopStylesDefault({ dark: saturateResult1, light: saturateResult });
const result = size.fileFinishedImporting("modules/collectibles/useCollectiblesShopStyles.native.tsx");

export default tmp6;
