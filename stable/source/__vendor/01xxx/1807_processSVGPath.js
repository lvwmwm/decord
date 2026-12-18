// Module ID: 1807
// Function ID: 1808
// Name: processSVGPath
// Dependencies: [1808, 1809, 1810, 1811, 1812, 1813, 1814]

// Module 1807 (processSVGPath)
import _mod1808 from "module_1808" /* 1808 */;
import convertStringToNumber from "convertStringToNumber" /* 1809 */;
import processPercentage from "processPercentage" /* 1810 */;
import processPolylinePoints from "processPolylinePoints" /* 1811 */;
import _mod1812 from "module_1812" /* 1812 */;
import processSVGGradientStops from "processSVGGradientStops" /* 1813 */;
import _mod1814 from "module_1814" /* 1814 */;

for (const key10013 in _mod1808) {
  exports[key10013] = _mod1808[key10013];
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

export const processSVGPath = _mod1812.processSVGPath;
export { processSVGGradientStops_export as processSVGGradientStops };
export const processStrokeDashArray = _mod1814.processStrokeDashArray;
