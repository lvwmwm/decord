// Module ID: 16338
// Function ID: 16339
// Name: getApplicationIdForActivity
// Dependencies: [15531, 16339, 16340, 2153, 10844, 9092, 16341, 2]
// Exports: default

// Module 16338 (getApplicationIdForActivity)
import Constants from "Constants" /* 2153 */;
import isStreamingDefault from "isStreaming" /* 9092 */;
import isListeningOnSpotifyDefault from "isListeningOnSpotify" /* 10844 */;
import SpotifyApplicationRecord from "SpotifyApplicationRecord" /* 15531 */;
import TwitchApplicationRecord from "TwitchApplicationRecord" /* 16339 */;
import XboxApplicationRecord from "XboxApplicationRecord" /* 16340 */;
import isOnXboxDefault from "isOnXbox" /* 16341 */;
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
