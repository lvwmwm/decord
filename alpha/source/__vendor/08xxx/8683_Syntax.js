// Module ID: 8683
// Function ID: 8684
// Name: Syntax
// Dependencies: [8684, 8685, 8686]
// Exports: parse, parseLossless

// Module 8683 (Syntax)
import decodeAstJson2 from "decodeAstJson" /* 8684 */;
import react_nativeDefault from "react-native" /* 8685 */;
import _mod8686 from "module_8686" /* 8686 */;


export const Syntax = _mod8686.Syntax;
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
