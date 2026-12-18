// Module ID: 8698
// Function ID: 8699
// Name: Syntax
// Dependencies: [8699, 8700, 8701]
// Exports: parse, parseLossless

// Module 8698 (Syntax)
import decodeAstJson2 from "decodeAstJson" /* 8699 */;
import react_nativeDefault from "react-native" /* 8700 */;
import _mod8701 from "module_8701" /* 8701 */;


export const Syntax = _mod8701.Syntax;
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
