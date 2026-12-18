// Module ID: 14964
// Function ID: 14965
// Name: getApplicationFromMessage
// Dependencies: [2148, 14961, 7779, 2]
// Exports: getApplicationFromMessage

// Module 14964 (getApplicationFromMessage)
import SpotifyConstants from "SpotifyConstants" /* 7779 */;
import SpotifyApplicationRecord from "SpotifyApplicationRecord" /* 14961 */;
import ApplicationRecord from "ApplicationRecord" /* 2148 */;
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
