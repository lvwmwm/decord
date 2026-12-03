// Module ID: 7875
// Function ID: 7876
// Name: CrunchyrollLinkError
// Dependencies: [19, 7864, 21, 1504, 7847, 7848, 1112, 2]
// Exports: default

// Module 7875 (CrunchyrollLinkError)
import Fragment from "Fragment" /* 21 */;
import intl3 from "intl" /* 1112 */;
import useNavigation from "useNavigation" /* 1504 */;
import react2 from "react" /* 7847 */;
import TwoWayLinkError2 from "TwoWayLinkError" /* 7848 */;
import CrunchyrollLinkConstants from "CrunchyrollLinkConstants" /* 7864 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let navigation;

const constants = CrunchyrollLinkConstants.CrunchyrollLinkModalScenes;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_settings/connections/native/two_way_link/crunchyroll/CrunchyrollLinkError.tsx");

export default function CrunchyrollLinkDiscordError(onClose) {
  onClose = onClose.onClose;
  const obj = useNavigation;
  navigation = obj.useNavigation();
  const obj2 = react2;
  const connectRetry = obj2.useConnectRetry(navigation, constants.PRE_CONNECT);
  const TwoWayLinkError = TwoWayLinkError2.TwoWayLinkError;
  const intl = intl3.intl;
  const intl2 = intl3.intl;
  return <TwoWayLinkError title={intl.string(intl3.t["8YK70c"])} body={intl2.string(intl3.t.moyYLf)} onClose={onClose} onRetry={connectRetry} />;
};
