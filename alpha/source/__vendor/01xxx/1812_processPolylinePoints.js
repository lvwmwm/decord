// Module ID: 1812
// Function ID: 1813
// Name: processPolylinePoints
// Dependencies: [1813]
// Exports: processPolygonPoints, processPolylinePoints

// Module 1812 (processPolylinePoints)
import _mod1813 from "module_1813" /* 1813 */;


export const processPolylinePoints = (join) => {
  let parts;
  const processSVGPath = _mod1813.processSVGPath;
  let str = join;
  _mod1813;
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
  const processSVGPath = _mod1813.processSVGPath;
  let str = join;
  _mod1813;
  if (Array.isArray(join)) {
    str = join.join(",");
  }
  const obj = { d: processSVGPath("M" + parts.join(" ") + "z") };
  const str3 = str.replace(/([^eE])-/g, "$1 -");
  parts = str3.split(/(?:\s+|\s*,\s*)/g);
  return obj;
};
