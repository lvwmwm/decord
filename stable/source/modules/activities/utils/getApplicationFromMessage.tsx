// Module ID: 14846
// Function ID: 14847
// Name: getApplicationFromMessage
// Dependencies: [2147, 14843, 7723, 2]
// Exports: getApplicationFromMessage

// Module 14846 (getApplicationFromMessage)
import SpotifyConstants from "SpotifyConstants" /* 7723 */;
import SpotifyApplicationRecord from "SpotifyApplicationRecord" /* 14843 */;
import ApplicationRecord from "ApplicationRecord" /* 2147 */;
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
