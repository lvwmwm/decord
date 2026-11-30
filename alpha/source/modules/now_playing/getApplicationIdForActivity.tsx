// Module ID: 15248
// Function ID: 15249
// Name: getApplicationIdForActivity
// Dependencies: [14538, 15249, 15250, 2146, 11379, 9524, 14908, 2]
// Exports: default

// Module 15248 (getApplicationIdForActivity)
import Constants from "Constants" /* 2146 */;
import isStreamingDefault from "isStreaming" /* 9524 */;
import isListeningOnSpotifyDefault from "isListeningOnSpotify" /* 11379 */;
import SpotifyApplicationRecord from "SpotifyApplicationRecord" /* 14538 */;
import isOnXboxDefault from "isOnXbox" /* 14908 */;
import TwitchApplicationRecord from "TwitchApplicationRecord" /* 15249 */;
import XboxApplicationRecord from "XboxApplicationRecord" /* 15250 */;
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
