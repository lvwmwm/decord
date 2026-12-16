// Module ID: 10359
// Function ID: 10360
// Name: useCollectiblesShopStyles
// Dependencies: [8294, 575, 10360, 2]

// Module 10359 (useCollectiblesShopStyles)
import nativeDefault from "native" /* 575 */;
import createUseCollectiblesShopStylesDefault from "createUseCollectiblesShopStyles" /* 10360 */;
import module_8294_mod from "module_8294" /* 8294 */;
import size from "module_2" /* 2 */;

let module_8294 = module_8294_mod;
const importDefaultResultResult = module_8294(nativeDefault.unsafe_rawColors.WHITE);
const saturateResult = importDefaultResultResult.saturate(1);
module_8294 = module_8294_mod;
const importDefaultResult1Result = module_8294(nativeDefault.unsafe_rawColors.BLACK);
const saturateResult1 = importDefaultResult1Result.saturate(1);
const tmp6 = createUseCollectiblesShopStylesDefault({ dark: saturateResult1, light: saturateResult });
const result = size.fileFinishedImporting("modules/collectibles/useCollectiblesShopStyles.native.tsx");

export default tmp6;
