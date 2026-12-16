// Module ID: 5843
// Function ID: 5844
// Name: ReanimatedConstants
// Dependencies: [1660, 2]

// Module 5843 (ReanimatedConstants)
import _mod1660 from "module_1660" /* 1660 */;
import size from "module_2" /* 2 */;

const obj = { duration: 1, reduceMotion: _mod1660.ReduceMotion.Always };
const obj2 = { reduceMotion: undefined };
const merged = Object.assign(obj);
const result = size.fileFinishedImporting("design/animation/reanimated/ReanimatedConstants.tsx");

export const CONFIG_NEVER_ANIMATE = obj;
export const CONFIG_NEVER_ANIMATE_TIMING = obj2;
