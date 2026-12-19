// Module ID: 16158
// Function ID: 16159
// Name: getStreamURL
// Dependencies: [2152, 2]
// Exports: default

// Module 16158 (getStreamURL)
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
