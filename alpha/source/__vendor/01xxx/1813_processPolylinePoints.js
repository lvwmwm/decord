// Module ID: 1813
// Function ID: 1814
// Name: processPolylinePoints
// Dependencies: [1814]
// Exports: processPolygonPoints, processPolylinePoints

// Module 1813 (processPolylinePoints)
import _mod1814 from "module_1814" /* 1814 */;


export const processPolylinePoints = (join) => {
  let parts;
  const processSVGPath = _mod1814.processSVGPath;
  let str = join;
  _mod1814;
  if (Array.isArray(join)) {
    str = join.join(",");
  }
  const obj = { d: processSVGPath("M" + parts.join(" ")) };
  const str3 = str.replace(/([^eE])-/g, "$1 -");
  parts = str3.split(/(?:\s+|\s*,\s*)/g);
  return obj;
};
export const processPolygonPoints = (join) => {
  let parts;
  const processSVGPath = _mod1814.processSVGPath;
  let str = join;
  _mod1814;
  if (Array.isArray(join)) {
    str = join.join(",");
  }
  const obj = { d: processSVGPath("M" + parts.join(" ") + "z") };
  const str3 = str.replace(/([^eE])-/g, "$1 -");
  parts = str3.split(/(?:\s+|\s*,\s*)/g);
  return obj;
};
