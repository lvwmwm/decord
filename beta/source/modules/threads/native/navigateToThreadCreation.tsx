// Module ID: 11420
// Function ID: 11421
// Name: navigateToThreadCreation
// Dependencies: [8211, 5364, 5750, 2]
// Exports: navigateToThreadCreation

// Module 11420 (navigateToThreadCreation)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5364 */;
import ThreadActionCreatorsDefault from "ThreadActionCreators" /* 8211 */;
import size from "module_2" /* 2 */;

let tmp3;
const transitionToChannel = tmp3(5750);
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
