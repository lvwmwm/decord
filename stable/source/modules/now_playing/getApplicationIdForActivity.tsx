// Module ID: 15307
// Function ID: 15308
// Name: getApplicationIdForActivity
// Dependencies: [14597, 15308, 15309, 2146, 11437, 9582, 14967, 2]
// Exports: default

// Module 15307 (getApplicationIdForActivity)
import Constants from "Constants" /* 2146 */;
import isStreamingDefault from "isStreaming" /* 9582 */;
import isListeningOnSpotifyDefault from "isListeningOnSpotify" /* 11437 */;
import SpotifyApplicationRecord from "SpotifyApplicationRecord" /* 14597 */;
import isOnXboxDefault from "isOnXbox" /* 14967 */;
import TwitchApplicationRecord from "TwitchApplicationRecord" /* 15308 */;
import XboxApplicationRecord from "XboxApplicationRecord" /* 15309 */;
import size from "module_2" /* 2 */;

const SpotifyApplication = SpotifyApplicationRecord.SpotifyApplication;
let closure_3 = TwitchApplicationRecord.TWITCH_APPLICATION_ID_PREFIX;
let closure_4 = XboxApplicationRecord.XBOX_APPLICATION_ID_PREFIX;
let closure_5 = Constants.XBOX_ACTIVITY_APPLICATION_ID;
const result = size.fileFinishedImporting("modules/now_playing/getApplicationIdForActivity.tsx");

export default function getApplicationIdForActivity(party) {
  let id;
  if (isListeningOnSpotifyDefault(party)) {
    if (null != party.party) {
      if (null != party.party.id) {
        id = SpotifyApplication.id;
      }
      return id;
    }
  }
  if (isStreamingDefault(party)) {
    if (null != party.url) {
      id = closure_3 + party.url;
    }
  }
  if (null != party.application_id) {
    if (party.application_id !== closure_5) {
      id = party.application_id;
    }
  }
  id = null;
  if (isOnXboxDefault(party)) {
    id = closure_4 + party.name;
  }
};
