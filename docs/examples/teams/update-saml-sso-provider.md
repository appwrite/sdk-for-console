```javascript
import { Client, Teams } from '@appwrite.io/console';

const client = new Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>'); // Your project ID

const teams = new Teams(client);

const result = await teams.updateSamlSsoProvider({
    teamId: '<TEAM_ID>',
    providerId: '<PROVIDER_ID>',
    name: '<NAME>',
    roles: [],
    metadataURL: undefined, // optional
    entityId: '<ENTITY_ID>', // optional
    ssoURL: undefined, // optional
    certificate: '<CERTIFICATE>', // optional
    enabled: false, // optional
});

console.log(result);
```
