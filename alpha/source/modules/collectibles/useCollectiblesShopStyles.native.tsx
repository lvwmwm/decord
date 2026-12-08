// Module ID: 10367
// Function ID: 10368
// Name: useCollectiblesShopStyles
// Dependencies: [8299, 575, 10368, 2]

// Module 10367 (useCollectiblesShopStyles)
import nativeDefault from "native" /* 575 */;
import createUseCollectiblesShopStylesDefault from "createUseCollectiblesShopStyles" /* 10368 */;
import module_8299_mod from "module_8299" /* 8299 */;
import size from "module_2" /* 2 */;

let module_8299 = module_8299_mod;
const importDefaultResultResult = module_8299(nativeDefault.unsafe_rawColors.WHITE);
const saturateResult = importDefaultResultResult.saturate(1);
module_8299 = module_8299_mod;
const importDefaultResult1Result = module_8299(nativeDefault.unsafe_rawColors.BLACK);
const saturateResult1 = importDefaultResult1Result.saturate(1);
const tmp6 = createUseCollectiblesShopStylesDefault({ dark: saturateResult1, light: saturateResult });
const result = size.fileFinishedImporting("modules/collectibles/useCollectiblesShopStyles.native.tsx");

export default tmp6;
