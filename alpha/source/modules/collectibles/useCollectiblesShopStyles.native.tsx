// Module ID: 10631
// Function ID: 10632
// Name: useCollectiblesShopStyles
// Dependencies: [8534, 575, 10632, 2]

// Module 10631 (useCollectiblesShopStyles)
import nativeDefault from "native" /* 575 */;
import createUseCollectiblesShopStylesDefault from "createUseCollectiblesShopStyles" /* 10632 */;
import module_8534_mod from "module_8534" /* 8534 */;
import size from "module_2" /* 2 */;

let module_8534 = module_8534_mod;
const importDefaultResultResult = module_8534(nativeDefault.unsafe_rawColors.WHITE);
const saturateResult = importDefaultResultResult.saturate(1);
module_8534 = module_8534_mod;
const importDefaultResult1Result = module_8534(nativeDefault.unsafe_rawColors.BLACK);
const saturateResult1 = importDefaultResult1Result.saturate(1);
const tmp6 = createUseCollectiblesShopStylesDefault({ dark: saturateResult1, light: saturateResult });
const result = size.fileFinishedImporting("modules/collectibles/useCollectiblesShopStyles.native.tsx");

export default tmp6;
