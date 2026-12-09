```javascript
import { Client, Messaging, MessagePriority } from '@appwrite.io/console';

const client = new Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>'); // Your project ID

const messaging = new Messaging(client);

const result = await messaging.createPush({
    messageId: '<MESSAGE_ID>',
    title: '<TITLE>', // optional
    body: '<BODY>', // optional
    topics: [], // optional
    users: [], // optional
    targets: [], // optional
    data: {}, // optional
    action: '<ACTION>', // optional
    image: '<ID1:ID2>', // optional
    icon: '<ICON>', // optional
    sound: '<SOUND>', // optional
    color: '<COLOR>', // optional
    tag: '<TAG>', // optional
    badge: 1, // optional
    draft: false, // optional
    scheduledAt: '2020-10-15T06:38:00.000+00:00', // optional
    contentAvailable: false, // optional
    critical: false, // optional
    priority: MessagePriority.Normal, // optional
    channelId: '<CHANNEL_ID>', // optional
    mutableContent: false, // optional
});

console.log(result);
```
