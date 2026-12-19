# SELF DEVELOPMENT: Setup Steps (Hinglish)

App me **Google / Email login**, **cloud sync** (same Gmail = same data, phone ya laptop kahin bhi) aur **red-black logo splash** add ho chuka hai. Bas ek baar Firebase setup karna hai (free plan kaafi hai).

## Files kya kaam karti hain

| File | Kaam |
|---|---|
| `index.html` | Poori app + splash + login + sync |
| `firebase-config.js` | **Yahan tumhari Firebase keys paste hongi** (ek hi file jo edit karni hai) |
| `manifest.webmanifest` | Phone/laptop pe app install karne ke liye (naam + logo) |
| `sw.js` | Offline chalne ke liye |
| `icons/` | Logo, app icons (192, 512, maskable, apple-touch, favicon) |
| `firestore.rules` | Security: har user sirf apna data dekh sakta hai |
| `firebase.json`, `.firebaserc` | Online deploy ke liye config |

> Important: `index.html` ko double-click karke (file://) nahi chalana. Login aur sync sirf **online link (https)** pe chalte hain.

---

## STEP 1: Firebase project banao
1. https://console.firebase.google.com kholo, Gmail se login.
2. **Create a project** > naam: `self-development` > Google Analytics **off** kar do > Create.

## STEP 2: Login enable karo
1. Left menu: **Build > Authentication > Get started**.
2. **Sign-in method** tab me **Google** enable karo (support email apna Gmail chuno) > Save.
3. Wahin **Email/Password** bhi enable karo > Save.

## STEP 3: Database (Firestore) banao
1. **Build > Firestore Database > Create database**.
2. Location: **asia-south1 (Mumbai)** chuno.
3. **Production mode** me start karo > Create.
4. **Rules** tab kholo, purana text hatao, `firestore.rules` file ka poora content paste karo > **Publish**.

## STEP 4: Web app register karke keys lo
1. Project Overview ke paas **gear icon > Project settings**.
2. Neeche **Your apps > `</>` (Web)** pe click, nickname `self-development`, **Register app**.
3. Jo `firebaseConfig` dikhe uski values `firebase-config.js` me paste karo (`PASTE_...` wali jagah).

## STEP 5: Online karo (Firebase Hosting, sabse easy)
Laptop pe Node.js install hona chahiye (https://nodejs.org). Phir folder ke andar terminal kholo:

```
npm install -g firebase-tools
firebase login
```
`.firebaserc` me `PASTE_PROJECT_ID` ki jagah apna **Project ID** likho (Project settings me milega). Phir:

```
firebase deploy --only hosting,firestore:rules
```
Terminal me link milega, jaise `https://self-development-xxxx.web.app`. **Yehi tumhari app ka link hai.**

> Agar Netlify / Vercel / GitHub Pages use karo to bhi chalega, bas us website ka domain Firebase me add karna hoga: **Authentication > Settings > Authorized domains > Add domain**. (Firebase Hosting ka domain apne aap authorized hota hai.)

## STEP 6: Phone / Laptop pe install karo (daily use)
- **Android (Chrome):** link kholo > menu (⋮) > **Install app** / **Add to Home screen**.
- **iPhone (Safari):** link kholo > Share button > **Add to Home Screen**.
- **Laptop (Chrome/Edge):** address bar me install icon > **Install**.

Ab home screen pe **SELF DEVELOPMENT** icon (red logo) aayega, kholte hi red-black opening animation chalegi.

## STEP 7: Sync test karo
1. Phone pe link kholo > **Continue with Google** > apna Gmail chuno.
2. Ek habit complete karo. Top-right me chhota dot hota hai: 🟢 synced, 🟠 pending, ⚪ offline.
3. Laptop pe **same Gmail** se login karo. Wahi data dikhega.
4. Ab kisi bhi device pe change karo, dusre device pe "Dusre device pe data update hua > Refresh" bar aayega.

---

## Sync kaise kaam karta hai
- Data pehle device pe save hota hai, phir ~2 sec me cloud pe chala jata hai.
- Offline ho to bhi app chalegi. Internet aate hi sync ho jayega.
- **Settings > Sync now** se manually sync kar sakte ho, **Sign out** bhi wahin hai.
- Habits, Plan, Words, Goals, Diary, Books, Appearance sab sync hota hai.

## Pehli baar login: dhyan rakho
Jis device pe tumhara **purana asli data** hai, **pehle usi se login karo**. Wo data cloud pe upload ho jayega. Phir dusre devices pe login karoge to wahi data aayega. (Dusre device ka purana local data overwrite hone se pehle backup key me save ho jata hai.)

## Limits / baatein
- Ek hi waqt do devices pe edit karoge to **jo baad me save hoga wahi rahega** (last write wins).
- Diary/Books me bahut zyada badi images daalogi to sync slow ho sakta hai. Images chhoti rakho.
- Reminders (notification) tabhi aate hain jab app khuli ho ya background me chal rahi ho. Browser band hone pe web apps reminder nahi bhej sakte.
- Firebase free (Spark) plan personal use ke liye kaafi hai.

## Update kaise karein
`index.html` badalne ke baad `sw.js` me `VERSION = "sd-v1"` ko `sd-v2` kar do, phir `firebase deploy --only hosting` chalao.

## Dikkat aaye to
| Problem | Solution |
|---|---|
| "Setup baaki hai" message | `firebase-config.js` me keys paste nahi hui |
| `auth/unauthorized-domain` | Authentication > Settings > Authorized domains me apna domain add karo |
| `auth/operation-not-allowed` | Authentication me Google/Email enable karo |
| Dot laal (red) hai | Firestore rules publish karo (Step 3.4) |
| Purana design dikh raha hai | Page hard refresh karo ya `sw.js` VERSION badlo |
