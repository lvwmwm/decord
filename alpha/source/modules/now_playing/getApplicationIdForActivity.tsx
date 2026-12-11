// Module ID: 15709
// Function ID: 15710
// Name: getApplicationIdForActivity
// Dependencies: [14939, 15710, 15711, 2150, 10639, 8898, 15712, 2]
// Exports: default

// Module 15709 (getApplicationIdForActivity)
import Constants from "Constants" /* 2150 */;
import isStreamingDefault from "isStreaming" /* 8898 */;
import isListeningOnSpotifyDefault from "isListeningOnSpotify" /* 10639 */;
import SpotifyApplicationRecord from "SpotifyApplicationRecord" /* 14939 */;
import TwitchApplicationRecord from "TwitchApplicationRecord" /* 15710 */;
import XboxApplicationRecord from "XboxApplicationRecord" /* 15711 */;
import isOnXboxDefault from "isOnXbox" /* 15712 */;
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
