```javascript
import { Client, Account } from '@appwrite.io/console';

const client = new Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>'); // Your project ID

const account = new Account(client);

const result = await account.updatePaymentMethodBillingAddress({
    paymentMethodId: '<PAYMENT_METHOD_ID>',
    country: '<COUNTRY>',
    city: '<CITY>',
    streetAddress: '<STREET_ADDRESS>',
    addressLine2: '<ADDRESS_LINE2>', // optional
    state: '<STATE>', // optional
    postalCode: '<POSTAL_CODE>', // optional
});

console.log(result);
```
