# Sri Raghavendra milk app – setup guide

MilkBook is a free Android app for a milk delivery business. It handles:

- customers
- delivery boys
- daily milk delivery (morning and evening rounds)
- milk distribution
- payments
- monthly invoices
- WhatsApp and SMS bills
- reminders
- Excel export
- Google Sheets sync

It is an installable web app (PWA). Once installed it opens from its own icon, runs full screen and works offline. Your data is saved on your phone.

## 1. Put the app online (free, about 5 minutes, one time)

Pick one of these options.

**Option A – GitHub Pages**
1. Sign in at github.com and create a new **public** repository, e.g. `milkbook`.
2. Choose **Add file → Upload files** and upload every file in this folder: `index.html`, `manifest.json`, `sw.js`, `xlsx.full.min.js`, `icon-192.png` and `icon-512.png`. Commit.
3. Go to **Settings → Pages**. Under Source, choose **Deploy from a branch**, then pick `main` and `/ (root)`. Save.
4. After about a minute your link is `https://<your-username>.github.io/milkbook/`.

**Option B – Netlify**
Sign in at app.netlify.com. Drag this folder onto **Add new site → Deploy manually**. Netlify gives you a link.

The app holds no data online, so the link only serves the app itself. Your business data stays on your phone and in your own Google Sheet.

## 2. Install it on your Android phone

1. Open the link in **Chrome** on your phone.
2. Tap the **⋮** menu, then **Add to Home screen** (or **Install app**), then **Install**.
3. Open **MilkBook** from its icon. After the first open it works offline.

**Optional – a real APK file:** go to pwabuilder.com, enter your link and choose **Package for stores → Android**. This is free. It builds an APK that you can install directly on the phone.

## 3. Daily use

| When | What to do |
|---|---|
| First day | Go to **More → Delivery boys** and add your boys. Then open **Customers** and add each customer with their rate, morning litres, evening litres and delivery boy. |
| Every day | Open **Delivery** and tap **Load today's round** to fill in every customer's usual milk types and packets. Change a quantity if needed. Tap ✓ (delivered) or ✕ (skipped), or **Mark all delivered**. |
| After the round | Tap **Save to distribution** to record the milk each boy took. Then open **More → Milk distribution** and add returns and cash. **Send route list** sends each boy his stops on WhatsApp. |
| Payment received | Tap **+ Payment** on Home, or open the customer → **+ Payment**. |
| Month end | Open **Bills** and choose the month. Tap **Save invoices for all**, then **Send bills on WhatsApp**. Tap a customer to see their invoice, print it or save it as a PDF, or send it by SMS. |

## 4. Excel and Google Drive

In the app, go to **More → Excel & Google Drive**.

- **Download Excel** saves one `.xlsx` file. It has these sheets: Customers, Milk Distribution, Milk Delivery, Delivery Boys, Payments, Invoices and Monthly Summary.
- **Share to Drive / WhatsApp** opens Android's share menu. Pick **Drive** to save the file into Google Drive.
- **Google Sheets sync** keeps a live Google Sheet in your Drive with the same tabs. It updates automatically after changes, and **Restore from Sheets** moves everything to a new phone. To set it up:
  1. Create a new Google Sheet at drive.google.com.
  2. Open **Extensions → Apps Script** and paste in `google-apps-script.gs`. Change `CHANGE-THIS-SECRET` to a secret word of your own and save.
  3. Choose **Deploy → New deployment → Web app**. Set **Execute as: Me** and **Who has access: Anyone**. Deploy and allow access.
  4. Paste the Web app link (it ends in `/exec`) and your secret word into the app, then tap **Save & sync now**.
- **Save backup** creates one file that holds everything. You can restore from it later.

## 5. Good to know

- **Messages:** WhatsApp and SMS open with the message already written. You tap Send. The app can't send messages by itself, which keeps it free.
- **Reminders:** turn them on in **Settings**. You get a notification at your chosen time if today's round isn't recorded, and on the 1st of the month for bills. Android only shows these if the app was opened recently.
- **Data:** your data stays on your phone and in your own Google account. Turn on Google Sheets sync or save backups regularly. Uninstalling Chrome or clearing its data would delete the copy on the phone.
- **Settings:** set your currency symbol, WhatsApp country code (91 for India, 44 for the UK), UPI ID and default rate there.

## 6. Milk types, prices and service charges

- **Change prices:** go to **More → Milk types & prices**. Type the new price per packet next to each milk, choose the date the new prices start, and tap **Save prices**. Deliveries before that date keep the old price, so earlier bills stay correct.
- **Add a new brand or milk type:** on the same screen, tap **+**. You can set the packet size there too (500 ml by default; litres are worked out from it).
- **Customer's milk:** when you add or edit a customer, pick each milk type and the packets per day. Tap **+ Add another milk type** for a second or third milk.
- **Service charge for each customer:** when you add or edit a customer, choose a type:
  - **Per month:** a fixed amount on each monthly bill.
  - **Per packet** or **Per litre:** the amount × packets or litres delivered.
  - **None:** no service charge.
- **Change the service charge on one bill only:** open the bill, change the amount under the invoice, and tap **Update**.
- **Payment details on bills:** set the payment app, name, number and due day in **Settings**.

## 7. Routes, extra packets and sending all bills

- **Routes:** Apilla (Flats), Villa Greens (Villas) and Villascapes are pre-loaded. To add a route, pick **+ Add new route…** in the customer form, or go to **More → Routes** to add, rename, reorder or delete routes. Renaming a route updates every customer on it. Delivery and Bills both have a **Route** filter.
- **Extra packets:** on the delivery screen, change the packet number for a customer. Anything above their usual packets is counted as extra. **+ Extra delivery** adds milk outside the regular order. Bills show the extras for each milk type.
- **Previous due:** any unpaid amount from earlier months appears on the bill as **Previous due**. An overpayment appears as **Advance paid earlier**.
- **Send all bills:**
  1. Go to **Bills** and choose the month (and a route if you like).
  2. Tap **Send all bills on WhatsApp**.
  3. Tap the green button, then press **Send** in WhatsApp.
  4. Come back to the app. The next customer is ready. The app marks each bill as sent.
- **Print all bills / PDF:** prints every bill on its own page, or saves them as one PDF to hand out with the milk.

## 8. Newspapers

- **The list:** all 30 newspapers are pre-loaded, grouped by language: 12 Telugu, 11 English, 5 Urdu and 2 Hindi. They're on the same screen as milk: **More → Milk, newspapers & prices**.
- **Set prices first:** newspapers start with no price and are marked **Set price** in orange. Type the daily price per copy, and a **Sunday price** if that paper costs more on Sundays (leave it blank if it's the same). Then tap **Save prices**.
- **Customers:** in the customer form, tap **+ Add another milk type** and pick a newspaper from the same list. A customer can take milk, newspapers or both.
- **Delivery:** newspapers load with the milk in **Load today's round**, marked 📰. Sunday prices apply automatically.
- **Bills:** milk and newspapers appear as separate sections, each with its own total, followed by the service charge and any previous due.
- **Excel and Google Sheets:** there's a new **Newspaper Delivery** sheet, and the **Products** sheet replaces Milk Types. In your Google Sheet you can delete the old Milk Types tab.
- **Service charges:** per packet and per litre charges count milk only. A per month charge applies to anyone who took milk or a newspaper that month.

## 9. Manage lists and newspaper purchases

- **Manage lists (More → Manage lists):** one screen with four tabs, **Milk**, **Newspapers**, **Routes** and **Delivery boys**. Each tab lets you add, edit and change prices, so everything is in one place.
- **Newspaper prices:** all newspapers are set to ₹2 for now. Change them on the Newspapers tab, including a Sunday price if needed.
- **Milk and newspapers are kept separate:**
  - **Customer form:** separate Milk and Newspapers sections.
  - **Delivery:** **Milk** and **Newspapers** tabs, each with its own round, ticks and totals.
  - **Invoices:** separate sections.
  - **Excel and Google Sheets:** separate sheets.
- **Daily purchases (More → Newspaper purchases → Daily purchases):**
  1. Tap **Fill from customers’ newspapers** to list today's papers with the copies your customers need.
  2. Change the copies to what you actually bought, and enter the cost per copy. The cost is remembered for the next day.
  3. Enter any unsold copies you returned.
- **Monthly totals:** shows copies bought, returned and delivered, plus copies left over, purchase cost and sales for each newspaper, with your margin. The same data goes to the **Newspaper Purchases** and **Newspaper Monthly** sheets in Excel and Google Sheets.

## 10. Latest changes

- **Name and subheading:** the app shows **Sri Raghavendra** with **Milk and newspaper delivery** underneath. The subheading also appears on every bill. You can change it in **Settings**.
- **Delivery screen:** the packet box has been removed. Each row shows the quantity, with ✓ for delivered and ✕ for skipped. To change a quantity, tap the customer's name. For milk or a newspaper on top of a regular order, use **+ Extra milk** or **+ Extra newspaper**. Both are counted as extras on the bill.
- **Purchases (More → Purchases):** milk and newspaper purchases are on one screen:
  - **Milk** and **Newspapers** tabs.
  - **Daily purchases**: **Fill from customers'…** lists what you need for the day, then you enter the quantity bought, cost each and any returns.
  - **Monthly totals**: bought, returned, delivered, left over, cost, sales and margin for each item.
  - Excel and Google Sheets get **Purchases** and **Purchases Monthly** sheets with a Category column.

## 11. Google Sheets link is set in the code

The link and secret word no longer appear in the app. To set them:

1. Open `index.html` in a text editor, or on GitHub with the ✏️ edit button.
2. Near the top of the code, find this block:

   ```
   const SYNC_URL = '';
   const SYNC_KEY = '';
   ```

3. Paste your Apps Script link (ending in `/exec`) between the first pair of quotes, and your secret word between the second.
4. Save, or commit on GitHub. Then open the app, close it and open it again.

Once the link is set, the app syncs on its own after changes. **More → Excel & backup** shows **Sync now** and **Restore from Sheets**. If you leave both values empty, Google Sheets sync is off and that section is hidden.

## 12. Delivery list fills in automatically

When you open **Delivery** (or Home), today's list of milk and newspapers appears on its own, so there's no load button any more. To remove a customer's item for one day, tap the name and choose **Delete**, or press ✕ to mark it skipped. It won't come back for that day.

## 13. Every Save also syncs

Save buttons now say **Save & sync**. Tapping one:

1. Saves on the phone straight away.
2. Sends everything to your Google Sheet.
3. Shows **Saved · synced ✓**.

If the phone is offline or Google can't be reached, you'll see **Saved on phone · sync failed – will retry**. Your data is safe on the phone, and the app tries again with your next change, when you're back online, or when you close the app. Ticks on the delivery screen sync within about 3 seconds. The top-right corner shows **✓ synced** or **● unsynced**.

## 14. New look and themes

The app has a fresh design: a gradient header, soft rounded cards, bolder tabs and a highlighted bottom menu. To change the colours, go to **More → Settings → Look & colours** and choose:

- **Fresh blue** (default)
- **Saffron**
- **Night (dark)**
- **Classic navy**

The colours change as soon as you pick one. Tap **Save settings & sync** to keep your choice.

## 15. Built for 500+ customers (version 20)

Tested with 500 customers (milk plus newspapers) and a full year of history, about 274,000 delivery entries. All of these take under 0.6 s:

- opening the app
- the Delivery screen
- ticking a delivery
- Bills and invoices

Changes in this version:

- **Phone storage:** each day is saved separately, so a tick only saves that day.
- **Google Sheets sync:** only the days that changed are sent, usually about 0.2 MB. Delivery rows now go to **monthly tabs** such as **Milk Delivery 2026-12** and **Newspaper Delivery 2026-12**. The old single **Milk Delivery** and **Newspaper Delivery** tabs stop updating, so you can delete them.
- **When it syncs:**
  - Save buttons sync straight away.
  - Ticks sync about a minute later, or when you leave the app.
- **First sync after updating:** sends your whole history in month-sized batches. This happens once.
- **Excel:** choose this month, an earlier month, or everything.
- **Delivery log:** shows the last 45 days. Search finds older entries.

**Update the Google script to version 4:**

1. Open your Google Sheet and go to **Extensions → Apps Script**.
2. Select all the code there, delete it, and paste the new **google-apps-script.gs**.
3. Line 3 already says `const KEY = 'abcd';` (your secret word). Save.
4. Go to **Deploy → Manage deployments**, click ✏️, set **Version: New version**, then click **Deploy**. The link stays the same.

## 16. New phone setup and passcode (version 21)

- **New phone or cleared app:** the first time the app opens with no data, it asks you to choose **Restore from Google Sheets** or **Start fresh**. It won't sync until you choose, so an empty phone can never wipe your Google Sheet.
- **Passcode:** restoring always asks for the passcode, which is the same as the secret word (`abcd`).
- **Start fresh:** if Google Sheets already has data, the app warns you first that starting fresh will replace it.
- **Delivery screen:** the distribution button now just says **Save**. The line underneath shows how many items aren't checked yet.
