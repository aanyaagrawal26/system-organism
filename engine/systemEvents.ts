export const systemEvents: string[] = [];

export const pushEvent = (message: string) => {
  systemEvents.push(message);
};
