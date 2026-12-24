// Module ID: 1810
// Function ID: 1811
// Name: processSVGPath
// Dependencies: [1811, 1812, 1813, 1814, 1815, 1816, 1817]

// Module 1810 (processSVGPath)
import _mod1811 from "module_1811" /* 1811 */;
import convertStringToNumber from "convertStringToNumber" /* 1812 */;
import processPercentage from "processPercentage" /* 1813 */;
import processPolylinePoints from "processPolylinePoints" /* 1814 */;
import _mod1815 from "module_1815" /* 1815 */;
import processSVGGradientStops from "processSVGGradientStops" /* 1816 */;
import _mod1817 from "module_1817" /* 1817 */;

for (const key10013 in _mod1811) {
  exports[key10013] = _mod1811[key10013];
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

export const processSVGPath = _mod1815.processSVGPath;
export { processSVGGradientStops_export as processSVGGradientStops };
export const processStrokeDashArray = _mod1817.processStrokeDashArray;
