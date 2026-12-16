// Module ID: 1818
// Function ID: 1819
// Name: SVG_PATH_PROPERTIES_CONFIG
// Dependencies: [1805, 1806]

// Module 1818 (SVG_PATH_PROPERTIES_CONFIG)
import SVG_COMMON_PROPERTIES_CONFIG from "SVG_COMMON_PROPERTIES_CONFIG" /* 1805 */;
import processSVGPath from "processSVGPath" /* 1806 */;

const obj = { d: { process: processSVGPath.processSVGPath } };
const merged = Object.assign(SVG_COMMON_PROPERTIES_CONFIG.SVG_COMMON_PROPERTIES_CONFIG);
({ process: processSVGPath.processSVGPath });

export const SVG_PATH_PROPERTIES_CONFIG = obj;
