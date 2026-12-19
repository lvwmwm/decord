// Module ID: 11784
// Function ID: 11785
// Name: navigateToThreadCreation
// Dependencies: [8346, 5444, 5867, 2]
// Exports: navigateToThreadCreation

// Module 11784 (navigateToThreadCreation)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5444 */;
import ThreadActionCreatorsDefault from "ThreadActionCreators" /* 8346 */;
import size from "module_2" /* 2 */;

let tmp3;
const transitionToChannel = tmp3(5867);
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
