// Module ID: 15993
// Function ID: 15994
// Name: getApplicationIdForActivity
// Dependencies: [15122, 15994, 15995, 2152, 10754, 9004, 15996, 2]
// Exports: default

// Module 15993 (getApplicationIdForActivity)
import Constants from "Constants" /* 2152 */;
import isStreamingDefault from "isStreaming" /* 9004 */;
import isListeningOnSpotifyDefault from "isListeningOnSpotify" /* 10754 */;
import SpotifyApplicationRecord from "SpotifyApplicationRecord" /* 15122 */;
import TwitchApplicationRecord from "TwitchApplicationRecord" /* 15994 */;
import XboxApplicationRecord from "XboxApplicationRecord" /* 15995 */;
import isOnXboxDefault from "isOnXbox" /* 15996 */;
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
