// Module ID: 18667
// Function ID: 18668
// Name: SoundboardNewSoundsBadgeMobileExperiment
// Dependencies: [5035, 1454, 504, 18668, 2]
// Exports: useShowSoundboardNewSoundsDotMobile

// Module 18667 (SoundboardNewSoundsBadgeMobileExperiment)
import ChannelStore from "ChannelStore" /* 5035 */;
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let obj2;
let obj = { kind: "user", name: "2026-12-soundboard-new-sounds-badge-mobile", defaultConfig: { enabled: false }, variations: obj2 };
obj2 = { 1: null };
obj2[1] = { enabled: true };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/soundboard/native/SoundboardNewSoundsBadgeMobileExperiment.tsx");

export const SoundboardNewSoundsBadgeMobileExperiment = apexExperiment;
export function useShowSoundboardNewSoundsDotMobile(channelId, VoicePanelDockSoundboardButton) {
  _require = channelId;
  const items = [ChannelStore];
  const obj = require("get initialized");
  const stateFromStores = obj.useStateFromStores(items, () => {
    const channel = ChannelStore.getChannel(channelId);
    let guildId;
    if (channel != null) {
      guildId = channel.getGuildId();
    }
    return guildId;
  });
  const obj2 = require("useSoundboardNewSounds");
  let enabled = obj2.useGuildHasNewSounds(stateFromStores);
  const obj3 = { location: VoicePanelDockSoundboardButton };
  if (enabled) {
    enabled = apexExperiment.useConfig(obj3, { autoTrackExposure: enabled }).enabled;
  }
  return enabled;
}
