```javascript
import {
    Client,
    Functions,
    Runtime,
    ProjectKeyScopes,
} from '@appwrite.io/console';

const client = new Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>'); // Your project ID

const functions = new Functions(client);

const result = await functions.update({
    functionId: '<FUNCTION_ID>',
    name: '<NAME>',
    runtime: Runtime.Node145, // optional
    execute: ['any'], // optional
    events: [], // optional
    schedule: '0 0 * * *', // optional
    timeout: 1, // optional
    enabled: false, // optional
    logging: false, // optional
    entrypoint: '<ENTRYPOINT>', // optional
    commands: '<COMMANDS>', // optional
    scopes: [ProjectKeyScopes.ProjectRead], // optional
    installationId: '<INSTALLATION_ID>', // optional
    providerRepositoryId: '<PROVIDER_REPOSITORY_ID>', // optional
    providerBranch: '<PROVIDER_BRANCH>', // optional
    providerSilentMode: false, // optional
    providerRootDirectory: '<PROVIDER_ROOT_DIRECTORY>', // optional
    providerBranches: [], // optional
    providerPaths: [], // optional
    buildSpecification: 's-1vcpu-512mb', // optional
    runtimeSpecification: 's-1vcpu-512mb', // optional
    deploymentRetention: 0, // optional
    interval: 0, // optional
    description: '<DESCRIPTION>', // optional
    providerComments: false, // optional
    providerDeployments: false, // optional
    providerStatuses: false, // optional
    framework: undefined, // optional
    emailEnabled: false, // optional
    guardrailIds: [], // optional
});

console.log(result);
```
