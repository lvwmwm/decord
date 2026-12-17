// Module ID: 10521
// Function ID: 10522
// Name: useCollectiblesShopStyles
// Dependencies: [8445, 575, 10522, 2]

// Module 10521 (useCollectiblesShopStyles)
import nativeDefault from "native" /* 575 */;
import createUseCollectiblesShopStylesDefault from "createUseCollectiblesShopStyles" /* 10522 */;
import module_8445_mod from "module_8445" /* 8445 */;
import size from "module_2" /* 2 */;

let module_8445 = module_8445_mod;
const importDefaultResultResult = module_8445(nativeDefault.unsafe_rawColors.WHITE);
const saturateResult = importDefaultResultResult.saturate(1);
module_8445 = module_8445_mod;
const importDefaultResult1Result = module_8445(nativeDefault.unsafe_rawColors.BLACK);
const saturateResult1 = importDefaultResult1Result.saturate(1);
const tmp6 = createUseCollectiblesShopStylesDefault({ dark: saturateResult1, light: saturateResult });
const result = size.fileFinishedImporting("modules/collectibles/useCollectiblesShopStyles.native.tsx");

export default tmp6;
