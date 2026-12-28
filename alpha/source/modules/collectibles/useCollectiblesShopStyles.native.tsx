// Module ID: 10632
// Function ID: 10633
// Name: useCollectiblesShopStyles
// Dependencies: [8535, 575, 10633, 2]

// Module 10632 (useCollectiblesShopStyles)
import nativeDefault from "native" /* 575 */;
import createUseCollectiblesShopStylesDefault from "createUseCollectiblesShopStyles" /* 10633 */;
import module_8535_mod from "module_8535" /* 8535 */;
import size from "module_2" /* 2 */;

let module_8535 = module_8535_mod;
const importDefaultResultResult = module_8535(nativeDefault.unsafe_rawColors.WHITE);
const saturateResult = importDefaultResultResult.saturate(1);
module_8535 = module_8535_mod;
const importDefaultResult1Result = module_8535(nativeDefault.unsafe_rawColors.BLACK);
const saturateResult1 = importDefaultResult1Result.saturate(1);
const tmp6 = createUseCollectiblesShopStylesDefault({ dark: saturateResult1, light: saturateResult });
const result = size.fileFinishedImporting("modules/collectibles/useCollectiblesShopStyles.native.tsx");

export default tmp6;
