// Module ID: 8772
// Function ID: 8773
// Name: Syntax
// Dependencies: [8773, 8774, 8775]
// Exports: parse, parseLossless

// Module 8772 (Syntax)
import decodeAstJson2 from "decodeAstJson" /* 8773 */;
import react_nativeDefault from "react-native" /* 8774 */;
import _mod8775 from "module_8775" /* 8775 */;


export const Syntax = _mod8775.Syntax;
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
