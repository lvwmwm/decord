// Module ID: 8670
// Function ID: 8671
// Name: Syntax
// Dependencies: [8671, 8672, 8673]
// Exports: parse, parseLossless

// Module 8670 (Syntax)
import decodeAstJson2 from "decodeAstJson" /* 8671 */;
import react_nativeDefault from "react-native" /* 8672 */;
import _mod8673 from "module_8673" /* 8673 */;


export const Syntax = _mod8673.Syntax;
export function parse(arg0, arg1, arg2) {
  const decodeAstJson = decodeAstJson2.decodeAstJson;
  decodeAstJson2;
  const parseToAstString = react_nativeDefault.parseToAstString;
  react_nativeDefault;
  return decodeAstJson(parseToAstString(arg0, arg1, arg2));
}
export function parseLossless(arg0, arg1, arg2) {
  const decodeAstJson = decodeAstJson2.decodeAstJson;
  decodeAstJson2;
  const parseLosslessToAstString = react_nativeDefault.parseLosslessToAstString;
  react_nativeDefault;
  return decodeAstJson(parseLosslessToAstString(arg0, arg1, arg2));
}
