```javascript
import {
    Client,
    Ai,
    AITextFormat,
    AITextToolChoice,
    AITextVerbosity,
    AIReasoningEffort,
} from '@appwrite.io/console';

const client = new Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>'); // Your project ID

const ai = new Ai(client);

const result = await ai.createTextGeneration({
    model: 'appwrite/gpt-5.2',
    messages: [
        {
            role: 'user',
            content: 'Hello!',
        },
    ],
    format: AITextFormat.Json, // optional
    schema: {
        type: 'object',
        properties: {
            city: {
                type: 'string',
            },
        },
        required: ['city'],
    }, // optional
    tools: [
        {
            name: 'getWeather',
            description: 'Current weather in a city.',
            parameters: {
                type: 'object',
                properties: {
                    city: {
                        type: 'string',
                    },
                },
                required: ['city'],
            },
        },
    ], // optional
    toolChoice: AITextToolChoice.Auto, // optional
    toolName: '<TOOL_NAME>', // optional
    maxOutputTokens: 1, // optional
    temperature: 0, // optional
    topP: 0, // optional
    topK: 1, // optional
    minP: 0, // optional
    topA: 0, // optional
    frequencyPenalty: -2, // optional
    presencePenalty: -2, // optional
    repetitionPenalty: 0, // optional
    seed: 0, // optional
    stop: [], // optional
    verbosity: AITextVerbosity.Low, // optional
    reasoningEffort: AIReasoningEffort.None, // optional
    maxReasoningTokens: 1, // optional
    parallelToolCalls: false, // optional
    logprobs: false, // optional
    topLogprobs: 0, // optional
    maxRepairs: 0, // optional
    safetyIdentifier: '<SAFETY_IDENTIFIER>', // optional
    async: false, // optional
});

console.log(result);
```
