// Module ID: 7423
// Function ID: 7424
// Name: ParagraphField
// Dependencies: [19, 17, 6656, 21, 5218, 7424, 5736, 1113, 2]
// Exports: default

// Module 7423 (ParagraphField)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import MemberVerificationConstants from "MemberVerificationConstants" /* 6656 */;
import TextArea2 from "TextArea" /* 7424 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5218 */;
import size from "module_2" /* 2 */;

const View = react_native.View;
const maxLength = MemberVerificationConstants.MAX_PARAGRAPH_RESPONSE_LENGTH;
const jsx = Fragment.jsx;
let closure_5 = createStyles.createStyles({ container: { marginVertical: 12, flexDirection: "column" } });
const result = size.fileFinishedImporting("modules/guild_member_verification/native/components/form_fields/ParagraphField.tsx");

export default function ParagraphField(field) {
  let intl;
  field = field.field;
  const onChange = field.onChange;
  let str = field.response;
  const label = field.label;
  ({ label: null, maxLength, value: str, placeholder: intl.string(intl2.t["Sqn+Wh"]), onChange });
  const TextArea = TextArea2.TextArea;
  if (str == null) {
    str = "";
  }
  intl = tmp3(1113).intl;
  return <tmp2 style={closure_5().container}>{null}</tmp2>;
};
