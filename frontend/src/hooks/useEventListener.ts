import { eventEmitter } from "@/event";
import { CustomEvent } from "@/types";
import { useEffect } from "react";

interface UseEventListenerProps {
  name: CustomEvent;
  callback: (detail?: any) => void;
  register?: boolean;
}

const useEventListener = ({
  name,
  callback,
  register = true,
}: UseEventListenerProps) => {
  useEffect(() => {
    const handler = (detail?: any) => {
      callback(detail);
    };

    if (register) {
      eventEmitter.on(name, handler);
    }

    return () => {
      if (register) {
        eventEmitter.off(name, handler);
      }
    };
  }, [name, callback, register]);
};

export { useEventListener };
