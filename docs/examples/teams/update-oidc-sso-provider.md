```javascript
import { Client, Teams } from '@appwrite.io/console';

const client = new Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>'); // Your project ID

const teams = new Teams(client);

const result = await teams.updateOidcSsoProvider({
    teamId: '<TEAM_ID>',
    providerId: '<PROVIDER_ID>',
    name: '<NAME>',
    roles: [],
    clientId: '<CLIENT_ID>',
    clientSecret: '<CLIENT_SECRET>', // optional
    wellKnownURL: undefined, // optional
    authorizationURL: undefined, // optional
    tokenURL: undefined, // optional
    userInfoURL: undefined, // optional
    enabled: false, // optional
});

console.log(result);
```
