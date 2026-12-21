// Module ID: 16166
// Function ID: 16167
// Name: getStreamURL
// Dependencies: [2152, 2]
// Exports: default

// Module 16166 (getStreamURL)
import Constants from "Constants" /* 2152 */;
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
