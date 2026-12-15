```javascript
import { Client, Admin } from '@appwrite.io/console';

const client = new Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>'); // Your project ID

const admin = new Admin(client);

const result = await admin.updateRedirectRule({
    ruleId: '<RULE_ID>',
    resourceType: 'api', // optional
    resourceId: '<RESOURCE_ID>', // optional
    name: '<NAME>', // optional
    description: '<DESCRIPTION>', // optional
    location: '<LOCATION>', // optional
    statusCode: 300, // optional
    priority: -100000, // optional
    enabled: false, // optional
    conditions: [], // optional
    schedule: {}, // optional
});

console.log(result);
```
