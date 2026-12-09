// Module ID: 14844
// Function ID: 14845
// Name: getApplicationFromMessage
// Dependencies: [2147, 14841, 7721, 2]
// Exports: getApplicationFromMessage

// Module 14844 (getApplicationFromMessage)
import SpotifyConstants from "SpotifyConstants" /* 7721 */;
import SpotifyApplicationRecord from "SpotifyApplicationRecord" /* 14841 */;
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
