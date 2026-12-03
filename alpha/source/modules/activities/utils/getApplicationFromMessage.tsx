// Module ID: 14667
// Function ID: 14668
// Name: getApplicationFromMessage
// Dependencies: [2146, 14664, 7682, 2]
// Exports: getApplicationFromMessage

// Module 14667 (getApplicationFromMessage)
import SpotifyConstants from "SpotifyConstants" /* 7682 */;
import SpotifyApplicationRecord from "SpotifyApplicationRecord" /* 14664 */;
import ApplicationRecord from "ApplicationRecord" /* 2146 */;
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
