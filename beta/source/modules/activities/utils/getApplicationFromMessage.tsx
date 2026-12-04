// Module ID: 14600
// Function ID: 14601
// Name: getApplicationFromMessage
// Dependencies: [2144, 14597, 7690, 2]
// Exports: getApplicationFromMessage

// Module 14600 (getApplicationFromMessage)
import SpotifyConstants from "SpotifyConstants" /* 7690 */;
import SpotifyApplicationRecord from "SpotifyApplicationRecord" /* 14597 */;
import ApplicationRecord from "ApplicationRecord" /* 2144 */;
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
