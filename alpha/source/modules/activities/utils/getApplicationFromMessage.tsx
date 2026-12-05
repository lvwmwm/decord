// Module ID: 14736
// Function ID: 14737
// Name: getApplicationFromMessage
// Dependencies: [2147, 14733, 7749, 2]
// Exports: getApplicationFromMessage

// Module 14736 (getApplicationFromMessage)
import SpotifyConstants from "SpotifyConstants" /* 7749 */;
import SpotifyApplicationRecord from "SpotifyApplicationRecord" /* 14733 */;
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
