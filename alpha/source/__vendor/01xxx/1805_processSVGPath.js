// Module ID: 1805
// Function ID: 1806
// Name: processSVGPath
// Dependencies: [1806, 1807, 1808, 1809, 1810, 1811, 1812]

// Module 1805 (processSVGPath)
import _mod1806 from "module_1806" /* 1806 */;
import convertStringToNumber from "convertStringToNumber" /* 1807 */;
import processPercentage from "processPercentage" /* 1808 */;
import processPolylinePoints from "processPolylinePoints" /* 1809 */;
import _mod1810 from "module_1810" /* 1810 */;
import processSVGGradientStops from "processSVGGradientStops" /* 1811 */;
import _mod1812 from "module_1812" /* 1812 */;

for (const key10013 in _mod1806) {
  exports[key10013] = _mod1806[key10013];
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

export const processSVGPath = _mod1810.processSVGPath;
export { processSVGGradientStops_export as processSVGGradientStops };
export const processStrokeDashArray = _mod1812.processStrokeDashArray;
