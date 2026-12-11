// Module ID: 10425
// Function ID: 10426
// Name: useCollectiblesShopStyles
// Dependencies: [8356, 575, 10426, 2]

// Module 10425 (useCollectiblesShopStyles)
import nativeDefault from "native" /* 575 */;
import createUseCollectiblesShopStylesDefault from "createUseCollectiblesShopStyles" /* 10426 */;
import module_8356_mod from "module_8356" /* 8356 */;
import size from "module_2" /* 2 */;

let module_8356 = module_8356_mod;
const importDefaultResultResult = module_8356(nativeDefault.unsafe_rawColors.WHITE);
const saturateResult = importDefaultResultResult.saturate(1);
module_8356 = module_8356_mod;
const importDefaultResult1Result = module_8356(nativeDefault.unsafe_rawColors.BLACK);
const saturateResult1 = importDefaultResult1Result.saturate(1);
const tmp6 = createUseCollectiblesShopStylesDefault({ dark: saturateResult1, light: saturateResult });
const result = size.fileFinishedImporting("modules/collectibles/useCollectiblesShopStyles.native.tsx");

export default tmp6;
