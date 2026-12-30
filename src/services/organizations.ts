import {
    AppwriteException,
    Client,
    type Payload,
    applyDefaults,
    encodePath,
} from '../client';
import type { Models } from '../models';

import { Platform } from '../enums/platform';
import { AddonKey } from '../enums/addon-key';
export class Organizations {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Get a list of all the teams in which the current user is a member. You can use the parameters to filter your results.
     *
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: name, total, billingPlan, paymentMethodId, backupPaymentMethodId, platform
     * @param {string} params.search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.OrganizationList<Preferences>>}
     */
    list<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params?: {
        queries?: string[];
        search?: string;
        total?: boolean;
    }): Promise<Models.OrganizationList<Preferences>>;
    /**
     * Get a list of all the teams in which the current user is a member. You can use the parameters to filter your results.
     *
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: name, total, billingPlan, paymentMethodId, backupPaymentMethodId, platform
     * @param {string} search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.OrganizationList<Preferences>>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    list<Preferences extends Models.Preferences = Models.DefaultPreferences>(
        queries?: string[],
        search?: string,
        total?: boolean,
    ): Promise<Models.OrganizationList<Preferences>>;
    list<Preferences extends Models.Preferences = Models.DefaultPreferences>(
        paramsOrFirst?:
            { queries?: string[]; search?: string; total?: boolean } | string[],
        ...rest: [string?, boolean?]
    ): Promise<Models.OrganizationList<Preferences>> {
        let params: { queries?: string[]; search?: string; total?: boolean };

        if (
            (typeof paramsOrFirst === 'undefined' && rest.length === 0) ||
            (paramsOrFirst &&
                typeof paramsOrFirst === 'object' &&
                !Array.isArray(paramsOrFirst))
        ) {
            params = (paramsOrFirst || {}) as {
                queries?: string[];
                search?: string;
                total?: boolean;
            };
        } else {
            params = {
                queries: paramsOrFirst as string[],
                search: rest[0] as string,
                total: rest[1] as boolean,
            };
        }

        const queries = params.queries;
        const search = params.search;
        const total = params.total;

        const apiPath = '/organizations';
        const apiPayload: Payload = {};
        if (typeof queries !== 'undefined') {
            apiPayload['queries'] = queries;
        }
        if (typeof search !== 'undefined') {
            apiPayload['search'] = search;
        }
        if (typeof total !== 'undefined') {
            apiPayload['total'] = total;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'organizationList',
            models: {
                organizationList: {
                    defaults: {
                        total: 0,
                        teams: [],
                    },
                    properties: {
                        teams: {
                            items: 'organization',
                        },
                    },
                },
                organization: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        total: 0,
                        budgetAlerts: [75],
                        budgetNotify: ['owner', 'billing'],
                        budgetCritical: [],
                        reviewCreditsOverage: true,
                        billingPlan: 'tier-0',
                        billingPlanId: 'tier-0',
                        billingCurrency: 'USD',
                        billingEmail: '',
                        status: 'draft',
                        markedForDeletion: false,
                        ssoRequired: false,
                        ssoDuration: 86400,
                        platform: 'appwrite',
                        projects: [],
                        domainClaim: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a new organization.
     *
     *
     * @param {string} params.organizationId - Organization ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Organization name. Max length: 128 chars.
     * @param {string} params.billingPlan - Organization billing plan chosen
     * @param {string | null} params.paymentMethodId - Payment method ID. Required when the plan requires one, including plans with a trial.
     * @param {string | null} params.billingAddressId - Unique ID of billing address. Deprecated: the payment method's own billing address is used when it has one.
     * @param {string[]} params.invites - Additional member invites
     * @param {string | null} params.couponId - Coupon id
     * @param {string | null} params.taxId - Tax Id associated to billing.
     * @param {number | null} params.budget - Budget limit for additional usage set for the organization
     * @param {Platform} params.platform - Platform type
     * @param {string | null} params.currency - ISO 4217 currency to bill a paid plan in, one the plan is priced in. Defaults to USD. Applies until the organization's first paid invoice.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Organization<Preferences> | Models.PaymentAuthentication>}
     */
    create<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params: {
        organizationId: string;
        name: string;
        billingPlan: string;
        paymentMethodId?: string | null;
        billingAddressId?: string | null;
        invites?: string[];
        couponId?: string | null;
        taxId?: string | null;
        budget?: number | null;
        platform?: Platform;
        currency?: string | null;
    }): Promise<
        Models.Organization<Preferences> | Models.PaymentAuthentication
    >;
    /**
     * Create a new organization.
     *
     *
     * @param {string} organizationId - Organization ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Organization name. Max length: 128 chars.
     * @param {string} billingPlan - Organization billing plan chosen
     * @param {string | null} paymentMethodId - Payment method ID. Required when the plan requires one, including plans with a trial.
     * @param {string | null} billingAddressId - Unique ID of billing address. Deprecated: the payment method's own billing address is used when it has one.
     * @param {string[]} invites - Additional member invites
     * @param {string | null} couponId - Coupon id
     * @param {string | null} taxId - Tax Id associated to billing.
     * @param {number | null} budget - Budget limit for additional usage set for the organization
     * @param {Platform} platform - Platform type
     * @param {string | null} currency - ISO 4217 currency to bill a paid plan in, one the plan is priced in. Defaults to USD. Applies until the organization's first paid invoice.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Organization<Preferences> | Models.PaymentAuthentication>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    create<Preferences extends Models.Preferences = Models.DefaultPreferences>(
        organizationId: string,
        name: string,
        billingPlan: string,
        paymentMethodId?: string | null,
        billingAddressId?: string | null,
        invites?: string[],
        couponId?: string | null,
        taxId?: string | null,
        budget?: number | null,
        platform?: Platform,
        currency?: string | null,
    ): Promise<Models.Organization<Preferences> | Models.PaymentAuthentication>;
    create<Preferences extends Models.Preferences = Models.DefaultPreferences>(
        paramsOrFirst:
            | {
                  organizationId: string;
                  name: string;
                  billingPlan: string;
                  paymentMethodId?: string | null;
                  billingAddressId?: string | null;
                  invites?: string[];
                  couponId?: string | null;
                  taxId?: string | null;
                  budget?: number | null;
                  platform?: Platform;
                  currency?: string | null;
              }
            | string,
        ...rest: [
            string?,
            string?,
            (string | null)?,
            (string | null)?,
            string[]?,
            (string | null)?,
            (string | null)?,
            (number | null)?,
            Platform?,
            (string | null)?,
        ]
    ): Promise<
        Models.Organization<Preferences> | Models.PaymentAuthentication
    > {
        let params: {
            organizationId: string;
            name: string;
            billingPlan: string;
            paymentMethodId?: string | null;
            billingAddressId?: string | null;
            invites?: string[];
            couponId?: string | null;
            taxId?: string | null;
            budget?: number | null;
            platform?: Platform;
            currency?: string | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                name: string;
                billingPlan: string;
                paymentMethodId?: string | null;
                billingAddressId?: string | null;
                invites?: string[];
                couponId?: string | null;
                taxId?: string | null;
                budget?: number | null;
                platform?: Platform;
                currency?: string | null;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                name: rest[0] as string,
                billingPlan: rest[1] as string,
                paymentMethodId: rest[2] as string | null,
                billingAddressId: rest[3] as string | null,
                invites: rest[4] as string[],
                couponId: rest[5] as string | null,
                taxId: rest[6] as string | null,
                budget: rest[7] as number | null,
                platform: rest[8] as Platform,
                currency: rest[9] as string | null,
            };
        }

        const organizationId = params.organizationId;
        const name = params.name;
        const billingPlan = params.billingPlan;
        const paymentMethodId = params.paymentMethodId;
        const billingAddressId = params.billingAddressId;
        const invites = params.invites;
        const couponId = params.couponId;
        const taxId = params.taxId;
        const budget = params.budget;
        const platform = params.platform;
        const currency = params.currency;

        if (typeof organizationId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        if (typeof billingPlan === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "billingPlan"',
            );
        }
        const apiPath = '/organizations';
        const apiPayload: Payload = {};
        if (typeof organizationId !== 'undefined') {
            apiPayload['organizationId'] = organizationId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof billingPlan !== 'undefined') {
            apiPayload['billingPlan'] = billingPlan;
        }
        if (typeof paymentMethodId !== 'undefined') {
            apiPayload['paymentMethodId'] = paymentMethodId;
        }
        if (typeof billingAddressId !== 'undefined') {
            apiPayload['billingAddressId'] = billingAddressId;
        }
        if (typeof invites !== 'undefined') {
            apiPayload['invites'] = invites;
        }
        if (typeof couponId !== 'undefined') {
            apiPayload['couponId'] = couponId;
        }
        if (typeof taxId !== 'undefined') {
            apiPayload['taxId'] = taxId;
        }
        if (typeof budget !== 'undefined') {
            apiPayload['budget'] = budget;
        }
        if (typeof platform !== 'undefined') {
            apiPayload['platform'] = platform;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        return this.client.call('post', uri, apiHeaders, apiPayload);
    }

    /**
     * Get estimation for creating an organization.
     *
     * @param {string} params.billingPlan - Organization billing plan chosen
     * @param {string | null} params.paymentMethodId - Payment method ID. Optional: when set, it must be one of your payment methods and eligible for the plan.
     * @param {string[]} params.invites - Additional member invites
     * @param {string | null} params.couponId - Coupon id
     * @param {Platform} params.platform - Platform type
     * @param {string | null} params.currency - ISO 4217 currency to quote a paid plan in, one the plan is priced in. Defaults to USD.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Estimation>}
     */
    estimationCreateOrganization(params: {
        billingPlan: string;
        paymentMethodId?: string | null;
        invites?: string[];
        couponId?: string | null;
        platform?: Platform;
        currency?: string | null;
    }): Promise<Models.Estimation>;
    /**
     * Get estimation for creating an organization.
     *
     * @param {string} billingPlan - Organization billing plan chosen
     * @param {string | null} paymentMethodId - Payment method ID. Optional: when set, it must be one of your payment methods and eligible for the plan.
     * @param {string[]} invites - Additional member invites
     * @param {string | null} couponId - Coupon id
     * @param {Platform} platform - Platform type
     * @param {string | null} currency - ISO 4217 currency to quote a paid plan in, one the plan is priced in. Defaults to USD.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Estimation>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    estimationCreateOrganization(
        billingPlan: string,
        paymentMethodId?: string | null,
        invites?: string[],
        couponId?: string | null,
        platform?: Platform,
        currency?: string | null,
    ): Promise<Models.Estimation>;
    estimationCreateOrganization(
        paramsOrFirst:
            | {
                  billingPlan: string;
                  paymentMethodId?: string | null;
                  invites?: string[];
                  couponId?: string | null;
                  platform?: Platform;
                  currency?: string | null;
              }
            | string,
        ...rest: [
            (string | null)?,
            string[]?,
            (string | null)?,
            Platform?,
            (string | null)?,
        ]
    ): Promise<Models.Estimation> {
        let params: {
            billingPlan: string;
            paymentMethodId?: string | null;
            invites?: string[];
            couponId?: string | null;
            platform?: Platform;
            currency?: string | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                billingPlan: string;
                paymentMethodId?: string | null;
                invites?: string[];
                couponId?: string | null;
                platform?: Platform;
                currency?: string | null;
            };
        } else {
            params = {
                billingPlan: paramsOrFirst as string,
                paymentMethodId: rest[0] as string | null,
                invites: rest[1] as string[],
                couponId: rest[2] as string | null,
                platform: rest[3] as Platform,
                currency: rest[4] as string | null,
            };
        }

        const billingPlan = params.billingPlan;
        const paymentMethodId = params.paymentMethodId;
        const invites = params.invites;
        const couponId = params.couponId;
        const platform = params.platform;
        const currency = params.currency;

        if (typeof billingPlan === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "billingPlan"',
            );
        }
        const apiPath = '/organizations/estimations/create-organization';
        const apiPayload: Payload = {};
        if (typeof billingPlan !== 'undefined') {
            apiPayload['billingPlan'] = billingPlan;
        }
        if (typeof paymentMethodId !== 'undefined') {
            apiPayload['paymentMethodId'] = paymentMethodId;
        }
        if (typeof invites !== 'undefined') {
            apiPayload['invites'] = invites;
        }
        if (typeof couponId !== 'undefined') {
            apiPayload['couponId'] = couponId;
        }
        if (typeof platform !== 'undefined') {
            apiPayload['platform'] = platform;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'estimation',
            models: {
                estimation: {
                    defaults: {
                        amount: 0,
                        grossAmount: 0,
                        credits: 0,
                        items: [],
                        discounts: [],
                        trialDays: 0,
                        recurringCharge: 0,
                        recurringInterval: '',
                        currency: 'USD',
                    },
                    properties: {
                        items: {
                            items: 'estimation_item',
                        },
                        discounts: {
                            items: 'estimation_item',
                        },
                    },
                },
                estimation_item: {
                    defaults: {
                        label: '',
                        value: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Delete an organization.
     *
     * @param {string} params.organizationId - Team ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    delete(params: { organizationId: string }): Promise<{}>;
    /**
     * Delete an organization.
     *
     * @param {string} organizationId - Team ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    delete(organizationId: string): Promise<{}>;
    delete(paramsOrFirst: { organizationId: string } | string): Promise<{}> {
        let params: { organizationId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { organizationId: string };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
            };
        }

        const organizationId = params.organizationId;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        const apiPath = '/organizations/{organizationId}'.replace(
            '{organizationId}',
            encodePath(organizationId),
        );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        return this.client.call('delete', uri, apiHeaders, apiPayload);
    }

    /**
     * List all billing addons for an organization.
     *
     *
     * @param {string} params.organizationId - Organization ID
     * @throws {AppwriteException}
     * @returns {Promise<Models.AddonList>}
     */
    listAddons(params: { organizationId: string }): Promise<Models.AddonList>;
    /**
     * List all billing addons for an organization.
     *
     *
     * @param {string} organizationId - Organization ID
     * @throws {AppwriteException}
     * @returns {Promise<Models.AddonList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listAddons(organizationId: string): Promise<Models.AddonList>;
    listAddons(
        paramsOrFirst: { organizationId: string } | string,
    ): Promise<Models.AddonList> {
        let params: { organizationId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { organizationId: string };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
            };
        }

        const organizationId = params.organizationId;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        const apiPath = '/organizations/{organizationId}/addons'.replace(
            '{organizationId}',
            encodePath(organizationId),
        );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'addonList',
            models: {
                addonList: {
                    defaults: {
                        total: 0,
                        addons: [],
                    },
                    properties: {
                        addons: {
                            items: 'addon',
                        },
                    },
                },
                addon: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        $permissions: [],
                        key: '',
                        resourceType: '',
                        resourceId: '',
                        status: 'active',
                        currentValue: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create the BAA billing addon for an organization.
     *
     *
     * @param {string} params.organizationId - Organization ID
     * @throws {AppwriteException}
     * @returns {Promise<Models.Addon>}
     */
    createBaaAddon(params: { organizationId: string }): Promise<Models.Addon>;
    /**
     * Create the BAA billing addon for an organization.
     *
     *
     * @param {string} organizationId - Organization ID
     * @throws {AppwriteException}
     * @returns {Promise<Models.Addon>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createBaaAddon(organizationId: string): Promise<Models.Addon>;
    createBaaAddon(
        paramsOrFirst: { organizationId: string } | string,
    ): Promise<Models.Addon> {
        let params: { organizationId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { organizationId: string };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
            };
        }

        const organizationId = params.organizationId;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        const apiPath = '/organizations/{organizationId}/addons/baa'.replace(
            '{organizationId}',
            encodePath(organizationId),
        );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'addon',
            models: {
                addon: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        $permissions: [],
                        key: '',
                        resourceType: '',
                        resourceId: '',
                        status: 'active',
                        currentValue: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a Premium Geo DB addon for an organization.
     *
     *
     * @param {string} params.organizationId - Organization ID
     * @throws {AppwriteException}
     * @returns {Promise<Models.Addon>}
     */
    createPremiumGeoDBAddon(params: {
        organizationId: string;
    }): Promise<Models.Addon>;
    /**
     * Create a Premium Geo DB addon for an organization.
     *
     *
     * @param {string} organizationId - Organization ID
     * @throws {AppwriteException}
     * @returns {Promise<Models.Addon>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createPremiumGeoDBAddon(organizationId: string): Promise<Models.Addon>;
    createPremiumGeoDBAddon(
        paramsOrFirst: { organizationId: string } | string,
    ): Promise<Models.Addon> {
        let params: { organizationId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { organizationId: string };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
            };
        }

        const organizationId = params.organizationId;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        const apiPath =
            '/organizations/{organizationId}/addons/premium-geo-db'.replace(
                '{organizationId}',
                encodePath(organizationId),
            );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'addon',
            models: {
                addon: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        $permissions: [],
                        key: '',
                        resourceType: '',
                        resourceId: '',
                        status: 'active',
                        currentValue: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a Single sign-on addon for an organization. It lets the organization set up single sign-on for the Console and sign its members in through its identity providers.
     *
     * @param {string} params.organizationId - Organization ID
     * @throws {AppwriteException}
     * @returns {Promise<Models.Addon>}
     */
    createSSOAddon(params: { organizationId: string }): Promise<Models.Addon>;
    /**
     * Create a Single sign-on addon for an organization. It lets the organization set up single sign-on for the Console and sign its members in through its identity providers.
     *
     * @param {string} organizationId - Organization ID
     * @throws {AppwriteException}
     * @returns {Promise<Models.Addon>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createSSOAddon(organizationId: string): Promise<Models.Addon>;
    createSSOAddon(
        paramsOrFirst: { organizationId: string } | string,
    ): Promise<Models.Addon> {
        let params: { organizationId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { organizationId: string };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
            };
        }

        const organizationId = params.organizationId;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        const apiPath = '/organizations/{organizationId}/addons/sso'.replace(
            '{organizationId}',
            encodePath(organizationId),
        );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'addon',
            models: {
                addon: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        $permissions: [],
                        key: '',
                        resourceType: '',
                        resourceId: '',
                        status: 'active',
                        currentValue: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get the details of a billing addon for an organization.
     *
     *
     * @param {string} params.organizationId - Organization ID
     * @param {string} params.addonId - Addon ID
     * @throws {AppwriteException}
     * @returns {Promise<Models.Addon>}
     */
    getAddon(params: {
        organizationId: string;
        addonId: string;
    }): Promise<Models.Addon>;
    /**
     * Get the details of a billing addon for an organization.
     *
     *
     * @param {string} organizationId - Organization ID
     * @param {string} addonId - Addon ID
     * @throws {AppwriteException}
     * @returns {Promise<Models.Addon>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getAddon(organizationId: string, addonId: string): Promise<Models.Addon>;
    getAddon(
        paramsOrFirst: { organizationId: string; addonId: string } | string,
        ...rest: [string?]
    ): Promise<Models.Addon> {
        let params: { organizationId: string; addonId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                addonId: string;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                addonId: rest[0] as string,
            };
        }

        const organizationId = params.organizationId;
        const addonId = params.addonId;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        if (typeof addonId === 'undefined' || addonId === '') {
            throw new AppwriteException(
                'Missing required parameter: "addonId"',
            );
        }
        const apiPath = '/organizations/{organizationId}/addons/{addonId}'
            .replace('{organizationId}', encodePath(organizationId))
            .replace('{addonId}', encodePath(addonId));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'addon',
            models: {
                addon: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        $permissions: [],
                        key: '',
                        resourceType: '',
                        resourceId: '',
                        status: 'active',
                        currentValue: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Delete a billing addon for an organization.
     *
     *
     * @param {string} params.organizationId - Organization ID
     * @param {string} params.addonId - Addon ID
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    deleteAddon(params: {
        organizationId: string;
        addonId: string;
    }): Promise<{}>;
    /**
     * Delete a billing addon for an organization.
     *
     *
     * @param {string} organizationId - Organization ID
     * @param {string} addonId - Addon ID
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deleteAddon(organizationId: string, addonId: string): Promise<{}>;
    deleteAddon(
        paramsOrFirst: { organizationId: string; addonId: string } | string,
        ...rest: [string?]
    ): Promise<{}> {
        let params: { organizationId: string; addonId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                addonId: string;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                addonId: rest[0] as string,
            };
        }

        const organizationId = params.organizationId;
        const addonId = params.addonId;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        if (typeof addonId === 'undefined' || addonId === '') {
            throw new AppwriteException(
                'Missing required parameter: "addonId"',
            );
        }
        const apiPath = '/organizations/{organizationId}/addons/{addonId}'
            .replace('{organizationId}', encodePath(organizationId))
            .replace('{addonId}', encodePath(addonId));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        return this.client.call('delete', uri, apiHeaders, apiPayload);
    }

    /**
     * Confirm payment for a billing addon for an organization.
     *
     *
     * @param {string} params.organizationId - Organization ID
     * @param {string} params.addonId - Addon ID
     * @throws {AppwriteException}
     * @returns {Promise<Models.Addon>}
     */
    confirmAddonPayment(params: {
        organizationId: string;
        addonId: string;
    }): Promise<Models.Addon>;
    /**
     * Confirm payment for a billing addon for an organization.
     *
     *
     * @param {string} organizationId - Organization ID
     * @param {string} addonId - Addon ID
     * @throws {AppwriteException}
     * @returns {Promise<Models.Addon>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    confirmAddonPayment(
        organizationId: string,
        addonId: string,
    ): Promise<Models.Addon>;
    confirmAddonPayment(
        paramsOrFirst: { organizationId: string; addonId: string } | string,
        ...rest: [string?]
    ): Promise<Models.Addon> {
        let params: { organizationId: string; addonId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                addonId: string;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                addonId: rest[0] as string,
            };
        }

        const organizationId = params.organizationId;
        const addonId = params.addonId;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        if (typeof addonId === 'undefined' || addonId === '') {
            throw new AppwriteException(
                'Missing required parameter: "addonId"',
            );
        }
        const apiPath =
            '/organizations/{organizationId}/addons/{addonId}/confirmations'
                .replace('{organizationId}', encodePath(organizationId))
                .replace('{addonId}', encodePath(addonId));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'addon',
            models: {
                addon: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        $permissions: [],
                        key: '',
                        resourceType: '',
                        resourceId: '',
                        status: 'active',
                        currentValue: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get the price details for a billing addon for an organization.
     *
     *
     * @param {string} params.organizationId - Organization ID
     * @param {AddonKey} params.addon - Addon key identifier (e.g. baa).
     * @throws {AppwriteException}
     * @returns {Promise<Models.AddonPrice>}
     */
    getAddonPrice(params: {
        organizationId: string;
        addon: AddonKey;
    }): Promise<Models.AddonPrice>;
    /**
     * Get the price details for a billing addon for an organization.
     *
     *
     * @param {string} organizationId - Organization ID
     * @param {AddonKey} addon - Addon key identifier (e.g. baa).
     * @throws {AppwriteException}
     * @returns {Promise<Models.AddonPrice>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getAddonPrice(
        organizationId: string,
        addon: AddonKey,
    ): Promise<Models.AddonPrice>;
    getAddonPrice(
        paramsOrFirst: { organizationId: string; addon: AddonKey } | string,
        ...rest: [AddonKey?]
    ): Promise<Models.AddonPrice> {
        let params: { organizationId: string; addon: AddonKey };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                addon: AddonKey;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                addon: rest[0] as AddonKey,
            };
        }

        const organizationId = params.organizationId;
        const addon = params.addon;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        if (typeof addon === 'undefined') {
            throw new AppwriteException('Missing required parameter: "addon"');
        }
        const apiPath = '/organizations/{organizationId}/addons/{addon}/price'
            .replace('{organizationId}', encodePath(organizationId))
            .replace('{addon}', encodePath(addon));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'addonPrice',
            models: {
                addonPrice: {
                    defaults: {
                        addonKey: '',
                        name: '',
                        monthlyPrice: 0,
                        proratedAmount: 0,
                        remainingDays: 0,
                        totalCycleDays: 0,
                        currency: 'USD',
                        billingCycleEnd: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get a list of all aggregations for an organization.
     *
     * @param {string} params.organizationId - Organization ID
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/databases#querying-documents). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: teamId, aggregationId, from, to
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AggregationTeamList>}
     * @deprecated This API has been deprecated since 2.7.2. Please use `Organizations.listInvoices` instead.
     */
    listAggregations(params: {
        organizationId: string;
        queries?: string[];
        total?: boolean;
    }): Promise<Models.AggregationTeamList>;
    /**
     * Get a list of all aggregations for an organization.
     *
     * @param {string} organizationId - Organization ID
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/databases#querying-documents). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: teamId, aggregationId, from, to
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AggregationTeamList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listAggregations(
        organizationId: string,
        queries?: string[],
        total?: boolean,
    ): Promise<Models.AggregationTeamList>;
    listAggregations(
        paramsOrFirst:
            | { organizationId: string; queries?: string[]; total?: boolean }
            | string,
        ...rest: [string[]?, boolean?]
    ): Promise<Models.AggregationTeamList> {
        let params: {
            organizationId: string;
            queries?: string[];
            total?: boolean;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                queries?: string[];
                total?: boolean;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                queries: rest[0] as string[],
                total: rest[1] as boolean,
            };
        }

        const organizationId = params.organizationId;
        const queries = params.queries;
        const total = params.total;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        const apiPath = '/organizations/{organizationId}/aggregations'.replace(
            '{organizationId}',
            encodePath(organizationId),
        );
        const apiPayload: Payload = {};
        if (typeof queries !== 'undefined') {
            apiPayload['queries'] = queries;
        }
        if (typeof total !== 'undefined') {
            apiPayload['total'] = total;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'aggregationTeamList',
            models: {
                aggregationTeamList: {
                    defaults: {
                        total: 0,
                        aggregations: [],
                    },
                    properties: {
                        aggregations: {
                            items: 'aggregationTeam',
                        },
                    },
                },
                aggregationTeam: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        $permissions: [],
                        from: '',
                        to: '',
                        usageStorage: 0,
                        usageTotalStorage: 0,
                        usageFilesStorage: 0,
                        usageDeploymentsStorage: 0,
                        usageBuildsStorage: 0,
                        usageDatabasesStorage: 0,
                        usageFunctionsStorage: 0,
                        usageSitesStorage: 0,
                        usageVideosStorage: 0,
                        usageUsers: 0,
                        usageExecutions: 0,
                        usageBandwidth: 0,
                        usageRealtime: 0,
                        usageRealtimeMessages: 0,
                        usageRealtimeBandwidth: 0,
                        additionalMembers: 0,
                        additionalMemberAmount: 0,
                        additionalStorageAmount: 0,
                        additionalUsersAmount: 0,
                        additionalExecutionsAmount: 0,
                        additionalBandwidthAmount: 0,
                        additionalRealtimeAmount: 0,
                        plan: '',
                        amount: 0,
                        breakdown: [],
                        resources: [],
                    },
                    properties: {
                        breakdown: {
                            items: 'aggregationBreakdown',
                        },
                        resources: {
                            items: 'usageResources',
                        },
                    },
                },
                aggregationBreakdown: {
                    defaults: {
                        $id: '',
                        name: '',
                        region: 'fra',
                        amount: 0,
                        resources: [],
                    },
                    properties: {
                        resources: {
                            items: 'usageResources',
                        },
                    },
                },
                usageResources: {
                    defaults: {
                        name: '',
                        value: 0,
                        amount: 0,
                        rate: 0,
                        desc: '',
                        resourceId: '',
                        type: '',
                        specification: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get a specific aggregation using it's aggregation ID.
     *
     * @param {string} params.organizationId - Organization ID
     * @param {string} params.aggregationId - Invoice unique ID
     * @param {number} params.limit - Maximum number of project aggregations to return in response. By default will return maximum 5 results. Maximum of 10 results allowed per request.
     * @param {number} params.offset - Offset value. The default value is 0. Use this param to manage pagination.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AggregationTeam>}
     * @deprecated This API has been deprecated since 2.7.2. Please use `Organizations.getInvoice` instead.
     */
    getAggregation(params: {
        organizationId: string;
        aggregationId: string;
        limit?: number;
        offset?: number;
    }): Promise<Models.AggregationTeam>;
    /**
     * Get a specific aggregation using it's aggregation ID.
     *
     * @param {string} organizationId - Organization ID
     * @param {string} aggregationId - Invoice unique ID
     * @param {number} limit - Maximum number of project aggregations to return in response. By default will return maximum 5 results. Maximum of 10 results allowed per request.
     * @param {number} offset - Offset value. The default value is 0. Use this param to manage pagination.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AggregationTeam>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getAggregation(
        organizationId: string,
        aggregationId: string,
        limit?: number,
        offset?: number,
    ): Promise<Models.AggregationTeam>;
    getAggregation(
        paramsOrFirst:
            | {
                  organizationId: string;
                  aggregationId: string;
                  limit?: number;
                  offset?: number;
              }
            | string,
        ...rest: [string?, number?, number?]
    ): Promise<Models.AggregationTeam> {
        let params: {
            organizationId: string;
            aggregationId: string;
            limit?: number;
            offset?: number;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                aggregationId: string;
                limit?: number;
                offset?: number;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                aggregationId: rest[0] as string,
                limit: rest[1] as number,
                offset: rest[2] as number,
            };
        }

        const organizationId = params.organizationId;
        const aggregationId = params.aggregationId;
        const limit = params.limit;
        const offset = params.offset;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        if (typeof aggregationId === 'undefined' || aggregationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "aggregationId"',
            );
        }
        const apiPath =
            '/organizations/{organizationId}/aggregations/{aggregationId}'
                .replace('{organizationId}', encodePath(organizationId))
                .replace('{aggregationId}', encodePath(aggregationId));
        const apiPayload: Payload = {};
        if (typeof limit !== 'undefined') {
            apiPayload['limit'] = limit;
        }
        if (typeof offset !== 'undefined') {
            apiPayload['offset'] = offset;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'aggregationTeam',
            models: {
                aggregationTeam: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        $permissions: [],
                        from: '',
                        to: '',
                        usageStorage: 0,
                        usageTotalStorage: 0,
                        usageFilesStorage: 0,
                        usageDeploymentsStorage: 0,
                        usageBuildsStorage: 0,
                        usageDatabasesStorage: 0,
                        usageFunctionsStorage: 0,
                        usageSitesStorage: 0,
                        usageVideosStorage: 0,
                        usageUsers: 0,
                        usageExecutions: 0,
                        usageBandwidth: 0,
                        usageRealtime: 0,
                        usageRealtimeMessages: 0,
                        usageRealtimeBandwidth: 0,
                        additionalMembers: 0,
                        additionalMemberAmount: 0,
                        additionalStorageAmount: 0,
                        additionalUsersAmount: 0,
                        additionalExecutionsAmount: 0,
                        additionalBandwidthAmount: 0,
                        additionalRealtimeAmount: 0,
                        plan: '',
                        amount: 0,
                        breakdown: [],
                        resources: [],
                    },
                    properties: {
                        breakdown: {
                            items: 'aggregationBreakdown',
                        },
                        resources: {
                            items: 'usageResources',
                        },
                    },
                },
                aggregationBreakdown: {
                    defaults: {
                        $id: '',
                        name: '',
                        region: 'fra',
                        amount: 0,
                        resources: [],
                    },
                    properties: {
                        resources: {
                            items: 'usageResources',
                        },
                    },
                },
                usageResources: {
                    defaults: {
                        name: '',
                        value: 0,
                        amount: 0,
                        rate: 0,
                        desc: '',
                        resourceId: '',
                        type: '',
                        specification: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * List the alerts raised across the organization, open and resolved: its projects' monitors and its budget monitors. You see a project's alerts when your role reads that project's alerts, and budget alerts when it reads billing. Use queries to filter by monitor or status, and order by `$createdAt` for the latest first.
     *
     * @param {string} params.organizationId - Organization ID.
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: monitorId, name, status, type, resourceType, resourceId, metric, resolvedAt, severity, acknowledgedAt, escalationId, search
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AlertList>}
     */
    listAlerts(params: {
        organizationId: string;
        queries?: string[];
        total?: boolean;
    }): Promise<Models.AlertList>;
    /**
     * List the alerts raised across the organization, open and resolved: its projects' monitors and its budget monitors. You see a project's alerts when your role reads that project's alerts, and budget alerts when it reads billing. Use queries to filter by monitor or status, and order by `$createdAt` for the latest first.
     *
     * @param {string} organizationId - Organization ID.
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: monitorId, name, status, type, resourceType, resourceId, metric, resolvedAt, severity, acknowledgedAt, escalationId, search
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AlertList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listAlerts(
        organizationId: string,
        queries?: string[],
        total?: boolean,
    ): Promise<Models.AlertList>;
    listAlerts(
        paramsOrFirst:
            | { organizationId: string; queries?: string[]; total?: boolean }
            | string,
        ...rest: [string[]?, boolean?]
    ): Promise<Models.AlertList> {
        let params: {
            organizationId: string;
            queries?: string[];
            total?: boolean;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                queries?: string[];
                total?: boolean;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                queries: rest[0] as string[],
                total: rest[1] as boolean,
            };
        }

        const organizationId = params.organizationId;
        const queries = params.queries;
        const total = params.total;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        const apiPath = '/organizations/{organizationId}/alerts'.replace(
            '{organizationId}',
            encodePath(organizationId),
        );
        const apiPayload: Payload = {};
        if (typeof queries !== 'undefined') {
            apiPayload['queries'] = queries;
        }
        if (typeof total !== 'undefined') {
            apiPayload['total'] = total;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'alertList',
            models: {
                alertList: {
                    defaults: {
                        total: 0,
                        alerts: [],
                    },
                    properties: {
                        alerts: {
                            items: 'alert',
                        },
                    },
                },
                alert: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        monitorId: '',
                        projectId: '',
                        name: '',
                        status: 'firing',
                        acknowledgedBy: '',
                        acknowledgedByName: '',
                        escalationId: '',
                        escalationStep: 0,
                        escalationRound: 0,
                        rules: [],
                        severity: 'warning',
                        threshold: 0,
                        value: 0,
                        peak: 0,
                        type: 'usage',
                        resourceType: 'project',
                        resourceId: '',
                        notifications: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get one of the alerts raised across the organization by its unique ID: when it fired, its peak, and when it resolved.
     *
     * @param {string} params.organizationId - Organization ID.
     * @param {string} params.alertId - Alert ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Alert>}
     */
    getAlert(params: {
        organizationId: string;
        alertId: string;
    }): Promise<Models.Alert>;
    /**
     * Get one of the alerts raised across the organization by its unique ID: when it fired, its peak, and when it resolved.
     *
     * @param {string} organizationId - Organization ID.
     * @param {string} alertId - Alert ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Alert>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getAlert(organizationId: string, alertId: string): Promise<Models.Alert>;
    getAlert(
        paramsOrFirst: { organizationId: string; alertId: string } | string,
        ...rest: [string?]
    ): Promise<Models.Alert> {
        let params: { organizationId: string; alertId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                alertId: string;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                alertId: rest[0] as string,
            };
        }

        const organizationId = params.organizationId;
        const alertId = params.alertId;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        if (typeof alertId === 'undefined' || alertId === '') {
            throw new AppwriteException(
                'Missing required parameter: "alertId"',
            );
        }
        const apiPath = '/organizations/{organizationId}/alerts/{alertId}'
            .replace('{organizationId}', encodePath(organizationId))
            .replace('{alertId}', encodePath(alertId));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'alert',
            models: {
                alert: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        monitorId: '',
                        projectId: '',
                        name: '',
                        status: 'firing',
                        acknowledgedBy: '',
                        acknowledgedByName: '',
                        escalationId: '',
                        escalationStep: 0,
                        escalationRound: 0,
                        rules: [],
                        severity: 'warning',
                        threshold: 0,
                        value: 0,
                        peak: 0,
                        type: 'usage',
                        resourceType: 'project',
                        resourceId: '',
                        notifications: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Acknowledge one of the organization's firing alerts, or undo that. Everyone who can read the alert sees who acknowledged it and when; it keeps firing until its monitor recovers. You can acknowledge the alerts you can read: a project's when your role reads that project's alerts, and budget alerts when it reads billing. A credential acting for you, such as an OAuth2 app's access token, also needs the `alerts.write` scope.
     *
     * @param {string} params.organizationId - Organization ID.
     * @param {string} params.alertId - Alert ID.
     * @param {boolean} params.acknowledged - Whether the alert is acknowledged. False undoes an acknowledgement.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Alert>}
     */
    updateAlert(params: {
        organizationId: string;
        alertId: string;
        acknowledged: boolean;
    }): Promise<Models.Alert>;
    /**
     * Acknowledge one of the organization's firing alerts, or undo that. Everyone who can read the alert sees who acknowledged it and when; it keeps firing until its monitor recovers. You can acknowledge the alerts you can read: a project's when your role reads that project's alerts, and budget alerts when it reads billing. A credential acting for you, such as an OAuth2 app's access token, also needs the `alerts.write` scope.
     *
     * @param {string} organizationId - Organization ID.
     * @param {string} alertId - Alert ID.
     * @param {boolean} acknowledged - Whether the alert is acknowledged. False undoes an acknowledgement.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Alert>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateAlert(
        organizationId: string,
        alertId: string,
        acknowledged: boolean,
    ): Promise<Models.Alert>;
    updateAlert(
        paramsOrFirst:
            | { organizationId: string; alertId: string; acknowledged: boolean }
            | string,
        ...rest: [string?, boolean?]
    ): Promise<Models.Alert> {
        let params: {
            organizationId: string;
            alertId: string;
            acknowledged: boolean;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                alertId: string;
                acknowledged: boolean;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                alertId: rest[0] as string,
                acknowledged: rest[1] as boolean,
            };
        }

        const organizationId = params.organizationId;
        const alertId = params.alertId;
        const acknowledged = params.acknowledged;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        if (typeof alertId === 'undefined' || alertId === '') {
            throw new AppwriteException(
                'Missing required parameter: "alertId"',
            );
        }
        if (typeof acknowledged === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "acknowledged"',
            );
        }
        const apiPath = '/organizations/{organizationId}/alerts/{alertId}'
            .replace('{organizationId}', encodePath(organizationId))
            .replace('{alertId}', encodePath(alertId));
        const apiPayload: Payload = {};
        if (typeof acknowledged !== 'undefined') {
            apiPayload['acknowledged'] = acknowledged;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'alert',
            models: {
                alert: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        monitorId: '',
                        projectId: '',
                        name: '',
                        status: 'firing',
                        acknowledgedBy: '',
                        acknowledgedByName: '',
                        escalationId: '',
                        escalationStep: 0,
                        escalationRound: 0,
                        rules: [],
                        severity: 'warning',
                        threshold: 0,
                        value: 0,
                        peak: 0,
                        type: 'usage',
                        resourceType: 'project',
                        resourceId: '',
                        notifications: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Set a billing address for an organization.
     *
     * @param {string} params.organizationId - Organization ID
     * @param {string} params.billingAddressId - Unique ID of billing address
     * @throws {AppwriteException}
     * @returns {Promise<Models.Organization<Preferences>>}
     */
    setBillingAddress<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params: {
        organizationId: string;
        billingAddressId: string;
    }): Promise<Models.Organization<Preferences>>;
    /**
     * Set a billing address for an organization.
     *
     * @param {string} organizationId - Organization ID
     * @param {string} billingAddressId - Unique ID of billing address
     * @throws {AppwriteException}
     * @returns {Promise<Models.Organization<Preferences>>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    setBillingAddress<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        organizationId: string,
        billingAddressId: string,
    ): Promise<Models.Organization<Preferences>>;
    setBillingAddress<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        paramsOrFirst:
            { organizationId: string; billingAddressId: string } | string,
        ...rest: [string?]
    ): Promise<Models.Organization<Preferences>> {
        let params: { organizationId: string; billingAddressId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                billingAddressId: string;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                billingAddressId: rest[0] as string,
            };
        }

        const organizationId = params.organizationId;
        const billingAddressId = params.billingAddressId;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        if (typeof billingAddressId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "billingAddressId"',
            );
        }
        const apiPath =
            '/organizations/{organizationId}/billing-address'.replace(
                '{organizationId}',
                encodePath(organizationId),
            );
        const apiPayload: Payload = {};
        if (typeof billingAddressId !== 'undefined') {
            apiPayload['billingAddressId'] = billingAddressId;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'organization',
            models: {
                organization: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        total: 0,
                        budgetAlerts: [75],
                        budgetNotify: ['owner', 'billing'],
                        budgetCritical: [],
                        reviewCreditsOverage: true,
                        billingPlan: 'tier-0',
                        billingPlanId: 'tier-0',
                        billingCurrency: 'USD',
                        billingEmail: '',
                        status: 'draft',
                        markedForDeletion: false,
                        ssoRequired: false,
                        ssoDuration: 86400,
                        platform: 'appwrite',
                        projects: [],
                        domainClaim: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Delete a team's billing address.
     *
     * @param {string} params.organizationId - Organization ID
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    deleteBillingAddress(params: { organizationId: string }): Promise<{}>;
    /**
     * Delete a team's billing address.
     *
     * @param {string} organizationId - Organization ID
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deleteBillingAddress(organizationId: string): Promise<{}>;
    deleteBillingAddress(
        paramsOrFirst: { organizationId: string } | string,
    ): Promise<{}> {
        let params: { organizationId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { organizationId: string };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
            };
        }

        const organizationId = params.organizationId;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        const apiPath =
            '/organizations/{organizationId}/billing-address'.replace(
                '{organizationId}',
                encodePath(organizationId),
            );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        return this.client.call('delete', uri, apiHeaders, apiPayload);
    }

    /**
     * Get a billing address using it's ID.
     *
     * @param {string} params.organizationId - Organization ID
     * @param {string} params.billingAddressId - Unique ID of billing address
     * @throws {AppwriteException}
     * @returns {Promise<Models.BillingAddress>}
     */
    getBillingAddress(params: {
        organizationId: string;
        billingAddressId: string;
    }): Promise<Models.BillingAddress>;
    /**
     * Get a billing address using it's ID.
     *
     * @param {string} organizationId - Organization ID
     * @param {string} billingAddressId - Unique ID of billing address
     * @throws {AppwriteException}
     * @returns {Promise<Models.BillingAddress>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getBillingAddress(
        organizationId: string,
        billingAddressId: string,
    ): Promise<Models.BillingAddress>;
    getBillingAddress(
        paramsOrFirst:
            { organizationId: string; billingAddressId: string } | string,
        ...rest: [string?]
    ): Promise<Models.BillingAddress> {
        let params: { organizationId: string; billingAddressId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                billingAddressId: string;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                billingAddressId: rest[0] as string,
            };
        }

        const organizationId = params.organizationId;
        const billingAddressId = params.billingAddressId;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        if (
            typeof billingAddressId === 'undefined' ||
            billingAddressId === ''
        ) {
            throw new AppwriteException(
                'Missing required parameter: "billingAddressId"',
            );
        }
        const apiPath =
            '/organizations/{organizationId}/billing-addresses/{billingAddressId}'
                .replace('{organizationId}', encodePath(organizationId))
                .replace('{billingAddressId}', encodePath(billingAddressId));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'billingAddress',
            models: {
                billingAddress: {
                    defaults: {
                        $id: '',
                        userId: '',
                        streetAddress: '',
                        country: '',
                        city: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Set the current billing email for the organization.
     *
     * @param {string} params.organizationId - Organization ID
     * @param {string} params.billingEmail - Billing email for the organization.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Organization<Preferences>>}
     */
    setBillingEmail<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params: {
        organizationId: string;
        billingEmail: string;
    }): Promise<Models.Organization<Preferences>>;
    /**
     * Set the current billing email for the organization.
     *
     * @param {string} organizationId - Organization ID
     * @param {string} billingEmail - Billing email for the organization.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Organization<Preferences>>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    setBillingEmail<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        organizationId: string,
        billingEmail: string,
    ): Promise<Models.Organization<Preferences>>;
    setBillingEmail<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        paramsOrFirst:
            { organizationId: string; billingEmail: string } | string,
        ...rest: [string?]
    ): Promise<Models.Organization<Preferences>> {
        let params: { organizationId: string; billingEmail: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                billingEmail: string;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                billingEmail: rest[0] as string,
            };
        }

        const organizationId = params.organizationId;
        const billingEmail = params.billingEmail;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        if (typeof billingEmail === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "billingEmail"',
            );
        }
        const apiPath = '/organizations/{organizationId}/billing-email'.replace(
            '{organizationId}',
            encodePath(organizationId),
        );
        const apiPayload: Payload = {};
        if (typeof billingEmail !== 'undefined') {
            apiPayload['billingEmail'] = billingEmail;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'organization',
            models: {
                organization: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        total: 0,
                        budgetAlerts: [75],
                        budgetNotify: ['owner', 'billing'],
                        budgetCritical: [],
                        reviewCreditsOverage: true,
                        billingPlan: 'tier-0',
                        billingPlanId: 'tier-0',
                        billingCurrency: 'USD',
                        billingEmail: '',
                        status: 'draft',
                        markedForDeletion: false,
                        ssoRequired: false,
                        ssoDuration: 86400,
                        platform: 'appwrite',
                        projects: [],
                        domainClaim: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update the budget limit for an organization, the percentages of it that raise an alert, and the organization roles those alerts are emailed to.
     *
     *
     * @param {string} params.organizationId - Organization Unique ID
     * @param {number | null} params.budget - Budget limit for additional usage set for the organization
     * @param {number[]} params.alerts - Budget alert limit percentage
     * @param {string[] | null} params.notify - Organization roles whose confirmed members are emailed when a budget alert fires. Omit to keep the current roles; owners and billing members until changed.
     * @param {number[] | null} params.critical - Budget alert percentages, from `alerts` or 100 for the cap, whose push notifications are critical and ring on devices that allow it even on silent. Omit to keep the current ones.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Organization<Preferences>>}
     */
    updateBudget<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params: {
        organizationId: string;
        budget?: number | null;
        alerts?: number[];
        notify?: string[] | null;
        critical?: number[] | null;
    }): Promise<Models.Organization<Preferences>>;
    /**
     * Update the budget limit for an organization, the percentages of it that raise an alert, and the organization roles those alerts are emailed to.
     *
     *
     * @param {string} organizationId - Organization Unique ID
     * @param {number | null} budget - Budget limit for additional usage set for the organization
     * @param {number[]} alerts - Budget alert limit percentage
     * @param {string[] | null} notify - Organization roles whose confirmed members are emailed when a budget alert fires. Omit to keep the current roles; owners and billing members until changed.
     * @param {number[] | null} critical - Budget alert percentages, from `alerts` or 100 for the cap, whose push notifications are critical and ring on devices that allow it even on silent. Omit to keep the current ones.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Organization<Preferences>>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateBudget<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        organizationId: string,
        budget?: number | null,
        alerts?: number[],
        notify?: string[] | null,
        critical?: number[] | null,
    ): Promise<Models.Organization<Preferences>>;
    updateBudget<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        paramsOrFirst:
            | {
                  organizationId: string;
                  budget?: number | null;
                  alerts?: number[];
                  notify?: string[] | null;
                  critical?: number[] | null;
              }
            | string,
        ...rest: [
            (number | null)?,
            number[]?,
            (string[] | null)?,
            (number[] | null)?,
        ]
    ): Promise<Models.Organization<Preferences>> {
        let params: {
            organizationId: string;
            budget?: number | null;
            alerts?: number[];
            notify?: string[] | null;
            critical?: number[] | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                budget?: number | null;
                alerts?: number[];
                notify?: string[] | null;
                critical?: number[] | null;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                budget: rest[0] as number | null,
                alerts: rest[1] as number[],
                notify: rest[2] as string[] | null,
                critical: rest[3] as number[] | null,
            };
        }

        const organizationId = params.organizationId;
        const budget = params.budget;
        const alerts = params.alerts;
        const notify = params.notify;
        const critical = params.critical;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        if (typeof budget === 'undefined') {
            throw new AppwriteException('Missing required parameter: "budget"');
        }
        const apiPath = '/organizations/{organizationId}/budget'.replace(
            '{organizationId}',
            encodePath(organizationId),
        );
        const apiPayload: Payload = {};
        if (typeof budget !== 'undefined') {
            apiPayload['budget'] = budget;
        }
        if (typeof alerts !== 'undefined') {
            apiPayload['alerts'] = alerts;
        }
        if (typeof notify !== 'undefined') {
            apiPayload['notify'] = notify;
        }
        if (typeof critical !== 'undefined') {
            apiPayload['critical'] = critical;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'organization',
            models: {
                organization: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        total: 0,
                        budgetAlerts: [75],
                        budgetNotify: ['owner', 'billing'],
                        budgetCritical: [],
                        reviewCreditsOverage: true,
                        billingPlan: 'tier-0',
                        billingPlanId: 'tier-0',
                        billingCurrency: 'USD',
                        billingEmail: '',
                        status: 'draft',
                        markedForDeletion: false,
                        ssoRequired: false,
                        ssoDuration: 86400,
                        platform: 'appwrite',
                        projects: [],
                        domainClaim: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * List all credits for an organization.
     *
     *
     * @param {string} params.organizationId - Organization ID
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/databases#querying-documents). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: teamId, couponId, credits, expiration, status
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.CreditList>}
     */
    listCredits(params: {
        organizationId: string;
        queries?: string[];
        total?: boolean;
    }): Promise<Models.CreditList>;
    /**
     * List all credits for an organization.
     *
     *
     * @param {string} organizationId - Organization ID
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/databases#querying-documents). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: teamId, couponId, credits, expiration, status
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.CreditList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listCredits(
        organizationId: string,
        queries?: string[],
        total?: boolean,
    ): Promise<Models.CreditList>;
    listCredits(
        paramsOrFirst:
            | { organizationId: string; queries?: string[]; total?: boolean }
            | string,
        ...rest: [string[]?, boolean?]
    ): Promise<Models.CreditList> {
        let params: {
            organizationId: string;
            queries?: string[];
            total?: boolean;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                queries?: string[];
                total?: boolean;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                queries: rest[0] as string[],
                total: rest[1] as boolean,
            };
        }

        const organizationId = params.organizationId;
        const queries = params.queries;
        const total = params.total;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        const apiPath = '/organizations/{organizationId}/credits'.replace(
            '{organizationId}',
            encodePath(organizationId),
        );
        const apiPayload: Payload = {};
        if (typeof queries !== 'undefined') {
            apiPayload['queries'] = queries;
        }
        if (typeof total !== 'undefined') {
            apiPayload['total'] = total;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'creditList',
            models: {
                creditList: {
                    defaults: {
                        credits: [],
                        total: 0,
                        available: 0,
                    },
                    properties: {
                        credits: {
                            items: 'credit',
                        },
                    },
                },
                credit: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        $permissions: [],
                        couponId: '',
                        userId: '',
                        teamId: '',
                        credits: 0,
                        total: 0,
                        expiration: '',
                        status: '',
                        currency: 'USD',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Add credit to an organization using a coupon.
     *
     * @param {string} params.organizationId - Organization ID
     * @param {string} params.couponId - ID of the coupon
     * @throws {AppwriteException}
     * @returns {Promise<Models.Credit>}
     */
    addCredit(params: {
        organizationId: string;
        couponId: string;
    }): Promise<Models.Credit>;
    /**
     * Add credit to an organization using a coupon.
     *
     * @param {string} organizationId - Organization ID
     * @param {string} couponId - ID of the coupon
     * @throws {AppwriteException}
     * @returns {Promise<Models.Credit>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    addCredit(organizationId: string, couponId: string): Promise<Models.Credit>;
    addCredit(
        paramsOrFirst: { organizationId: string; couponId: string } | string,
        ...rest: [string?]
    ): Promise<Models.Credit> {
        let params: { organizationId: string; couponId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                couponId: string;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                couponId: rest[0] as string,
            };
        }

        const organizationId = params.organizationId;
        const couponId = params.couponId;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        if (typeof couponId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "couponId"',
            );
        }
        const apiPath = '/organizations/{organizationId}/credits'.replace(
            '{organizationId}',
            encodePath(organizationId),
        );
        const apiPayload: Payload = {};
        if (typeof couponId !== 'undefined') {
            apiPayload['couponId'] = couponId;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'credit',
            models: {
                credit: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        $permissions: [],
                        couponId: '',
                        userId: '',
                        teamId: '',
                        credits: 0,
                        total: 0,
                        expiration: '',
                        status: '',
                        currency: 'USD',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get total available valid credits for an organization.
     *
     * @param {string} params.organizationId - Organization ID
     * @throws {AppwriteException}
     * @returns {Promise<Models.CreditAvailable>}
     */
    getAvailableCredits(params: {
        organizationId: string;
    }): Promise<Models.CreditAvailable>;
    /**
     * Get total available valid credits for an organization.
     *
     * @param {string} organizationId - Organization ID
     * @throws {AppwriteException}
     * @returns {Promise<Models.CreditAvailable>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getAvailableCredits(
        organizationId: string,
    ): Promise<Models.CreditAvailable>;
    getAvailableCredits(
        paramsOrFirst: { organizationId: string } | string,
    ): Promise<Models.CreditAvailable> {
        let params: { organizationId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { organizationId: string };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
            };
        }

        const organizationId = params.organizationId;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        const apiPath =
            '/organizations/{organizationId}/credits/available'.replace(
                '{organizationId}',
                encodePath(organizationId),
            );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'creditAvailable',
            models: {
                creditAvailable: {
                    defaults: {
                        available: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get credit details.
     *
     * @param {string} params.organizationId - Organization ID
     * @param {string} params.creditId - Credit Unique ID
     * @throws {AppwriteException}
     * @returns {Promise<Models.Credit>}
     */
    getCredit(params: {
        organizationId: string;
        creditId: string;
    }): Promise<Models.Credit>;
    /**
     * Get credit details.
     *
     * @param {string} organizationId - Organization ID
     * @param {string} creditId - Credit Unique ID
     * @throws {AppwriteException}
     * @returns {Promise<Models.Credit>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getCredit(organizationId: string, creditId: string): Promise<Models.Credit>;
    getCredit(
        paramsOrFirst: { organizationId: string; creditId: string } | string,
        ...rest: [string?]
    ): Promise<Models.Credit> {
        let params: { organizationId: string; creditId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                creditId: string;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                creditId: rest[0] as string,
            };
        }

        const organizationId = params.organizationId;
        const creditId = params.creditId;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        if (typeof creditId === 'undefined' || creditId === '') {
            throw new AppwriteException(
                'Missing required parameter: "creditId"',
            );
        }
        const apiPath = '/organizations/{organizationId}/credits/{creditId}'
            .replace('{organizationId}', encodePath(organizationId))
            .replace('{creditId}', encodePath(creditId));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'credit',
            models: {
                credit: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        $permissions: [],
                        couponId: '',
                        userId: '',
                        teamId: '',
                        credits: 0,
                        total: 0,
                        expiration: '',
                        status: '',
                        currency: 'USD',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get estimation for deleting an organization.
     *
     * @param {string} params.organizationId - Team ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.EstimationDeleteOrganization>}
     */
    estimationDeleteOrganization(params: {
        organizationId: string;
    }): Promise<Models.EstimationDeleteOrganization>;
    /**
     * Get estimation for deleting an organization.
     *
     * @param {string} organizationId - Team ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.EstimationDeleteOrganization>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    estimationDeleteOrganization(
        organizationId: string,
    ): Promise<Models.EstimationDeleteOrganization>;
    estimationDeleteOrganization(
        paramsOrFirst: { organizationId: string } | string,
    ): Promise<Models.EstimationDeleteOrganization> {
        let params: { organizationId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { organizationId: string };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
            };
        }

        const organizationId = params.organizationId;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        const apiPath =
            '/organizations/{organizationId}/estimations/delete-organization'.replace(
                '{organizationId}',
                encodePath(organizationId),
            );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'estimationDeleteOrganization',
            models: {
                estimationDeleteOrganization: {
                    defaults: {
                        unpaidInvoices: [],
                    },
                    properties: {
                        unpaidInvoices: {
                            items: 'invoice',
                        },
                    },
                },
                invoice: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        $permissions: [],
                        teamId: '',
                        aggregationId: '',
                        plan: 'tier-0',
                        items: [],
                        usage: [],
                        amount: 0,
                        tax: 0,
                        taxAmount: 0,
                        vat: 0,
                        vatAmount: 0,
                        grossAmount: 0,
                        creditsUsed: 0,
                        currency: 'USD',
                        status: '',
                        type: 'subscription',
                        from: '',
                        to: '',
                    },
                    properties: {
                        items: {
                            items: 'invoiceItem',
                        },
                        usage: {
                            items: 'usageResources',
                        },
                    },
                },
                invoiceItem: {
                    defaults: {
                        type: '',
                        description: '',
                        amount: 0,
                    },
                },
                usageResources: {
                    defaults: {
                        name: '',
                        value: 0,
                        amount: 0,
                        rate: 0,
                        desc: '',
                        resourceId: '',
                        type: '',
                        specification: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get estimation for updating the organization plan.
     *
     * @param {string} params.organizationId - Organization ID
     * @param {string} params.billingPlan - Organization billing plan chosen
     * @param {string[]} params.invites - Additional member invites
     * @param {string | null} params.couponId - Coupon id
     * @param {string | null} params.currency - ISO 4217 currency to quote a paid plan in, one the plan is priced in. Defaults to the organization's currency, which is USD unless another was chosen. An organization that has paid an invoice is quoted in its own currency.
     * @throws {AppwriteException}
     * @returns {Promise<Models.EstimationUpdatePlan>}
     */
    estimationUpdatePlan(params: {
        organizationId: string;
        billingPlan: string;
        invites?: string[];
        couponId?: string | null;
        currency?: string | null;
    }): Promise<Models.EstimationUpdatePlan>;
    /**
     * Get estimation for updating the organization plan.
     *
     * @param {string} organizationId - Organization ID
     * @param {string} billingPlan - Organization billing plan chosen
     * @param {string[]} invites - Additional member invites
     * @param {string | null} couponId - Coupon id
     * @param {string | null} currency - ISO 4217 currency to quote a paid plan in, one the plan is priced in. Defaults to the organization's currency, which is USD unless another was chosen. An organization that has paid an invoice is quoted in its own currency.
     * @throws {AppwriteException}
     * @returns {Promise<Models.EstimationUpdatePlan>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    estimationUpdatePlan(
        organizationId: string,
        billingPlan: string,
        invites?: string[],
        couponId?: string | null,
        currency?: string | null,
    ): Promise<Models.EstimationUpdatePlan>;
    estimationUpdatePlan(
        paramsOrFirst:
            | {
                  organizationId: string;
                  billingPlan: string;
                  invites?: string[];
                  couponId?: string | null;
                  currency?: string | null;
              }
            | string,
        ...rest: [string?, string[]?, (string | null)?, (string | null)?]
    ): Promise<Models.EstimationUpdatePlan> {
        let params: {
            organizationId: string;
            billingPlan: string;
            invites?: string[];
            couponId?: string | null;
            currency?: string | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                billingPlan: string;
                invites?: string[];
                couponId?: string | null;
                currency?: string | null;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                billingPlan: rest[0] as string,
                invites: rest[1] as string[],
                couponId: rest[2] as string | null,
                currency: rest[3] as string | null,
            };
        }

        const organizationId = params.organizationId;
        const billingPlan = params.billingPlan;
        const invites = params.invites;
        const couponId = params.couponId;
        const currency = params.currency;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        if (typeof billingPlan === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "billingPlan"',
            );
        }
        const apiPath =
            '/organizations/{organizationId}/estimations/update-plan'.replace(
                '{organizationId}',
                encodePath(organizationId),
            );
        const apiPayload: Payload = {};
        if (typeof billingPlan !== 'undefined') {
            apiPayload['billingPlan'] = billingPlan;
        }
        if (typeof invites !== 'undefined') {
            apiPayload['invites'] = invites;
        }
        if (typeof couponId !== 'undefined') {
            apiPayload['couponId'] = couponId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'estimationUpdatePlan',
            models: {
                estimationUpdatePlan: {
                    defaults: {
                        amount: 0,
                        grossAmount: 0,
                        credits: 0,
                        items: [],
                        discounts: [],
                        trialDays: 0,
                        recurringCharge: 0,
                        recurringInterval: '',
                        currency: 'USD',
                        organizationCredits: 0,
                    },
                    properties: {
                        items: {
                            items: 'estimation_item',
                        },
                        discounts: {
                            items: 'estimation_item',
                        },
                    },
                },
                estimation_item: {
                    defaults: {
                        label: '',
                        value: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Submit feedback about downgrading from a paid plan to a lower tier. This helps the team understand user experience and improve the platform.
     *
     *
     * @param {string} params.organizationId - Organization Unique ID
     * @param {string} params.reason - Feedback reason
     * @param {string} params.message - Feedback message
     * @param {string} params.fromPlanId - Plan downgrading from
     * @param {string} params.toPlanId - Plan downgrading to
     * @param {number | null} params.score - How likely the user is to recommend Appwrite, from 1 to 5.
     * @throws {AppwriteException}
     * @returns {Promise<Models.DowngradeFeedback>}
     */
    createDowngradeFeedback(params: {
        organizationId: string;
        reason: string;
        message: string;
        fromPlanId: string;
        toPlanId: string;
        score?: number | null;
    }): Promise<Models.DowngradeFeedback>;
    /**
     * Submit feedback about downgrading from a paid plan to a lower tier. This helps the team understand user experience and improve the platform.
     *
     *
     * @param {string} organizationId - Organization Unique ID
     * @param {string} reason - Feedback reason
     * @param {string} message - Feedback message
     * @param {string} fromPlanId - Plan downgrading from
     * @param {string} toPlanId - Plan downgrading to
     * @param {number | null} score - How likely the user is to recommend Appwrite, from 1 to 5.
     * @throws {AppwriteException}
     * @returns {Promise<Models.DowngradeFeedback>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createDowngradeFeedback(
        organizationId: string,
        reason: string,
        message: string,
        fromPlanId: string,
        toPlanId: string,
        score?: number | null,
    ): Promise<Models.DowngradeFeedback>;
    createDowngradeFeedback(
        paramsOrFirst:
            | {
                  organizationId: string;
                  reason: string;
                  message: string;
                  fromPlanId: string;
                  toPlanId: string;
                  score?: number | null;
              }
            | string,
        ...rest: [string?, string?, string?, string?, (number | null)?]
    ): Promise<Models.DowngradeFeedback> {
        let params: {
            organizationId: string;
            reason: string;
            message: string;
            fromPlanId: string;
            toPlanId: string;
            score?: number | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                reason: string;
                message: string;
                fromPlanId: string;
                toPlanId: string;
                score?: number | null;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                reason: rest[0] as string,
                message: rest[1] as string,
                fromPlanId: rest[2] as string,
                toPlanId: rest[3] as string,
                score: rest[4] as number | null,
            };
        }

        const organizationId = params.organizationId;
        const reason = params.reason;
        const message = params.message;
        const fromPlanId = params.fromPlanId;
        const toPlanId = params.toPlanId;
        const score = params.score;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        if (typeof reason === 'undefined') {
            throw new AppwriteException('Missing required parameter: "reason"');
        }
        if (typeof message === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "message"',
            );
        }
        if (typeof fromPlanId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "fromPlanId"',
            );
        }
        if (typeof toPlanId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "toPlanId"',
            );
        }
        const apiPath =
            '/organizations/{organizationId}/feedbacks/downgrade'.replace(
                '{organizationId}',
                encodePath(organizationId),
            );
        const apiPayload: Payload = {};
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
        }
        if (typeof message !== 'undefined') {
            apiPayload['message'] = message;
        }
        if (typeof fromPlanId !== 'undefined') {
            apiPayload['fromPlanId'] = fromPlanId;
        }
        if (typeof toPlanId !== 'undefined') {
            apiPayload['toPlanId'] = toPlanId;
        }
        if (typeof score !== 'undefined') {
            apiPayload['score'] = score;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'downgradeFeedback',
            models: {
                downgradeFeedback: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        title: '',
                        message: '',
                        fromPlanId: '',
                        toPlanId: '',
                        teamId: '',
                        userId: '',
                        version: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * List all invoices for an organization.
     *
     * @param {string} params.organizationId - Organization ID
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/databases#querying-documents). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: teamId, aggregationId, type, amount, currency, from, to, dueAt, attempts, status, grossAmount
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.InvoiceList>}
     */
    listInvoices(params: {
        organizationId: string;
        queries?: string[];
        total?: boolean;
    }): Promise<Models.InvoiceList>;
    /**
     * List all invoices for an organization.
     *
     * @param {string} organizationId - Organization ID
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/databases#querying-documents). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: teamId, aggregationId, type, amount, currency, from, to, dueAt, attempts, status, grossAmount
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.InvoiceList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listInvoices(
        organizationId: string,
        queries?: string[],
        total?: boolean,
    ): Promise<Models.InvoiceList>;
    listInvoices(
        paramsOrFirst:
            | { organizationId: string; queries?: string[]; total?: boolean }
            | string,
        ...rest: [string[]?, boolean?]
    ): Promise<Models.InvoiceList> {
        let params: {
            organizationId: string;
            queries?: string[];
            total?: boolean;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                queries?: string[];
                total?: boolean;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                queries: rest[0] as string[],
                total: rest[1] as boolean,
            };
        }

        const organizationId = params.organizationId;
        const queries = params.queries;
        const total = params.total;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        const apiPath = '/organizations/{organizationId}/invoices'.replace(
            '{organizationId}',
            encodePath(organizationId),
        );
        const apiPayload: Payload = {};
        if (typeof queries !== 'undefined') {
            apiPayload['queries'] = queries;
        }
        if (typeof total !== 'undefined') {
            apiPayload['total'] = total;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'invoiceList',
            models: {
                invoiceList: {
                    defaults: {
                        total: 0,
                        invoices: [],
                    },
                    properties: {
                        invoices: {
                            items: 'invoice',
                        },
                    },
                },
                invoice: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        $permissions: [],
                        teamId: '',
                        aggregationId: '',
                        plan: 'tier-0',
                        items: [],
                        usage: [],
                        amount: 0,
                        tax: 0,
                        taxAmount: 0,
                        vat: 0,
                        vatAmount: 0,
                        grossAmount: 0,
                        creditsUsed: 0,
                        currency: 'USD',
                        status: '',
                        type: 'subscription',
                        from: '',
                        to: '',
                    },
                    properties: {
                        items: {
                            items: 'invoiceItem',
                        },
                        usage: {
                            items: 'usageResources',
                        },
                    },
                },
                invoiceItem: {
                    defaults: {
                        type: '',
                        description: '',
                        amount: 0,
                    },
                },
                usageResources: {
                    defaults: {
                        name: '',
                        value: 0,
                        amount: 0,
                        rate: 0,
                        desc: '',
                        resourceId: '',
                        type: '',
                        specification: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get an invoice by its unique ID.
     *
     * @param {string} params.organizationId - Organization ID
     * @param {string} params.invoiceId - Invoice unique ID
     * @throws {AppwriteException}
     * @returns {Promise<Models.Invoice>}
     */
    getInvoice(params: {
        organizationId: string;
        invoiceId: string;
    }): Promise<Models.Invoice>;
    /**
     * Get an invoice by its unique ID.
     *
     * @param {string} organizationId - Organization ID
     * @param {string} invoiceId - Invoice unique ID
     * @throws {AppwriteException}
     * @returns {Promise<Models.Invoice>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getInvoice(
        organizationId: string,
        invoiceId: string,
    ): Promise<Models.Invoice>;
    getInvoice(
        paramsOrFirst: { organizationId: string; invoiceId: string } | string,
        ...rest: [string?]
    ): Promise<Models.Invoice> {
        let params: { organizationId: string; invoiceId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                invoiceId: string;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                invoiceId: rest[0] as string,
            };
        }

        const organizationId = params.organizationId;
        const invoiceId = params.invoiceId;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        if (typeof invoiceId === 'undefined' || invoiceId === '') {
            throw new AppwriteException(
                'Missing required parameter: "invoiceId"',
            );
        }
        const apiPath = '/organizations/{organizationId}/invoices/{invoiceId}'
            .replace('{organizationId}', encodePath(organizationId))
            .replace('{invoiceId}', encodePath(invoiceId));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'invoice',
            models: {
                invoice: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        $permissions: [],
                        teamId: '',
                        aggregationId: '',
                        plan: 'tier-0',
                        items: [],
                        usage: [],
                        amount: 0,
                        tax: 0,
                        taxAmount: 0,
                        vat: 0,
                        vatAmount: 0,
                        grossAmount: 0,
                        creditsUsed: 0,
                        currency: 'USD',
                        status: '',
                        type: 'subscription',
                        from: '',
                        to: '',
                    },
                    properties: {
                        items: {
                            items: 'invoiceItem',
                        },
                        usage: {
                            items: 'usageResources',
                        },
                    },
                },
                invoiceItem: {
                    defaults: {
                        type: '',
                        description: '',
                        amount: 0,
                    },
                },
                usageResources: {
                    defaults: {
                        name: '',
                        value: 0,
                        amount: 0,
                        rate: 0,
                        desc: '',
                        resourceId: '',
                        type: '',
                        specification: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Download invoice in PDF
     *
     * @param {string} params.organizationId - Organization ID
     * @param {string} params.invoiceId - Invoice unique ID
     * @throws {AppwriteException}
     * @returns {string}
     */
    getInvoiceDownload(params: {
        organizationId: string;
        invoiceId: string;
    }): string;
    /**
     * Download invoice in PDF
     *
     * @param {string} organizationId - Organization ID
     * @param {string} invoiceId - Invoice unique ID
     * @throws {AppwriteException}
     * @returns {string}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getInvoiceDownload(organizationId: string, invoiceId: string): string;
    getInvoiceDownload(
        paramsOrFirst: { organizationId: string; invoiceId: string } | string,
        ...rest: [string?]
    ): string {
        let params: { organizationId: string; invoiceId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                invoiceId: string;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                invoiceId: rest[0] as string,
            };
        }

        const organizationId = params.organizationId;
        const invoiceId = params.invoiceId;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        if (typeof invoiceId === 'undefined' || invoiceId === '') {
            throw new AppwriteException(
                'Missing required parameter: "invoiceId"',
            );
        }
        const apiPath =
            '/organizations/{organizationId}/invoices/{invoiceId}/download'
                .replace('{organizationId}', encodePath(organizationId))
                .replace('{invoiceId}', encodePath(invoiceId));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        apiPayload['project'] = this.client.config.project;
        apiPayload['impersonateuserid'] = this.client.config.impersonateuserid;
        if (this.client.config.environment) {
            apiPayload['environment'] = this.client.config.environment;
        }

        for (const [key, value] of Object.entries(Client.flatten(apiPayload))) {
            uri.searchParams.append(key, value);
        }

        return uri.toString();
    }

    /**
     * Initiate payment for failed invoice to pay live from console
     *
     * @param {string} params.organizationId - Organization ID
     * @param {string} params.invoiceId - Invoice unique ID
     * @param {string} params.paymentMethodId - Payment method ID
     * @throws {AppwriteException}
     * @returns {Promise<Models.Invoice>}
     */
    createInvoicePayment(params: {
        organizationId: string;
        invoiceId: string;
        paymentMethodId: string;
    }): Promise<Models.Invoice>;
    /**
     * Initiate payment for failed invoice to pay live from console
     *
     * @param {string} organizationId - Organization ID
     * @param {string} invoiceId - Invoice unique ID
     * @param {string} paymentMethodId - Payment method ID
     * @throws {AppwriteException}
     * @returns {Promise<Models.Invoice>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createInvoicePayment(
        organizationId: string,
        invoiceId: string,
        paymentMethodId: string,
    ): Promise<Models.Invoice>;
    createInvoicePayment(
        paramsOrFirst:
            | {
                  organizationId: string;
                  invoiceId: string;
                  paymentMethodId: string;
              }
            | string,
        ...rest: [string?, string?]
    ): Promise<Models.Invoice> {
        let params: {
            organizationId: string;
            invoiceId: string;
            paymentMethodId: string;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                invoiceId: string;
                paymentMethodId: string;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                invoiceId: rest[0] as string,
                paymentMethodId: rest[1] as string,
            };
        }

        const organizationId = params.organizationId;
        const invoiceId = params.invoiceId;
        const paymentMethodId = params.paymentMethodId;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        if (typeof invoiceId === 'undefined' || invoiceId === '') {
            throw new AppwriteException(
                'Missing required parameter: "invoiceId"',
            );
        }
        if (typeof paymentMethodId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "paymentMethodId"',
            );
        }
        const apiPath =
            '/organizations/{organizationId}/invoices/{invoiceId}/payments'
                .replace('{organizationId}', encodePath(organizationId))
                .replace('{invoiceId}', encodePath(invoiceId));
        const apiPayload: Payload = {};
        if (typeof paymentMethodId !== 'undefined') {
            apiPayload['paymentMethodId'] = paymentMethodId;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'invoice',
            models: {
                invoice: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        $permissions: [],
                        teamId: '',
                        aggregationId: '',
                        plan: 'tier-0',
                        items: [],
                        usage: [],
                        amount: 0,
                        tax: 0,
                        taxAmount: 0,
                        vat: 0,
                        vatAmount: 0,
                        grossAmount: 0,
                        creditsUsed: 0,
                        currency: 'USD',
                        status: '',
                        type: 'subscription',
                        from: '',
                        to: '',
                    },
                    properties: {
                        items: {
                            items: 'invoiceItem',
                        },
                        usage: {
                            items: 'usageResources',
                        },
                    },
                },
                invoiceItem: {
                    defaults: {
                        type: '',
                        description: '',
                        amount: 0,
                    },
                },
                usageResources: {
                    defaults: {
                        name: '',
                        value: 0,
                        amount: 0,
                        rate: 0,
                        desc: '',
                        resourceId: '',
                        type: '',
                        specification: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Validates the payment linked with the invoice and updates the invoice status if the payment status is changed.
     *
     * @param {string} params.organizationId - Organization ID
     * @param {string} params.invoiceId - Invoice unique ID
     * @throws {AppwriteException}
     * @returns {Promise<Models.Invoice>}
     */
    validateInvoice(params: {
        organizationId: string;
        invoiceId: string;
    }): Promise<Models.Invoice>;
    /**
     * Validates the payment linked with the invoice and updates the invoice status if the payment status is changed.
     *
     * @param {string} organizationId - Organization ID
     * @param {string} invoiceId - Invoice unique ID
     * @throws {AppwriteException}
     * @returns {Promise<Models.Invoice>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    validateInvoice(
        organizationId: string,
        invoiceId: string,
    ): Promise<Models.Invoice>;
    validateInvoice(
        paramsOrFirst: { organizationId: string; invoiceId: string } | string,
        ...rest: [string?]
    ): Promise<Models.Invoice> {
        let params: { organizationId: string; invoiceId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                invoiceId: string;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                invoiceId: rest[0] as string,
            };
        }

        const organizationId = params.organizationId;
        const invoiceId = params.invoiceId;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        if (typeof invoiceId === 'undefined' || invoiceId === '') {
            throw new AppwriteException(
                'Missing required parameter: "invoiceId"',
            );
        }
        const apiPath =
            '/organizations/{organizationId}/invoices/{invoiceId}/status'
                .replace('{organizationId}', encodePath(organizationId))
                .replace('{invoiceId}', encodePath(invoiceId));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'invoice',
            models: {
                invoice: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        $permissions: [],
                        teamId: '',
                        aggregationId: '',
                        plan: 'tier-0',
                        items: [],
                        usage: [],
                        amount: 0,
                        tax: 0,
                        taxAmount: 0,
                        vat: 0,
                        vatAmount: 0,
                        grossAmount: 0,
                        creditsUsed: 0,
                        currency: 'USD',
                        status: '',
                        type: 'subscription',
                        from: '',
                        to: '',
                    },
                    properties: {
                        items: {
                            items: 'invoiceItem',
                        },
                        usage: {
                            items: 'usageResources',
                        },
                    },
                },
                invoiceItem: {
                    defaults: {
                        type: '',
                        description: '',
                        amount: 0,
                    },
                },
                usageResources: {
                    defaults: {
                        name: '',
                        value: 0,
                        amount: 0,
                        rate: 0,
                        desc: '',
                        resourceId: '',
                        type: '',
                        specification: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * View invoice in PDF
     *
     * @param {string} params.organizationId - Organization ID
     * @param {string} params.invoiceId - Invoice unique ID
     * @throws {AppwriteException}
     * @returns {string}
     */
    getInvoiceView(params: {
        organizationId: string;
        invoiceId: string;
    }): string;
    /**
     * View invoice in PDF
     *
     * @param {string} organizationId - Organization ID
     * @param {string} invoiceId - Invoice unique ID
     * @throws {AppwriteException}
     * @returns {string}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getInvoiceView(organizationId: string, invoiceId: string): string;
    getInvoiceView(
        paramsOrFirst: { organizationId: string; invoiceId: string } | string,
        ...rest: [string?]
    ): string {
        let params: { organizationId: string; invoiceId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                invoiceId: string;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                invoiceId: rest[0] as string,
            };
        }

        const organizationId = params.organizationId;
        const invoiceId = params.invoiceId;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        if (typeof invoiceId === 'undefined' || invoiceId === '') {
            throw new AppwriteException(
                'Missing required parameter: "invoiceId"',
            );
        }
        const apiPath =
            '/organizations/{organizationId}/invoices/{invoiceId}/view'
                .replace('{organizationId}', encodePath(organizationId))
                .replace('{invoiceId}', encodePath(invoiceId));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        apiPayload['project'] = this.client.config.project;
        apiPayload['impersonateuserid'] = this.client.config.impersonateuserid;
        if (this.client.config.environment) {
            apiPayload['environment'] = this.client.config.environment;
        }

        for (const [key, value] of Object.entries(Client.flatten(apiPayload))) {
            uri.searchParams.append(key, value);
        }

        return uri.toString();
    }

    /**
     * List the monitors across the organization: its projects' monitors and the budget monitors its budget settings create. You see a project's monitors when your role reads that project's monitors, and budget monitors when it reads billing. Use queries to filter by type, for example `Query.equal('type', ['budget'])`.
     *
     * @param {string} params.organizationId - Organization ID.
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: name, type, resourceType, resourceId, enabled, severity, escalationId, status, evaluatedAt, triggeredAt, search
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.MonitorList>}
     */
    listMonitors(params: {
        organizationId: string;
        queries?: string[];
        total?: boolean;
    }): Promise<Models.MonitorList>;
    /**
     * List the monitors across the organization: its projects' monitors and the budget monitors its budget settings create. You see a project's monitors when your role reads that project's monitors, and budget monitors when it reads billing. Use queries to filter by type, for example `Query.equal('type', ['budget'])`.
     *
     * @param {string} organizationId - Organization ID.
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: name, type, resourceType, resourceId, enabled, severity, escalationId, status, evaluatedAt, triggeredAt, search
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.MonitorList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listMonitors(
        organizationId: string,
        queries?: string[],
        total?: boolean,
    ): Promise<Models.MonitorList>;
    listMonitors(
        paramsOrFirst:
            | { organizationId: string; queries?: string[]; total?: boolean }
            | string,
        ...rest: [string[]?, boolean?]
    ): Promise<Models.MonitorList> {
        let params: {
            organizationId: string;
            queries?: string[];
            total?: boolean;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                queries?: string[];
                total?: boolean;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                queries: rest[0] as string[],
                total: rest[1] as boolean,
            };
        }

        const organizationId = params.organizationId;
        const queries = params.queries;
        const total = params.total;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        const apiPath = '/organizations/{organizationId}/monitors'.replace(
            '{organizationId}',
            encodePath(organizationId),
        );
        const apiPayload: Payload = {};
        if (typeof queries !== 'undefined') {
            apiPayload['queries'] = queries;
        }
        if (typeof total !== 'undefined') {
            apiPayload['total'] = total;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'monitorList',
            models: {
                monitorList: {
                    defaults: {
                        total: 0,
                        monitors: [],
                    },
                    properties: {
                        monitors: {
                            items: 'monitor',
                        },
                    },
                },
                monitor: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        projectId: '',
                        rules: [],
                        type: 'usage',
                        resourceType: 'project',
                        resourceId: '',
                        window: 3600,
                        cooldown: 3600,
                        enabled: true,
                        notify: ['owner'],
                        escalationId: '',
                        severity: 'warning',
                        status: 'ok',
                        alertId: '',
                        interval: 0,
                        timeout: 0,
                        url: '',
                        body: '',
                        domain: '',
                        resolver: '',
                        host: '',
                        port: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get one of the organization's monitors by its unique ID, with its state as of its last evaluation.
     *
     * @param {string} params.organizationId - Organization ID.
     * @param {string} params.monitorId - Monitor ID.
     * @param {string} params.projectId - ID of the project the monitor belongs to, as a monitor ID is unique within its project only. Leave empty for an organization monitor, such as a budget monitor, or the oldest monitor of the organization with that ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Monitor>}
     */
    getMonitor(params: {
        organizationId: string;
        monitorId: string;
        projectId?: string;
    }): Promise<Models.Monitor>;
    /**
     * Get one of the organization's monitors by its unique ID, with its state as of its last evaluation.
     *
     * @param {string} organizationId - Organization ID.
     * @param {string} monitorId - Monitor ID.
     * @param {string} projectId - ID of the project the monitor belongs to, as a monitor ID is unique within its project only. Leave empty for an organization monitor, such as a budget monitor, or the oldest monitor of the organization with that ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Monitor>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getMonitor(
        organizationId: string,
        monitorId: string,
        projectId?: string,
    ): Promise<Models.Monitor>;
    getMonitor(
        paramsOrFirst:
            | { organizationId: string; monitorId: string; projectId?: string }
            | string,
        ...rest: [string?, string?]
    ): Promise<Models.Monitor> {
        let params: {
            organizationId: string;
            monitorId: string;
            projectId?: string;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                monitorId: string;
                projectId?: string;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                monitorId: rest[0] as string,
                projectId: rest[1] as string,
            };
        }

        const organizationId = params.organizationId;
        const monitorId = params.monitorId;
        const projectId = params.projectId;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        if (typeof monitorId === 'undefined' || monitorId === '') {
            throw new AppwriteException(
                'Missing required parameter: "monitorId"',
            );
        }
        const apiPath = '/organizations/{organizationId}/monitors/{monitorId}'
            .replace('{organizationId}', encodePath(organizationId))
            .replace('{monitorId}', encodePath(monitorId));
        const apiPayload: Payload = {};
        if (typeof projectId !== 'undefined') {
            apiPayload['projectId'] = projectId;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'monitor',
            models: {
                monitor: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        projectId: '',
                        rules: [],
                        type: 'usage',
                        resourceType: 'project',
                        resourceId: '',
                        window: 3600,
                        cooldown: 3600,
                        enabled: true,
                        notify: ['owner'],
                        escalationId: '',
                        severity: 'warning',
                        status: 'ok',
                        alertId: '',
                        interval: 0,
                        timeout: 0,
                        url: '',
                        body: '',
                        domain: '',
                        resolver: '',
                        host: '',
                        port: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Set a organization's default payment method.
     *
     * @param {string} params.organizationId - Organization ID
     * @param {string} params.paymentMethodId - Unique ID of payment method
     * @throws {AppwriteException}
     * @returns {Promise<Models.Organization<Preferences>>}
     */
    setDefaultPaymentMethod<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params: {
        organizationId: string;
        paymentMethodId: string;
    }): Promise<Models.Organization<Preferences>>;
    /**
     * Set a organization's default payment method.
     *
     * @param {string} organizationId - Organization ID
     * @param {string} paymentMethodId - Unique ID of payment method
     * @throws {AppwriteException}
     * @returns {Promise<Models.Organization<Preferences>>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    setDefaultPaymentMethod<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        organizationId: string,
        paymentMethodId: string,
    ): Promise<Models.Organization<Preferences>>;
    setDefaultPaymentMethod<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        paramsOrFirst:
            { organizationId: string; paymentMethodId: string } | string,
        ...rest: [string?]
    ): Promise<Models.Organization<Preferences>> {
        let params: { organizationId: string; paymentMethodId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                paymentMethodId: string;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                paymentMethodId: rest[0] as string,
            };
        }

        const organizationId = params.organizationId;
        const paymentMethodId = params.paymentMethodId;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        if (typeof paymentMethodId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "paymentMethodId"',
            );
        }
        const apiPath =
            '/organizations/{organizationId}/payment-method'.replace(
                '{organizationId}',
                encodePath(organizationId),
            );
        const apiPayload: Payload = {};
        if (typeof paymentMethodId !== 'undefined') {
            apiPayload['paymentMethodId'] = paymentMethodId;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'organization',
            models: {
                organization: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        total: 0,
                        budgetAlerts: [75],
                        budgetNotify: ['owner', 'billing'],
                        budgetCritical: [],
                        reviewCreditsOverage: true,
                        billingPlan: 'tier-0',
                        billingPlanId: 'tier-0',
                        billingCurrency: 'USD',
                        billingEmail: '',
                        status: 'draft',
                        markedForDeletion: false,
                        ssoRequired: false,
                        ssoDuration: 86400,
                        platform: 'appwrite',
                        projects: [],
                        domainClaim: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Delete the default payment method for an organization.
     *
     * @param {string} params.organizationId - Organization ID
     * @throws {AppwriteException}
     * @returns {Promise<Models.Organization<Preferences>>}
     */
    deleteDefaultPaymentMethod<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params: {
        organizationId: string;
    }): Promise<Models.Organization<Preferences>>;
    /**
     * Delete the default payment method for an organization.
     *
     * @param {string} organizationId - Organization ID
     * @throws {AppwriteException}
     * @returns {Promise<Models.Organization<Preferences>>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deleteDefaultPaymentMethod<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(organizationId: string): Promise<Models.Organization<Preferences>>;
    deleteDefaultPaymentMethod<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        paramsOrFirst: { organizationId: string } | string,
    ): Promise<Models.Organization<Preferences>> {
        let params: { organizationId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { organizationId: string };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
            };
        }

        const organizationId = params.organizationId;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        const apiPath =
            '/organizations/{organizationId}/payment-method'.replace(
                '{organizationId}',
                encodePath(organizationId),
            );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('delete', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'organization',
            models: {
                organization: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        total: 0,
                        budgetAlerts: [75],
                        budgetNotify: ['owner', 'billing'],
                        budgetCritical: [],
                        reviewCreditsOverage: true,
                        billingPlan: 'tier-0',
                        billingPlanId: 'tier-0',
                        billingCurrency: 'USD',
                        billingEmail: '',
                        status: 'draft',
                        markedForDeletion: false,
                        ssoRequired: false,
                        ssoDuration: 86400,
                        platform: 'appwrite',
                        projects: [],
                        domainClaim: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Set an organization's backup payment method.
     *
     *
     * @param {string} params.organizationId - Organization ID
     * @param {string} params.paymentMethodId - Unique ID of payment method
     * @throws {AppwriteException}
     * @returns {Promise<Models.Organization<Preferences>>}
     */
    setBackupPaymentMethod<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params: {
        organizationId: string;
        paymentMethodId: string;
    }): Promise<Models.Organization<Preferences>>;
    /**
     * Set an organization's backup payment method.
     *
     *
     * @param {string} organizationId - Organization ID
     * @param {string} paymentMethodId - Unique ID of payment method
     * @throws {AppwriteException}
     * @returns {Promise<Models.Organization<Preferences>>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    setBackupPaymentMethod<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        organizationId: string,
        paymentMethodId: string,
    ): Promise<Models.Organization<Preferences>>;
    setBackupPaymentMethod<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        paramsOrFirst:
            { organizationId: string; paymentMethodId: string } | string,
        ...rest: [string?]
    ): Promise<Models.Organization<Preferences>> {
        let params: { organizationId: string; paymentMethodId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                paymentMethodId: string;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                paymentMethodId: rest[0] as string,
            };
        }

        const organizationId = params.organizationId;
        const paymentMethodId = params.paymentMethodId;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        if (typeof paymentMethodId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "paymentMethodId"',
            );
        }
        const apiPath =
            '/organizations/{organizationId}/payment-method/backup'.replace(
                '{organizationId}',
                encodePath(organizationId),
            );
        const apiPayload: Payload = {};
        if (typeof paymentMethodId !== 'undefined') {
            apiPayload['paymentMethodId'] = paymentMethodId;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'organization',
            models: {
                organization: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        total: 0,
                        budgetAlerts: [75],
                        budgetNotify: ['owner', 'billing'],
                        budgetCritical: [],
                        reviewCreditsOverage: true,
                        billingPlan: 'tier-0',
                        billingPlanId: 'tier-0',
                        billingCurrency: 'USD',
                        billingEmail: '',
                        status: 'draft',
                        markedForDeletion: false,
                        ssoRequired: false,
                        ssoDuration: 86400,
                        platform: 'appwrite',
                        projects: [],
                        domainClaim: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Delete a backup payment method for an organization.
     *
     * @param {string} params.organizationId - Organization ID
     * @throws {AppwriteException}
     * @returns {Promise<Models.Organization<Preferences>>}
     */
    deleteBackupPaymentMethod<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params: {
        organizationId: string;
    }): Promise<Models.Organization<Preferences>>;
    /**
     * Delete a backup payment method for an organization.
     *
     * @param {string} organizationId - Organization ID
     * @throws {AppwriteException}
     * @returns {Promise<Models.Organization<Preferences>>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deleteBackupPaymentMethod<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(organizationId: string): Promise<Models.Organization<Preferences>>;
    deleteBackupPaymentMethod<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        paramsOrFirst: { organizationId: string } | string,
    ): Promise<Models.Organization<Preferences>> {
        let params: { organizationId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { organizationId: string };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
            };
        }

        const organizationId = params.organizationId;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        const apiPath =
            '/organizations/{organizationId}/payment-method/backup'.replace(
                '{organizationId}',
                encodePath(organizationId),
            );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('delete', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'organization',
            models: {
                organization: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        total: 0,
                        budgetAlerts: [75],
                        budgetNotify: ['owner', 'billing'],
                        budgetCritical: [],
                        reviewCreditsOverage: true,
                        billingPlan: 'tier-0',
                        billingPlanId: 'tier-0',
                        billingCurrency: 'USD',
                        billingEmail: '',
                        status: 'draft',
                        markedForDeletion: false,
                        ssoRequired: false,
                        ssoDuration: 86400,
                        platform: 'appwrite',
                        projects: [],
                        domainClaim: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get an organization's payment method using it's payment method ID.
     *
     * @param {string} params.organizationId - Organization ID
     * @param {string} params.paymentMethodId - Unique ID of payment method
     * @throws {AppwriteException}
     * @returns {Promise<Models.PaymentMethod>}
     */
    getPaymentMethod(params: {
        organizationId: string;
        paymentMethodId: string;
    }): Promise<Models.PaymentMethod>;
    /**
     * Get an organization's payment method using it's payment method ID.
     *
     * @param {string} organizationId - Organization ID
     * @param {string} paymentMethodId - Unique ID of payment method
     * @throws {AppwriteException}
     * @returns {Promise<Models.PaymentMethod>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getPaymentMethod(
        organizationId: string,
        paymentMethodId: string,
    ): Promise<Models.PaymentMethod>;
    getPaymentMethod(
        paramsOrFirst:
            { organizationId: string; paymentMethodId: string } | string,
        ...rest: [string?]
    ): Promise<Models.PaymentMethod> {
        let params: { organizationId: string; paymentMethodId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                paymentMethodId: string;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                paymentMethodId: rest[0] as string,
            };
        }

        const organizationId = params.organizationId;
        const paymentMethodId = params.paymentMethodId;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        if (typeof paymentMethodId === 'undefined' || paymentMethodId === '') {
            throw new AppwriteException(
                'Missing required parameter: "paymentMethodId"',
            );
        }
        const apiPath =
            '/organizations/{organizationId}/payment-methods/{paymentMethodId}'
                .replace('{organizationId}', encodePath(organizationId))
                .replace('{paymentMethodId}', encodePath(paymentMethodId));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'paymentMethod',
            models: {
                paymentMethod: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        $permissions: [],
                        providerMethodId: '',
                        clientSecret: '',
                        providerUserId: '',
                        userId: '',
                        default: false,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get the details of the current billing plan for an organization.
     *
     * @param {string} params.organizationId - Organization Unique ID
     * @throws {AppwriteException}
     * @returns {Promise<Models.BillingPlan>}
     */
    getPlan(params: { organizationId: string }): Promise<Models.BillingPlan>;
    /**
     * Get the details of the current billing plan for an organization.
     *
     * @param {string} organizationId - Organization Unique ID
     * @throws {AppwriteException}
     * @returns {Promise<Models.BillingPlan>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getPlan(organizationId: string): Promise<Models.BillingPlan>;
    getPlan(
        paramsOrFirst: { organizationId: string } | string,
    ): Promise<Models.BillingPlan> {
        let params: { organizationId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { organizationId: string };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
            };
        }

        const organizationId = params.organizationId;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        const apiPath = '/organizations/{organizationId}/plan'.replace(
            '{organizationId}',
            encodePath(organizationId),
        );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'billingPlan',
            models: {
                billingPlan: {
                    defaults: {
                        $id: '',
                        name: '',
                        desc: '',
                        order: 0,
                        price: 0,
                        currency: 'USD',
                        prices: {},
                        trial: 0,
                        bandwidth: 0,
                        storage: 0,
                        imageTransformations: 0,
                        screenshotsGenerated: 0,
                        reviewCredits: 0,
                        webhooks: 0,
                        wafRules: 0,
                        environments: 0,
                        projects: 0,
                        platforms: 0,
                        users: 0,
                        teams: 0,
                        databases: 0,
                        databasesReads: 0,
                        databasesWrites: 0,
                        databasesBatchSize: 0,
                        buckets: 0,
                        fileSize: 0,
                        functions: 0,
                        sites: 0,
                        executions: 0,
                        executionsRetentionCount: 1000,
                        GBHours: 0,
                        realtime: 0,
                        realtimeMessages: 0,
                        messages: 0,
                        topics: 0,
                        authPhone: 0,
                        domains: 0,
                        analyticsProperties: 0,
                        usageLogs: 0,
                        projectInactivityDays: 0,
                        alertLimit: 80,
                        monitors: 0,
                        probes: 0,
                        monitorsAllowProbes: true,
                        alertInterval: 0,
                        probeInterval: 0,
                        escalations: 0,
                        escalationSteps: 0,
                        alertRetention: 0,
                        budgetCapEnabled: false,
                        customSmtp: false,
                        emailBranding: false,
                        requiresPaymentMethod: true,
                        requiresBillingAddress: false,
                        isAvailable: true,
                        selfService: true,
                        premiumSupport: true,
                        budgeting: true,
                        supportsMockNumbers: true,
                        supportsOrganizationRoles: true,
                        supportsCredits: false,
                        supportsDedicatedDatabases: false,
                        supportsAI: false,
                        supportsDisposableEmailValidation: false,
                        supportsCanonicalEmailValidation: false,
                        supportsFreeEmailValidation: false,
                        supportsCorporateEmailValidation: false,
                        supportsProjectSpecificRoles: false,
                        usagePerProject: true,
                        deploymentSize: 0,
                        buildSize: 0,
                        functionsIntervalMinimum: 0,
                        functionsAllowCron: true,
                        functionsAllowEmail: false,
                        databasesAllowEncrypt: false,
                        databaseComputeCredit: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update the billing plan for an organization.
     *
     * @param {string} params.organizationId - Organization Unique ID
     * @param {string} params.billingPlan - Organization billing plan chosen
     * @param {string | null} params.paymentMethodId - Payment method ID. Required when the plan requires one, including plans with a trial.
     * @param {string} params.billingAddressId - Unique ID of billing address. Deprecated: an organization without a billing address takes the payment method's own.
     * @param {string[]} params.invites - Additional member invites
     * @param {string | null} params.couponId - Coupon id
     * @param {string | null} params.taxId - Tax Id associated to billing.
     * @param {number | null} params.budget - Budget limit for additional usage set for the organization
     * @param {string | null} params.currency - ISO 4217 currency to bill a paid plan in, one the plan is priced in. Applies when the plan changes, and only until the organization's first paid invoice. Defaults to the organization's currency, which is USD unless another was chosen.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Organization<Preferences>>}
     */
    updatePlan<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params: {
        organizationId: string;
        billingPlan: string;
        paymentMethodId?: string | null;
        billingAddressId?: string;
        invites?: string[];
        couponId?: string | null;
        taxId?: string | null;
        budget?: number | null;
        currency?: string | null;
    }): Promise<Models.Organization<Preferences>>;
    /**
     * Update the billing plan for an organization.
     *
     * @param {string} organizationId - Organization Unique ID
     * @param {string} billingPlan - Organization billing plan chosen
     * @param {string | null} paymentMethodId - Payment method ID. Required when the plan requires one, including plans with a trial.
     * @param {string} billingAddressId - Unique ID of billing address. Deprecated: an organization without a billing address takes the payment method's own.
     * @param {string[]} invites - Additional member invites
     * @param {string | null} couponId - Coupon id
     * @param {string | null} taxId - Tax Id associated to billing.
     * @param {number | null} budget - Budget limit for additional usage set for the organization
     * @param {string | null} currency - ISO 4217 currency to bill a paid plan in, one the plan is priced in. Applies when the plan changes, and only until the organization's first paid invoice. Defaults to the organization's currency, which is USD unless another was chosen.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Organization<Preferences>>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updatePlan<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        organizationId: string,
        billingPlan: string,
        paymentMethodId?: string | null,
        billingAddressId?: string,
        invites?: string[],
        couponId?: string | null,
        taxId?: string | null,
        budget?: number | null,
        currency?: string | null,
    ): Promise<Models.Organization<Preferences>>;
    updatePlan<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        paramsOrFirst:
            | {
                  organizationId: string;
                  billingPlan: string;
                  paymentMethodId?: string | null;
                  billingAddressId?: string;
                  invites?: string[];
                  couponId?: string | null;
                  taxId?: string | null;
                  budget?: number | null;
                  currency?: string | null;
              }
            | string,
        ...rest: [
            string?,
            (string | null)?,
            string?,
            string[]?,
            (string | null)?,
            (string | null)?,
            (number | null)?,
            (string | null)?,
        ]
    ): Promise<Models.Organization<Preferences>> {
        let params: {
            organizationId: string;
            billingPlan: string;
            paymentMethodId?: string | null;
            billingAddressId?: string;
            invites?: string[];
            couponId?: string | null;
            taxId?: string | null;
            budget?: number | null;
            currency?: string | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                billingPlan: string;
                paymentMethodId?: string | null;
                billingAddressId?: string;
                invites?: string[];
                couponId?: string | null;
                taxId?: string | null;
                budget?: number | null;
                currency?: string | null;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                billingPlan: rest[0] as string,
                paymentMethodId: rest[1] as string | null,
                billingAddressId: rest[2] as string,
                invites: rest[3] as string[],
                couponId: rest[4] as string | null,
                taxId: rest[5] as string | null,
                budget: rest[6] as number | null,
                currency: rest[7] as string | null,
            };
        }

        const organizationId = params.organizationId;
        const billingPlan = params.billingPlan;
        const paymentMethodId = params.paymentMethodId;
        const billingAddressId = params.billingAddressId;
        const invites = params.invites;
        const couponId = params.couponId;
        const taxId = params.taxId;
        const budget = params.budget;
        const currency = params.currency;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        if (typeof billingPlan === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "billingPlan"',
            );
        }
        const apiPath = '/organizations/{organizationId}/plan'.replace(
            '{organizationId}',
            encodePath(organizationId),
        );
        const apiPayload: Payload = {};
        if (typeof billingPlan !== 'undefined') {
            apiPayload['billingPlan'] = billingPlan;
        }
        if (typeof paymentMethodId !== 'undefined') {
            apiPayload['paymentMethodId'] = paymentMethodId;
        }
        if (typeof billingAddressId !== 'undefined') {
            apiPayload['billingAddressId'] = billingAddressId;
        }
        if (typeof invites !== 'undefined') {
            apiPayload['invites'] = invites;
        }
        if (typeof couponId !== 'undefined') {
            apiPayload['couponId'] = couponId;
        }
        if (typeof taxId !== 'undefined') {
            apiPayload['taxId'] = taxId;
        }
        if (typeof budget !== 'undefined') {
            apiPayload['budget'] = budget;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'organization',
            models: {
                organization: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        total: 0,
                        budgetAlerts: [75],
                        budgetNotify: ['owner', 'billing'],
                        budgetCritical: [],
                        reviewCreditsOverage: true,
                        billingPlan: 'tier-0',
                        billingPlanId: 'tier-0',
                        billingCurrency: 'USD',
                        billingEmail: '',
                        status: 'draft',
                        markedForDeletion: false,
                        ssoRequired: false,
                        ssoDuration: 86400,
                        platform: 'appwrite',
                        projects: [],
                        domainClaim: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a billing plan estimation for upgrading or downgrading an organization plan.
     *
     *
     * @param {string} params.organizationId - Organization ID
     * @param {string} params.billingPlan - Target billing plan
     * @param {string[]} params.invites - Additional member invites
     * @param {string | null} params.couponId - Coupon id
     * @param {string | null} params.currency - ISO 4217 currency to quote a paid plan in, one the plan is priced in. Defaults to the organization's currency, which is USD unless another was chosen. An organization that has paid an invoice is quoted in its own currency.
     * @throws {AppwriteException}
     * @returns {Promise<Models.EstimationPlanChange>}
     */
    createPlanEstimation(params: {
        organizationId: string;
        billingPlan: string;
        invites?: string[];
        couponId?: string | null;
        currency?: string | null;
    }): Promise<Models.EstimationPlanChange>;
    /**
     * Create a billing plan estimation for upgrading or downgrading an organization plan.
     *
     *
     * @param {string} organizationId - Organization ID
     * @param {string} billingPlan - Target billing plan
     * @param {string[]} invites - Additional member invites
     * @param {string | null} couponId - Coupon id
     * @param {string | null} currency - ISO 4217 currency to quote a paid plan in, one the plan is priced in. Defaults to the organization's currency, which is USD unless another was chosen. An organization that has paid an invoice is quoted in its own currency.
     * @throws {AppwriteException}
     * @returns {Promise<Models.EstimationPlanChange>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createPlanEstimation(
        organizationId: string,
        billingPlan: string,
        invites?: string[],
        couponId?: string | null,
        currency?: string | null,
    ): Promise<Models.EstimationPlanChange>;
    createPlanEstimation(
        paramsOrFirst:
            | {
                  organizationId: string;
                  billingPlan: string;
                  invites?: string[];
                  couponId?: string | null;
                  currency?: string | null;
              }
            | string,
        ...rest: [string?, string[]?, (string | null)?, (string | null)?]
    ): Promise<Models.EstimationPlanChange> {
        let params: {
            organizationId: string;
            billingPlan: string;
            invites?: string[];
            couponId?: string | null;
            currency?: string | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                billingPlan: string;
                invites?: string[];
                couponId?: string | null;
                currency?: string | null;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                billingPlan: rest[0] as string,
                invites: rest[1] as string[],
                couponId: rest[2] as string | null,
                currency: rest[3] as string | null,
            };
        }

        const organizationId = params.organizationId;
        const billingPlan = params.billingPlan;
        const invites = params.invites;
        const couponId = params.couponId;
        const currency = params.currency;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        if (typeof billingPlan === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "billingPlan"',
            );
        }
        const apiPath =
            '/organizations/{organizationId}/plan/estimations'.replace(
                '{organizationId}',
                encodePath(organizationId),
            );
        const apiPayload: Payload = {};
        if (typeof billingPlan !== 'undefined') {
            apiPayload['billingPlan'] = billingPlan;
        }
        if (typeof invites !== 'undefined') {
            apiPayload['invites'] = invites;
        }
        if (typeof couponId !== 'undefined') {
            apiPayload['couponId'] = couponId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'estimationPlanChange',
            models: {
                estimationPlanChange: {
                    defaults: {
                        currentBillingPlanId: '',
                        targetBillingPlanId: '',
                        direction: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get all available regions for an organization.
     *
     * @param {string} params.organizationId - Team ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.ConsoleRegionList>}
     */
    listRegions(params: {
        organizationId: string;
    }): Promise<Models.ConsoleRegionList>;
    /**
     * Get all available regions for an organization.
     *
     * @param {string} organizationId - Team ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.ConsoleRegionList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listRegions(organizationId: string): Promise<Models.ConsoleRegionList>;
    listRegions(
        paramsOrFirst: { organizationId: string } | string,
    ): Promise<Models.ConsoleRegionList> {
        let params: { organizationId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { organizationId: string };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
            };
        }

        const organizationId = params.organizationId;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        const apiPath = '/organizations/{organizationId}/regions'.replace(
            '{organizationId}',
            encodePath(organizationId),
        );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'consoleRegionList',
            models: {
                consoleRegionList: {
                    defaults: {
                        total: 0,
                        regions: [],
                    },
                    properties: {
                        regions: {
                            items: 'consoleRegion',
                        },
                    },
                },
                consoleRegion: {
                    defaults: {
                        $id: '',
                        name: '',
                        disabled: false,
                        default: false,
                        flag: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Choose whether code reviews keep running past the plan's included review credits. When `overage` is true, reviews continue and the extra credits are billed with the organization's usage, up to its budget cap. When false, reviews stop once the included credits are used and no extra credits are billed.
     *
     * @param {string} params.organizationId - Organization ID.
     * @param {boolean} params.overage - Whether code reviews keep running past the included review credits and bill the extra credits.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Organization<Preferences>>}
     */
    updateReviewCredits<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params: {
        organizationId: string;
        overage: boolean;
    }): Promise<Models.Organization<Preferences>>;
    /**
     * Choose whether code reviews keep running past the plan's included review credits. When `overage` is true, reviews continue and the extra credits are billed with the organization's usage, up to its budget cap. When false, reviews stop once the included credits are used and no extra credits are billed.
     *
     * @param {string} organizationId - Organization ID.
     * @param {boolean} overage - Whether code reviews keep running past the included review credits and bill the extra credits.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Organization<Preferences>>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateReviewCredits<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        organizationId: string,
        overage: boolean,
    ): Promise<Models.Organization<Preferences>>;
    updateReviewCredits<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        paramsOrFirst: { organizationId: string; overage: boolean } | string,
        ...rest: [boolean?]
    ): Promise<Models.Organization<Preferences>> {
        let params: { organizationId: string; overage: boolean };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                overage: boolean;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                overage: rest[0] as boolean,
            };
        }

        const organizationId = params.organizationId;
        const overage = params.overage;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        if (typeof overage === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "overage"',
            );
        }
        const apiPath =
            '/organizations/{organizationId}/review-credits'.replace(
                '{organizationId}',
                encodePath(organizationId),
            );
        const apiPayload: Payload = {};
        if (typeof overage !== 'undefined') {
            apiPayload['overage'] = overage;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'organization',
            models: {
                organization: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        total: 0,
                        budgetAlerts: [75],
                        budgetNotify: ['owner', 'billing'],
                        budgetCritical: [],
                        reviewCreditsOverage: true,
                        billingPlan: 'tier-0',
                        billingPlanId: 'tier-0',
                        billingCurrency: 'USD',
                        billingEmail: '',
                        status: 'draft',
                        markedForDeletion: false,
                        ssoRequired: false,
                        ssoDuration: 86400,
                        platform: 'appwrite',
                        projects: [],
                        domainClaim: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get Scopes
     *
     * @param {string} params.organizationId - Organization id
     * @param {string} params.projectId - Project id
     * @throws {AppwriteException}
     * @returns {Promise<Models.Roles>}
     */
    getScopes(params: {
        organizationId: string;
        projectId?: string;
    }): Promise<Models.Roles>;
    /**
     * Get Scopes
     *
     * @param {string} organizationId - Organization id
     * @param {string} projectId - Project id
     * @throws {AppwriteException}
     * @returns {Promise<Models.Roles>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getScopes(
        organizationId: string,
        projectId?: string,
    ): Promise<Models.Roles>;
    getScopes(
        paramsOrFirst: { organizationId: string; projectId?: string } | string,
        ...rest: [string?]
    ): Promise<Models.Roles> {
        let params: { organizationId: string; projectId?: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                projectId?: string;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                projectId: rest[0] as string,
            };
        }

        const organizationId = params.organizationId;
        const projectId = params.projectId;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        const apiPath = '/organizations/{organizationId}/roles'.replace(
            '{organizationId}',
            encodePath(organizationId),
        );
        const apiPayload: Payload = {};
        if (typeof projectId !== 'undefined') {
            apiPayload['projectId'] = projectId;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'roles',
            models: {
                roles: {
                    defaults: {
                        scopes: [],
                        roles: [],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Set an organization's billing tax ID.
     *
     * @param {string} params.organizationId - Organization ID
     * @param {string | null} params.taxId - Tax Id associated to billing.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Organization<Preferences>>}
     */
    setBillingTaxId<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params: {
        organizationId: string;
        taxId?: string | null;
    }): Promise<Models.Organization<Preferences>>;
    /**
     * Set an organization's billing tax ID.
     *
     * @param {string} organizationId - Organization ID
     * @param {string | null} taxId - Tax Id associated to billing.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Organization<Preferences>>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    setBillingTaxId<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        organizationId: string,
        taxId?: string | null,
    ): Promise<Models.Organization<Preferences>>;
    setBillingTaxId<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        paramsOrFirst:
            { organizationId: string; taxId?: string | null } | string,
        ...rest: [(string | null)?]
    ): Promise<Models.Organization<Preferences>> {
        let params: { organizationId: string; taxId?: string | null };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                taxId?: string | null;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                taxId: rest[0] as string | null,
            };
        }

        const organizationId = params.organizationId;
        const taxId = params.taxId;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        if (typeof taxId === 'undefined') {
            throw new AppwriteException('Missing required parameter: "taxId"');
        }
        const apiPath = '/organizations/{organizationId}/taxId'.replace(
            '{organizationId}',
            encodePath(organizationId),
        );
        const apiPayload: Payload = {};
        if (typeof taxId !== 'undefined') {
            apiPayload['taxId'] = taxId;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'organization',
            models: {
                organization: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        total: 0,
                        budgetAlerts: [75],
                        budgetNotify: ['owner', 'billing'],
                        budgetCritical: [],
                        reviewCreditsOverage: true,
                        billingPlan: 'tier-0',
                        billingPlanId: 'tier-0',
                        billingCurrency: 'USD',
                        billingEmail: '',
                        status: 'draft',
                        markedForDeletion: false,
                        ssoRequired: false,
                        ssoDuration: 86400,
                        platform: 'appwrite',
                        projects: [],
                        domainClaim: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get the usage data for an organization.
     *
     * @param {string} params.organizationId - Organization ID
     * @param {string} params.startDate - Starting date for the usage
     * @param {string} params.endDate - End date for the usage
     * @throws {AppwriteException}
     * @returns {Promise<Models.UsageOrganization>}
     */
    getUsage(params: {
        organizationId: string;
        startDate?: string;
        endDate?: string;
    }): Promise<Models.UsageOrganization>;
    /**
     * Get the usage data for an organization.
     *
     * @param {string} organizationId - Organization ID
     * @param {string} startDate - Starting date for the usage
     * @param {string} endDate - End date for the usage
     * @throws {AppwriteException}
     * @returns {Promise<Models.UsageOrganization>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getUsage(
        organizationId: string,
        startDate?: string,
        endDate?: string,
    ): Promise<Models.UsageOrganization>;
    getUsage(
        paramsOrFirst:
            | { organizationId: string; startDate?: string; endDate?: string }
            | string,
        ...rest: [string?, string?]
    ): Promise<Models.UsageOrganization> {
        let params: {
            organizationId: string;
            startDate?: string;
            endDate?: string;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                startDate?: string;
                endDate?: string;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                startDate: rest[0] as string,
                endDate: rest[1] as string,
            };
        }

        const organizationId = params.organizationId;
        const startDate = params.startDate;
        const endDate = params.endDate;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        const apiPath = '/organizations/{organizationId}/usage'.replace(
            '{organizationId}',
            encodePath(organizationId),
        );
        const apiPayload: Payload = {};
        if (typeof startDate !== 'undefined') {
            apiPayload['startDate'] = startDate;
        }
        if (typeof endDate !== 'undefined') {
            apiPayload['endDate'] = endDate;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'usageOrganization',
            models: {
                usageOrganization: {
                    defaults: {
                        bandwidth: [],
                        users: [],
                        executions: [],
                        databasesReads: [],
                        databasesWrites: [],
                        reviewCreditsTotal: 0,
                        imageTransformations: [],
                        imageTransformationsTotal: 0,
                        screenshotsGenerated: [],
                        screenshotsGeneratedTotal: 0,
                        usersTotal: 0,
                        executionsTotal: 0,
                        executionsMBSecondsTotal: 0,
                        buildsMBSecondsTotal: 0,
                        filesStorageTotal: 0,
                        buildsStorageTotal: 0,
                        deploymentsStorageTotal: 0,
                        databasesStorageTotal: 0,
                        databasesReadsTotal: 0,
                        databasesWritesTotal: 0,
                        backupsStorageTotal: 0,
                        avatarsStorageTotal: 0,
                        videosStorageTotal: 0,
                        storageTotal: 0,
                        authPhoneTotal: 0,
                        authPhoneEstimate: 0,
                        projects: [],
                        realtimeConnections: [],
                        realtimeConnectionsTotal: 0,
                        realtimeMessages: [],
                        realtimeMessagesTotal: 0,
                        realtimeBandwidth: [],
                        realtimeBandwidthTotal: 0,
                    },
                    properties: {
                        bandwidth: {
                            items: 'metric',
                        },
                        users: {
                            items: 'metric',
                        },
                        executions: {
                            items: 'metric',
                        },
                        databasesReads: {
                            items: 'metric',
                        },
                        databasesWrites: {
                            items: 'metric',
                        },
                        imageTransformations: {
                            items: 'metric',
                        },
                        screenshotsGenerated: {
                            items: 'metric',
                        },
                        projects: {
                            items: 'usageOrganizationProject',
                        },
                        realtimeConnections: {
                            items: 'metric',
                        },
                        realtimeMessages: {
                            items: 'metric',
                        },
                        realtimeBandwidth: {
                            items: 'metric',
                        },
                    },
                },
                metric: {
                    defaults: {
                        value: -1,
                        date: '',
                    },
                },
                usageOrganizationProject: {
                    defaults: {
                        projectId: '',
                        bandwidth: 0,
                        users: 0,
                        databasesReads: 0,
                        databasesWrites: 0,
                        executionsMBSeconds: 0,
                        buildsMBSeconds: 0,
                        databasesReadsTotal: 0,
                        databasesWritesTotal: 0,
                        reviewCredits: 0,
                        imageTransformations: 0,
                        imageTransformationsTotal: 0,
                        screenshotsGenerated: 0,
                        screenshotsGeneratedTotal: 0,
                        realtimeConnections: 0,
                        realtimeMessages: 0,
                        realtimeBandwidth: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Validate payment for team after creation or upgrade.
     *
     * @param {string} params.organizationId - Organization ID
     * @param {string[]} params.invites - Additional member invites
     * @throws {AppwriteException}
     * @returns {Promise<Models.Organization<Preferences>>}
     */
    validatePayment<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params: {
        organizationId: string;
        invites?: string[];
    }): Promise<Models.Organization<Preferences>>;
    /**
     * Validate payment for team after creation or upgrade.
     *
     * @param {string} organizationId - Organization ID
     * @param {string[]} invites - Additional member invites
     * @throws {AppwriteException}
     * @returns {Promise<Models.Organization<Preferences>>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    validatePayment<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        organizationId: string,
        invites?: string[],
    ): Promise<Models.Organization<Preferences>>;
    validatePayment<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        paramsOrFirst: { organizationId: string; invites?: string[] } | string,
        ...rest: [string[]?]
    ): Promise<Models.Organization<Preferences>> {
        let params: { organizationId: string; invites?: string[] };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                invites?: string[];
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                invites: rest[0] as string[],
            };
        }

        const organizationId = params.organizationId;
        const invites = params.invites;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        const apiPath = '/organizations/{organizationId}/validate'.replace(
            '{organizationId}',
            encodePath(organizationId),
        );
        const apiPayload: Payload = {};
        if (typeof invites !== 'undefined') {
            apiPayload['invites'] = invites;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'organization',
            models: {
                organization: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        total: 0,
                        budgetAlerts: [75],
                        budgetNotify: ['owner', 'billing'],
                        budgetCritical: [],
                        reviewCreditsOverage: true,
                        billingPlan: 'tier-0',
                        billingPlanId: 'tier-0',
                        billingCurrency: 'USD',
                        billingEmail: '',
                        status: 'draft',
                        markedForDeletion: false,
                        ssoRequired: false,
                        ssoDuration: 86400,
                        platform: 'appwrite',
                        projects: [],
                        domainClaim: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }
}
