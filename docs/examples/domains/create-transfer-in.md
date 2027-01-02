```javascript
import { Client, Domains } from '@appwrite.io/console';

const client = new Client()
    .setEndpoint('https://<REGION>.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('<YOUR_PROJECT_ID>'); // Your project ID

const domains = new Domains(client);

const result = await domains.createTransferIn({
    domain: 'example.com',
    organizationId: '<ORGANIZATION_ID>',
    authCode: '<AUTH_CODE>',
    paymentMethodId: '<PAYMENT_METHOD_ID>',
    autoRenewal: false, // optional
    firstName: '<FIRST_NAME>', // optional
    lastName: '<LAST_NAME>', // optional
    email: 'email@example.com', // optional
    phone: '+12065550100', // optional
    billingAddressId: '<BILLING_ADDRESS_ID>', // optional
    addressLine3: '<ADDRESS_LINE3>', // optional
    companyName: '<COMPANY_NAME>', // optional
});

console.log(result);
```
