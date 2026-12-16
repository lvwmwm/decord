// Module ID: 5863
// Function ID: 5864
// Name: V6OrEarlierAPIError
// Dependencies: [2, 5009, 5864, 5865, 5866, 5867, 5870, 5871, 5872]

// Module 5863 (V6OrEarlierAPIError)
import errors_V6OrEarlierAPIErrorDefault from "errors/V6OrEarlierAPIError" /* 5009 */;
import APIErrorDefault from "APIError" /* 5864 */;
import BillingErrorDefault from "BillingError" /* 5865 */;
import StripeErrorDefault from "StripeError" /* 5866 */;
import NativeDispatchErrorDefault from "NativeDispatchError" /* 5867 */;
import AppliedGuildBoostErrorDefault from "AppliedGuildBoostError" /* 5870 */;
import ClientOutdatedAcceptGiftErrorDefault from "ClientOutdatedAcceptGiftError" /* 5871 */;
import UploadVoiceDebugLogsError from "UploadVoiceDebugLogsError" /* 5872 */;
import size from "module_2" /* 2 */;

const UploadVoiceDebugLogsErrorDefault = UploadVoiceDebugLogsError;

const result = size.fileFinishedImporting("errors/index.tsx");
const UploadVoiceDebugLogsError_export = UploadVoiceDebugLogsErrorDefault;

export const V6OrEarlierAPIError = errors_V6OrEarlierAPIErrorDefault;
export const APIError = APIErrorDefault;
export const BillingError = BillingErrorDefault;
export const StripeError = StripeErrorDefault;
export const NativeDispatchError = NativeDispatchErrorDefault;
export const AppliedGuildBoostError = AppliedGuildBoostErrorDefault;
export const ClientOutdatedAcceptGiftError = ClientOutdatedAcceptGiftErrorDefault;
export { UploadVoiceDebugLogsError_export as UploadVoiceDebugLogsError };
export const UploadErrorCodes = UploadVoiceDebugLogsError.UploadErrorCodes;
