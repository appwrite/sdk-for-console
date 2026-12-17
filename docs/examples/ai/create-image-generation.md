```javascript
import {
    Client,
    Ai,
    AIImageQuality,
    Permission,
    Role,
} from '@appwrite.io/console';

const client = new Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>'); // Your project ID

const ai = new Ai(client);

const result = await ai.createImageGeneration({
    model: 'appwrite/gpt-image-2',
    prompt: '<PROMPT>',
    bucketId: '<BUCKET_ID>',
    size: '<SIZE>', // optional
    quality: AIImageQuality.Low, // optional
    fileId: '<FILE_ID>', // optional
    permissions: [Permission.read(Role.any())], // optional
    safetyIdentifier: '<SAFETY_IDENTIFIER>', // optional
    async: false, // optional
});

console.log(result);
```
