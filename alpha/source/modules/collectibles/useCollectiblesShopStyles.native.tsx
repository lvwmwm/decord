// Module ID: 10380
// Function ID: 10381
// Name: useCollectiblesShopStyles
// Dependencies: [8315, 575, 10381, 2]

// Module 10380 (useCollectiblesShopStyles)
import nativeDefault from "native" /* 575 */;
import createUseCollectiblesShopStylesDefault from "createUseCollectiblesShopStyles" /* 10381 */;
import module_8315_mod from "module_8315" /* 8315 */;
import size from "module_2" /* 2 */;

let module_8315 = module_8315_mod;
const importDefaultResultResult = module_8315(nativeDefault.unsafe_rawColors.WHITE);
const saturateResult = importDefaultResultResult.saturate(1);
module_8315 = module_8315_mod;
const importDefaultResult1Result = module_8315(nativeDefault.unsafe_rawColors.BLACK);
const saturateResult1 = importDefaultResult1Result.saturate(1);
const tmp6 = createUseCollectiblesShopStylesDefault({ dark: saturateResult1, light: saturateResult });
const result = size.fileFinishedImporting("modules/collectibles/useCollectiblesShopStyles.native.tsx");

export default tmp6;
