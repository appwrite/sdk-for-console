```javascript
import { Client, Project, ProjectKeyScopes } from '@appwrite.io/console';

const client = new Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>'); // Your project ID

const project = new Project(client);

const result = await project.createKey({
    keyId: '<KEY_ID>',
    name: '<NAME>',
    scopes: [ProjectKeyScopes.UsersRead],
    expire: '2020-10-15T06:38:00.000+00:00', // optional
    description: '<DESCRIPTION>', // optional
    guardrailIds: [], // optional
});

console.log(result);
```
