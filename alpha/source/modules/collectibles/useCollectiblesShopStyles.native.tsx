// Module ID: 10321
// Function ID: 10322
// Name: useCollectiblesShopStyles
// Dependencies: [8291, 575, 10322, 2]

// Module 10321 (useCollectiblesShopStyles)
import nativeDefault from "native" /* 575 */;
import createUseCollectiblesShopStylesDefault from "createUseCollectiblesShopStyles" /* 10322 */;
import module_8291_mod from "module_8291" /* 8291 */;
import size from "module_2" /* 2 */;

let module_8291 = module_8291_mod;
const importDefaultResultResult = module_8291(nativeDefault.unsafe_rawColors.WHITE);
const saturateResult = importDefaultResultResult.saturate(1);
module_8291 = module_8291_mod;
const importDefaultResult1Result = module_8291(nativeDefault.unsafe_rawColors.BLACK);
const saturateResult1 = importDefaultResult1Result.saturate(1);
const tmp6 = createUseCollectiblesShopStylesDefault({ dark: saturateResult1, light: saturateResult });
const result = size.fileFinishedImporting("modules/collectibles/useCollectiblesShopStyles.native.tsx");

export default tmp6;
