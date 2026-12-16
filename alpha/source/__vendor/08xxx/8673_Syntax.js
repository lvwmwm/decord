// Module ID: 8673
// Function ID: 8674
// Name: Syntax
// Dependencies: [8674, 8675, 8676]
// Exports: parse, parseLossless

// Module 8673 (Syntax)
import decodeAstJson2 from "decodeAstJson" /* 8674 */;
import react_nativeDefault from "react-native" /* 8675 */;
import _mod8676 from "module_8676" /* 8676 */;


export const Syntax = _mod8676.Syntax;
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
