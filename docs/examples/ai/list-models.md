```javascript
import { Client, Ai } from '@appwrite.io/console';

const client = new Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>'); // Your project ID

const ai = new Ai(client);

const result = await ai.listModels({
    providerId: '<PROVIDER_ID>',
    queries: [], // optional
    total: false, // optional
});

console.log(result);
```
