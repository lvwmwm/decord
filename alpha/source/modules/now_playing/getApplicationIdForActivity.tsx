// Module ID: 15619
// Function ID: 15620
// Name: getApplicationIdForActivity
// Dependencies: [14854, 15620, 15621, 2149, 10581, 8835, 15622, 2]
// Exports: default

// Module 15619 (getApplicationIdForActivity)
import Constants from "Constants" /* 2149 */;
import isStreamingDefault from "isStreaming" /* 8835 */;
import isListeningOnSpotifyDefault from "isListeningOnSpotify" /* 10581 */;
import SpotifyApplicationRecord from "SpotifyApplicationRecord" /* 14854 */;
import TwitchApplicationRecord from "TwitchApplicationRecord" /* 15620 */;
import XboxApplicationRecord from "XboxApplicationRecord" /* 15621 */;
import isOnXboxDefault from "isOnXbox" /* 15622 */;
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
