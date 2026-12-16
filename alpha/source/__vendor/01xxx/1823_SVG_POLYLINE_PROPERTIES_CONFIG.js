// Module ID: 1823
// Function ID: 1824
// Name: SVG_POLYLINE_PROPERTIES_CONFIG
// Dependencies: [1807, 1808]

// Module 1823 (SVG_POLYLINE_PROPERTIES_CONFIG)
import SVG_COMMON_PROPERTIES_CONFIG from "SVG_COMMON_PROPERTIES_CONFIG" /* 1807 */;
import processSVGPath from "processSVGPath" /* 1808 */;

const obj = { points: { process: processSVGPath.processPolylinePoints } };
const merged = Object.assign(SVG_COMMON_PROPERTIES_CONFIG.SVG_COMMON_PROPERTIES_CONFIG);
({ process: processSVGPath.processPolylinePoints });

export const SVG_POLYLINE_PROPERTIES_CONFIG = obj;
