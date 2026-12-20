// Module ID: 15197
// Function ID: 15198
// Name: getApplicationFromMessage
// Dependencies: [2150, 15194, 7849, 2]
// Exports: getApplicationFromMessage

// Module 15197 (getApplicationFromMessage)
import SpotifyConstants from "SpotifyConstants" /* 7849 */;
import SpotifyApplicationRecord from "SpotifyApplicationRecord" /* 15194 */;
import ApplicationRecord from "ApplicationRecord" /* 2150 */;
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
