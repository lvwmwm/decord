// Module ID: 14925
// Function ID: 14926
// Name: getApplicationFromMessage
// Dependencies: [2148, 14922, 7773, 2]
// Exports: getApplicationFromMessage

// Module 14925 (getApplicationFromMessage)
import SpotifyConstants from "SpotifyConstants" /* 7773 */;
import SpotifyApplicationRecord from "SpotifyApplicationRecord" /* 14922 */;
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
