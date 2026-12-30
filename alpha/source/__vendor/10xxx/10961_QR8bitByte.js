// Module ID: 10961
// Function ID: 10962
// Name: QR8bitByte
// Dependencies: [10962]

// Module 10961 (QR8bitByte)
import _mod10962 from "module_10962" /* 10962 */;

class QR8bitByte {
  constructor(data) {
    ({ mode: _mod10962.MODE_8BIT_BYTE, data });
  }
}
const obj = {
  getLength(arg0) {
    return this.data.length;
  },
  write(put) {
    let length;
    const self = this;
    let num = 0;
    if (0 < this.data.length) {
      do {
        let data = self.data;
        let putResult = put.put(data.charCodeAt(num), 8);
        num = num + 1;
        length = self.data.length;
      } while (num < length);
    }
  }
};
QR8bitByte.prototype = obj;

export default QR8bitByte;
