// Module ID: 15508
// Function ID: 15509
// Name: getApplicationFromMessage
// Dependencies: [2151, 15505, 7953, 2]
// Exports: getApplicationFromMessage

// Module 15508 (getApplicationFromMessage)
import SpotifyConstants from "SpotifyConstants" /* 7953 */;
import SpotifyApplicationRecord from "SpotifyApplicationRecord" /* 15505 */;
import ApplicationRecord from "ApplicationRecord" /* 2151 */;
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
