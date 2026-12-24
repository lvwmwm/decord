// Module ID: 14871
// Function ID: 14872
// Name: isKnownNitroPremiumSound
// Dependencies: [5591, 6908, 6911, 2]
// Exports: default

// Module 14871 (isKnownNitroPremiumSound)
import SoundboardConstants from "SoundboardConstants" /* 6908 */;
import NitroPremiumSoundUtils from "NitroPremiumSoundUtils" /* 6911 */;
import SoundboardStore from "SoundboardStore" /* 5591 */;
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
