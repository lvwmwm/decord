// Module ID: 10270
// Function ID: 10271
// Name: useCollectiblesShopStyles
// Dependencies: [8319, 575, 10271, 2]

// Module 10270 (useCollectiblesShopStyles)
import nativeDefault from "native" /* 575 */;
import createUseCollectiblesShopStylesDefault from "createUseCollectiblesShopStyles" /* 10271 */;
import module_8319_mod from "module_8319" /* 8319 */;
import size from "module_2" /* 2 */;

let module_8319 = module_8319_mod;
const importDefaultResultResult = module_8319(nativeDefault.unsafe_rawColors.WHITE);
const saturateResult = importDefaultResultResult.saturate(1);
module_8319 = module_8319_mod;
const importDefaultResult1Result = module_8319(nativeDefault.unsafe_rawColors.BLACK);
const saturateResult1 = importDefaultResult1Result.saturate(1);
const tmp6 = createUseCollectiblesShopStylesDefault({ dark: saturateResult1, light: saturateResult });
const result = size.fileFinishedImporting("modules/collectibles/useCollectiblesShopStyles.native.tsx");

export default tmp6;
