// Module ID: 14639
// Function ID: 14640
// Name: isKnownNitroPremiumSound
// Dependencies: [5522, 6840, 6843, 2]
// Exports: default

// Module 14639 (isKnownNitroPremiumSound)
import SoundboardConstants from "SoundboardConstants" /* 6840 */;
import NitroPremiumSoundUtils from "NitroPremiumSoundUtils" /* 6843 */;
import SoundboardStore from "SoundboardStore" /* 5522 */;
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
