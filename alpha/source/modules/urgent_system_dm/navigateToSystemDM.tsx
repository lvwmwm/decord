// Module ID: 20774
// Function ID: 20775
// Name: navigateToSystemDM
// Dependencies: [5179, 20773, 6169, 2]
// Exports: default

// Module 20774 (navigateToSystemDM)
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 6169 */;
import Constants from "Constants" /* 20773 */;
import ChannelStore from "ChannelStore" /* 5179 */;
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
