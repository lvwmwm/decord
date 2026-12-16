// Module ID: 18973
// Function ID: 18974
// Name: trackSoundPreviewed
// Dependencies: [1390, 1071, 1259, 14567, 2]
// Exports: default

// Module 18973 (trackSoundPreviewed)
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import SoundboardUtils from "SoundboardUtils" /* 14567 */;
import UserStore from "UserStore" /* 1390 */;
import size from "module_2" /* 2 */;

const AnalyticEvents = Constants.AnalyticEvents;
const result = size.fileFinishedImporting("modules/soundboard/trackSoundPreviewed.tsx");

export default function trackSoundPreviewed(sound) {
  let channel;
  let location_guild_id;
  let location_stack;
  let obj2;
  sound = sound.sound;
  ({ channel, location_stack, location_guild_id } = sound);
  const obj = { sound_id: sound.soundId, sound_name: sound.name, sound_guild_id: sound.guildId, location_guild_id, location_stack, is_locked: !obj2.canUseSoundboardSound(UserStore.getCurrentUser(), sound, channel) };
  const track = AnalyticsUtilsDefault.track;
  const EXPRESSION_PICKER_SOUNDBOARD_SOUND_PREVIEWED = AnalyticEvents.EXPRESSION_PICKER_SOUNDBOARD_SOUND_PREVIEWED;
  AnalyticsUtilsDefault;
  obj2 = SoundboardUtils;
  track(EXPRESSION_PICKER_SOUNDBOARD_SOUND_PREVIEWED, obj);
};
