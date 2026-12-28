/** Store pages of each released app. Leave `playStore` out until the Android version is live. */
export const STORE_LINKS = {
  itinera: {
    name: "Itinera",
    appStore: "https://apps.apple.com/fr/app/itinera-travel-companion/id6807706225",
    playStore: "https://play.google.com/store/apps/details?id=com.itinera.app",
  },
  cathopedia: {
    name: "Cathopedia",
    appStore: "https://apps.apple.com/fr/app/cathopedia/id6847387856",
    playStore: undefined,
  },
};

export type StoreApp = keyof typeof STORE_LINKS;
