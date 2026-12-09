// Module ID: 15605
// Function ID: 15606
// Name: getApplicationIdForActivity
// Dependencies: [14841, 15606, 15607, 2149, 10571, 8827, 15608, 2]
// Exports: default

// Module 15605 (getApplicationIdForActivity)
import Constants from "Constants" /* 2149 */;
import isStreamingDefault from "isStreaming" /* 8827 */;
import isListeningOnSpotifyDefault from "isListeningOnSpotify" /* 10571 */;
import SpotifyApplicationRecord from "SpotifyApplicationRecord" /* 14841 */;
import TwitchApplicationRecord from "TwitchApplicationRecord" /* 15606 */;
import XboxApplicationRecord from "XboxApplicationRecord" /* 15607 */;
import isOnXboxDefault from "isOnXbox" /* 15608 */;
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
