// Module ID: 11694
// Function ID: 11695
// Name: navigateToThreadCreation
// Dependencies: [8115, 5220, 6127, 2]
// Exports: navigateToThreadCreation

// Module 11694 (navigateToThreadCreation)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5220 */;
import ThreadActionCreatorsDefault from "ThreadActionCreators" /* 8115 */;
import size from "module_2" /* 2 */;

let tmp3;
const transitionToChannel = tmp3(6127);
let result = size.fileFinishedImporting("modules/threads/native/navigateToThreadCreation.tsx");

export function navigateToThreadCreation(channel, Message) {
  const obj = ThreadActionCreatorsDefault;
  const result = obj.openThreadCreationForMobile(channel, undefined, Message);
  const obj2 = NavigationRouteUtils;
  if (!obj2.navigateToCreateThread(channel.guild_id, channel.id)) {
    const tmp3Result = transitionToChannel;
    tmp3Result.transitionToChannel(channel.id);
  }
}
