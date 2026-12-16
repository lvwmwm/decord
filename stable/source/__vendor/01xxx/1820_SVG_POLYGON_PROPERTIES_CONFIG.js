// Module ID: 1820
// Function ID: 1821
// Name: SVG_POLYGON_PROPERTIES_CONFIG
// Dependencies: [1805, 1806]

// Module 1820 (SVG_POLYGON_PROPERTIES_CONFIG)
import SVG_COMMON_PROPERTIES_CONFIG from "SVG_COMMON_PROPERTIES_CONFIG" /* 1805 */;
import processSVGPath from "processSVGPath" /* 1806 */;

const obj = { points: { process: processSVGPath.processPolygonPoints } };
const merged = Object.assign(SVG_COMMON_PROPERTIES_CONFIG.SVG_COMMON_PROPERTIES_CONFIG);
({ process: processSVGPath.processPolygonPoints });

export const SVG_POLYGON_PROPERTIES_CONFIG = obj;
