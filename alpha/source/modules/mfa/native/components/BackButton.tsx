// Module ID: 18008
// Function ID: 18009
// Name: BackButton
// Dependencies: [21, 1508, 18009, 1114, 18003, 2]
// Exports: default

// Module 18008 (BackButton)
import Fragment from "Fragment" /* 21 */;
import MfaStepsTypes from "MfaStepsTypes" /* 18003 */;
import buttonDefault from "button" /* 18009 */;
import size from "module_2" /* 2 */;

let importDefault;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/mfa/native/components/BackButton.tsx");

export default function BackButton(props) {
  let closure_1;
  props = props.props;
  const obj = props(1508);
  importDefault = obj.useNavigation();
  buttonDefault;
  const intl = props(1114).intl;
  return <tmp variant="secondary" text={intl.string(props(1114).t.Tot4EC)} onPress={function onPress() {
    closure_1.push(MfaStepsTypes.MfaScreens.SELECT, props);
  }} />;
};
