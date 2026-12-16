// Module ID: 10509
// Function ID: 10510
// Name: useCollectiblesShopStyles
// Dependencies: [8435, 575, 10510, 2]

// Module 10509 (useCollectiblesShopStyles)
import nativeDefault from "native" /* 575 */;
import createUseCollectiblesShopStylesDefault from "createUseCollectiblesShopStyles" /* 10510 */;
import module_8435_mod from "module_8435" /* 8435 */;
import size from "module_2" /* 2 */;

let module_8435 = module_8435_mod;
const importDefaultResultResult = module_8435(nativeDefault.unsafe_rawColors.WHITE);
const saturateResult = importDefaultResultResult.saturate(1);
module_8435 = module_8435_mod;
const importDefaultResult1Result = module_8435(nativeDefault.unsafe_rawColors.BLACK);
const saturateResult1 = importDefaultResult1Result.saturate(1);
const tmp6 = createUseCollectiblesShopStylesDefault({ dark: saturateResult1, light: saturateResult });
const result = size.fileFinishedImporting("modules/collectibles/useCollectiblesShopStyles.native.tsx");

export default tmp6;
