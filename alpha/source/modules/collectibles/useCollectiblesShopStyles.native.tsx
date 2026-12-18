// Module ID: 10539
// Function ID: 10540
// Name: useCollectiblesShopStyles
// Dependencies: [8460, 575, 10540, 2]

// Module 10539 (useCollectiblesShopStyles)
import nativeDefault from "native" /* 575 */;
import createUseCollectiblesShopStylesDefault from "createUseCollectiblesShopStyles" /* 10540 */;
import module_8460_mod from "module_8460" /* 8460 */;
import size from "module_2" /* 2 */;

let module_8460 = module_8460_mod;
const importDefaultResultResult = module_8460(nativeDefault.unsafe_rawColors.WHITE);
const saturateResult = importDefaultResultResult.saturate(1);
module_8460 = module_8460_mod;
const importDefaultResult1Result = module_8460(nativeDefault.unsafe_rawColors.BLACK);
const saturateResult1 = importDefaultResult1Result.saturate(1);
const tmp6 = createUseCollectiblesShopStylesDefault({ dark: saturateResult1, light: saturateResult });
const result = size.fileFinishedImporting("modules/collectibles/useCollectiblesShopStyles.native.tsx");

export default tmp6;
