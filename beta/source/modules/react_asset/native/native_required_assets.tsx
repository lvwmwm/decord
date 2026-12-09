// Module ID: 20906
// Function ID: 20907
// Name: native_required_assets
// Dependencies: [20907, 20914, 2]

// Module 20906 (native_required_assets)
import native_required_assets_icons from "native_required_assets_icons" /* 20907 */;
import native_required_assets_misc from "native_required_assets_misc" /* 20914 */;
import size from "module_2" /* 2 */;

const obj = {};
const merged = Object.assign(native_required_assets_icons.NATIVE_REQUIRED_ASSETS_ICONS);
const merged1 = Object.assign(native_required_assets_misc.NATIVE_REQUIRED_ASSETS_MISC);
const result = size.fileFinishedImporting("modules/react_asset/native/native_required_assets.tsx");

export const NATIVE_REQUIRED_ASSETS = obj;
