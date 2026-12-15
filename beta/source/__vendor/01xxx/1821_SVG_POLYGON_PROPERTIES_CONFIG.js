// Module ID: 1821
// Function ID: 1822
// Name: SVG_POLYGON_PROPERTIES_CONFIG
// Dependencies: [1806, 1807]

// Module 1821 (SVG_POLYGON_PROPERTIES_CONFIG)
import SVG_COMMON_PROPERTIES_CONFIG from "SVG_COMMON_PROPERTIES_CONFIG" /* 1806 */;
import processSVGPath from "processSVGPath" /* 1807 */;

const obj = { points: { process: processSVGPath.processPolygonPoints } };
const merged = Object.assign(SVG_COMMON_PROPERTIES_CONFIG.SVG_COMMON_PROPERTIES_CONFIG);
({ process: processSVGPath.processPolygonPoints });

export const SVG_POLYGON_PROPERTIES_CONFIG = obj;
