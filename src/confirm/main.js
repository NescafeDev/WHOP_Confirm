import { createSdk } from "@whop/iframe";

const sdk = createSdk({ appId: import.meta.env.VITE_WHOP_APP_ID });

console.log(import.meta.env.VITE_WHOP_APP_ID);

const params = new URLSearchParams(location.search);
const iapEncoded = params.get("iap");
if (!iapEncoded) {
    alert("Missing purchase payload"); throw new Error("No iap");
}
const inAppPurchase = JSON.parse(atob(iapEncoded));

console.log(inAppPurchase);

const purchase = await sdk.inAppPurchase(inAppPurchase)
    .then(() => location.replace("https://go.kenangraceuniversity.com/offer-confirmation-page"))
    .catch((e) => {
        console.error(e);
        location.replace("https://go.kenangraceuniversity.com/first-course-page");
    });

console.log("Purchase:", purchase);