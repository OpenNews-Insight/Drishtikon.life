import { CustomEvent } from "@/types";

import { eventEmitter } from "./eventEmitter";

const dispatchEvent = (eventName: CustomEvent, detail?: any): void => {
  eventEmitter.emit(eventName, detail);
};

export { dispatchEvent };
