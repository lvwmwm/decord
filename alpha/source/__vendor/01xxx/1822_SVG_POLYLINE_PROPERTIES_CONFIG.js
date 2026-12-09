// Module ID: 1822
// Function ID: 1823
// Name: SVG_POLYLINE_PROPERTIES_CONFIG
// Dependencies: [1806, 1807]

// Module 1822 (SVG_POLYLINE_PROPERTIES_CONFIG)
import SVG_COMMON_PROPERTIES_CONFIG from "SVG_COMMON_PROPERTIES_CONFIG" /* 1806 */;
import processSVGPath from "processSVGPath" /* 1807 */;

const obj = { points: { process: processSVGPath.processPolylinePoints } };
const merged = Object.assign(SVG_COMMON_PROPERTIES_CONFIG.SVG_COMMON_PROPERTIES_CONFIG);
({ process: processSVGPath.processPolylinePoints });

export const SVG_POLYLINE_PROPERTIES_CONFIG = obj;
