// Module ID: 15715
// Function ID: 15716
// Name: getStreamURL
// Dependencies: [2149, 2]
// Exports: default

// Module 15715 (getStreamURL)
import Constants from "Constants" /* 2149 */;
import size from "module_2" /* 2 */;

const validStreamURL = Constants.validStreamURL;
const result = size.fileFinishedImporting("modules/activities/utils/getStreamURL.tsx");

export default function getStreamURL(url) {
  if (null != url) {
    if (null != url.url) {
      if (validStreamURL.test(url.url)) {
        return url.url;
      }
    }
  }
};
