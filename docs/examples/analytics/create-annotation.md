```javascript
import { Client, Analytics } from '@appwrite.io/console';

const client = new Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>'); // Your project ID

const analytics = new Analytics(client);

const result = await analytics.createAnnotation({
    propertyId: '<PROPERTY_ID>',
    annotationId: '<ANNOTATION_ID>',
    date: '2020-10-15T06:38:00.000+00:00',
    content: '<CONTENT>',
});

console.log(result);
```
