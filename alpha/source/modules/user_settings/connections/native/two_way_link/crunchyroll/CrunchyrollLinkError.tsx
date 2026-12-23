// Module ID: 8149
// Function ID: 8150
// Name: CrunchyrollLinkError
// Dependencies: [19, 8138, 21, 1509, 8121, 8122, 1114, 2]
// Exports: default

// Module 8149 (CrunchyrollLinkError)
import Fragment from "Fragment" /* 21 */;
import intl3 from "intl" /* 1114 */;
import useNavigation from "useNavigation" /* 1509 */;
import react2 from "react" /* 8121 */;
import TwoWayLinkError2 from "TwoWayLinkError" /* 8122 */;
import CrunchyrollLinkConstants from "CrunchyrollLinkConstants" /* 8138 */;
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
