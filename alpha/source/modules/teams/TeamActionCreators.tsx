// Module ID: 17313
// Function ID: 17314
// Name: TeamActionCreators
// Dependencies: [1071, 1289, 2]

// Module 17313 (TeamActionCreators)
import Constants from "Constants" /* 1071 */;
import HTTPUtils from "HTTPUtils" /* 1289 */;
import size from "module_2" /* 2 */;

const Endpoints = Constants.Endpoints;
const obj = {
  fetchTeams() {
    let flag = arg0;
    if (arg0 === undefined) {
      flag = false;
    }
    const HTTP = HTTPUtils.HTTP;
    const request = { url: Endpoints.TEAMS, query: { include_payout_account_status: flag }, rejectWithError: false };
    return HTTP.get(request);
  }
};
const result = size.fileFinishedImporting("modules/teams/TeamActionCreators.tsx");

export default obj;
