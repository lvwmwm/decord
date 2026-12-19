// Module ID: 15614
// Function ID: 15615
// Name: InterestGamePickerConstants
// Dependencies: [17, 575, 1661, 2]

// Module 15614 (InterestGamePickerConstants)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _mod1661 from "module_1661" /* 1661 */;
import size from "module_2" /* 2 */;

let Easing;
let Easing2;
let Easing3;
const PixelRatio = react_native.PixelRatio;
const PX_12 = nativeDefault.space.PX_12;
const PX_16 = nativeDefault.space.PX_16;
const roundToNearestPixelResult = PixelRatio.roundToNearestPixel(nativeDefault.space.PX_6 / 2);
const obj = { duration: 320, easing: Easing.bezier(0.22, 1, 0.36, 1) };
const roundToNearestPixelResult1 = PixelRatio.roundToNearestPixel(nativeDefault.space.PX_6 / 2);
const sum = 86 + nativeDefault.space.PX_24;
Easing = _mod1661.Easing;
const obj2 = { duration: 220, easing: Easing2.bezier(0.4, 0, 1, 1) };
Easing2 = _mod1661.Easing;
const duration = obj.duration;
const obj3 = { duration: 180, easing: Easing3.out(_mod1661.Easing.cubic) };
Easing3 = _mod1661.Easing;
const result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestGamePickerConstants.tsx");

export const GRID_COLUMNS = 3;
export const MIN_GRID_COLUMNS = 3;
export const MAX_GRID_TILE_WIDTH = 150;
export const GRID_GAP = PX_12;
export const SCREEN_HORIZONTAL_PADDING = PX_16;
export const TILE_ASPECT_RATIO = 0.75;
export const FOOTER_BORDER_WIDTH = 1;
export const GRID_SELECTED_BORDER_WIDTH = roundToNearestPixelResult;
export const GRID_SELECTED_GAP_WIDTH = roundToNearestPixelResult1;
export const MAX_SELECTIONS = 10;
export const GRID_COVER_HAIRLINE_WIDTH = 1;
export const MIN_SELECTIONS = 1;
export const INTEREST_GAME_TRAY_CARD_HEIGHT = 86;
export const INTEREST_GAME_TRAY_HEIGHT = sum;
export const TRAY_ENTER_MS = 300;
export const TRAY_EXIT_MS = 300;
export const FIRST_RUN_TRAY_ENTER = obj;
export const FIRST_RUN_TRAY_EXIT = obj2;
export const TRAY_HELPER_ENTER_DELAY_MS = duration;
export const TRAY_HELPER_ENTER = obj3;
export const TRAY_HELPER_EXIT_MS = 80;
export const TRAY_HELPER_ENTER_SCALE = 0.96;
