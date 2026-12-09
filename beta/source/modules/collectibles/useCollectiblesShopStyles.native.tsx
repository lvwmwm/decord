// Module ID: 10357
// Function ID: 10358
// Name: useCollectiblesShopStyles
// Dependencies: [8292, 575, 10358, 2]

// Module 10357 (useCollectiblesShopStyles)
import nativeDefault from "native" /* 575 */;
import createUseCollectiblesShopStylesDefault from "createUseCollectiblesShopStyles" /* 10358 */;
import module_8292_mod from "module_8292" /* 8292 */;
import size from "module_2" /* 2 */;

let module_8292 = module_8292_mod;
const importDefaultResultResult = module_8292(nativeDefault.unsafe_rawColors.WHITE);
const saturateResult = importDefaultResultResult.saturate(1);
module_8292 = module_8292_mod;
const importDefaultResult1Result = module_8292(nativeDefault.unsafe_rawColors.BLACK);
const saturateResult1 = importDefaultResult1Result.saturate(1);
const tmp6 = createUseCollectiblesShopStylesDefault({ dark: saturateResult1, light: saturateResult });
const result = size.fileFinishedImporting("modules/collectibles/useCollectiblesShopStyles.native.tsx");

export default tmp6;
