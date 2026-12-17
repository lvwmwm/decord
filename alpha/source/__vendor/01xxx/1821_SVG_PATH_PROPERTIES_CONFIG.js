// Module ID: 1821
// Function ID: 1822
// Name: SVG_PATH_PROPERTIES_CONFIG
// Dependencies: [1808, 1809]

// Module 1821 (SVG_PATH_PROPERTIES_CONFIG)
import SVG_COMMON_PROPERTIES_CONFIG from "SVG_COMMON_PROPERTIES_CONFIG" /* 1808 */;
import processSVGPath from "processSVGPath" /* 1809 */;

const obj = { d: { process: processSVGPath.processSVGPath } };
const merged = Object.assign(SVG_COMMON_PROPERTIES_CONFIG.SVG_COMMON_PROPERTIES_CONFIG);
({ process: processSVGPath.processSVGPath });

export const SVG_PATH_PROPERTIES_CONFIG = obj;
