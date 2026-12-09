// Module ID: 1819
// Function ID: 1820
// Name: SVG_PATH_PROPERTIES_CONFIG
// Dependencies: [1806, 1807]

// Module 1819 (SVG_PATH_PROPERTIES_CONFIG)
import SVG_COMMON_PROPERTIES_CONFIG from "SVG_COMMON_PROPERTIES_CONFIG" /* 1806 */;
import processSVGPath from "processSVGPath" /* 1807 */;

const obj = { d: { process: processSVGPath.processSVGPath } };
const merged = Object.assign(SVG_COMMON_PROPERTIES_CONFIG.SVG_COMMON_PROPERTIES_CONFIG);
({ process: processSVGPath.processSVGPath });

export const SVG_PATH_PROPERTIES_CONFIG = obj;
