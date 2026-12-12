// Module ID: 19145
// Function ID: 19146
// Name: ConjureDeepLink
// Dependencies: [19, 21, 19146, 19147, 5762, 2]
// Exports: default

// Module 19145 (ConjureDeepLink)
import Fragment from "Fragment" /* 21 */;
import conjureFileMentions from "conjureFileMentions" /* 19146 */;
import useConjureDeepLinkActionDefault from "useConjureDeepLinkAction" /* 19147 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let tmp;
const Text_Text = tmp(5762);
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureDeepLink.tsx");

export default function ConjureDeepLink(label) {
  let labelOverride;
  label = label.label;
  const target = label.target;
  const context = react.useContext(conjureFileMentions.ConjureFileMentionProjectContext);
  const tmp4 = useConjureDeepLinkActionDefault(context, target);
  let tmp5 = null;
  if ("hidden" !== tmp4.status) {
    let tmp7Result = label;
    if ("unavailable" !== tmp4.status) {
      let str2 = "text-link";
      const Text = Text_Text.Text;
      const tmp7 = jsx;
      if (true === tmp4.muted) {
        str2 = "text-muted";
      }
      const obj = { variant: "body-md/normal", color: str2, accessibilityRole: "link", onPress: null, children: labelOverride };
      ({ onPress: obj.onPress, labelOverride } = tmp4);
      if (labelOverride == null) {
        labelOverride = label;
      }
      tmp7Result = tmp7(Text, obj);
    }
    tmp5 = tmp7Result;
  }
  return tmp5;
};
