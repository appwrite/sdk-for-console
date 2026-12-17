```javascript
import {
    Client,
    Ai,
    AIVideoResolution,
    AIVideoAspectRatio,
    Permission,
    Role,
} from '@appwrite.io/console';

const client = new Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>'); // Your project ID

const ai = new Ai(client);

const result = await ai.createVideoGeneration({
    model: 'appwrite/sora-2',
    prompt: '<PROMPT>',
    bucketId: '<BUCKET_ID>',
    seconds: 1, // optional
    resolution: AIVideoResolution.P480, // optional
    aspectRatio: AIVideoAspectRatio.Landscape, // optional
    fileId: '<FILE_ID>', // optional
    permissions: [Permission.read(Role.any())], // optional
    safetyIdentifier: '<SAFETY_IDENTIFIER>', // optional
});

console.log(result);
```
