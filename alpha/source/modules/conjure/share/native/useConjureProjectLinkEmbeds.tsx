// Module ID: 12455
// Function ID: 12456
// Name: useConjureProjectLinkEmbeds
// Dependencies: [32, 19, 5399, 2174, 5250, 5311, 5262, 5330, 1392, 5552, 12456, 6028, 6049, 504, 5791, 1456, 12457, 12460, 12462, 12463, 2]
// Exports: default

// Module 12455 (useConjureProjectLinkEmbeds)
import conjureProjectLinkCard2 from "conjureProjectLinkCard" /* 12457 */;
import loadConjureSharedProjectDefault from "loadConjureSharedProject" /* 12460 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import ApplicationStore from "ApplicationStore" /* 2174 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import GuildMemberStore from "GuildMemberStore" /* 5311 */;
import GuildStore from "GuildStore" /* 5262 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import UserStore from "UserStore" /* 1392 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import ConjureSharedProjectStore from "ConjureSharedProjectStore" /* 12456 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, currentUser, map, set;

let result = size.fileFinishedImporting("modules/conjure/share/native/useConjureProjectLinkEmbeds.tsx");

export default function useConjureProjectLinkEmbeds(channelId) {
  let conjureProjectLinkExpansionStore;
  let hasConjureGuild;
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
        if (type === channelId(memo1[11]).CodedLinkType.CONJURE_PROJECT) {
          let tmp2Result = tmp2(tmp3[12]);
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
  const items3 = [hasConjureGuild];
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
  const memo2 = channelId.useMemo(() => ({ guildId: stateFromStores1, channelId }), items5);
  const obj3 = require("ConjureGuildExperiment");
  const obj4 = { autoTrackExposure: memo1.length > 0 };
  hasConjureGuild = obj3.useHasConjureGuild("useConjureProjectLinkEmbeds", obj4);
  let tmp6 = require("get initialized");
  const items6 = [stateFromStores1, ConjureSharedProjectStore, memo2, ConjureProjectStore, UserStore, , , , , ];
  const useStateFromStoresObject = tmp6.useStateFromStoresObject;
  items6[5] = require("ApexExperiment").ApexExperimentStore;
  items6[6] = hasConjureGuild;
  items6[7] = stateFromStoresObject;
  items6[8] = conjureProjectLinkExpansionStore;
  items6[9] = PermissionStore;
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
      const tmp22 = hasConjureGuild;
      if (tmp22) {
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
          if ("ready" === type) {
            if (null == tmp12.creator) {
              let tmp9Result = tmp9(12462);
              let messageAuthor = tmp9Result.requestMessageAuthor(tmp12.ownerId);
            }
            let tmp18 = null != tmp12.originalOwnerId;
            if (tmp18) {
              tmp18 = null == tmp12.originalCreator;
            }
            if (tmp18) {
              let tmp9Result2 = tmp9(12462);
              let messageAuthor1 = tmp9Result2.requestMessageAuthor(tmp12.originalOwnerId);
            }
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
