// Module ID: 1809
// Function ID: 1810
// Name: processPolylinePoints
// Dependencies: [1810]
// Exports: processPolygonPoints, processPolylinePoints

// Module 1809 (processPolylinePoints)
import _mod1810 from "module_1810" /* 1810 */;


export const processPolylinePoints = (join) => {
  let parts;
  const processSVGPath = _mod1810.processSVGPath;
  let str = join;
  _mod1810;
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
  const processSVGPath = _mod1810.processSVGPath;
  let str = join;
  _mod1810;
  if (Array.isArray(join)) {
    str = join.join(",");
  }
  const obj = { d: processSVGPath("M" + parts.join(" ") + "z") };
  const str3 = str.replace(/([^eE])-/g, "$1 -");
  parts = str3.split(/(?:\s+|\s*,\s*)/g);
  return obj;
};
