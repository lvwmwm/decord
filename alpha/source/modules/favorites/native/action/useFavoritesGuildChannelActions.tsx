// Module ID: 11677
// Function ID: 11678
// Name: useFavoritesGuildChannelActions
// Dependencies: [5, 19, 502, 5223, 5517, 7726, 5519, 504, 10880, 10879, 2126, 2]
// Exports: default

// Module 11677 (useFavoritesGuildChannelActions)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import GuildMemberStore from "GuildMemberStore" /* 5223 */;
import FavoriteStore from "FavoriteStore" /* 5517 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c4, c5, dependencyMap;

const result = size.fileFinishedImporting("modules/favorites/native/action/useFavoritesGuildChannelActions.tsx");

export default function useFavoritesGuildChannelActions(channelId) {
  let closure_2;
  let waitForClose;
  _require = channelId;
  let obj = react;
  const tmp = dependencyMap;
  const context = react.useContext(waitForClose(7726));
  waitForClose = undefined;
  if (context != null) {
    waitForClose = context.waitForClose;
  }
  dependencyMap = obj.useRef(false);
  let obj2 = require("FavoritesUtils");
  let isFavoritableChannelResult = obj2.isFavoritableChannel(channelId);
  let obj3 = require("get initialized");
  let items = [FavoriteStore];
  const stateFromStores = obj3.useStateFromStores(items, () => FavoriteStore.isFavorite(channelId.id));
  let obj4 = require("FavoritesHooks");
  const isFavoritesGuildSelected = obj4.useIsFavoritesGuildSelected();
  let obj5 = require("get initialized");
  const items1 = [GuildMemberStore, AuthenticationStore];
  const stateFromStores1 = obj5.useStateFromStores(items1, () => {
    const isMemberResult = null == channelId.guild_id || GuildMemberStore.isMember(tmp.guild_id, AuthenticationStore.getId());
    return isMemberResult;
  });
  const items2 = [channelId.id, waitForClose];
  const callback = obj.useCallback(_asyncToGenerator(async (arg0, value) => {
    let closure_0;
    let items;
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c3;
      try {
        c5 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_1 = tmp;
            channelId = undefined;
            if (!ref.current) {
              ref.current = true;
              c3 = 1;
              let tmp26;
              if (waitForClose != null) {
                tmp26 = waitForClose();
              }
              c4 = 2;
              c5 = 1;
              const obj4 = { value: tmp26, done: false };
              return obj4;
            }
          }
        } else if (1 === c4) {
          c3 = 0;
          closure_129_2.current = false;
          throw ref;
        } else if (2 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            closure_129_2.current = false;
            c5 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            c4 = 3;
            c5 = 1;
            const obj6 = { value: channelId(ref[10])(ref[9], ref.paths), done: false };
            return obj6;
          }
        } else if (3 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            closure_129_2.current = false;
            c5 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            channelId = value;
            const obj8 = { channelIds: items, source: "channel_context_menu" };
            items = [closure_129_0.id];
            c4 = 4;
            c5 = 1;
            const obj9 = { value: channelId.addFavoriteChannels(obj8), done: false };
            return obj9;
          }
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 0;
          closure_129_2.current = false;
          c5 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          c3 = 0;
          closure_129_2.current = false;
        }
        c5 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp27) {
        if (0 === c3) {
          c5 = 3;
          throw tmp27;
        } else {
          c4 = 1;
        }
      }
    }
  }), items2);
  if (isFavoritableChannelResult) {
    isFavoritableChannelResult = stateFromStores1;
  }
  let obj6 = { canFavoriteChannel: isFavoritableChannelResult, isChannelInFavorites: stateFromStores, isFavoritesGuild: isFavoritesGuildSelected, channelId: channelId.id, addToFavorites: callback };
  return obj6;
};
