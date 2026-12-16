// Module ID: 1825
// Function ID: 1826
// Name: SVG_RECT_PROPERTIES_CONFIG
// Dependencies: [1807]

// Module 1825 (SVG_RECT_PROPERTIES_CONFIG)
import SVG_COMMON_PROPERTIES_CONFIG from "SVG_COMMON_PROPERTIES_CONFIG" /* 1807 */;

const obj = { x: true, y: true, rx: true, ry: true, width: true, height: true };
const merged = Object.assign(SVG_COMMON_PROPERTIES_CONFIG.SVG_COMMON_PROPERTIES_CONFIG);

export const SVG_RECT_PROPERTIES_CONFIG = obj;
