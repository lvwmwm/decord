// Module ID: 10271
// Function ID: 10272
// Name: useCollectiblesShopStyles
// Dependencies: [8320, 575, 10272, 2]

// Module 10271 (useCollectiblesShopStyles)
import nativeDefault from "native" /* 575 */;
import createUseCollectiblesShopStylesDefault from "createUseCollectiblesShopStyles" /* 10272 */;
import module_8320_mod from "module_8320" /* 8320 */;
import size from "module_2" /* 2 */;

let module_8320 = module_8320_mod;
const importDefaultResultResult = module_8320(nativeDefault.unsafe_rawColors.WHITE);
const saturateResult = importDefaultResultResult.saturate(1);
module_8320 = module_8320_mod;
const importDefaultResult1Result = module_8320(nativeDefault.unsafe_rawColors.BLACK);
const saturateResult1 = importDefaultResult1Result.saturate(1);
const tmp6 = createUseCollectiblesShopStylesDefault({ dark: saturateResult1, light: saturateResult });
const result = size.fileFinishedImporting("modules/collectibles/useCollectiblesShopStyles.native.tsx");

export default tmp6;
