// Module ID: 14942
// Function ID: 14943
// Name: getApplicationFromMessage
// Dependencies: [2148, 14939, 7778, 2]
// Exports: getApplicationFromMessage

// Module 14942 (getApplicationFromMessage)
import SpotifyConstants from "SpotifyConstants" /* 7778 */;
import SpotifyApplicationRecord from "SpotifyApplicationRecord" /* 14939 */;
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
