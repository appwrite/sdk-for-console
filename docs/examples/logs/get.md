```javascript
import { Client, Logs } from '@appwrite.io/console';

const client = new Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>'); // Your project ID

const logs = new Logs(client);

const result = await logs.get({
    logId: '<LOG_ID>',
    resourceType: 'functions',
    resourceId: '<RESOURCE_ID>',
});

console.log(result);
```
