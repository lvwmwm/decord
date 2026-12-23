// Module ID: 5935
// Function ID: 5936
// Name: ReanimatedConstants
// Dependencies: [1662, 2]

// Module 5935 (ReanimatedConstants)
import _mod1662 from "module_1662" /* 1662 */;
import size from "module_2" /* 2 */;

const obj = { duration: 1, reduceMotion: _mod1662.ReduceMotion.Always };
const obj2 = { reduceMotion: undefined };
const merged = Object.assign(obj);
const result = size.fileFinishedImporting("design/animation/reanimated/ReanimatedConstants.tsx");

export const CONFIG_NEVER_ANIMATE = obj;
export const CONFIG_NEVER_ANIMATE_TIMING = obj2;
