// Module ID: 15094
// Function ID: 15095
// Name: getApplicationFromMessage
// Dependencies: [2150, 15091, 7864, 2]
// Exports: getApplicationFromMessage

// Module 15094 (getApplicationFromMessage)
import SpotifyConstants from "SpotifyConstants" /* 7864 */;
import SpotifyApplicationRecord from "SpotifyApplicationRecord" /* 15091 */;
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
