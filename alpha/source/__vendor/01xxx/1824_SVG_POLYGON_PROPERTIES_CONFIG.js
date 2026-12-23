// Module ID: 1824
// Function ID: 1825
// Name: SVG_POLYGON_PROPERTIES_CONFIG
// Dependencies: [1809, 1810]

// Module 1824 (SVG_POLYGON_PROPERTIES_CONFIG)
import SVG_COMMON_PROPERTIES_CONFIG from "SVG_COMMON_PROPERTIES_CONFIG" /* 1809 */;
import processSVGPath from "processSVGPath" /* 1810 */;

const obj = { points: { process: processSVGPath.processPolygonPoints } };
const merged = Object.assign(SVG_COMMON_PROPERTIES_CONFIG.SVG_COMMON_PROPERTIES_CONFIG);
({ process: processSVGPath.processPolygonPoints });

export const SVG_POLYGON_PROPERTIES_CONFIG = obj;
