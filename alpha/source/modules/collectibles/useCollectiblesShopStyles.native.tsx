// Module ID: 10628
// Function ID: 10629
// Name: useCollectiblesShopStyles
// Dependencies: [8532, 575, 10629, 2]

// Module 10628 (useCollectiblesShopStyles)
import nativeDefault from "native" /* 575 */;
import createUseCollectiblesShopStylesDefault from "createUseCollectiblesShopStyles" /* 10629 */;
import module_8532_mod from "module_8532" /* 8532 */;
import size from "module_2" /* 2 */;

let module_8532 = module_8532_mod;
const importDefaultResultResult = module_8532(nativeDefault.unsafe_rawColors.WHITE);
const saturateResult = importDefaultResultResult.saturate(1);
module_8532 = module_8532_mod;
const importDefaultResult1Result = module_8532(nativeDefault.unsafe_rawColors.BLACK);
const saturateResult1 = importDefaultResult1Result.saturate(1);
const tmp6 = createUseCollectiblesShopStylesDefault({ dark: saturateResult1, light: saturateResult });
const result = size.fileFinishedImporting("modules/collectibles/useCollectiblesShopStyles.native.tsx");

export default tmp6;
