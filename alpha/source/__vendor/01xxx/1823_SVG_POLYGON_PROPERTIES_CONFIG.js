// Module ID: 1823
// Function ID: 1824
// Name: SVG_POLYGON_PROPERTIES_CONFIG
// Dependencies: [1808, 1809]

// Module 1823 (SVG_POLYGON_PROPERTIES_CONFIG)
import SVG_COMMON_PROPERTIES_CONFIG from "SVG_COMMON_PROPERTIES_CONFIG" /* 1808 */;
import processSVGPath from "processSVGPath" /* 1809 */;

const obj = { points: { process: processSVGPath.processPolygonPoints } };
const merged = Object.assign(SVG_COMMON_PROPERTIES_CONFIG.SVG_COMMON_PROPERTIES_CONFIG);
({ process: processSVGPath.processPolygonPoints });

export const SVG_POLYGON_PROPERTIES_CONFIG = obj;
