// Module ID: 18631
// Function ID: 18632
// Name: SoundboardMobileNUXExperiment
// Dependencies: [1454, 2]
// Exports: useSoundboardMobileNUXConfig

// Module 18631 (SoundboardMobileNUXExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

let obj2;
const obj = { kind: "user", name: "2026-12-soundboard-mobile-nux", defaultConfig: { enabled: false }, variations: obj2 };
obj2 = { 1: null };
obj2[1] = { enabled: true };
let closure_0 = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/voice_panel/native/controls/buttons/SoundboardMobileNUXExperiment.tsx");

export function useSoundboardMobileNUXConfig(trackExposure) {
  let autoTrackExposure = trackExposure.trackExposure;
  const _location = trackExposure.location;
  if (autoTrackExposure === undefined) {
    autoTrackExposure = true;
  }
  return closure_0.useConfig({ location: _location }, { autoTrackExposure });
}
