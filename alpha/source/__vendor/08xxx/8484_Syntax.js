// Module ID: 8484
// Function ID: 8485
// Name: Syntax
// Dependencies: [8485, 8486, 8487]
// Exports: parse, parseLossless

// Module 8484 (Syntax)
import decodeAstJson2 from "decodeAstJson" /* 8485 */;
import react_nativeDefault from "react-native" /* 8486 */;
import _mod8487 from "module_8487" /* 8487 */;


export const Syntax = _mod8487.Syntax;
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
