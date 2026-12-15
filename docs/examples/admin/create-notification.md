```javascript
import { Client, Admin, NotificationType } from '@appwrite.io/console';

const client = new Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>'); // Your project ID

const admin = new Admin(client);

const result = await admin.createNotification({
    userId: '<USER_ID>',
    title: '<TITLE>',
    body: '<BODY>',
    reason: '',
    type: NotificationType.Info, // optional
});

console.log(result);
```
