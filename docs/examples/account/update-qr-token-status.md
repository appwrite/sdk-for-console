```javascript
import { Client, Account, QRTokenStatus } from '@appwrite.io/console';

const client = new Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>'); // Your project ID

const account = new Account(client);

const result = await account.updateQRTokenStatus({
    tokenId: '<TOKEN_ID>',
    status: QRTokenStatus.Approved,
});

console.log(result);
```
