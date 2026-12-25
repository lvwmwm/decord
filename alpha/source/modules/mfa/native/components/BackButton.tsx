// Module ID: 18321
// Function ID: 18322
// Name: BackButton
// Dependencies: [21, 1509, 18322, 1114, 18316, 2]
// Exports: default

// Module 18321 (BackButton)
import Fragment from "Fragment" /* 21 */;
import MfaStepsTypes from "MfaStepsTypes" /* 18316 */;
import buttonDefault from "button" /* 18322 */;
import size from "module_2" /* 2 */;

let importDefault;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/mfa/native/components/BackButton.tsx");

export default function BackButton(props) {
  let closure_1;
  props = props.props;
  const obj = props(1509);
  importDefault = obj.useNavigation();
  buttonDefault;
  const intl = props(1114).intl;
  return <tmp variant="secondary" text={intl.string(props(1114).t.Tot4EC)} onPress={function onPress() {
    closure_1.push(MfaStepsTypes.MfaScreens.SELECT, props);
  }} />;
};
