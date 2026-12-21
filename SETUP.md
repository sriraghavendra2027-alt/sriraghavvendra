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

## 17. Customer wants to stop milk for some days (version 24)

1. Open **Customers** and tap the customer.
2. Under **Stop delivery for some days**, tap **⏸ Stop for some days**.
3. Choose **From** and **To** (the last day without delivery), and choose **Milk and newspapers**, **Milk only** or **Newspapers only**. You can add a reason such as "out of town".
4. Tap **Save & sync**.

What happens:

- **During the stop:** those days don't appear on the delivery list and aren't billed. Anything already on today's list that wasn't delivered is marked skipped.
- **Afterwards:** delivery restarts by itself the day after the last day.
- **Confirm** sends the customer a WhatsApp message with the dates and the restart day.
- **Restart** ends a stop early, and **Cancel** removes one that hasn't started yet.
- **Where it shows:**
  - The Customers list shows **Stopped till dd/mm**.
  - The Delivery screen lists **⏸ Stopped today: …**.
  - The Customers sheet has a **Stopped Days** column.

## 18. Route list for delivery boys (version 25)

On the Delivery screen, tap **Send route list**. Each delivery boy's WhatsApp message now has:

1. **Take with you:** packets for each milk type and copies for each newspaper, then the total packets, litres and newspapers.
2. **🔴 No milk today:** how many houses to skip.
3. **Deliver to:** every stop in route order. Houses not taking milk that day are marked **🔴 NO MILK** with the name struck through, and the reason: "stopped till 18/12, out of town" for a stop set on the customer page, or "not today" when you pressed ✕. They aren't counted in the totals.

If a customer stops only milk but still takes a newspaper, their line shows the newspaper plus **🔴 no milk**. Tap **Preview message** to check it before sending.

## 19. Sending PDFs on WhatsApp (version 26)

Route lists and bills can now be sent as **PDF tables**.

**Delivery boys:**
1. On the Delivery screen, tap **Send route list**.
2. Tap **📄 PDF** next to the delivery boy.
3. Choose **WhatsApp**, then the delivery boy, and send.

The PDF lists what to take at the top. Below it, every house appears in route order, with no-milk houses as red rows.

**Customers:**
1. Open a bill and tap **📄 Send PDF**.
2. Choose **WhatsApp**, then the customer, and send.

The bill PDF shows each milk and newspaper line with quantity, extra, litres and amount, then the service charge, previous due, total due, and the payment details box.

**All bills:** **Bills → Send all bills on WhatsApp** now sends a PDF for each customer in turn.

**Text messages:** **Text** / **WhatsApp text** buttons still send the old text message.

WhatsApp only accepts files through Android's Share menu, so you pick the contact yourself. On a computer, the PDF is downloaded instead.

**Upload these two new files to GitHub** along with index.html and sw.js:

- `jspdf.umd.min.js`
- `jspdf.plugin.autotable.min.js`

## 20. Printing route lists (version 31)

On the Delivery screen, tap **Send route list**. Then:

- **🖨 Print** next to a delivery boy prints his list.
- **🖨 Print all delivery boys** prints every boy's list, one per page.

The printed sheet has the same tables as the PDF:

- **What to take** at the top, with totals.
- **Every house in route order**, with no-milk houses in red.
- **An empty Done box** for each house, so the boy can tick it off on paper.

Android's print screen lets you pick a printer, or **Save as PDF**.

## 21. Customer takes fewer packets on a day (version 32)

On the **Delivery** screen, tap the **packet number** (e.g. "2 pkt") on the customer's line. Each brand has its own line. In the window that opens:

- Use **−** / **+**, or tap **0, 1, 2, 3, 4**. It shows the usual amount and whether this is fewer or extra.
- **0** means they're not taking that brand today. It turns into a red ✕ and isn't billed.
- Tap **Save**.

Example: a customer usually takes Heritage ×2 and Amul ×2 but takes only 2 packets today. Set Heritage to **2** and Amul to **0**, or 1 each.

Fewer than usual shows in orange as **"1 of 2"**. The route list, PDF and printout show "(usual 2)". Bills charge only what was actually given.

## 22. Test data (version 33)

**Load test data:** go to **More → Settings → Test data** and tap **Load test data**. It adds:

- 20 sample customers across your three routes
- 3 delivery boys, each marked "(test)"
- a mix of Heritage, Amul, Jersey and Vijaya milk and Telugu and English newspapers, with different service charges
- the last 30 days of deliveries, including a few skipped, reduced and extra days
- one customer stopped from today for 3 days
- payments for last month
- a week of milk and newspaper purchases and distribution

**Remove test data:** on the same card, tap **Remove test data** (passcode **abcd**). It deletes only the test records. Your real customers stay.

**Google Sheet:** test data syncs to your Google Sheet while it's loaded, and disappears from it after you remove it and the app syncs.

## 22. Clearer notes in route lists (version 34)

When a customer takes some items but not others, the note now names exactly what they're not taking, e.g. **"no Amul Gold Full Cream (not today)"**. It only says **"no milk"** or **"NO MILK"** when they get no milk at all. This applies to the WhatsApp text, the PDF and the printed sheet.

## 23. WhatsApp message box on bills (version 35)

Open any bill. Under the buttons there's now a **WhatsApp message** box showing the full bill text.

- **Read or change** the text before sending.
- **Send it:** tap **WhatsApp**, **SMS** or **Copy**.
- **Reset:** puts the original text back.

## 24. Bill message as a table (version 36)

The WhatsApp bill now shows a table with the columns **Item | Qty | Ext | Rs**, split into Milk and Newspapers, with totals, service charge, previous due and **TOTAL DUE**. WhatsApp keeps the columns lined up. SMS sends the same table without the WhatsApp formatting marks.

## 25. Sending bills on WhatsApp (version 39)

PDF links are no longer used, so the bills don't need Google Drive.

**One bill:** open it and tap **Send on WhatsApp**. WhatsApp opens that customer's chat with the bill table typed in, and you press Send.

**All bills:** go to **Bills → Send all bills** and tap **Send bill to (name)**. Press Send in WhatsApp, come back, and the next customer is ready.

**Share PDF file** still sends the PDF itself. You'll have to choose the contact in WhatsApp for this one.

## 26. Customers from your phone contacts (version 42)

**One-time step:**
1. Tap **+ New customer**.
2. Under **Customer name**, tap **📇 Add contacts to search**.
3. Your contact list opens. Tick all your customers (you can select many) and tap **Done**.

The app saves only those names and mobile numbers, and only on this phone. They aren't sent to Google Sheets.

**Every time after that:** start typing a name (or part of a number) in **Customer name**. Matching contacts appear underneath. Tap one to fill in the name and mobile number.
- **Number format:** numbers are tidied to 10 digits, and landlines are left out.
- **Existing customers:** people who are already customers don't appear.
- **New contacts later:** tap **📇 Add more contacts to search** at any time. Contacts already saved aren't added twice.
- **What you need:** Google Chrome on Android. Without it, type the details as before.

## 27. Special prices for bulk customers (version 44)

1. Open the customer and tap **Edit details**.
2. Under each milk type or newspaper there's a **Special price ₹** box, with the normal price shown beside it.
3. Type this customer's price per packet or copy, for example **30**. Leave the box empty to use the normal price.
4. Tap **Save & sync**. The app asks:
   - **OK:** use the new price for the whole of this month, from the 1st.
   - **Cancel:** use it only from today.

From then on, every day's delivery, extra packets and bills for that customer use their special price. If you later change the normal price of a milk type, customers with a special price keep theirs. The customer card and the Excel export show it, for example "Amul Gold Full Cream × 20 @ ₹30".

## 28. Add all your contacts at once (version 46)

Android's contact list has no "select all", so the app can also read a contacts file.

**1. Save your contacts as a file.** In the phone's **Contacts** app:
- **Samsung:** ☰ menu → **Manage contacts** → **Import or export contacts** → **Export** → choose **Internal storage**.
- **Google Contacts (most other phones):** **Fix & manage** → **Export to file** → choose the account → **Export**. Save it in **Downloads**.
- **iPhone:** go to icloud.com/contacts on a computer, select all, choose ⚙️ → **Export vCard**, and send the file to your phone.

**2. Import it.** In the app, tap **+ New customer** → **📂 Import all from contacts file**, and choose the **.vcf** file.

Every name and mobile number is added at once, and nobody is added twice. Then type in **Customer name** to see suggestions. **📇 Pick more contacts** still works for adding a few by hand.

## 29. Where the contacts buttons are now (version 47)

Go to **More → Excel & backup → Phone contacts**. The card has **📇 Pick contacts**, **📂 Import all from contacts file (.vcf)**, the number of contacts saved, and **Clear**.

The New customer form no longer shows these buttons. When you type a name there, matching contacts still appear underneath.
