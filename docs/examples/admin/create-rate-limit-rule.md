```javascript
import { Client, Admin } from '@appwrite.io/console';

const client = new Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>'); // Your project ID

const admin = new Admin(client);

const result = await admin.createRateLimitRule({
    ruleId: '<RULE_ID>',
    resourceType: 'api',
    name: '<NAME>',
    limit: 1,
    interval: 1,
    resourceId: '<RESOURCE_ID>', // optional
    description: '<DESCRIPTION>', // optional
    key: 'ip', // optional
    strategy: 'fixedWindow', // optional
    maxBucketSize: 1, // optional
    priority: -100000, // optional
    enabled: false, // optional
    conditions: [], // optional
    schedule: {}, // optional
});

console.log(result);
```
