```javascript
import {
    Client,
    Ai,
    AIGuardrailPersonalDataType,
    AIGuardrailAction,
    AIGuardrailTarget,
} from '@appwrite.io/console';

const client = new Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>'); // Your project ID

const ai = new Ai(client);

const result = await ai.createPersonalDataGuardrail({
    guardrailId: '<GUARDRAIL_ID>',
    name: '<NAME>',
    personalDataTypes: [AIGuardrailPersonalDataType.Email],
    action: AIGuardrailAction.Flag,
    targets: [AIGuardrailTarget.Input], // optional
});

console.log(result);
```
