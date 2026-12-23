// Module ID: 14336
// Function ID: 14337
// Name: PremiumGiftingConstants
// Dependencies: [1394, 2999, 2]

// Module 14336 (PremiumGiftingConstants)
import PremiumConstants from "PremiumConstants" /* 1394 */;
import _modDef2999 from "module_2999" /* 2999 */;
import size from "module_2" /* 2 */;

let BOX;
let CAKE;
let CHEST;
let COFFEE;
let CUP;
let NITROWEEN_STANDARD;
let SEASONAL_CAKE;
let SEASONAL_CHEST;
let SEASONAL_COFFEE;
let SEASONAL_STANDARD_BOX;
let SNOWGLOBE;
let STANDARD_BOX;
const PremiumGiftStyles = PremiumConstants.PremiumGiftStyles;
const obj = { [SNOWGLOBE]: _modDef2999.M6cPwB, [BOX]: _modDef2999.B9XqQk, [CUP]: _modDef2999["6dCq/u"], [STANDARD_BOX]: _modDef2999.GzPel1, [CAKE]: _modDef2999.AJ4iir, [CHEST]: _modDef2999.P5keo3, [COFFEE]: _modDef2999.w84vET, [SEASONAL_STANDARD_BOX]: _modDef2999["vd1fu/"], [SEASONAL_CAKE]: _modDef2999.aubYGR, [SEASONAL_CHEST]: _modDef2999.vjxYqU, [SEASONAL_COFFEE]: _modDef2999.bHuJLa, [NITROWEEN_STANDARD]: _modDef2999["+HMF8k"] };
({ SNOWGLOBE, BOX, CUP, STANDARD_BOX, CAKE, CHEST, COFFEE, SEASONAL_STANDARD_BOX, SEASONAL_CAKE, SEASONAL_CHEST, SEASONAL_COFFEE, NITROWEEN_STANDARD } = PremiumGiftStyles);
const result = size.fileFinishedImporting("modules/premium/gifting/PremiumGiftingConstants.tsx");

export const GIFT_STYLE_DESCRIPTIONS = obj;
