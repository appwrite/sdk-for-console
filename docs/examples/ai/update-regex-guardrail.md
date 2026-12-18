```javascript
import {
    Client,
    Ai,
    AIGuardrailAction,
    AIGuardrailTarget,
} from '@appwrite.io/console';

const client = new Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>'); // Your project ID

const ai = new Ai(client);

const result = await ai.updateRegexGuardrail({
    guardrailId: '<GUARDRAIL_ID>',
    name: '<NAME>', // optional
    regexPatterns: ['ORD-[0-9]{8}'], // optional
    action: AIGuardrailAction.Flag, // optional
    targets: [AIGuardrailTarget.Input], // optional
});

console.log(result);
```
