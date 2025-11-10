import { createIdGenerator } from "ai";

export const generateMsgId = (prefix: string) => {
  return createIdGenerator({
    prefix,
    separator: "_",
    size: 25,
  });
};
