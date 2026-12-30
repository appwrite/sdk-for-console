```javascript
import {
    Client,
    Migrations,
    PlausibleMigrationResource,
} from '@appwrite.io/console';

const client = new Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>'); // Your project ID

const migrations = new Migrations(client);

const result = await migrations.createPlausibleMigration({
    apiKey: '<API_KEY>',
    siteId: '<SITE_ID>',
    propertyId: '<PROPERTY_ID>',
    startDate: '2020-10-15T06:38:00.000+00:00',
    endDate: '2020-10-15T06:38:00.000+00:00',
    resources: [PlausibleMigrationResource.AnalyticsVisitors], // optional
    endpoint: 'https://example.com', // optional
});

console.log(result);
```
