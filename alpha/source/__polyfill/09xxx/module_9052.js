// Module ID: 9052
// Function ID: 9053
// Dependencies: [9042, 5461, 9038, 9053]

// Module 9052
import normalizeColor from "normalizeColor" /* 9038 */;
import _mod9042 from "module_9042" /* 9042 */;
import _mod9053 from "module_9053" /* 9053 */;
import "module_5461";
import module_5461_mod from "module_5461" /* 5461 */;

let items1;
let module_5461;
let obj2;
let oneOfType;
const items = ["phoneNumber", "link", "address", "calendarEvent", "none", "all"];
const obj = { autoCapitalize: module_5461.oneOf(["none", "sentences", "words", "characters"]), autoCompleteType: module_5461.oneOf(["cc-csc", "cc-exp", "cc-exp-month", "cc-exp-year", "cc-number", "email", "name", "password", "postal-code", "street-address", "tel", "username", "off"]), autoCorrect: module_5461.bool, spellCheck: module_5461.bool, autoFocus: module_5461.bool, allowFontScaling: module_5461.bool, maxFontSizeMultiplier: module_5461.number, editable: module_5461.bool, keyboardType: module_5461.oneOf(["default", "email-address", "numeric", "phone-pad", "number-pad", "ascii-capable", "numbers-and-punctuation", "url", "name-phone-pad", "decimal-pad", "twitter", "web-search", "ascii-capable-number-pad", "visible-password"]), keyboardAppearance: module_5461.oneOf(["default", "light", "dark"]), returnKeyType: module_5461.oneOf(["done", "go", "next", "search", "send", "none", "previous", "default", "emergency-call", "google", "join", "route", "yahoo"]), returnKeyLabel: module_5461.string, maxLength: module_5461.number, numberOfLines: module_5461.number, disableFullscreenUI: module_5461.bool, enablesReturnKeyAutomatically: module_5461.bool, multiline: module_5461.bool, textBreakStrategy: module_5461.oneOf(["simple", "highQuality", "balanced"]), onBlur: module_5461.func, onFocus: module_5461.func, onChange: module_5461.func, onChangeText: module_5461.func, onContentSizeChange: module_5461.func, onTextInput: module_5461.func, onEndEditing: module_5461.func, onSelectionChange: module_5461.func, onSubmitEditing: module_5461.func, onKeyPress: module_5461.func, onLayout: module_5461.func, onScroll: module_5461.func, placeholder: module_5461.string, placeholderTextColor: normalizeColor, scrollEnabled: module_5461.bool, secureTextEntry: module_5461.bool, selectionColor: normalizeColor, selection: module_5461.shape(obj2), value: module_5461.string, defaultValue: module_5461.string, clearButtonMode: module_5461.oneOf(["never", "while-editing", "unless-editing", "always"]), clearTextOnFocus: module_5461.bool, selectTextOnFocus: module_5461.bool, blurOnSubmit: module_5461.bool, style: _mod9053.style, underlineColorAndroid: normalizeColor, inlineImageLeft: module_5461.string, inlineImagePadding: module_5461.number, rejectResponderTermination: module_5461.bool, dataDetectorTypes: oneOfType(items1), caretHidden: module_5461.bool, contextMenuHidden: module_5461.bool, inputAccessoryViewID: module_5461.string, textContentType: module_5461.oneOf(["none", "URL", "addressCity", "addressCityAndState", "addressState", "countryName", "creditCardNumber", "emailAddress", "familyName", "fullStreetAddress", "givenName", "jobTitle", "location", "middleName", "name", "namePrefix", "nameSuffix", "nickname", "organizationName", "postalCode", "streetAddressLine1", "streetAddressLine2", "sublocality", "telephoneNumber", "username", "password", "newPassword", "oneTimeCode"]), showSoftInputOnFocus: module_5461.bool };
const module_9042 = Object.assign(_mod9042);
module_5461 = module_5461_mod;
obj2 = { start: module_5461.number.isRequired, end: module_5461.number };
module_5461 = module_5461_mod;
oneOfType = module_5461.oneOfType;
module_5461 = module_5461_mod;
items1 = [module_5461.oneOf(items), ];
module_5461 = module_5461_mod;
const arrayOf = module_5461.arrayOf;
module_5461 = module_5461_mod;
items1[1] = arrayOf(module_5461.oneOf(items));
module_5461 = module_5461_mod;

export default obj;
