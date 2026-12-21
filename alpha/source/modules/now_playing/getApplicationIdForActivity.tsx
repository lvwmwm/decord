// Module ID: 16059
// Function ID: 16060
// Name: getApplicationIdForActivity
// Dependencies: [15239, 16060, 16061, 2152, 10727, 8976, 16062, 2]
// Exports: default

// Module 16059 (getApplicationIdForActivity)
import Constants from "Constants" /* 2152 */;
import isStreamingDefault from "isStreaming" /* 8976 */;
import isListeningOnSpotifyDefault from "isListeningOnSpotify" /* 10727 */;
import SpotifyApplicationRecord from "SpotifyApplicationRecord" /* 15239 */;
import TwitchApplicationRecord from "TwitchApplicationRecord" /* 16060 */;
import XboxApplicationRecord from "XboxApplicationRecord" /* 16061 */;
import isOnXboxDefault from "isOnXbox" /* 16062 */;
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
