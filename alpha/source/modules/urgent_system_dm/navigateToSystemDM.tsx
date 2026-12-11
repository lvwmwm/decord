// Module ID: 20470
// Function ID: 20471
// Name: navigateToSystemDM
// Dependencies: [5087, 20469, 6071, 2]
// Exports: default

// Module 20470 (navigateToSystemDM)
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 6071 */;
import Constants from "Constants" /* 20469 */;
import ChannelStore from "ChannelStore" /* 5087 */;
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
