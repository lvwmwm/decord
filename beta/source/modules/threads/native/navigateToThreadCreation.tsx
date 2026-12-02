// Module ID: 11751
// Function ID: 11752
// Name: navigateToThreadCreation
// Dependencies: [8172, 5277, 6184, 2]
// Exports: navigateToThreadCreation

// Module 11751 (navigateToThreadCreation)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5277 */;
import ThreadActionCreatorsDefault from "ThreadActionCreators" /* 8172 */;
import size from "module_2" /* 2 */;

let tmp3;
const transitionToChannel = tmp3(6184);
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
