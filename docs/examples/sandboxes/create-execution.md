```javascript
import { Client, Sandboxes } from '@appwrite.io/console';

const client = new Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>'); // Your project ID

const sandboxes = new Sandboxes(client);

const result = await sandboxes.createExecution({
    sandboxId: '<SANDBOX_ID>',
    command: '<COMMAND>',
    timeout: 1, // optional
});

console.log(result);
```
