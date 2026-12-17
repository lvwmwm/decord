// Module ID: 1824
// Function ID: 1825
// Name: SVG_POLYLINE_PROPERTIES_CONFIG
// Dependencies: [1808, 1809]

// Module 1824 (SVG_POLYLINE_PROPERTIES_CONFIG)
import SVG_COMMON_PROPERTIES_CONFIG from "SVG_COMMON_PROPERTIES_CONFIG" /* 1808 */;
import processSVGPath from "processSVGPath" /* 1809 */;

const obj = { points: { process: processSVGPath.processPolylinePoints } };
const merged = Object.assign(SVG_COMMON_PROPERTIES_CONFIG.SVG_COMMON_PROPERTIES_CONFIG);
({ process: processSVGPath.processPolylinePoints });

export const SVG_POLYLINE_PROPERTIES_CONFIG = obj;
