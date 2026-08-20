# Alliance Field Forms — Real-Time Google Sheets Apps Script Sync

- **Target Spreadsheet**: [https://docs.google.com/spreadsheets/d/1SRf2kRKmQoQbE0MiTdV-p1JMevxCg15of5_2_3mdas4/edit](https://docs.google.com/spreadsheets/d/1SRf2kRKmQoQbE0MiTdV-p1JMevxCg15of5_2_3mdas4/edit)
- **Spreadsheet ID**: `1SRf2kRKmQoQbE0MiTdV-p1JMevxCg15of5_2_3mdas4`
- **Apps Script Project ID**: `1nNQoeaZYeDZuH_1eqhocZfp92_LXTYlG4DWrLH9aW48iSBeTZ0R0W4b1`

---

## 1. Webhook Features

- **`doGet(e)`**: Reachability and health probe returning `{ ok: true, version: "1.0.0", spreadsheetId: "..." }`.
- **`doPost(e)`**: Upsert webhook with concurrency lock (`LockService.getScriptLock()` with 30s timeout).
  - Verifies `X-Webhook-Secret` against `PropertiesService.getScriptProperties().getProperty('WEBHOOK_SECRET')`.
  - In-place row updates for revisions (`Revision >= 2`) via `Submission_Index`.
  - Appends new row for initial submissions (`Revision 1`).
  - Updates normalized rows in `ARTC_Answers_Long`.
  - Logs each synchronization event in `Sync_Audit`.

---

## 2. Deployment via Clasp

To deploy to Google Apps Script:

```bash
# 1. Login with your Google account (interactive OAuth browser)
bunx @google/clasp login

# 2. Push code to the Apps Script project
cd apps/sheets-sync-appscript
bunx @google/clasp push -f

# 3. Deploy new Web App version
bunx @google/clasp deploy --description "Alliance Field Forms Real-Time Sync v1.0.0"
```

---

## 3. Webhook Secret Configuration & Rotation

The shared secret is stored in **Script Properties** (never in source code):

### Method A: Via Apps Script Editor UI
1. Open the Apps Script project at [script.google.com](https://script.google.com/home/projects/1nNQoeaZYeDZuH_1eqhocZfp92_LXTYlG4DWrLH9aW48iSBeTZ0R0W4b1/edit).
2. Go to **Project Settings** (gear icon) → **Script Properties**.
3. Add property:
   - **Property**: `WEBHOOK_SECRET`
   - **Value**: `<your-secure-secret-token>`
4. Click **Save script properties**.

### Method B: Via Function Execution
In the Apps Script Editor, select the `setWebhookSecret` function, input your secret token, and click **Run**.

---

## 4. Environment Variables for Backend Worker

In `apps/worker/.env` (or Azure Key Vault):

```env
APPS_SCRIPT_WEBAPP_URL=https://script.google.com/macros/s/<DEPLOYMENT_ID>/exec
APPS_SCRIPT_WEBHOOK_SECRET=<your-secure-secret-token>
```
