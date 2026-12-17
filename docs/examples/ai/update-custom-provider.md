```javascript
import { Client, Ai, AIRegion } from '@appwrite.io/console';

const client = new Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>'); // Your project ID

const ai = new Ai(client);

const result = await ai.updateCustomProvider({
    providerId: '<PROVIDER_ID>',
    name: '<NAME>', // optional
    endpoint: undefined, // optional
    apiKey: '<API_KEY>', // optional
    enabled: false, // optional
    models: [], // optional
    retention: false, // optional
    training: false, // optional
    region: AIRegion.Eu, // optional
});

console.log(result);
```
