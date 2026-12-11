// Module ID: 6746
// Function ID: 6747
// Name: SoundboardTypes
// Dependencies: [6747, 2]
// Exports: soundboardSoundFromAPI, soundboardSoundToAPI

// Module 6746 (SoundboardTypes)
import NitroPremiumSoundUtils from "NitroPremiumSoundUtils" /* 6747 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/SoundboardTypes.tsx");

export const SoundButtonOverlay = { NONE: 0, [0]: "NONE", PLAY: 1, [1]: "PLAY", ADD: 2, [2]: "ADD", SOUNDMOJI: 3, [3]: "SOUNDMOJI" };
export const AnalyticsSoundType = { ENTRY: "entry_sound", EXIT: "exit_sound", DEFAULT: "default", ECHO: "echo" };
export const AnalyticsChangeType = { ADDED: "added", UPDATED: "updated", REMOVED: "removed" };
export const AnalyticsSoundSource = { DEFAULT: "default", CUSTOM: "custom" };
export function soundboardSoundFromAPI(body, c0) {
  let available;
  let emoji_id;
  let emoji_name;
  let sound_id;
  let sound_pack;
  let user_id;
  ({ sound_pack, available } = body);
  ({ sound_id, emoji_id, emoji_name, user_id } = body);
  const merged = Object.assign(body, Object.assign({ sound_id: 0, emoji_id: 0, emoji_name: 0, user_id: 0, sound_pack: 0, available: 0 }));
  const obj2 = { soundId: sound_id, guildId: c0, emojiId: emoji_id, emojiName: emoji_name, userId: user_id, soundPack: sound_pack, available };
  const obj = NitroPremiumSoundUtils;
  const tmp2 = !obj.isNitroPremiumSoundPack(sound_pack);
  const merged1 = Object.assign(merged);
  if (available == null) {
    available = tmp2;
  }
  return obj2;
}
export function soundboardSoundToAPI(item) {
  let emojiId;
  let emojiName;
  let guildId;
  let soundId;
  let soundPack;
  let userId;
  ({ soundId, guildId, emojiId, emojiName, userId, soundPack } = item);
  const obj = { sound_id: soundId, guild_id: guildId, emoji_id: emojiId, emoji_name: emojiName, user_id: userId, sound_pack: soundPack };
  const merged = Object.assign(Object.assign(item, Object.assign({ soundId: 0, guildId: 0, emojiId: 0, emojiName: 0, userId: 0, soundPack: 0 })));
  return obj;
}
export const SoundboardSoundGridSectionType = { FAVORITES: 0, [0]: "FAVORITES", GUILD: 1, [1]: "GUILD", DEFAULTS: 2, [2]: "DEFAULTS", SEARCH: 3, [3]: "SEARCH", FREQUENTLY_USED: 4, [4]: "FREQUENTLY_USED", TOP_SOUNDS: 5, [5]: "TOP_SOUNDS", NITRO_PREMIUM: 6, [6]: "NITRO_PREMIUM" };
export const SoundboardSoundItemType = { SOUND: 0, [0]: "SOUND", ADD_SOUND: 1, [1]: "ADD_SOUND" };
