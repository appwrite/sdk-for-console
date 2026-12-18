```javascript
import { Client, Domains } from '@appwrite.io/console';

const client = new Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>'); // Your project ID

const domains = new Domains(client);

const result = await domains.updateRecordSRV({
    domainId: '<DOMAIN_ID>',
    recordId: '<RECORD_ID>',
    name: '',
    value: '<VALUE>',
    ttl: 1, // optional
    priority: 0, // optional
    weight: 0, // optional
    port: 0, // optional
    comment: '<COMMENT>', // optional
});

console.log(result);
```
