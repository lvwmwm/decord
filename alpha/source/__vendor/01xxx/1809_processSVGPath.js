// Module ID: 1809
// Function ID: 1810
// Name: processSVGPath
// Dependencies: [1810, 1811, 1812, 1813, 1814, 1815, 1816]

// Module 1809 (processSVGPath)
import _mod1810 from "module_1810" /* 1810 */;
import convertStringToNumber from "convertStringToNumber" /* 1811 */;
import processPercentage from "processPercentage" /* 1812 */;
import processPolylinePoints from "processPolylinePoints" /* 1813 */;
import _mod1814 from "module_1814" /* 1814 */;
import processSVGGradientStops from "processSVGGradientStops" /* 1815 */;
import _mod1816 from "module_1816" /* 1816 */;

for (const key10013 in _mod1810) {
  exports[key10013] = _mod1810[key10013];
  continue;
}
for (const key10017 in convertStringToNumber) {
  exports[key10017] = convertStringToNumber[key10017];
  continue;
}
for (const key10021 in processPercentage) {
  exports[key10021] = processPercentage[key10021];
  continue;
}
for (const key10025 in processPolylinePoints) {
  exports[key10025] = processPolylinePoints[key10025];
  continue;
}
const processSVGGradientStops_export = processSVGGradientStops.processSVGGradientStops;

export const processSVGPath = _mod1814.processSVGPath;
export { processSVGGradientStops_export as processSVGGradientStops };
export const processStrokeDashArray = _mod1816.processStrokeDashArray;
