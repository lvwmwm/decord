// Module ID: 1820
// Function ID: 1821
// Name: SVG_PATH_PROPERTIES_CONFIG
// Dependencies: [1807, 1808]

// Module 1820 (SVG_PATH_PROPERTIES_CONFIG)
import SVG_COMMON_PROPERTIES_CONFIG from "SVG_COMMON_PROPERTIES_CONFIG" /* 1807 */;
import processSVGPath from "processSVGPath" /* 1808 */;

const obj = { d: { process: processSVGPath.processSVGPath } };
const merged = Object.assign(SVG_COMMON_PROPERTIES_CONFIG.SVG_COMMON_PROPERTIES_CONFIG);
({ process: processSVGPath.processSVGPath });

export const SVG_PATH_PROPERTIES_CONFIG = obj;
