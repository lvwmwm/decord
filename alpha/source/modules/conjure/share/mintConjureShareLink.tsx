// Module ID: 12871
// Function ID: 12872
// Name: mintConjureShareLink
// Dependencies: [5, 1071, 1289, 8022, 2]
// Exports: mintConjureShareLink

// Module 12871 (mintConjureShareLink)
import Constants from "Constants" /* 1071 */;
import HTTPUtils from "HTTPUtils" /* 1289 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let obj = function _mintConjureShareLink() {
  obj = _asyncToGenerator(async (arg0, share_max_age) => {
    let closure_2;
    let closure_3;
    let closure_0 = arg0;
    let c4 = 0;
    let c5 = 0;
    return (async (arg0, value) => {
      let obj4;
      const HTTP = HTTPUtils.HTTP;
      const request = { url: Endpoints.CONJURE_PROJECT_REMIX_TICKET(closure_0), body: obj4, rejectWithError: true };
      const post = HTTP.post;
      obj4 = { share_max_age };
      await post(request);
      const body = value.body;
      obj = closure_131_0(closure_131_1[3]);
      obj.prepareShareDemo(closure_0);
      return body.ticket;
    })();
  });
  return obj(...arguments);
};
const Endpoints = Constants.Endpoints;
const result = size.fileFinishedImporting("modules/conjure/share/mintConjureShareLink.tsx");

export function mintConjureShareLink() {
  return obj(...arguments);
}
