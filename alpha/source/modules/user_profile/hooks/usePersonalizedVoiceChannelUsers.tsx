// Module ID: 15752
// Function ID: 15753
// Name: usePersonalizedVoiceChannelUsers
// Dependencies: [8585, 5875, 1389, 5414, 1071, 504, 2]
// Exports: default

// Module 15752 (usePersonalizedVoiceChannelUsers)
import Constants from "Constants" /* 1071 */;
import UserAffinitiesV2Store from "UserAffinitiesV2Store" /* 8585 */;
import ConsentStore from "ConsentStore" /* 5875 */;
import UserStore from "UserStore" /* 1389 */;
import SortedVoiceStateStore from "SortedVoiceStateStore" /* 5414 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const Consents = Constants.Consents;
const result = size.fileFinishedImporting("modules/user_profile/hooks/usePersonalizedVoiceChannelUsers.tsx");

export default function usePersonalizedVoiceChannelUsers(arg0) {
  let closure_0;
  let constants;
  let stateFromStores;
  let stateFromStores1;
  let stateFromStoresArray;
  _require = arg0;
  let obj = require("get initialized");
  const items = [SortedVoiceStateStore];
  const items1 = [, ];
  ({ id: arr2[0], guild_id: arr2[1] } = arg0);
  stateFromStoresArray = obj.useStateFromStoresArray(items, () => {
    const voiceStatesForChannelAlt = SortedVoiceStateStore.getVoiceStatesForChannelAlt(closure_0.id, closure_0.guild_id);
    return voiceStatesForChannelAlt.map((user) => user.user.id);
  }, items1);
  const items2 = [stateFromStores];
  const obj2 = require("get initialized");
  stateFromStores = obj2.useStateFromStores(items2, () => stateFromStores.getUserAffinitiesMap());
  const items3 = [stateFromStores1];
  const obj3 = require("get initialized");
  stateFromStores1 = obj3.useStateFromStores(items3, () => stateFromStores1.hasConsented(constants.PERSONALIZATION));
  const items4 = [UserStore];
  const items5 = [stateFromStores1, stateFromStores, stateFromStoresArray];
  const obj4 = require("get initialized");
  return obj4.useStateFromStoresArray(items4, () => {
    let sorted;
    let user;
    let obj = stateFromStoresArray;
    if (stateFromStores1) {
      sorted = obj.sort((arg0, arg1) => {
        const value = stateFromStores.get(arg1);
        let num;
        const obj = stateFromStores;
        if (value != null) {
          num = value.vcProbability;
        }
        if (num == null) {
          num = 0;
        }
        const value2 = obj.get(arg0);
        let num2;
        if (value2 != null) {
          num2 = value2.vcProbability;
        }
        if (num2 == null) {
          num2 = 0;
        }
        return num - num2;
      });
    } else {
      sorted = obj;
    }
    const mapped = sorted.map((item) => user.getUser(item));
    return mapped.filter((item) => null != item);
  }, items5);
};
