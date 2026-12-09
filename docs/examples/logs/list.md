```javascript
import { Client, Logs } from '@appwrite.io/console';

const client = new Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>'); // Your project ID

const logs = new Logs(client);

const result = await logs.list({
    resourceType: 'functions', // optional
    resourceId: '<RESOURCE_ID>', // optional
    queries: [], // optional
    total: false, // optional
});

console.log(result);
```
