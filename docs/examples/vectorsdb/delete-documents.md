```javascript
import { Client, VectorsDB, Query } from '@appwrite.io/console';

const client = new Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>'); // Your project ID

const vectorsDB = new VectorsDB(client);

const result = await vectorsDB.deleteDocuments({
    databaseId: '<DATABASE_ID>',
    collectionId: '<COLLECTION_ID>',
    queries: [Query.equal('$id', '<DOCUMENT_ID>')], // optional
    transactionId: '<TRANSACTION_ID>', // optional
});

console.log(result);
```
