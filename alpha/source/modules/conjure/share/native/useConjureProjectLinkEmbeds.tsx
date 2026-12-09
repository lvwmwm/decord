// Module ID: 11851
// Function ID: 11852
// Name: useConjureProjectLinkEmbeds
// Dependencies: [32, 19, 2171, 5053, 5116, 5075, 5136, 1389, 5387, 11852, 5826, 5847, 504, 5590, 1453, 11853, 11855, 11857, 11858, 2]
// Exports: default

// Module 11851 (useConjureProjectLinkEmbeds)
import conjureProjectLinkCard2 from "conjureProjectLinkCard" /* 11853 */;
import loadConjureSharedProjectDefault from "loadConjureSharedProject" /* 11855 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ApplicationStore from "ApplicationStore" /* 2171 */;
import ChannelStore from "ChannelStore" /* 5053 */;
import GuildMemberStore from "GuildMemberStore" /* 5116 */;
import GuildStore from "GuildStore" /* 5075 */;
import PermissionStore from "PermissionStore" /* 5136 */;
import UserStore from "UserStore" /* 1389 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5387 */;
import ConjureSharedProjectStore from "ConjureSharedProjectStore" /* 11852 */;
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
  const obj3 = require("ConjureGuildExperiment");
  const obj4 = { autoTrackExposure: memo1.length > 0 };
  const hasConjureGuild = obj3.useHasConjureGuild("useConjureProjectLinkEmbeds", obj4);
  let tmp6 = require("get initialized");
  const items6 = [ConjureSharedProjectStore, stateFromStores1, ConjureProjectStore, UserStore, , , , , ];
  const useStateFromStoresObject = tmp6.useStateFromStoresObject;
  items6[4] = require("ApexExperiment").ApexExperimentStore;
  items6[5] = memo2;
  items6[6] = hasConjureGuild;
  items6[7] = stateFromStoresObject;
  items6[8] = conjureProjectLinkExpansionStore;
  const items7 = [memo1, memo2, hasConjureGuild];
  stateFromStoresObject = useStateFromStoresObject(items6, () => {
    const obj = {};
    const tmp = hasConjureGuild;
    if (tmp) {
      const iter = memo1[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let combined;
        let applicationId = nextResult.applicationId;
        let ticket = nextResult.ticket;
        let obj2 = conjureProjectLinkCard2;
        let result = obj2.conjureProjectLinkCardKey(applicationId, ticket, memo2);
        let tmp13 = obj[applicationId];
        if (null == tmp13) {
          combined = result;
        } else {
          let _HermesInternal = HermesInternal;
          combined = "" + tmp14 + "\u0001" + result;
        }
        obj[applicationId] = combined;
        continue;
      }
      return obj;
    } else {
      return obj;
    }
  }, items7);
  const items8 = [memo1, stateFromStoresObject, memo2, stateFromStores, hasConjureGuild];
  const effect = channelId.useEffect(() => {
    let applicationId;
    let ticket;
    if (null != stateFromStores) {
      const tmp18 = hasConjureGuild;
      if (tmp18) {
        const iter = memo1[Symbol.iterator]();
        const nextResult = iter.next();
        while (iter !== undefined) {
          ({ applicationId, ticket } = nextResult);
          let tmp8 = loadConjureSharedProjectDefault(applicationId, ticket);
          let tmp9 = require;
          let obj = conjureProjectLinkCard2;
          let conjureProjectLinkCard = obj.readConjureProjectLinkCard(applicationId, ticket, memo2);
          let tmp12 = conjureProjectLinkCard;
          let type;
          if (conjureProjectLinkCard != null) {
            type = conjureProjectLinkCard.type;
          }
          let tmp14 = "ready" === type;
          if (tmp14) {
            tmp14 = null == tmp12.creatorName;
          }
          if (tmp14) {
            let tmp9Result = tmp9(11857);
            let messageAuthor = tmp9Result.requestMessageAuthor(tmp12.ownerId);
          }
          continue;
        }
      }
    }
  }, items8);
  const obj5 = require("conjureProjectLinkExpansion");
  conjureProjectLinkExpansionStore = obj5.useConjureProjectLinkExpansionStore((expanded) => expanded.expanded);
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
