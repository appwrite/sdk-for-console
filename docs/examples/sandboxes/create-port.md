```javascript
import { Client, Sandboxes } from '@appwrite.io/console';

const client = new Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>'); // Your project ID

const sandboxes = new Sandboxes(client);

const result = await sandboxes.createPort({
    sandboxId: '<SANDBOX_ID>',
    port: 1,
});

console.log(result);
```
