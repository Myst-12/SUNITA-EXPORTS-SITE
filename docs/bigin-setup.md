# Website enquiries to Bigin

Each quote or sample request is emailed as before and also saved in Bigin: company, contact and an
EXPORT SALES record at "New Lead". Until the four variables below are set, nothing is sent to Bigin.

1. Open https://api-console.zoho.in (use .com if your Bigin address ends in zoho.com), signed in as the Bigin admin.
2. Add Client > Self Client.
3. Generate Code with scope `ZohoBigin.modules.ALL,ZohoSearch.securesearch.READ`.
4. Exchange the code for a refresh token (POST https://accounts.zoho.in/oauth/v2/token with
   grant_type=authorization_code, client_id, client_secret, code).
5. In Vercel > Project > Settings > Environment Variables (Production), add ZOHO_CLIENT_ID,
   ZOHO_CLIENT_SECRET, ZOHO_REFRESH_TOKEN, ZOHO_DC (`in` or `com`), then redeploy.

Never put these values in the repository or in chat.

To switch it off, delete ZOHO_REFRESH_TOKEN and redeploy.
