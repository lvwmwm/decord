// Module ID: 5423
// Function ID: 5424
// Name: Video
// Dependencies: [5424, 2]

// Module 5423 (Video)
import DirectVideoDefault from "DirectVideo" /* 5424 */;
import size from "module_2" /* 2 */;

class Video {
  constructor(arg0) {
    return DirectVideoDefault(arg0, Video.onContainerResized);
  }
}
Video.onContainerResized = () => {

};
const result = size.fileFinishedImporting("../discord_common/js/packages/media-engine/native/ui/Video.tsx");

export default Video;
