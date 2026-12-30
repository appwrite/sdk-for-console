```javascript
import { Client, Notifications } from '@appwrite.io/console';

const client = new Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>'); // Your project ID

const notifications = new Notifications(client);

const result = await notifications.updateMany({
    read: false,
    queries: [], // optional
});

console.log(result);
```
