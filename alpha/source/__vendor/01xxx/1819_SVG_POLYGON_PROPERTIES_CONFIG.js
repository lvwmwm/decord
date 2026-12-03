// Module ID: 1819
// Function ID: 1820
// Name: SVG_POLYGON_PROPERTIES_CONFIG
// Dependencies: [1804, 1805]

// Module 1819 (SVG_POLYGON_PROPERTIES_CONFIG)
import SVG_COMMON_PROPERTIES_CONFIG from "SVG_COMMON_PROPERTIES_CONFIG" /* 1804 */;
import processSVGPath from "processSVGPath" /* 1805 */;

const obj = { points: { process: processSVGPath.processPolygonPoints } };
const merged = Object.assign(SVG_COMMON_PROPERTIES_CONFIG.SVG_COMMON_PROPERTIES_CONFIG);
({ process: processSVGPath.processPolygonPoints });

export const SVG_POLYGON_PROPERTIES_CONFIG = obj;
