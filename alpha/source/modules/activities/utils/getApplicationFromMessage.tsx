// Module ID: 14857
// Function ID: 14858
// Name: getApplicationFromMessage
// Dependencies: [2147, 14854, 7725, 2]
// Exports: getApplicationFromMessage

// Module 14857 (getApplicationFromMessage)
import SpotifyConstants from "SpotifyConstants" /* 7725 */;
import SpotifyApplicationRecord from "SpotifyApplicationRecord" /* 14854 */;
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
