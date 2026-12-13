// Module ID: 15844
// Function ID: 15845
// Name: getStreamURL
// Dependencies: [2150, 2]
// Exports: default

// Module 15844 (getStreamURL)
import Constants from "Constants" /* 2150 */;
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
