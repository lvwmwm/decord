// Module ID: 14946
// Function ID: 14947
// Name: getStreamURL
// Dependencies: [2146, 2]
// Exports: default

// Module 14946 (getStreamURL)
import Constants from "Constants" /* 2146 */;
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
