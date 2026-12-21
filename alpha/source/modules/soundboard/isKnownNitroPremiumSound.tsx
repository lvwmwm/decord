// Module ID: 14754
// Function ID: 14755
// Name: isKnownNitroPremiumSound
// Dependencies: [5494, 6812, 6815, 2]
// Exports: default

// Module 14754 (isKnownNitroPremiumSound)
import SoundboardConstants from "SoundboardConstants" /* 6812 */;
import NitroPremiumSoundUtils from "NitroPremiumSoundUtils" /* 6815 */;
import SoundboardStore from "SoundboardStore" /* 5494 */;
import size from "module_2" /* 2 */;

const DEFAULT_SOUND_GUILD_ID = SoundboardConstants.DEFAULT_SOUND_GUILD_ID;
let result = size.fileFinishedImporting("modules/soundboard/isKnownNitroPremiumSound.tsx");

export default function isKnownNitroPremiumSound(soundPack) {
  let result;
  let closure_0 = soundPack;
  if (null != soundPack.soundPack) {
    const obj2 = NitroPremiumSoundUtils;
    result = obj2.isNitroPremiumSoundPack(soundPack.soundPack);
  } else {
    result = soundPack.guildId === DEFAULT_SOUND_GUILD_ID;
    if (result) {
      const premiumSounds = SoundboardStore.getPremiumSounds();
      result = premiumSounds.some((soundId) => soundId.soundId === soundId.soundId);
    }
  }
  return result;
};
