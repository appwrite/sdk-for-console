```javascript
import { Client, Sandboxes, SandboxImage } from '@appwrite.io/console';

const client = new Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>'); // Your project ID

const sandboxes = new Sandboxes(client);

const result = await sandboxes.create({
    sandboxId: '<SANDBOX_ID>',
    image: SandboxImage.Node22,
    specification: 's-0.5vcpu-512mb', // optional
    timeout: 0, // optional
    idleTimeout: 60, // optional
    variables: {}, // optional
});

console.log(result);
```
