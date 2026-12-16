// Module ID: 15051
// Function ID: 15052
// Name: getApplicationFromMessage
// Dependencies: [2149, 15048, 7849, 2]
// Exports: getApplicationFromMessage

// Module 15051 (getApplicationFromMessage)
import SpotifyConstants from "SpotifyConstants" /* 7849 */;
import SpotifyApplicationRecord from "SpotifyApplicationRecord" /* 15048 */;
import ApplicationRecord from "ApplicationRecord" /* 2149 */;
import size from "module_2" /* 2 */;

const SpotifyApplication = SpotifyApplicationRecord.SpotifyApplication;
const isSpotifyParty = SpotifyConstants.isSpotifyParty;
const result = size.fileFinishedImporting("modules/activities/utils/getApplicationFromMessage.tsx");

export function getApplicationFromMessage(application) {
  let fromServer;
  if (null != application.application) {
    fromServer = ApplicationRecord.createFromServer(application.application);
  } else if (null != application.activity) {
    if (null != application.activity.party_id) {
      if (isSpotifyParty(application.activity.party_id)) {
        fromServer = SpotifyApplication;
      }
    }
  }
  return fromServer;
}
