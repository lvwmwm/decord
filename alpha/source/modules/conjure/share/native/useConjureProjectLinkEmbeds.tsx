// Module ID: 11719
// Function ID: 11720
// Name: useConjureProjectLinkEmbeds
// Dependencies: [32, 19, 2169, 5067, 5130, 5089, 5150, 1389, 5402, 11720, 5837, 5858, 504, 1454, 11721, 11723, 11724, 11725, 2]
// Exports: default

// Module 11719 (useConjureProjectLinkEmbeds)
import conjureProjectLinkCard2 from "conjureProjectLinkCard" /* 11721 */;
import loadConjureSharedProjectDefault from "loadConjureSharedProject" /* 11723 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ApplicationStore from "ApplicationStore" /* 2169 */;
import ChannelStore from "ChannelStore" /* 5067 */;
import GuildMemberStore from "GuildMemberStore" /* 5130 */;
import GuildStore from "GuildStore" /* 5089 */;
import PermissionStore from "PermissionStore" /* 5150 */;
import UserStore from "UserStore" /* 1389 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5402 */;
import ConjureSharedProjectStore from "ConjureSharedProjectStore" /* 11720 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, currentUser, map, set;

let result = size.fileFinishedImporting("modules/conjure/share/native/useConjureProjectLinkEmbeds.tsx");

export default function useConjureProjectLinkEmbeds(channelId) {
  let conjureProjectLinkExpansionStore;
  let memo2;
  let stateFromStoresObject;
  _require = channelId;
  let items = [channelId];
  const memo = channelId.useMemo(() => {
    map = new Map();
    const item = channelId.forEach((item) => {
      let code;
      let type;
      let url;
      const iter = item.getContentMessage().codedLinks[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        ({ code, url, type } = nextResult);
        let tmp2 = channelId;
        let tmp3 = memo1;
        if (type === channelId(memo1[10]).CodedLinkType.CONJURE_PROJECT) {
          let tmp2Result = tmp2(tmp3[11]);
          let result = tmp2Result.conjureProjectLinkTicket(url);
          let str = result;
          let tmp6 = result;
          set = map.set;
          if (result == null) {
            str = "";
          }
          let _HermesInternal = HermesInternal;
          let obj = { applicationId: code, ticket: tmp6 };
          let result1 = set("" + code + "/" + str, obj);
        }
        continue;
      }
    }, null);
    const items = [...map.values()];
    return stringify(items);
  }, items);
  const items1 = [memo];
  const memo1 = channelId.useMemo(() => JSON.parse(memo), items1);
  let obj = require("get initialized");
  const items2 = [UserStore];
  const stateFromStores = obj.useStateFromStores(items2, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    if (id == null) {
      id = null;
    }
    return id;
  });
  channelId = channelId.channelId;
  let obj2 = require("get initialized");
  const items3 = [memo2];
  const items4 = [channelId];
  const stateFromStores1 = obj2.useStateFromStores(items3, () => {
    const channel = ChannelStore.getChannel(channelId);
    let guild_id;
    if (channel != null) {
      guild_id = channel.guild_id;
    }
    if (guild_id == null) {
      guild_id = null;
    }
    return guild_id;
  }, items4);
  const items5 = [stateFromStores1, channelId];
  memo2 = channelId.useMemo(() => ({ guildId: stateFromStores1, channelId }), items5);
  let tmp6 = require("get initialized");
  const items6 = [ConjureSharedProjectStore, stateFromStores1, ConjureProjectStore, UserStore, , , , , ];
  const useStateFromStoresObject = tmp6.useStateFromStoresObject;
  items6[4] = require("ApexExperiment").ApexExperimentStore;
  items6[5] = memo2;
  items6[6] = stateFromStoresObject;
  items6[7] = conjureProjectLinkExpansionStore;
  items6[8] = PermissionStore;
  const items7 = [memo1, memo2];
  stateFromStoresObject = useStateFromStoresObject(items6, () => {
    const obj = {};
    const iter = memo1[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let combined;
      let applicationId = nextResult.applicationId;
      let ticket = nextResult.ticket;
      let obj2 = conjureProjectLinkCard2;
      let result = obj2.conjureProjectLinkCardKey(applicationId, ticket, memo2);
      let tmp7 = obj[applicationId];
      if (null == tmp7) {
        combined = result;
      } else {
        let _HermesInternal = HermesInternal;
        combined = "" + tmp8 + "\u0001" + result;
      }
      obj[applicationId] = combined;
      continue;
    }
    return obj;
  }, items7);
  const items8 = [memo1, stateFromStoresObject, memo2, stateFromStores];
  const effect = channelId.useEffect(() => {
    let applicationId;
    let ticket;
    if (null != stateFromStores) {
      const iter = memo1[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        ({ applicationId, ticket } = nextResult);
        let tmp6 = loadConjureSharedProjectDefault(applicationId, ticket);
        let tmp7 = require;
        let obj = conjureProjectLinkCard2;
        let conjureProjectLinkCard = obj.readConjureProjectLinkCard(applicationId, ticket, memo2);
        let tmp10 = conjureProjectLinkCard;
        let type;
        if (conjureProjectLinkCard != null) {
          type = conjureProjectLinkCard.type;
        }
        let tmp12 = "ready" === type;
        if (tmp12) {
          tmp12 = null == tmp10.creatorName;
        }
        if (tmp12) {
          let tmp7Result = tmp7(11724);
          let messageAuthor = tmp7Result.requestMessageAuthor(tmp10.ownerId);
        }
        continue;
      }
    }
  }, items8);
  const obj3 = require("conjureProjectLinkExpansion");
  conjureProjectLinkExpansionStore = obj3.useConjureProjectLinkExpansionStore((expanded) => expanded.expanded);
  const items9 = [stateFromStoresObject, conjureProjectLinkExpansionStore];
  return channelId.useMemo(() => {
    let tmp7;
    let tmp8;
    const obj = {};
    const merged = Object.assign(stateFromStoresObject);
    const entries = Object.entries(conjureProjectLinkExpansionStore);
    const tmp3 = entries[Symbol.iterator]();
    while (tmp3 !== undefined) {
      let tmp6 = _slicedToArray(tmp4, 2);
      [tmp7, tmp8] = tmp6;
      for (const item10029 of tmp8) {
        let tmp12 = obj[item10029];
        if (null != tmp12) {
          let _HermesInternal = HermesInternal;
          obj[tmp11] = "" + tmp13 + "\u0001" + tmp7;
        }
        continue;
      }
      continue;
    }
    return obj;
  }, items9);
};
