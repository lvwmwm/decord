// Module ID: 10203
// Function ID: 10204
// Name: useCollectiblesShopStyles
// Dependencies: [8254, 575, 10204, 2]

// Module 10203 (useCollectiblesShopStyles)
import nativeDefault from "native" /* 575 */;
import createUseCollectiblesShopStylesDefault from "createUseCollectiblesShopStyles" /* 10204 */;
import module_8254_mod from "module_8254" /* 8254 */;
import size from "module_2" /* 2 */;

let module_8254 = module_8254_mod;
const importDefaultResultResult = module_8254(nativeDefault.unsafe_rawColors.WHITE);
const saturateResult = importDefaultResultResult.saturate(1);
module_8254 = module_8254_mod;
const importDefaultResult1Result = module_8254(nativeDefault.unsafe_rawColors.BLACK);
const saturateResult1 = importDefaultResult1Result.saturate(1);
const tmp6 = createUseCollectiblesShopStylesDefault({ dark: saturateResult1, light: saturateResult });
const result = size.fileFinishedImporting("modules/collectibles/useCollectiblesShopStyles.native.tsx");

export default tmp6;
