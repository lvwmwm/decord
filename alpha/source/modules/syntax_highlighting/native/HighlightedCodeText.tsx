// Module ID: 12134
// Function ID: 12135
// Name: HighlightedCodeText
// Dependencies: [19, 17, 21, 5242, 575, 8567, 8568, 2]
// Exports: HighlightedCodeText

// Module 12134 (HighlightedCodeText)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import MobileCodeHighlighter from "MobileCodeHighlighter" /* 8567 */;
import react from "react" /* 19 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let tmp;
const SyntaxHighlighter = tmp(8568);
const Text = react_native.Text;
const jsx = Fragment.jsx;
let createStyles = createStyles_mod;
let obj = { comment: { color: nativeDefault.colors.TEXT_CODE_COMMENT }, string: { color: nativeDefault.colors.TEXT_CODE_STRING }, escape: { color: nativeDefault.colors.TEXT_CODE_ESCAPE }, number: { color: nativeDefault.colors.TEXT_CODE_NUMBER }, keyword: { color: nativeDefault.colors.TEXT_CODE_KEYWORD }, operator: { color: nativeDefault.colors.TEXT_CODE_OPERATOR }, title: { color: nativeDefault.colors.TEXT_CODE_TITLE }, decorator: { color: nativeDefault.colors.TEXT_CODE_DECORATOR }, namespace: { color: nativeDefault.colors.TEXT_CODE_NAMESPACE }, builtin: { color: nativeDefault.colors.TEXT_CODE_BUILTIN }, error: { color: nativeDefault.colors.TEXT_CODE_ERROR } };
createStyles = createStyles.createStyles;
({ color: nativeDefault.colors.TEXT_CODE_COMMENT });
({ color: nativeDefault.colors.TEXT_CODE_STRING });
({ color: nativeDefault.colors.TEXT_CODE_ESCAPE });
({ color: nativeDefault.colors.TEXT_CODE_NUMBER });
({ color: nativeDefault.colors.TEXT_CODE_KEYWORD });
({ color: nativeDefault.colors.TEXT_CODE_OPERATOR });
({ color: nativeDefault.colors.TEXT_CODE_TITLE });
({ color: nativeDefault.colors.TEXT_CODE_DECORATOR });
({ color: nativeDefault.colors.TEXT_CODE_NAMESPACE });
({ color: nativeDefault.colors.TEXT_CODE_BUILTIN });
({ color: nativeDefault.colors.TEXT_CODE_ERROR });
let closure_5 = createStyles(obj);
const result = size.fileFinishedImporting("modules/syntax_highlighting/native/HighlightedCodeText.tsx");

export function HighlightedCodeText(text) {
  text = text.text;
  require = text;
  const spans = text.spans;
  let num = text.maxRuns;
  if (num === undefined) {
    num = 384;
  }
  let tmp = closure_5();
  let closure_3 = tmp;
  const items = [num, spans, tmp, text];
  return num.useMemo(() => {
    let tmp = require;
    const obj = MobileCodeHighlighter;
    const toHighlightRunsResult = obj.toHighlightRuns(require, spans);
    let mapped = require;
    if (0 !== toHighlightRunsResult.length) {
      mapped = tmp3;
      if (toHighlightRunsResult.length <= num) {
        const tmpResult = SyntaxHighlighter;
        const segmentResult = tmpResult.segment(require, toHighlightRunsResult);
        mapped = segmentResult.map((item, index) => {
          let className;
          ({ text, className } = item);
          let tmp = text;
          if (null != className) {
            tmp = <closure_3 key={arg1} style={closure_1_3[className]}>{text}</closure_3>;
          }
          return tmp;
        });
      }
    }
    return mapped;
  }, items);
}
