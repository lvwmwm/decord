// Module ID: 10416
// Function ID: 10417
// Name: useCollectiblesShopStyles
// Dependencies: [8351, 575, 10417, 2]

// Module 10416 (useCollectiblesShopStyles)
import nativeDefault from "native" /* 575 */;
import createUseCollectiblesShopStylesDefault from "createUseCollectiblesShopStyles" /* 10417 */;
import module_8351_mod from "module_8351" /* 8351 */;
import size from "module_2" /* 2 */;

let module_8351 = module_8351_mod;
const importDefaultResultResult = module_8351(nativeDefault.unsafe_rawColors.WHITE);
const saturateResult = importDefaultResultResult.saturate(1);
module_8351 = module_8351_mod;
const importDefaultResult1Result = module_8351(nativeDefault.unsafe_rawColors.BLACK);
const saturateResult1 = importDefaultResult1Result.saturate(1);
const tmp6 = createUseCollectiblesShopStylesDefault({ dark: saturateResult1, light: saturateResult });
const result = size.fileFinishedImporting("modules/collectibles/useCollectiblesShopStyles.native.tsx");

export default tmp6;
