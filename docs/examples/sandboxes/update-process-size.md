```javascript
import { Client, Sandboxes } from '@appwrite.io/console';

const client = new Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>'); // Your project ID

const sandboxes = new Sandboxes(client);

const result = await sandboxes.updateProcessSize({
    sandboxId: '<SANDBOX_ID>',
    processId: '<PROCESS_ID>',
    cols: 1,
    rows: 1,
});

console.log(result);
```
