// Module ID: 1811
// Function ID: 1812
// Name: processPolylinePoints
// Dependencies: [1812]
// Exports: processPolygonPoints, processPolylinePoints

// Module 1811 (processPolylinePoints)
import _mod1812 from "module_1812" /* 1812 */;


export const processPolylinePoints = (join) => {
  let parts;
  const processSVGPath = _mod1812.processSVGPath;
  let str = join;
  _mod1812;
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
  const processSVGPath = _mod1812.processSVGPath;
  let str = join;
  _mod1812;
  if (Array.isArray(join)) {
    str = join.join(",");
  }
  const obj = { d: processSVGPath("M" + parts.join(" ") + "z") };
  const str3 = str.replace(/([^eE])-/g, "$1 -");
  parts = str3.split(/(?:\s+|\s*,\s*)/g);
  return obj;
};
