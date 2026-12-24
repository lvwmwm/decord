// Module ID: 11941
// Function ID: 11942
// Name: navigateToThreadCreation
// Dependencies: [8444, 5541, 5963, 2]
// Exports: navigateToThreadCreation

// Module 11941 (navigateToThreadCreation)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5541 */;
import ThreadActionCreatorsDefault from "ThreadActionCreators" /* 8444 */;
import size from "module_2" /* 2 */;

let tmp3;
const transitionToChannel = tmp3(5963);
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
