// Module ID: 1825
// Function ID: 1826
// Name: SVG_POLYLINE_PROPERTIES_CONFIG
// Dependencies: [1809, 1810]

// Module 1825 (SVG_POLYLINE_PROPERTIES_CONFIG)
import SVG_COMMON_PROPERTIES_CONFIG from "SVG_COMMON_PROPERTIES_CONFIG" /* 1809 */;
import processSVGPath from "processSVGPath" /* 1810 */;

const obj = { points: { process: processSVGPath.processPolylinePoints } };
const merged = Object.assign(SVG_COMMON_PROPERTIES_CONFIG.SVG_COMMON_PROPERTIES_CONFIG);
({ process: processSVGPath.processPolylinePoints });

export const SVG_POLYLINE_PROPERTIES_CONFIG = obj;
