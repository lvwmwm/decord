// Module ID: 8770
// Function ID: 8771
// Name: Syntax
// Dependencies: [8771, 8772, 8773]
// Exports: parse, parseLossless

// Module 8770 (Syntax)
import decodeAstJson2 from "decodeAstJson" /* 8771 */;
import react_nativeDefault from "react-native" /* 8772 */;
import _mod8773 from "module_8773" /* 8773 */;


export const Syntax = _mod8773.Syntax;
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
