// Module ID: 11428
// Function ID: 11429
// Name: navigateToThreadCreation
// Dependencies: [8216, 5365, 5751, 2]
// Exports: navigateToThreadCreation

// Module 11428 (navigateToThreadCreation)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5365 */;
import ThreadActionCreatorsDefault from "ThreadActionCreators" /* 8216 */;
import size from "module_2" /* 2 */;

let tmp3;
const transitionToChannel = tmp3(5751);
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
