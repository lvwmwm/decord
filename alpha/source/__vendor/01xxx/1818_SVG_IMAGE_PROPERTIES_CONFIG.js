// Module ID: 1818
// Function ID: 1819
// Name: SVG_IMAGE_PROPERTIES_CONFIG
// Dependencies: [1808]

// Module 1818 (SVG_IMAGE_PROPERTIES_CONFIG)
import SVG_COMMON_PROPERTIES_CONFIG from "SVG_COMMON_PROPERTIES_CONFIG" /* 1808 */;

const obj = { width: true, height: true, x: true, y: true };
const merged = Object.assign(SVG_COMMON_PROPERTIES_CONFIG.SVG_COMMON_PROPERTIES_CONFIG);

export const SVG_IMAGE_PROPERTIES_CONFIG = obj;
