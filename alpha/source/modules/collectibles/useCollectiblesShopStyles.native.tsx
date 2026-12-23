// Module ID: 10626
// Function ID: 10627
// Name: useCollectiblesShopStyles
// Dependencies: [8530, 575, 10627, 2]

// Module 10626 (useCollectiblesShopStyles)
import nativeDefault from "native" /* 575 */;
import createUseCollectiblesShopStylesDefault from "createUseCollectiblesShopStyles" /* 10627 */;
import module_8530_mod from "module_8530" /* 8530 */;
import size from "module_2" /* 2 */;

let module_8530 = module_8530_mod;
const importDefaultResultResult = module_8530(nativeDefault.unsafe_rawColors.WHITE);
const saturateResult = importDefaultResultResult.saturate(1);
module_8530 = module_8530_mod;
const importDefaultResult1Result = module_8530(nativeDefault.unsafe_rawColors.BLACK);
const saturateResult1 = importDefaultResult1Result.saturate(1);
const tmp6 = createUseCollectiblesShopStylesDefault({ dark: saturateResult1, light: saturateResult });
const result = size.fileFinishedImporting("modules/collectibles/useCollectiblesShopStyles.native.tsx");

export default tmp6;
