```javascript
import { Client, Analytics, AnalyticsGoalType } from '@appwrite.io/console';

const client = new Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>'); // Your project ID

const analytics = new Analytics(client);

const result = await analytics.updateGoal({
    propertyId: '<PROPERTY_ID>',
    goalId: '<GOAL_ID>',
    name: '<NAME>', // optional
    type: AnalyticsGoalType.Event, // optional
    eventName: '<EVENT_NAME>', // optional
    pagePath: '<PAGE_PATH>', // optional
    queries: [], // optional
});

console.log(result);
```
