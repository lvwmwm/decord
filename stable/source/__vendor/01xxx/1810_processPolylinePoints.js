// Module ID: 1810
// Function ID: 1811
// Name: processPolylinePoints
// Dependencies: [1811]
// Exports: processPolygonPoints, processPolylinePoints

// Module 1810 (processPolylinePoints)
import _mod1811 from "module_1811" /* 1811 */;


export const processPolylinePoints = (join) => {
  let parts;
  const processSVGPath = _mod1811.processSVGPath;
  let str = join;
  _mod1811;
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
  const processSVGPath = _mod1811.processSVGPath;
  let str = join;
  _mod1811;
  if (Array.isArray(join)) {
    str = join.join(",");
  }
  const obj = { d: processSVGPath("M" + parts.join(" ") + "z") };
  const str3 = str.replace(/([^eE])-/g, "$1 -");
  parts = str3.split(/(?:\s+|\s*,\s*)/g);
  return obj;
};
