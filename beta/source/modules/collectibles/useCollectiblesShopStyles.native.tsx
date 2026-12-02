// Module ID: 9470
// Function ID: 9471
// Name: useCollectiblesShopStyles
// Dependencies: [6379, 575, 9471, 2]

// Module 9470 (useCollectiblesShopStyles)
import nativeDefault from "native" /* 575 */;
import createUseCollectiblesShopStylesDefault from "createUseCollectiblesShopStyles" /* 9471 */;
import module_6379_mod from "module_6379" /* 6379 */;
import size from "module_2" /* 2 */;

let module_6379 = module_6379_mod;
const importDefaultResultResult = module_6379(nativeDefault.unsafe_rawColors.WHITE);
const saturateResult = importDefaultResultResult.saturate(1);
module_6379 = module_6379_mod;
const importDefaultResult1Result = module_6379(nativeDefault.unsafe_rawColors.BLACK);
const saturateResult1 = importDefaultResult1Result.saturate(1);
const tmp6 = createUseCollectiblesShopStylesDefault({ dark: saturateResult1, light: saturateResult });
const result = size.fileFinishedImporting("modules/collectibles/useCollectiblesShopStyles.native.tsx");

export default tmp6;
