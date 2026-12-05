// Module ID: 18860
// Function ID: 18861
// Name: useSoundboardNewSounds
// Dependencies: [32, 19, 1233, 5089, 1389, 5427, 5064, 11, 5051, 504, 5250, 2]
// Exports: default, useGuildHasNewSounds

// Module 18860 (useSoundboardNewSounds)
import dismissible_content from "dismissible_content" /* 5051 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5064 */;
import DismissibleContentUnsafeUtils from "DismissibleContentUnsafeUtils" /* 5250 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1233 */;
import GuildStore from "GuildStore" /* 5089 */;
import UserStore from "UserStore" /* 1389 */;
import SoundboardStore from "SoundboardStore" /* 5427 */;
import SnowflakeUtils from "SnowflakeUtils" /* 11 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap, map, set;

function getNewSoundsCutoff(guildId) {
  const guild = GuildStore.getGuild(guildId);
  let joinedAt;
  if (guild != null) {
    joinedAt = guild.joinedAt;
  }
  if (null == joinedAt) {
    return null;
  } else {
    const obj3 = SnowflakeUtils;
    const fromTimestampResult = obj3.fromTimestamp(joinedAt.getTime());
    let tmp3 = closure_10;
    if (null != fromTimestampResult) {
      tmp3 = tmp14;
      const tmp11Result = SnowflakeUtils;
      if (1 === tmp11Result.compare(fromTimestampResult, closure_10)) {
        tmp3 = fromTimestampResult;
      }
    }
    const guildDismissedContentState = UserSettingsProtoStore.getGuildDismissedContentState(guildId);
    let prop;
    if (guildDismissedContentState != null) {
      const tmp8 = guildDismissedContentState[dismissible_content.DismissibleContent.SOUNDBOARD_NEW_SOUNDS_BADGE];
      if (tmp8 != null) {
        prop = tmp8.lastDismissedObjectId;
      }
    }
    let tmp9 = null;
    if (null != prop) {
      tmp9 = null;
      if ("0" !== prop) {
        tmp9 = prop;
      }
    }
    let tmp10 = tmp3;
    if (null != tmp9) {
      tmp10 = tmp3;
      const tmp11Result2 = SnowflakeUtils;
      if (1 === tmp11Result2.compare(tmp9, tmp3)) {
        tmp10 = tmp9;
      }
    }
    return tmp10;
  }
}
function getNewSoundsCutoffSnapshot() {
  const guildIds = GuildStore.getGuildIds();
  map = new Map(guildIds.map((item) => {
    const items = [item, getNewSoundsCutoff(item)];
    return items;
  }));
  return map;
}
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
const parsed = Date.parse("2026-11-01T00:00:00Z");
let closure_10 = SnowflakeUtils.fromTimestamp(parsed);
let result = size.fileFinishedImporting("modules/soundboard/useSoundboardNewSounds.tsx");

export default function useSoundboardNewSounds() {
  let items1;
  let ref;
  let stateFromStores;
  let obj = stateFromStores(504);
  const items = [UserStore];
  stateFromStores = obj.useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const first = _slicedToArray(react.useState(getNewSoundsCutoffSnapshot), 1)[0];
  const useRef = react.useRef;
  set = new Set();
  dependencyMap = useRef(set);
  let obj2 = {
    isNewSound: react.useCallback((guildId) => {
      let value = first.get(guildId.guildId);
      if (value == null) {
        value = null;
      }
      let tmp3 = null == value;
      const tmp2 = stateFromStores;
      if (!tmp3) {
        tmp3 = !guildId.available;
      }
      if (!tmp3) {
        tmp3 = guildId.userId === tmp2;
      }
      let tmp4 = !tmp3;
      if (tmp4) {
        const obj = SnowflakeUtils;
        tmp4 = 1 === obj.compare(guildId.soundId, value);
      }
      return tmp4;
    }, items1),
    markGuildSeen: react.useCallback((guildId) => {
      function getNewestSoundId(soundsForGuild) {
        let soundId = null;
        const iter = soundsForGuild[Symbol.iterator]();
        const nextResult = iter.next();
        while (iter !== undefined) {
          let tmp3 = nextResult;
          let tmp5 = null != soundId;
          if (tmp5) {
            let obj = first(ref[7]);
            tmp5 = 1 !== obj.compare(tmp3.soundId, soundId);
          }
          if (!tmp5) {
            soundId = tmp3.soundId;
          }
          continue;
        }
        return soundId;
      }
      const current = ref.current;
      const tmp = ref;
      if (!current.has(guildId)) {
        let soundsForGuild = SoundboardStore.getSoundsForGuild(guildId);
        let tmp3 = null;
        if (soundsForGuild == null) {
          soundsForGuild = [];
        }
        let tmp4 = getNewestSoundId(soundsForGuild);
        let tmp5 = UserSettingsProtoStore;
        const guildDismissedContentState = UserSettingsProtoStore.getGuildDismissedContentState(guildId);
        let prop;
        if (guildDismissedContentState != null) {
          let tmp8 = require;
          let tmp9 = dependencyMap;
          let tmp10 = guildDismissedContentState[dismissible_content.DismissibleContent.SOUNDBOARD_NEW_SOUNDS_BADGE];
          if (tmp10 != null) {
            prop = tmp10.lastDismissedObjectId;
          }
        }
        let tmp11 = null;
        if (null != prop) {
          tmp11 = null;
          if ("0" !== prop) {
            tmp11 = prop;
          }
        }
        let tmp12 = null == tmp4;
        if (!tmp12) {
          let tmp13 = null != tmp11;
          if (tmp13) {
            let obj = SnowflakeUtils;
            tmp13 = 1 !== obj.compare(tmp4, tmp11);
          }
          tmp12 = tmp13;
        }
        if (!tmp12) {
          const current2 = tmp.current;
          current2.add(guildId);
          const obj2 = DismissibleContentUnsafeUtils;
          const obj3 = { dismissAction: ContentDismissActionType.INDIRECT_ACTION, guildId };
          const result = obj2.UNSAFE_markSnowflakeBoundGuildDismissibleContentAsDismissed(dismissible_content.DismissibleContent.SOUNDBOARD_NEW_SOUNDS_BADGE, tmp4, guildId, obj3);
        }
      }
    }, [])
  };
  items1 = [stateFromStores, first];
  return obj2;
};
export function useGuildHasNewSounds(stateFromStores) {
  _require = stateFromStores;
  let obj = require("get initialized");
  const items = [UserStore, SoundboardStore];
  return obj.useStateFromStores(items, () => {
    let tmp = stateFromStores;
    if (null == stateFromStores) {
      return false;
    } else {
      let tmp2 = UserStore;
      const currentUser = UserStore.getCurrentUser();
      let id;
      if (currentUser != null) {
        id = currentUser.id;
      }
      let closure_1 = getNewSoundsCutoff(tmp);
      let soundsForGuild = SoundboardStore.getSoundsForGuild(tmp);
      if (soundsForGuild == null) {
        soundsForGuild = [];
      }
      return soundsForGuild.some((available) => {
        let tmp3 = null == closure_1;
        const tmp = closure_1;
        const tmp2 = id;
        if (!tmp3) {
          tmp3 = !available.available;
        }
        if (!tmp3) {
          tmp3 = available.userId === tmp2;
        }
        let tmp4 = !tmp3;
        if (tmp4) {
          const obj = closure_2_1(closure_2_2[7]);
          tmp4 = 1 === obj.compare(available.soundId, tmp);
        }
        return tmp4;
      });
    }
  });
}
