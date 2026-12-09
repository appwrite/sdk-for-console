```javascript
import { Client, Teams } from '@appwrite.io/console';

const client = new Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>'); // Your project ID

const teams = new Teams(client);

const result = await teams.createOidcSsoProvider({
    teamId: '<TEAM_ID>',
    name: '<NAME>',
    roles: [],
    clientId: '<CLIENT_ID>',
    clientSecret: '<CLIENT_SECRET>',
    wellKnownURL: undefined, // optional
    authorizationURL: undefined, // optional
    tokenURL: undefined, // optional
    userInfoURL: undefined, // optional
    enabled: false, // optional
});

console.log(result);
```
