const STORAGE_KEY = "snow";
const OFF = "off";

/** Snow is on until the visitor turns it off. */
export const readIsSnowOn = () => {
  // The storage can be blocked.
  try {
    return localStorage.getItem(STORAGE_KEY) !== OFF;
  } catch {
    return true;
  }
};

export const saveIsSnowOn = (isOn: boolean) => {
  try {
    localStorage.setItem(STORAGE_KEY, isOn ? "on" : OFF);
  } catch {
    // Without storage the choice lasts until the page is reloaded.
  }
};
