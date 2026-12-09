// Module ID: 20348
// Function ID: 20349
// Name: navigateToSystemDM
// Dependencies: [5037, 20347, 6022, 2]
// Exports: default

// Module 20348 (navigateToSystemDM)
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 6022 */;
import Constants from "Constants" /* 20347 */;
import ChannelStore from "ChannelStore" /* 5037 */;
import size from "module_2" /* 2 */;

const SYSTEM_USER = Constants.SYSTEM_USER;
const result = size.fileFinishedImporting("modules/urgent_system_dm/navigateToSystemDM.tsx");

export default function navigateToSystemDM() {
  const dMFromUserId = ChannelStore.getDMFromUserId(SYSTEM_USER);
  if (null != dMFromUserId) {
    const obj = SelectedChannelActionCreatorsDefault;
    const privateChannel = obj.selectPrivateChannel(dMFromUserId);
  }
};
