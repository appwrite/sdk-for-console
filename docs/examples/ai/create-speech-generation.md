```javascript
import {
    Client,
    Ai,
    AISpeechFormat,
    Permission,
    Role,
} from '@appwrite.io/console';

const client = new Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>'); // Your project ID

const ai = new Ai(client);

const result = await ai.createSpeechGeneration({
    model: 'appwrite/gpt-4o-mini-tts',
    text: '<TEXT>',
    voice: 'coral',
    bucketId: '<BUCKET_ID>',
    format: AISpeechFormat.Mp3, // optional
    instructions: '<INSTRUCTIONS>', // optional
    speed: 0.25, // optional
    fileId: '<FILE_ID>', // optional
    permissions: [Permission.read(Role.any())], // optional
    safetyIdentifier: '<SAFETY_IDENTIFIER>', // optional
    async: false, // optional
});

console.log(result);
```
