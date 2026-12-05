// Module ID: 15589
// Function ID: 15590
// Name: getStreamURL
// Dependencies: [2149, 2]
// Exports: default

// Module 15589 (getStreamURL)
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
