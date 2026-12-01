// Module ID: 19909
// Function ID: 19910
// Name: navigateToSystemDM
// Dependencies: [4893, 19908, 6798, 2]
// Exports: default

// Module 19909 (navigateToSystemDM)
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 6798 */;
import Constants from "Constants" /* 19908 */;
import ChannelStore from "ChannelStore" /* 4893 */;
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
