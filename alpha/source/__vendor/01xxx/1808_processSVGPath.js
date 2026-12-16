// Module ID: 1808
// Function ID: 1809
// Name: processSVGPath
// Dependencies: [1809, 1810, 1811, 1812, 1813, 1814, 1815]

// Module 1808 (processSVGPath)
import _mod1809 from "module_1809" /* 1809 */;
import convertStringToNumber from "convertStringToNumber" /* 1810 */;
import processPercentage from "processPercentage" /* 1811 */;
import processPolylinePoints from "processPolylinePoints" /* 1812 */;
import _mod1813 from "module_1813" /* 1813 */;
import processSVGGradientStops from "processSVGGradientStops" /* 1814 */;
import _mod1815 from "module_1815" /* 1815 */;

for (const key10013 in _mod1809) {
  exports[key10013] = _mod1809[key10013];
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

export const processSVGPath = _mod1813.processSVGPath;
export { processSVGGradientStops_export as processSVGGradientStops };
export const processStrokeDashArray = _mod1815.processStrokeDashArray;
