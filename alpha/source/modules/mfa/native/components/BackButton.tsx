// Module ID: 17969
// Function ID: 17970
// Name: BackButton
// Dependencies: [21, 1507, 17970, 1114, 17964, 2]
// Exports: default

// Module 17969 (BackButton)
import Fragment from "Fragment" /* 21 */;
import MfaStepsTypes from "MfaStepsTypes" /* 17964 */;
import buttonDefault from "button" /* 17970 */;
import size from "module_2" /* 2 */;

let importDefault;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/mfa/native/components/BackButton.tsx");

export default function BackButton(props) {
  let closure_1;
  props = props.props;
  const obj = props(1507);
  importDefault = obj.useNavigation();
  buttonDefault;
  const intl = props(1114).intl;
  return <tmp variant="secondary" text={intl.string(props(1114).t.Tot4EC)} onPress={function onPress() {
    closure_1.push(MfaStepsTypes.MfaScreens.SELECT, props);
  }} />;
};
