// Module ID: 10512
// Function ID: 10513
// Name: useCollectiblesShopStyles
// Dependencies: [8432, 575, 10513, 2]

// Module 10512 (useCollectiblesShopStyles)
import nativeDefault from "native" /* 575 */;
import createUseCollectiblesShopStylesDefault from "createUseCollectiblesShopStyles" /* 10513 */;
import module_8432_mod from "module_8432" /* 8432 */;
import size from "module_2" /* 2 */;

let module_8432 = module_8432_mod;
const importDefaultResultResult = module_8432(nativeDefault.unsafe_rawColors.WHITE);
const saturateResult = importDefaultResultResult.saturate(1);
module_8432 = module_8432_mod;
const importDefaultResult1Result = module_8432(nativeDefault.unsafe_rawColors.BLACK);
const saturateResult1 = importDefaultResult1Result.saturate(1);
const tmp6 = createUseCollectiblesShopStylesDefault({ dark: saturateResult1, light: saturateResult });
const result = size.fileFinishedImporting("modules/collectibles/useCollectiblesShopStyles.native.tsx");

export default tmp6;
