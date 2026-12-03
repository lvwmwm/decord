// Module ID: 1817
// Function ID: 1818
// Name: SVG_PATH_PROPERTIES_CONFIG
// Dependencies: [1804, 1805]

// Module 1817 (SVG_PATH_PROPERTIES_CONFIG)
import SVG_COMMON_PROPERTIES_CONFIG from "SVG_COMMON_PROPERTIES_CONFIG" /* 1804 */;
import processSVGPath from "processSVGPath" /* 1805 */;

const obj = { d: { process: processSVGPath.processSVGPath } };
const merged = Object.assign(SVG_COMMON_PROPERTIES_CONFIG.SVG_COMMON_PROPERTIES_CONFIG);
({ process: processSVGPath.processSVGPath });

export const SVG_PATH_PROPERTIES_CONFIG = obj;
