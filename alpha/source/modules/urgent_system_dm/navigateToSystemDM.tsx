// Module ID: 20529
// Function ID: 20530
// Name: navigateToSystemDM
// Dependencies: [5067, 20528, 6046, 2]
// Exports: default

// Module 20529 (navigateToSystemDM)
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 6046 */;
import Constants from "Constants" /* 20528 */;
import ChannelStore from "ChannelStore" /* 5067 */;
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
