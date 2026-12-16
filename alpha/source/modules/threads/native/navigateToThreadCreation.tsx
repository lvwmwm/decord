// Module ID: 11597
// Function ID: 11598
// Name: navigateToThreadCreation
// Dependencies: [8351, 5481, 5871, 2]
// Exports: navigateToThreadCreation

// Module 11597 (navigateToThreadCreation)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5481 */;
import ThreadActionCreatorsDefault from "ThreadActionCreators" /* 8351 */;
import size from "module_2" /* 2 */;

let tmp3;
const transitionToChannel = tmp3(5871);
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
