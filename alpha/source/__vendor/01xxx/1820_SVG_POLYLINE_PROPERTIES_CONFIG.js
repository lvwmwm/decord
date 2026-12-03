// Module ID: 1820
// Function ID: 1821
// Name: SVG_POLYLINE_PROPERTIES_CONFIG
// Dependencies: [1804, 1805]

// Module 1820 (SVG_POLYLINE_PROPERTIES_CONFIG)
import SVG_COMMON_PROPERTIES_CONFIG from "SVG_COMMON_PROPERTIES_CONFIG" /* 1804 */;
import processSVGPath from "processSVGPath" /* 1805 */;

const obj = { points: { process: processSVGPath.processPolylinePoints } };
const merged = Object.assign(SVG_COMMON_PROPERTIES_CONFIG.SVG_COMMON_PROPERTIES_CONFIG);
({ process: processSVGPath.processPolylinePoints });

export const SVG_POLYLINE_PROPERTIES_CONFIG = obj;
