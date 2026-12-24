// Module ID: 1814
// Function ID: 1815
// Name: processPolylinePoints
// Dependencies: [1815]
// Exports: processPolygonPoints, processPolylinePoints

// Module 1814 (processPolylinePoints)
import _mod1815 from "module_1815" /* 1815 */;


export const processPolylinePoints = (join) => {
  let parts;
  const processSVGPath = _mod1815.processSVGPath;
  let str = join;
  _mod1815;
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
  const processSVGPath = _mod1815.processSVGPath;
  let str = join;
  _mod1815;
  if (Array.isArray(join)) {
    str = join.join(",");
  }
  const obj = { d: processSVGPath("M" + parts.join(" ") + "z") };
  const str3 = str.replace(/([^eE])-/g, "$1 -");
  parts = str3.split(/(?:\s+|\s*,\s*)/g);
  return obj;
};
