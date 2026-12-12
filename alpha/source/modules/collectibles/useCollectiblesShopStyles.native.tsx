// Module ID: 10432
// Function ID: 10433
// Name: useCollectiblesShopStyles
// Dependencies: [8361, 575, 10433, 2]

// Module 10432 (useCollectiblesShopStyles)
import nativeDefault from "native" /* 575 */;
import createUseCollectiblesShopStylesDefault from "createUseCollectiblesShopStyles" /* 10433 */;
import module_8361_mod from "module_8361" /* 8361 */;
import size from "module_2" /* 2 */;

let module_8361 = module_8361_mod;
const importDefaultResultResult = module_8361(nativeDefault.unsafe_rawColors.WHITE);
const saturateResult = importDefaultResultResult.saturate(1);
module_8361 = module_8361_mod;
const importDefaultResult1Result = module_8361(nativeDefault.unsafe_rawColors.BLACK);
const saturateResult1 = importDefaultResult1Result.saturate(1);
const tmp6 = createUseCollectiblesShopStylesDefault({ dark: saturateResult1, light: saturateResult });
const result = size.fileFinishedImporting("modules/collectibles/useCollectiblesShopStyles.native.tsx");

export default tmp6;
