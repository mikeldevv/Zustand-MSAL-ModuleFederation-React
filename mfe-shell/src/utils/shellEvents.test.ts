import { listenForLogoutRequestFromMFE } from "./shellEvents";

test("logout listener is removed on cleanup", () => {
  const handler = jest.fn();
  const cleanup = listenForLogoutRequestFromMFE(handler);
  window.dispatchEvent(new Event("shell:requestLogout"));
  expect(handler).toHaveBeenCalledTimes(1);
  cleanup();
  window.dispatchEvent(new Event("shell:requestLogout"));
  expect(handler).toHaveBeenCalledTimes(1);
});

test("replacing a listener does not retain the old callback", () => {
  const first = jest.fn();
  const second = jest.fn();
  const cleanupFirst = listenForLogoutRequestFromMFE(first);
  cleanupFirst();
  const cleanupSecond = listenForLogoutRequestFromMFE(second);
  try {
    window.dispatchEvent(new Event("shell:requestLogout"));
    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledTimes(1);
  } finally {
    cleanupSecond();
  }
});
