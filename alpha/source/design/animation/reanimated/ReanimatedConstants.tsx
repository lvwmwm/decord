// Module ID: 5839
// Function ID: 5840
// Name: ReanimatedConstants
// Dependencies: [1661, 2]

// Module 5839 (ReanimatedConstants)
import _mod1661 from "module_1661" /* 1661 */;
import size from "module_2" /* 2 */;

const obj = { duration: 1, reduceMotion: _mod1661.ReduceMotion.Always };
const obj2 = { reduceMotion: undefined };
const merged = Object.assign(obj);
const result = size.fileFinishedImporting("design/animation/reanimated/ReanimatedConstants.tsx");

export const CONFIG_NEVER_ANIMATE = obj;
export const CONFIG_NEVER_ANIMATE_TIMING = obj2;
