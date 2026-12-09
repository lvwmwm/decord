// Module ID: 1806
// Function ID: 1807
// Name: processSVGPath
// Dependencies: [1807, 1808, 1809, 1810, 1811, 1812, 1813]

// Module 1806 (processSVGPath)
import _mod1807 from "module_1807" /* 1807 */;
import convertStringToNumber from "convertStringToNumber" /* 1808 */;
import processPercentage from "processPercentage" /* 1809 */;
import processPolylinePoints from "processPolylinePoints" /* 1810 */;
import _mod1811 from "module_1811" /* 1811 */;
import processSVGGradientStops from "processSVGGradientStops" /* 1812 */;
import _mod1813 from "module_1813" /* 1813 */;

for (const key10013 in _mod1807) {
  exports[key10013] = _mod1807[key10013];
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

export const processSVGPath = _mod1811.processSVGPath;
export { processSVGGradientStops_export as processSVGGradientStops };
export const processStrokeDashArray = _mod1813.processStrokeDashArray;
