// Module ID: 1822
// Function ID: 1823
// Name: SVG_PATH_PROPERTIES_CONFIG
// Dependencies: [1809, 1810]

// Module 1822 (SVG_PATH_PROPERTIES_CONFIG)
import SVG_COMMON_PROPERTIES_CONFIG from "SVG_COMMON_PROPERTIES_CONFIG" /* 1809 */;
import processSVGPath from "processSVGPath" /* 1810 */;

const obj = { d: { process: processSVGPath.processSVGPath } };
const merged = Object.assign(SVG_COMMON_PROPERTIES_CONFIG.SVG_COMMON_PROPERTIES_CONFIG);
({ process: processSVGPath.processSVGPath });

export const SVG_PATH_PROPERTIES_CONFIG = obj;
