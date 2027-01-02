import {
    AppwriteException,
    Client,
    type Payload,
    applyDefaults,
    encodePath,
} from '../client';
import type { Models } from '../models';

import { BlockResourceType } from '../enums/block-resource-type';
import { BlockMode } from '../enums/block-mode';
import { PlatformResourceType } from '../enums/platform-resource-type';
import { ProjectResourceType } from '../enums/project-resource-type';
import { CreditStatus } from '../enums/credit-status';
import { InvoiceStatus } from '../enums/invoice-status';
import { NotificationType } from '../enums/notification-type';
import { PlanEffective } from '../enums/plan-effective';
import { ThreatResourceType } from '../enums/threat-resource-type';
import { ThreatStatus } from '../enums/threat-status';
export class Admin {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * List the blocks placed on projects across the platform, expired ones included. Use queries to narrow the list to a project, a resource type or resource, a mode, or the threat whose detection placed the block.
     *
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: projectId, resourceType, resourceId, mode, expiredAt, threatId
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AdminBlockList>}
     */
    listBlocks(params?: {
        queries?: string[];
        total?: boolean;
    }): Promise<Models.AdminBlockList>;
    /**
     * List the blocks placed on projects across the platform, expired ones included. Use queries to narrow the list to a project, a resource type or resource, a mode, or the threat whose detection placed the block.
     *
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: projectId, resourceType, resourceId, mode, expiredAt, threatId
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AdminBlockList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listBlocks(
        queries?: string[],
        total?: boolean,
    ): Promise<Models.AdminBlockList>;
    listBlocks(
        paramsOrFirst?: { queries?: string[]; total?: boolean } | string[],
        ...rest: [boolean?]
    ): Promise<Models.AdminBlockList> {
        let params: { queries?: string[]; total?: boolean };

        if (
            (typeof paramsOrFirst === 'undefined' && rest.length === 0) ||
            (paramsOrFirst &&
                typeof paramsOrFirst === 'object' &&
                !Array.isArray(paramsOrFirst))
        ) {
            params = (paramsOrFirst || {}) as {
                queries?: string[];
                total?: boolean;
            };
        } else {
            params = {
                queries: paramsOrFirst as string[],
                total: rest[0] as boolean,
            };
        }

        const queries = params.queries;
        const total = params.total;

        const apiPath = '/admin/blocks';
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
            root: 'adminBlockList',
            models: {
                adminBlockList: {
                    defaults: {
                        total: 0,
                        blocks: [],
                    },
                    properties: {
                        blocks: {
                            items: 'adminBlock',
                        },
                    },
                },
                adminBlock: {
                    defaults: {
                        $createdAt: '',
                        resourceType: '',
                        resourceId: '',
                        mode: 'full',
                        $id: '',
                        $updatedAt: '',
                        projectId: '',
                        reason: '',
                        threatId: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Block a project's traffic to a resource type, to one resource of that type, or to the whole project with `projects`. A `full` block refuses every request to the resource; a `readOnly` block, for databases only, refuses writes and still serves reads. The block holds in every region until it is deleted or `expiredAt` passes. The reason is for operators; the project's owners see the block without it.
     *
     * @param {string} params.projectId - Project ID.
     * @param {BlockResourceType} params.resourceType - Type of the resource to block. `projects` blocks the whole project.
     * @param {string} params.resourceId - ID of the resource to block. Leave empty to block every resource of the type.
     * @param {BlockMode} params.mode - Block mode. `full` refuses reads and writes; `readOnly`, for databases only, refuses writes and serves reads.
     * @param {string} params.reason - Why the block was placed, for operators. The project's owners never see it.
     * @param {string} params.expiredAt - When the block lifts itself, in ISO 8601 format. Leave empty for a block that holds until it is deleted.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AdminBlock>}
     */
    createBlock(params: {
        projectId: string;
        resourceType: BlockResourceType;
        resourceId?: string;
        mode?: BlockMode;
        reason?: string;
        expiredAt?: string;
    }): Promise<Models.AdminBlock>;
    /**
     * Block a project's traffic to a resource type, to one resource of that type, or to the whole project with `projects`. A `full` block refuses every request to the resource; a `readOnly` block, for databases only, refuses writes and still serves reads. The block holds in every region until it is deleted or `expiredAt` passes. The reason is for operators; the project's owners see the block without it.
     *
     * @param {string} projectId - Project ID.
     * @param {BlockResourceType} resourceType - Type of the resource to block. `projects` blocks the whole project.
     * @param {string} resourceId - ID of the resource to block. Leave empty to block every resource of the type.
     * @param {BlockMode} mode - Block mode. `full` refuses reads and writes; `readOnly`, for databases only, refuses writes and serves reads.
     * @param {string} reason - Why the block was placed, for operators. The project's owners never see it.
     * @param {string} expiredAt - When the block lifts itself, in ISO 8601 format. Leave empty for a block that holds until it is deleted.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AdminBlock>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createBlock(
        projectId: string,
        resourceType: BlockResourceType,
        resourceId?: string,
        mode?: BlockMode,
        reason?: string,
        expiredAt?: string,
    ): Promise<Models.AdminBlock>;
    createBlock(
        paramsOrFirst:
            | {
                  projectId: string;
                  resourceType: BlockResourceType;
                  resourceId?: string;
                  mode?: BlockMode;
                  reason?: string;
                  expiredAt?: string;
              }
            | string,
        ...rest: [BlockResourceType?, string?, BlockMode?, string?, string?]
    ): Promise<Models.AdminBlock> {
        let params: {
            projectId: string;
            resourceType: BlockResourceType;
            resourceId?: string;
            mode?: BlockMode;
            reason?: string;
            expiredAt?: string;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                projectId: string;
                resourceType: BlockResourceType;
                resourceId?: string;
                mode?: BlockMode;
                reason?: string;
                expiredAt?: string;
            };
        } else {
            params = {
                projectId: paramsOrFirst as string,
                resourceType: rest[0] as BlockResourceType,
                resourceId: rest[1] as string,
                mode: rest[2] as BlockMode,
                reason: rest[3] as string,
                expiredAt: rest[4] as string,
            };
        }

        const projectId = params.projectId;
        const resourceType = params.resourceType;
        const resourceId = params.resourceId;
        const mode = params.mode;
        const reason = params.reason;
        const expiredAt = params.expiredAt;

        if (typeof projectId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "projectId"',
            );
        }
        if (typeof resourceType === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "resourceType"',
            );
        }
        const apiPath = '/admin/blocks';
        const apiPayload: Payload = {};
        if (typeof projectId !== 'undefined') {
            apiPayload['projectId'] = projectId;
        }
        if (typeof resourceType !== 'undefined') {
            apiPayload['resourceType'] = resourceType;
        }
        if (typeof resourceId !== 'undefined') {
            apiPayload['resourceId'] = resourceId;
        }
        if (typeof mode !== 'undefined') {
            apiPayload['mode'] = mode;
        }
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
        }
        if (typeof expiredAt !== 'undefined') {
            apiPayload['expiredAt'] = expiredAt;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'adminBlock',
            models: {
                adminBlock: {
                    defaults: {
                        $createdAt: '',
                        resourceType: '',
                        resourceId: '',
                        mode: 'full',
                        $id: '',
                        $updatedAt: '',
                        projectId: '',
                        reason: '',
                        threatId: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get a block by its unique ID, with the reason it was placed for and the threat that placed it, if a detection did.
     *
     * @param {string} params.blockId - Block ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AdminBlock>}
     */
    getBlock(params: { blockId: string }): Promise<Models.AdminBlock>;
    /**
     * Get a block by its unique ID, with the reason it was placed for and the threat that placed it, if a detection did.
     *
     * @param {string} blockId - Block ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AdminBlock>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getBlock(blockId: string): Promise<Models.AdminBlock>;
    getBlock(
        paramsOrFirst: { blockId: string } | string,
    ): Promise<Models.AdminBlock> {
        let params: { blockId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { blockId: string };
        } else {
            params = {
                blockId: paramsOrFirst as string,
            };
        }

        const blockId = params.blockId;

        if (typeof blockId === 'undefined' || blockId === '') {
            throw new AppwriteException(
                'Missing required parameter: "blockId"',
            );
        }
        const apiPath = '/admin/blocks/{blockId}'.replace(
            '{blockId}',
            encodePath(blockId),
        );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'adminBlock',
            models: {
                adminBlock: {
                    defaults: {
                        $createdAt: '',
                        resourceType: '',
                        resourceId: '',
                        mode: 'full',
                        $id: '',
                        $updatedAt: '',
                        projectId: '',
                        reason: '',
                        threatId: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Lift a block. The project's traffic to the resource resumes with its next request, in every region.
     *
     * @param {string} params.blockId - Block ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    deleteBlock(params: { blockId: string }): Promise<{}>;
    /**
     * Lift a block. The project's traffic to the resource resumes with its next request, in every region.
     *
     * @param {string} blockId - Block ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deleteBlock(blockId: string): Promise<{}>;
    deleteBlock(paramsOrFirst: { blockId: string } | string): Promise<{}> {
        let params: { blockId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { blockId: string };
        } else {
            params = {
                blockId: paramsOrFirst as string,
            };
        }

        const blockId = params.blockId;

        if (typeof blockId === 'undefined' || blockId === '') {
            throw new AppwriteException(
                'Missing required parameter: "blockId"',
            );
        }
        const apiPath = '/admin/blocks/{blockId}'.replace(
            '{blockId}',
            encodePath(blockId),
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
     * Delete everything cached from the platform database, in every region.
     *
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    deletePlatformCache(): Promise<{}> {
        const apiPath = '/admin/cache/platform';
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
     * Delete the cache of one platform resource, or of every resource of a type, in every region.
     *
     * @param {PlatformResourceType} params.resourceType - Resource type.
     * @param {string} params.resourceId - Resource ID. Leave empty to delete the cache of every resource of this type.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    deletePlatformResourceCache(params: {
        resourceType: PlatformResourceType;
        resourceId?: string;
    }): Promise<{}>;
    /**
     * Delete the cache of one platform resource, or of every resource of a type, in every region.
     *
     * @param {PlatformResourceType} resourceType - Resource type.
     * @param {string} resourceId - Resource ID. Leave empty to delete the cache of every resource of this type.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deletePlatformResourceCache(
        resourceType: PlatformResourceType,
        resourceId?: string,
    ): Promise<{}>;
    deletePlatformResourceCache(
        paramsOrFirst:
            | { resourceType: PlatformResourceType; resourceId?: string }
            | PlatformResourceType,
        ...rest: [string?]
    ): Promise<{}> {
        let params: { resourceType: PlatformResourceType; resourceId?: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst) &&
            ('resourceType' in paramsOrFirst || 'resourceId' in paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                resourceType: PlatformResourceType;
                resourceId?: string;
            };
        } else {
            params = {
                resourceType: paramsOrFirst as PlatformResourceType,
                resourceId: rest[0] as string,
            };
        }

        const resourceType = params.resourceType;
        const resourceId = params.resourceId;

        if (typeof resourceType === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "resourceType"',
            );
        }
        const apiPath = '/admin/cache/platform/resources';
        const apiPayload: Payload = {};
        if (typeof resourceType !== 'undefined') {
            apiPayload['resourceType'] = resourceType;
        }
        if (typeof resourceId !== 'undefined') {
            apiPayload['resourceId'] = resourceId;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        return this.client.call('delete', uri, apiHeaders, apiPayload);
    }

    /**
     * Delete everything cached for a project, in the project's region.
     *
     * @param {string} params.projectId - Project ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    deleteProjectCache(params: { projectId: string }): Promise<{}>;
    /**
     * Delete everything cached for a project, in the project's region.
     *
     * @param {string} projectId - Project ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deleteProjectCache(projectId: string): Promise<{}>;
    deleteProjectCache(
        paramsOrFirst: { projectId: string } | string,
    ): Promise<{}> {
        let params: { projectId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { projectId: string };
        } else {
            params = {
                projectId: paramsOrFirst as string,
            };
        }

        const projectId = params.projectId;

        if (typeof projectId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "projectId"',
            );
        }
        const apiPath = '/admin/cache/project';
        const apiPayload: Payload = {};
        if (typeof projectId !== 'undefined') {
            apiPayload['projectId'] = projectId;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        return this.client.call('delete', uri, apiHeaders, apiPayload);
    }

    /**
     * Delete the cache of one project resource, or of every resource of a type, in the project's region.
     *
     * @param {string} params.projectId - Project ID.
     * @param {ProjectResourceType} params.resourceType - Resource type.
     * @param {string} params.resourceId - Resource ID. Leave empty to delete the cache of every resource of this type.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    deleteProjectResourceCache(params: {
        projectId: string;
        resourceType: ProjectResourceType;
        resourceId?: string;
    }): Promise<{}>;
    /**
     * Delete the cache of one project resource, or of every resource of a type, in the project's region.
     *
     * @param {string} projectId - Project ID.
     * @param {ProjectResourceType} resourceType - Resource type.
     * @param {string} resourceId - Resource ID. Leave empty to delete the cache of every resource of this type.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deleteProjectResourceCache(
        projectId: string,
        resourceType: ProjectResourceType,
        resourceId?: string,
    ): Promise<{}>;
    deleteProjectResourceCache(
        paramsOrFirst:
            | {
                  projectId: string;
                  resourceType: ProjectResourceType;
                  resourceId?: string;
              }
            | string,
        ...rest: [ProjectResourceType?, string?]
    ): Promise<{}> {
        let params: {
            projectId: string;
            resourceType: ProjectResourceType;
            resourceId?: string;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                projectId: string;
                resourceType: ProjectResourceType;
                resourceId?: string;
            };
        } else {
            params = {
                projectId: paramsOrFirst as string,
                resourceType: rest[0] as ProjectResourceType,
                resourceId: rest[1] as string,
            };
        }

        const projectId = params.projectId;
        const resourceType = params.resourceType;
        const resourceId = params.resourceId;

        if (typeof projectId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "projectId"',
            );
        }
        if (typeof resourceType === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "resourceType"',
            );
        }
        const apiPath = '/admin/cache/project/resources';
        const apiPayload: Payload = {};
        if (typeof projectId !== 'undefined') {
            apiPayload['projectId'] = projectId;
        }
        if (typeof resourceType !== 'undefined') {
            apiPayload['resourceType'] = resourceType;
        }
        if (typeof resourceId !== 'undefined') {
            apiPayload['resourceId'] = resourceId;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        return this.client.call('delete', uri, apiHeaders, apiPayload);
    }

    /**
     * List the credits granted across the platform, spent, expired and disabled ones included. Use queries to narrow the list to an organization, a coupon, a status or an expiry window.
     *
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: teamId, couponId, credits, expiration, status
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AdminCreditList>}
     */
    listCredits(params?: {
        queries?: string[];
        total?: boolean;
    }): Promise<Models.AdminCreditList>;
    /**
     * List the credits granted across the platform, spent, expired and disabled ones included. Use queries to narrow the list to an organization, a coupon, a status or an expiry window.
     *
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: teamId, couponId, credits, expiration, status
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AdminCreditList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listCredits(
        queries?: string[],
        total?: boolean,
    ): Promise<Models.AdminCreditList>;
    listCredits(
        paramsOrFirst?: { queries?: string[]; total?: boolean } | string[],
        ...rest: [boolean?]
    ): Promise<Models.AdminCreditList> {
        let params: { queries?: string[]; total?: boolean };

        if (
            (typeof paramsOrFirst === 'undefined' && rest.length === 0) ||
            (paramsOrFirst &&
                typeof paramsOrFirst === 'object' &&
                !Array.isArray(paramsOrFirst))
        ) {
            params = (paramsOrFirst || {}) as {
                queries?: string[];
                total?: boolean;
            };
        } else {
            params = {
                queries: paramsOrFirst as string[],
                total: rest[0] as boolean,
            };
        }

        const queries = params.queries;
        const total = params.total;

        const apiPath = '/admin/credits';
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
            root: 'adminCreditList',
            models: {
                adminCreditList: {
                    defaults: {
                        total: 0,
                        credits: [],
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
     * Grant an organization credits: a balance its invoices draw on before its card is charged, from the next invoice until the expiration passes. The organization's plan has to apply credits. The reason is kept in the audit log.
     *
     * @param {string} params.teamId - Organization ID.
     * @param {number} params.credits - Amount to grant, in USD.
     * @param {string} params.expiration - When the balance expires, in ISO 8601 format. Must be in the future.
     * @param {string} params.reason - Why the credits are granted, for the audit log.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Credit>}
     */
    createCredit(params: {
        teamId: string;
        credits: number;
        expiration: string;
        reason?: string;
    }): Promise<Models.Credit>;
    /**
     * Grant an organization credits: a balance its invoices draw on before its card is charged, from the next invoice until the expiration passes. The organization's plan has to apply credits. The reason is kept in the audit log.
     *
     * @param {string} teamId - Organization ID.
     * @param {number} credits - Amount to grant, in USD.
     * @param {string} expiration - When the balance expires, in ISO 8601 format. Must be in the future.
     * @param {string} reason - Why the credits are granted, for the audit log.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Credit>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createCredit(
        teamId: string,
        credits: number,
        expiration: string,
        reason?: string,
    ): Promise<Models.Credit>;
    createCredit(
        paramsOrFirst:
            | {
                  teamId: string;
                  credits: number;
                  expiration: string;
                  reason?: string;
              }
            | string,
        ...rest: [number?, string?, string?]
    ): Promise<Models.Credit> {
        let params: {
            teamId: string;
            credits: number;
            expiration: string;
            reason?: string;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                teamId: string;
                credits: number;
                expiration: string;
                reason?: string;
            };
        } else {
            params = {
                teamId: paramsOrFirst as string,
                credits: rest[0] as number,
                expiration: rest[1] as string,
                reason: rest[2] as string,
            };
        }

        const teamId = params.teamId;
        const credits = params.credits;
        const expiration = params.expiration;
        const reason = params.reason;

        if (typeof teamId === 'undefined') {
            throw new AppwriteException('Missing required parameter: "teamId"');
        }
        if (typeof credits === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "credits"',
            );
        }
        if (typeof expiration === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "expiration"',
            );
        }
        const apiPath = '/admin/credits';
        const apiPayload: Payload = {};
        if (typeof teamId !== 'undefined') {
            apiPayload['teamId'] = teamId;
        }
        if (typeof credits !== 'undefined') {
            apiPayload['credits'] = credits;
        }
        if (typeof expiration !== 'undefined') {
            apiPayload['expiration'] = expiration;
        }
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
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
     * Get a credit by its unique ID: what it was granted as, what is left of it, when it expires and whether it is active.
     *
     * @param {string} params.creditId - Credit ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Credit>}
     */
    getCredit(params: { creditId: string }): Promise<Models.Credit>;
    /**
     * Get a credit by its unique ID: what it was granted as, what is left of it, when it expires and whether it is active.
     *
     * @param {string} creditId - Credit ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Credit>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getCredit(creditId: string): Promise<Models.Credit>;
    getCredit(
        paramsOrFirst: { creditId: string } | string,
    ): Promise<Models.Credit> {
        let params: { creditId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { creditId: string };
        } else {
            params = {
                creditId: paramsOrFirst as string,
            };
        }

        const creditId = params.creditId;

        if (typeof creditId === 'undefined' || creditId === '') {
            throw new AppwriteException(
                'Missing required parameter: "creditId"',
            );
        }
        const apiPath = '/admin/credits/{creditId}'.replace(
            '{creditId}',
            encodePath(creditId),
        );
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
     * Disable a credit to take back what is left of it: a disabled credit is not spent on invoices and does not count towards the organization's available balance, while what it already paid for stays recorded. Enable it to hand the remainder back.
     *
     * @param {string} params.creditId - Credit ID.
     * @param {CreditStatus} params.status - Credit status. `disabled` takes the remainder back, `active` hands it back.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Credit>}
     */
    updateCreditStatus(params: {
        creditId: string;
        status: CreditStatus;
    }): Promise<Models.Credit>;
    /**
     * Disable a credit to take back what is left of it: a disabled credit is not spent on invoices and does not count towards the organization's available balance, while what it already paid for stays recorded. Enable it to hand the remainder back.
     *
     * @param {string} creditId - Credit ID.
     * @param {CreditStatus} status - Credit status. `disabled` takes the remainder back, `active` hands it back.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Credit>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateCreditStatus(
        creditId: string,
        status: CreditStatus,
    ): Promise<Models.Credit>;
    updateCreditStatus(
        paramsOrFirst: { creditId: string; status: CreditStatus } | string,
        ...rest: [CreditStatus?]
    ): Promise<Models.Credit> {
        let params: { creditId: string; status: CreditStatus };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                creditId: string;
                status: CreditStatus;
            };
        } else {
            params = {
                creditId: paramsOrFirst as string,
                status: rest[0] as CreditStatus,
            };
        }

        const creditId = params.creditId;
        const status = params.status;

        if (typeof creditId === 'undefined' || creditId === '') {
            throw new AppwriteException(
                'Missing required parameter: "creditId"',
            );
        }
        if (typeof status === 'undefined') {
            throw new AppwriteException('Missing required parameter: "status"');
        }
        const apiPath = '/admin/credits/{creditId}/status'.replace(
            '{creditId}',
            encodePath(creditId),
        );
        const apiPayload: Payload = {};
        if (typeof status !== 'undefined') {
            apiPayload['status'] = status;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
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
     * List invoices across the platform in every status, the open cycle's pending ones included. Use queries to narrow the list to an organization, a status, a type, an amount or a date range.
     *
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: teamId, aggregationId, type, amount, currency, from, to, dueAt, attempts, status, grossAmount
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.InvoiceList>}
     */
    listInvoices(params?: {
        queries?: string[];
        total?: boolean;
    }): Promise<Models.InvoiceList>;
    /**
     * List invoices across the platform in every status, the open cycle's pending ones included. Use queries to narrow the list to an organization, a status, a type, an amount or a date range.
     *
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: teamId, aggregationId, type, amount, currency, from, to, dueAt, attempts, status, grossAmount
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.InvoiceList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listInvoices(
        queries?: string[],
        total?: boolean,
    ): Promise<Models.InvoiceList>;
    listInvoices(
        paramsOrFirst?: { queries?: string[]; total?: boolean } | string[],
        ...rest: [boolean?]
    ): Promise<Models.InvoiceList> {
        let params: { queries?: string[]; total?: boolean };

        if (
            (typeof paramsOrFirst === 'undefined' && rest.length === 0) ||
            (paramsOrFirst &&
                typeof paramsOrFirst === 'object' &&
                !Array.isArray(paramsOrFirst))
        ) {
            params = (paramsOrFirst || {}) as {
                queries?: string[];
                total?: boolean;
            };
        } else {
            params = {
                queries: paramsOrFirst as string[],
                total: rest[0] as boolean,
            };
        }

        const queries = params.queries;
        const total = params.total;

        const apiPath = '/admin/invoices';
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
     * Get an invoice by its unique ID: its amounts, status, period and last payment error. Its payment attempts are on the payments list, filtered by invoiceId.
     *
     * @param {string} params.invoiceId - Invoice ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Invoice>}
     */
    getInvoice(params: { invoiceId: string }): Promise<Models.Invoice>;
    /**
     * Get an invoice by its unique ID: its amounts, status, period and last payment error. Its payment attempts are on the payments list, filtered by invoiceId.
     *
     * @param {string} invoiceId - Invoice ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Invoice>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getInvoice(invoiceId: string): Promise<Models.Invoice>;
    getInvoice(
        paramsOrFirst: { invoiceId: string } | string,
    ): Promise<Models.Invoice> {
        let params: { invoiceId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { invoiceId: string };
        } else {
            params = {
                invoiceId: paramsOrFirst as string,
            };
        }

        const invoiceId = params.invoiceId;

        if (typeof invoiceId === 'undefined' || invoiceId === '') {
            throw new AppwriteException(
                'Missing required parameter: "invoiceId"',
            );
        }
        const apiPath = '/admin/invoices/{invoiceId}'.replace(
            '{invoiceId}',
            encodePath(invoiceId),
        );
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
     * Get an invoice as the PDF its organization receives, to download.
     *
     * @param {string} params.invoiceId - Invoice ID.
     * @throws {AppwriteException}
     * @returns {string}
     */
    getInvoiceDownload(params: { invoiceId: string }): string;
    /**
     * Get an invoice as the PDF its organization receives, to download.
     *
     * @param {string} invoiceId - Invoice ID.
     * @throws {AppwriteException}
     * @returns {string}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getInvoiceDownload(invoiceId: string): string;
    getInvoiceDownload(paramsOrFirst: { invoiceId: string } | string): string {
        let params: { invoiceId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { invoiceId: string };
        } else {
            params = {
                invoiceId: paramsOrFirst as string,
            };
        }

        const invoiceId = params.invoiceId;

        if (typeof invoiceId === 'undefined' || invoiceId === '') {
            throw new AppwriteException(
                'Missing required parameter: "invoiceId"',
            );
        }
        const apiPath = '/admin/invoices/{invoiceId}/download'.replace(
            '{invoiceId}',
            encodePath(invoiceId),
        );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        apiPayload['project'] = this.client.config.project;
        if (this.client.config.environment) {
            apiPayload['environment'] = this.client.config.environment;
        }

        for (const [key, value] of Object.entries(Client.flatten(apiPayload))) {
            uri.searchParams.append(key, value);
        }

        return uri.toString();
    }

    /**
     * Refund the payment that settled an invoice, in full or in part. The refund is made at the payment provider and recorded on the payment: a full refund, in one go or as the last of several partial ones, also marks the invoice refunded. A refund the provider still reports as pending counts as made, as it does in the provider's own refunded total. Only a succeeded or partially refunded payment can be refunded, and only up to what is left of it. Nothing else changes: the organization keeps its plan and anything the invoice paid for. The reason goes to the audit log.
     *
     * @param {string} params.invoiceId - Invoice ID.
     * @param {number} params.amount - Amount to refund, in the invoice currency. Leave empty to refund everything that is left of the payment.
     * @param {string} params.reason - Why the payment is refunded, for the audit log.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Payment>}
     */
    createInvoiceRefund(params: {
        invoiceId: string;
        amount?: number;
        reason?: string;
    }): Promise<Models.Payment>;
    /**
     * Refund the payment that settled an invoice, in full or in part. The refund is made at the payment provider and recorded on the payment: a full refund, in one go or as the last of several partial ones, also marks the invoice refunded. A refund the provider still reports as pending counts as made, as it does in the provider's own refunded total. Only a succeeded or partially refunded payment can be refunded, and only up to what is left of it. Nothing else changes: the organization keeps its plan and anything the invoice paid for. The reason goes to the audit log.
     *
     * @param {string} invoiceId - Invoice ID.
     * @param {number} amount - Amount to refund, in the invoice currency. Leave empty to refund everything that is left of the payment.
     * @param {string} reason - Why the payment is refunded, for the audit log.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Payment>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createInvoiceRefund(
        invoiceId: string,
        amount?: number,
        reason?: string,
    ): Promise<Models.Payment>;
    createInvoiceRefund(
        paramsOrFirst:
            { invoiceId: string; amount?: number; reason?: string } | string,
        ...rest: [number?, string?]
    ): Promise<Models.Payment> {
        let params: { invoiceId: string; amount?: number; reason?: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                invoiceId: string;
                amount?: number;
                reason?: string;
            };
        } else {
            params = {
                invoiceId: paramsOrFirst as string,
                amount: rest[0] as number,
                reason: rest[1] as string,
            };
        }

        const invoiceId = params.invoiceId;
        const amount = params.amount;
        const reason = params.reason;

        if (typeof invoiceId === 'undefined' || invoiceId === '') {
            throw new AppwriteException(
                'Missing required parameter: "invoiceId"',
            );
        }
        const apiPath = '/admin/invoices/{invoiceId}/refunds'.replace(
            '{invoiceId}',
            encodePath(invoiceId),
        );
        const apiPayload: Payload = {};
        if (typeof amount !== 'undefined') {
            apiPayload['amount'] = amount;
        }
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'payment',
            models: {
                payment: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        invoiceId: '',
                        teamId: '',
                        providerPaymentId: '',
                        paymentMethodId: '',
                        amount: 0,
                        currency: '',
                        status: '',
                        date: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Cancel an unpaid subscription invoice, so it is never charged again. Only a `due`, `failed` or `requires_authentication` invoice can be cancelled: a `pending` one belongs to a billing cycle that is still running, and a paid one is refunded instead. Its open payment is cancelled at the payment provider first, and the credits it used are given back. An organization that is read-only over unpaid invoices is unblocked, unless another one still blocks it. A cancelled invoice cannot be reopened. The reason goes to the audit log.
     *
     * @param {string} params.invoiceId - Invoice ID.
     * @param {InvoiceStatus} params.status - Invoice status. `cancelled` writes the unpaid invoice off.
     * @param {string} params.reason - Why the invoice is cancelled, for the audit log: a ticket link or a short note. One line, at most 256 chars.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Invoice>}
     */
    updateInvoiceStatus(params: {
        invoiceId: string;
        status: InvoiceStatus;
        reason: string;
    }): Promise<Models.Invoice>;
    /**
     * Cancel an unpaid subscription invoice, so it is never charged again. Only a `due`, `failed` or `requires_authentication` invoice can be cancelled: a `pending` one belongs to a billing cycle that is still running, and a paid one is refunded instead. Its open payment is cancelled at the payment provider first, and the credits it used are given back. An organization that is read-only over unpaid invoices is unblocked, unless another one still blocks it. A cancelled invoice cannot be reopened. The reason goes to the audit log.
     *
     * @param {string} invoiceId - Invoice ID.
     * @param {InvoiceStatus} status - Invoice status. `cancelled` writes the unpaid invoice off.
     * @param {string} reason - Why the invoice is cancelled, for the audit log: a ticket link or a short note. One line, at most 256 chars.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Invoice>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateInvoiceStatus(
        invoiceId: string,
        status: InvoiceStatus,
        reason: string,
    ): Promise<Models.Invoice>;
    updateInvoiceStatus(
        paramsOrFirst:
            | { invoiceId: string; status: InvoiceStatus; reason: string }
            | string,
        ...rest: [InvoiceStatus?, string?]
    ): Promise<Models.Invoice> {
        let params: {
            invoiceId: string;
            status: InvoiceStatus;
            reason: string;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                invoiceId: string;
                status: InvoiceStatus;
                reason: string;
            };
        } else {
            params = {
                invoiceId: paramsOrFirst as string,
                status: rest[0] as InvoiceStatus,
                reason: rest[1] as string,
            };
        }

        const invoiceId = params.invoiceId;
        const status = params.status;
        const reason = params.reason;

        if (typeof invoiceId === 'undefined' || invoiceId === '') {
            throw new AppwriteException(
                'Missing required parameter: "invoiceId"',
            );
        }
        if (typeof status === 'undefined') {
            throw new AppwriteException('Missing required parameter: "status"');
        }
        if (typeof reason === 'undefined') {
            throw new AppwriteException('Missing required parameter: "reason"');
        }
        const apiPath = '/admin/invoices/{invoiceId}/status'.replace(
            '{invoiceId}',
            encodePath(invoiceId),
        );
        const apiPayload: Payload = {};
        if (typeof status !== 'undefined') {
            apiPayload['status'] = status;
        }
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
        }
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
     * Send a notification to one console user. It appears in the notification center of their console, and as a push on every phone they are signed in to the mobile app on, unless they snoozed all pushes. It is delivered in the background, shortly after the request returns, and cannot be taken back. Sending the same notification again delivers it again.
     *
     * @param {string} params.userId - ID of the console user to notify.
     * @param {string} params.title - Title of the notification, in plain text. Max length: 128 chars.
     * @param {string} params.body - Text of the notification, in plain text. Max length: 1024 chars.
     * @param {string} params.reason - Why the notification is sent, for the audit log: a ticket link or a short note. One line, at most 256 chars.
     * @param {NotificationType} params.type - Notification type, which is the icon the notification center shows it with: `info`, `warning` or `error`.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    createNotification(params: {
        userId: string;
        title: string;
        body: string;
        reason: string;
        type?: NotificationType;
    }): Promise<{}>;
    /**
     * Send a notification to one console user. It appears in the notification center of their console, and as a push on every phone they are signed in to the mobile app on, unless they snoozed all pushes. It is delivered in the background, shortly after the request returns, and cannot be taken back. Sending the same notification again delivers it again.
     *
     * @param {string} userId - ID of the console user to notify.
     * @param {string} title - Title of the notification, in plain text. Max length: 128 chars.
     * @param {string} body - Text of the notification, in plain text. Max length: 1024 chars.
     * @param {string} reason - Why the notification is sent, for the audit log: a ticket link or a short note. One line, at most 256 chars.
     * @param {NotificationType} type - Notification type, which is the icon the notification center shows it with: `info`, `warning` or `error`.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createNotification(
        userId: string,
        title: string,
        body: string,
        reason: string,
        type?: NotificationType,
    ): Promise<{}>;
    createNotification(
        paramsOrFirst:
            | {
                  userId: string;
                  title: string;
                  body: string;
                  reason: string;
                  type?: NotificationType;
              }
            | string,
        ...rest: [string?, string?, string?, NotificationType?]
    ): Promise<{}> {
        let params: {
            userId: string;
            title: string;
            body: string;
            reason: string;
            type?: NotificationType;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                userId: string;
                title: string;
                body: string;
                reason: string;
                type?: NotificationType;
            };
        } else {
            params = {
                userId: paramsOrFirst as string,
                title: rest[0] as string,
                body: rest[1] as string,
                reason: rest[2] as string,
                type: rest[3] as NotificationType,
            };
        }

        const userId = params.userId;
        const title = params.title;
        const body = params.body;
        const reason = params.reason;
        const type = params.type;

        if (typeof userId === 'undefined') {
            throw new AppwriteException('Missing required parameter: "userId"');
        }
        if (typeof title === 'undefined') {
            throw new AppwriteException('Missing required parameter: "title"');
        }
        if (typeof body === 'undefined') {
            throw new AppwriteException('Missing required parameter: "body"');
        }
        if (typeof reason === 'undefined') {
            throw new AppwriteException('Missing required parameter: "reason"');
        }
        const apiPath = '/admin/notifications';
        const apiPayload: Payload = {};
        if (typeof userId !== 'undefined') {
            apiPayload['userId'] = userId;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof body !== 'undefined') {
            apiPayload['body'] = body;
        }
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
        }
        if (typeof type !== 'undefined') {
            apiPayload['type'] = type;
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
     * List every organization on the platform, whether or not the caller is a member. Draft organizations, which the console hides, are included. Use queries or the search term to narrow the list.
     *
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: name, total, billingPlan, paymentMethodId, backupPaymentMethodId, platform
     * @param {string} params.search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.OrganizationList<Preferences>>}
     */
    listOrganizations<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params?: {
        queries?: string[];
        search?: string;
        total?: boolean;
    }): Promise<Models.OrganizationList<Preferences>>;
    /**
     * List every organization on the platform, whether or not the caller is a member. Draft organizations, which the console hides, are included. Use queries or the search term to narrow the list.
     *
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: name, total, billingPlan, paymentMethodId, backupPaymentMethodId, platform
     * @param {string} search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.OrganizationList<Preferences>>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listOrganizations<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        queries?: string[],
        search?: string,
        total?: boolean,
    ): Promise<Models.OrganizationList<Preferences>>;
    listOrganizations<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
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

        const apiPath = '/admin/organizations';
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
     * Get an organization by its unique ID, with its billing plan, status, budget, billing cycle dates and the payment method and billing address it is set up with.
     *
     * @param {string} params.organizationId - Organization ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Organization<Preferences>>}
     */
    getOrganization<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params: {
        organizationId: string;
    }): Promise<Models.Organization<Preferences>>;
    /**
     * Get an organization by its unique ID, with its billing plan, status, budget, billing cycle dates and the payment method and billing address it is set up with.
     *
     * @param {string} organizationId - Organization ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Organization<Preferences>>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getOrganization<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(organizationId: string): Promise<Models.Organization<Preferences>>;
    getOrganization<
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
        const apiPath = '/admin/organizations/{organizationId}'.replace(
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
     * List an organization's billing aggregations: one per billing cycle, with the usage and the amount it added up to.
     *
     * @param {string} params.organizationId - Organization ID.
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: teamId, aggregationId, from, to
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AggregationTeamList>}
     */
    listOrganizationAggregations(params: {
        organizationId: string;
        queries?: string[];
        total?: boolean;
    }): Promise<Models.AggregationTeamList>;
    /**
     * List an organization's billing aggregations: one per billing cycle, with the usage and the amount it added up to.
     *
     * @param {string} organizationId - Organization ID.
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: teamId, aggregationId, from, to
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AggregationTeamList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listOrganizationAggregations(
        organizationId: string,
        queries?: string[],
        total?: boolean,
    ): Promise<Models.AggregationTeamList>;
    listOrganizationAggregations(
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
        const apiPath =
            '/admin/organizations/{organizationId}/aggregations'.replace(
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
     * Recalculate an organization's current billing cycle now instead of at its next scheduled run: its aggregation, its pending invoice and the usage limits it has crossed. The recalculation runs in the background, on the project aggregations already recorded; recalculate a project first for its latest usage.
     *
     * @param {string} params.organizationId - Organization ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    createOrganizationAggregation(params: {
        organizationId: string;
    }): Promise<{}>;
    /**
     * Recalculate an organization's current billing cycle now instead of at its next scheduled run: its aggregation, its pending invoice and the usage limits it has crossed. The recalculation runs in the background, on the project aggregations already recorded; recalculate a project first for its latest usage.
     *
     * @param {string} organizationId - Organization ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createOrganizationAggregation(organizationId: string): Promise<{}>;
    createOrganizationAggregation(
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
            '/admin/organizations/{organizationId}/aggregations'.replace(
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

        return this.client.call('post', uri, apiHeaders, apiPayload);
    }

    /**
     * List the domains registered to an organization, with their nameservers, registrar and renewal details.
     *
     * @param {string} params.organizationId - Organization ID.
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: teamId, domain, registrar, nameservers, expire, renewal, autoRenewal, renewalPrice
     * @param {string} params.search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.DomainsList>}
     */
    listOrganizationDomains(params: {
        organizationId: string;
        queries?: string[];
        search?: string;
        total?: boolean;
    }): Promise<Models.DomainsList>;
    /**
     * List the domains registered to an organization, with their nameservers, registrar and renewal details.
     *
     * @param {string} organizationId - Organization ID.
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: teamId, domain, registrar, nameservers, expire, renewal, autoRenewal, renewalPrice
     * @param {string} search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.DomainsList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listOrganizationDomains(
        organizationId: string,
        queries?: string[],
        search?: string,
        total?: boolean,
    ): Promise<Models.DomainsList>;
    listOrganizationDomains(
        paramsOrFirst:
            | {
                  organizationId: string;
                  queries?: string[];
                  search?: string;
                  total?: boolean;
              }
            | string,
        ...rest: [string[]?, string?, boolean?]
    ): Promise<Models.DomainsList> {
        let params: {
            organizationId: string;
            queries?: string[];
            search?: string;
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
                search?: string;
                total?: boolean;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                queries: rest[0] as string[],
                search: rest[1] as string,
                total: rest[2] as boolean,
            };
        }

        const organizationId = params.organizationId;
        const queries = params.queries;
        const search = params.search;
        const total = params.total;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        const apiPath = '/admin/organizations/{organizationId}/domains'.replace(
            '{organizationId}',
            encodePath(organizationId),
        );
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
            root: 'domainsList',
            models: {
                domainsList: {
                    defaults: {
                        total: 0,
                        domains: [],
                    },
                    properties: {
                        domains: {
                            items: 'domain',
                        },
                    },
                },
                domain: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        domain: '',
                        registrar: '',
                        nameservers: '',
                        expire: '',
                        renewal: '',
                        autoRenewal: false,
                        renewalPrice: 0,
                        teamId: '',
                        dnsRecords: [],
                    },
                    properties: {
                        dnsRecords: {
                            items: 'dnsRecord',
                        },
                    },
                },
                dnsRecord: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        type: '',
                        name: '',
                        value: '',
                        ttl: 3600,
                        priority: 0,
                        lock: false,
                        weight: 0,
                        port: 0,
                        comment: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * List an organization's members and pending invites with each member's name, email, phone, roles and MFA status.
     *
     * @param {string} params.organizationId - Organization ID.
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: userId, teamId, invited, joined, confirm, roles
     * @param {string} params.search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.MembershipList>}
     */
    listOrganizationMemberships(params: {
        organizationId: string;
        queries?: string[];
        search?: string;
        total?: boolean;
    }): Promise<Models.MembershipList>;
    /**
     * List an organization's members and pending invites with each member's name, email, phone, roles and MFA status.
     *
     * @param {string} organizationId - Organization ID.
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: userId, teamId, invited, joined, confirm, roles
     * @param {string} search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.MembershipList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listOrganizationMemberships(
        organizationId: string,
        queries?: string[],
        search?: string,
        total?: boolean,
    ): Promise<Models.MembershipList>;
    listOrganizationMemberships(
        paramsOrFirst:
            | {
                  organizationId: string;
                  queries?: string[];
                  search?: string;
                  total?: boolean;
              }
            | string,
        ...rest: [string[]?, string?, boolean?]
    ): Promise<Models.MembershipList> {
        let params: {
            organizationId: string;
            queries?: string[];
            search?: string;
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
                search?: string;
                total?: boolean;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                queries: rest[0] as string[],
                search: rest[1] as string,
                total: rest[2] as boolean,
            };
        }

        const organizationId = params.organizationId;
        const queries = params.queries;
        const search = params.search;
        const total = params.total;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        const apiPath =
            '/admin/organizations/{organizationId}/memberships'.replace(
                '{organizationId}',
                encodePath(organizationId),
            );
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
            root: 'membershipList',
            models: {
                membershipList: {
                    defaults: {
                        total: 0,
                        memberships: [],
                    },
                    properties: {
                        memberships: {
                            items: 'membership',
                        },
                    },
                },
                membership: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        userId: '',
                        userName: '',
                        userEmail: '',
                        userPhone: '',
                        teamId: '',
                        teamName: '',
                        invited: '',
                        joined: '',
                        confirm: false,
                        mfa: false,
                        userAccessedAt: '',
                        roles: [],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Add an existing console user to an organization as a confirmed member, without an invitation: no email is sent to them and there is nothing to accept. A pending invitation of the same user is confirmed with the given roles instead; a user who is a member already is refused. The plan's seat limit is not checked. The reason goes to the audit log.
     *
     * @param {string} params.organizationId - Organization ID.
     * @param {string} params.userId - ID of the console user to add.
     * @param {string[]} params.roles - Organization roles of the member: any of `owner`, `developer`, `editor`, `analyst` and `billing`.
     * @param {string} params.reason - Why the user is added, for the audit log: a ticket link or a short note. One line, at most 256 chars.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Membership>}
     */
    createOrganizationMembership(params: {
        organizationId: string;
        userId: string;
        roles: string[];
        reason: string;
    }): Promise<Models.Membership>;
    /**
     * Add an existing console user to an organization as a confirmed member, without an invitation: no email is sent to them and there is nothing to accept. A pending invitation of the same user is confirmed with the given roles instead; a user who is a member already is refused. The plan's seat limit is not checked. The reason goes to the audit log.
     *
     * @param {string} organizationId - Organization ID.
     * @param {string} userId - ID of the console user to add.
     * @param {string[]} roles - Organization roles of the member: any of `owner`, `developer`, `editor`, `analyst` and `billing`.
     * @param {string} reason - Why the user is added, for the audit log: a ticket link or a short note. One line, at most 256 chars.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Membership>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createOrganizationMembership(
        organizationId: string,
        userId: string,
        roles: string[],
        reason: string,
    ): Promise<Models.Membership>;
    createOrganizationMembership(
        paramsOrFirst:
            | {
                  organizationId: string;
                  userId: string;
                  roles: string[];
                  reason: string;
              }
            | string,
        ...rest: [string?, string[]?, string?]
    ): Promise<Models.Membership> {
        let params: {
            organizationId: string;
            userId: string;
            roles: string[];
            reason: string;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                userId: string;
                roles: string[];
                reason: string;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                userId: rest[0] as string,
                roles: rest[1] as string[],
                reason: rest[2] as string,
            };
        }

        const organizationId = params.organizationId;
        const userId = params.userId;
        const roles = params.roles;
        const reason = params.reason;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        if (typeof userId === 'undefined') {
            throw new AppwriteException('Missing required parameter: "userId"');
        }
        if (typeof roles === 'undefined') {
            throw new AppwriteException('Missing required parameter: "roles"');
        }
        if (typeof reason === 'undefined') {
            throw new AppwriteException('Missing required parameter: "reason"');
        }
        const apiPath =
            '/admin/organizations/{organizationId}/memberships'.replace(
                '{organizationId}',
                encodePath(organizationId),
            );
        const apiPayload: Payload = {};
        if (typeof userId !== 'undefined') {
            apiPayload['userId'] = userId;
        }
        if (typeof roles !== 'undefined') {
            apiPayload['roles'] = roles;
        }
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'membership',
            models: {
                membership: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        userId: '',
                        userName: '',
                        userEmail: '',
                        userPhone: '',
                        teamId: '',
                        teamName: '',
                        invited: '',
                        joined: '',
                        confirm: false,
                        mfa: false,
                        userAccessedAt: '',
                        roles: [],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Replace the roles of an organization's member. The organization keeps a confirmed owner: taking the role from its last one is refused. The reason goes to the audit log.
     *
     * @param {string} params.organizationId - Organization ID.
     * @param {string} params.membershipId - Membership ID.
     * @param {string[]} params.roles - Organization roles of the member: any of `owner`, `developer`, `editor`, `analyst` and `billing`.
     * @param {string} params.reason - Why the roles are changed, for the audit log: a ticket link or a short note. One line, at most 256 chars.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Membership>}
     */
    updateOrganizationMembership(params: {
        organizationId: string;
        membershipId: string;
        roles: string[];
        reason: string;
    }): Promise<Models.Membership>;
    /**
     * Replace the roles of an organization's member. The organization keeps a confirmed owner: taking the role from its last one is refused. The reason goes to the audit log.
     *
     * @param {string} organizationId - Organization ID.
     * @param {string} membershipId - Membership ID.
     * @param {string[]} roles - Organization roles of the member: any of `owner`, `developer`, `editor`, `analyst` and `billing`.
     * @param {string} reason - Why the roles are changed, for the audit log: a ticket link or a short note. One line, at most 256 chars.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Membership>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateOrganizationMembership(
        organizationId: string,
        membershipId: string,
        roles: string[],
        reason: string,
    ): Promise<Models.Membership>;
    updateOrganizationMembership(
        paramsOrFirst:
            | {
                  organizationId: string;
                  membershipId: string;
                  roles: string[];
                  reason: string;
              }
            | string,
        ...rest: [string?, string[]?, string?]
    ): Promise<Models.Membership> {
        let params: {
            organizationId: string;
            membershipId: string;
            roles: string[];
            reason: string;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                membershipId: string;
                roles: string[];
                reason: string;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                membershipId: rest[0] as string,
                roles: rest[1] as string[],
                reason: rest[2] as string,
            };
        }

        const organizationId = params.organizationId;
        const membershipId = params.membershipId;
        const roles = params.roles;
        const reason = params.reason;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        if (typeof membershipId === 'undefined' || membershipId === '') {
            throw new AppwriteException(
                'Missing required parameter: "membershipId"',
            );
        }
        if (typeof roles === 'undefined') {
            throw new AppwriteException('Missing required parameter: "roles"');
        }
        if (typeof reason === 'undefined') {
            throw new AppwriteException('Missing required parameter: "reason"');
        }
        const apiPath =
            '/admin/organizations/{organizationId}/memberships/{membershipId}'
                .replace('{organizationId}', encodePath(organizationId))
                .replace('{membershipId}', encodePath(membershipId));
        const apiPayload: Payload = {};
        if (typeof roles !== 'undefined') {
            apiPayload['roles'] = roles;
        }
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'membership',
            models: {
                membership: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        userId: '',
                        userName: '',
                        userEmail: '',
                        userPhone: '',
                        teamId: '',
                        teamName: '',
                        invited: '',
                        joined: '',
                        confirm: false,
                        mfa: false,
                        userAccessedAt: '',
                        roles: [],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Move an organization to another plan without collecting a payment or checking the new plan's limits. Applied `now`, the plan takes effect at once and the current billing cycle is re-priced on it; on a free plan the cycle's pending invoice is cancelled. A downgrade can instead wait for the `next-cycle`: the organization keeps its plan until the cycle closes and is billed for the next one on the new plan. Trial plans and plans of another platform are refused.
     *
     * @param {string} params.organizationId - Organization ID.
     * @param {string} params.billingPlan - Plan ID.
     * @param {PlanEffective} params.effective - When the plan takes effect. `next-cycle` is only for a downgrade.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Organization<Preferences>>}
     */
    updateOrganizationPlan<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params: {
        organizationId: string;
        billingPlan: string;
        effective?: PlanEffective;
    }): Promise<Models.Organization<Preferences>>;
    /**
     * Move an organization to another plan without collecting a payment or checking the new plan's limits. Applied `now`, the plan takes effect at once and the current billing cycle is re-priced on it; on a free plan the cycle's pending invoice is cancelled. A downgrade can instead wait for the `next-cycle`: the organization keeps its plan until the cycle closes and is billed for the next one on the new plan. Trial plans and plans of another platform are refused.
     *
     * @param {string} organizationId - Organization ID.
     * @param {string} billingPlan - Plan ID.
     * @param {PlanEffective} effective - When the plan takes effect. `next-cycle` is only for a downgrade.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Organization<Preferences>>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateOrganizationPlan<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        organizationId: string,
        billingPlan: string,
        effective?: PlanEffective,
    ): Promise<Models.Organization<Preferences>>;
    updateOrganizationPlan<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        paramsOrFirst:
            | {
                  organizationId: string;
                  billingPlan: string;
                  effective?: PlanEffective;
              }
            | string,
        ...rest: [string?, PlanEffective?]
    ): Promise<Models.Organization<Preferences>> {
        let params: {
            organizationId: string;
            billingPlan: string;
            effective?: PlanEffective;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                organizationId: string;
                billingPlan: string;
                effective?: PlanEffective;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                billingPlan: rest[0] as string,
                effective: rest[1] as PlanEffective,
            };
        }

        const organizationId = params.organizationId;
        const billingPlan = params.billingPlan;
        const effective = params.effective;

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
        const apiPath = '/admin/organizations/{organizationId}/plan'.replace(
            '{organizationId}',
            encodePath(organizationId),
        );
        const apiPayload: Payload = {};
        if (typeof billingPlan !== 'undefined') {
            apiPayload['billingPlan'] = billingPlan;
        }
        if (typeof effective !== 'undefined') {
            apiPayload['effective'] = effective;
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
     * List an organization's projects in every status. Archived projects, which the console hides, are included; filter on status to narrow the list.
     *
     * @param {string} params.organizationId - Organization ID.
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: name, teamId, labels, search, accessedAt, status, parentId
     * @param {string} params.search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.ProjectList<Preferences>>}
     */
    listOrganizationProjects<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params: {
        organizationId: string;
        queries?: string[];
        search?: string;
        total?: boolean;
    }): Promise<Models.ProjectList<Preferences>>;
    /**
     * List an organization's projects in every status. Archived projects, which the console hides, are included; filter on status to narrow the list.
     *
     * @param {string} organizationId - Organization ID.
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: name, teamId, labels, search, accessedAt, status, parentId
     * @param {string} search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.ProjectList<Preferences>>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listOrganizationProjects<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        organizationId: string,
        queries?: string[],
        search?: string,
        total?: boolean,
    ): Promise<Models.ProjectList<Preferences>>;
    listOrganizationProjects<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        paramsOrFirst:
            | {
                  organizationId: string;
                  queries?: string[];
                  search?: string;
                  total?: boolean;
              }
            | string,
        ...rest: [string[]?, string?, boolean?]
    ): Promise<Models.ProjectList<Preferences>> {
        let params: {
            organizationId: string;
            queries?: string[];
            search?: string;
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
                search?: string;
                total?: boolean;
            };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                queries: rest[0] as string[],
                search: rest[1] as string,
                total: rest[2] as boolean,
            };
        }

        const organizationId = params.organizationId;
        const queries = params.queries;
        const search = params.search;
        const total = params.total;

        if (typeof organizationId === 'undefined' || organizationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "organizationId"',
            );
        }
        const apiPath =
            '/admin/organizations/{organizationId}/projects'.replace(
                '{organizationId}',
                encodePath(organizationId),
            );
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
            root: 'projectList',
            models: {
                projectList: {
                    defaults: {
                        total: 0,
                        projects: [],
                    },
                    properties: {
                        projects: {
                            items: 'project',
                        },
                    },
                },
                project: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        teamId: '',
                        region: 'fra',
                        smtpEnabled: false,
                        smtpSenderName: '',
                        smtpSenderEmail: '',
                        smtpReplyToName: '',
                        smtpReplyToEmail: '',
                        smtpHost: '',
                        smtpPort: 0,
                        smtpUsername: '',
                        smtpPassword: '',
                        smtpSecure: '',
                        ldapEnabled: false,
                        ldapHosts: [],
                        ldapPort: 636,
                        ldapEncryption: 'ldaps',
                        ldapVerification: true,
                        ldapCertificate: '',
                        ldapTimeout: 10,
                        ldapBaseDn: '',
                        ldapBindDn: '',
                        ldapBindPassword: '',
                        ldapUserFilter: '(uid={username})',
                        ldapRequiredGroupDn: '',
                        ldapIdAttribute: 'entryUUID',
                        ldapEmailAttribute: 'mail',
                        ldapNameAttribute: 'cn',
                        ldapPhoneAttribute: '',
                        pingCount: 0,
                        pingedAt: '',
                        labels: [],
                        status: 'active',
                        onboarding: {},
                        authMethods: [],
                        services: [],
                        protocols: [],
                        blocks: [],
                        consoleAccessedAt: '',
                    },
                    properties: {
                        authMethods: {
                            items: 'projectAuthMethod',
                        },
                        services: {
                            items: 'projectService',
                        },
                        protocols: {
                            items: 'projectProtocol',
                        },
                        blocks: {
                            items: 'block',
                        },
                    },
                },
                projectAuthMethod: {
                    defaults: {
                        enabled: true,
                    },
                },
                projectService: {
                    defaults: {
                        enabled: true,
                    },
                },
                projectProtocol: {
                    defaults: {
                        enabled: true,
                    },
                },
                block: {
                    defaults: {
                        $createdAt: '',
                        resourceType: '',
                        resourceId: '',
                        mode: 'full',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * List payment attempts across the platform. Filter on invoiceId for one invoice's attempts and refunds, on teamId for an organization's, or on status to find the failed ones.
     *
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: invoiceId, teamId, providerPaymentId, paymentMethodId, amount, currency, status, date
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.PaymentList>}
     */
    listPayments(params?: {
        queries?: string[];
        total?: boolean;
    }): Promise<Models.PaymentList>;
    /**
     * List payment attempts across the platform. Filter on invoiceId for one invoice's attempts and refunds, on teamId for an organization's, or on status to find the failed ones.
     *
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: invoiceId, teamId, providerPaymentId, paymentMethodId, amount, currency, status, date
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.PaymentList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listPayments(
        queries?: string[],
        total?: boolean,
    ): Promise<Models.PaymentList>;
    listPayments(
        paramsOrFirst?: { queries?: string[]; total?: boolean } | string[],
        ...rest: [boolean?]
    ): Promise<Models.PaymentList> {
        let params: { queries?: string[]; total?: boolean };

        if (
            (typeof paramsOrFirst === 'undefined' && rest.length === 0) ||
            (paramsOrFirst &&
                typeof paramsOrFirst === 'object' &&
                !Array.isArray(paramsOrFirst))
        ) {
            params = (paramsOrFirst || {}) as {
                queries?: string[];
                total?: boolean;
            };
        } else {
            params = {
                queries: paramsOrFirst as string[],
                total: rest[0] as boolean,
            };
        }

        const queries = params.queries;
        const total = params.total;

        const apiPath = '/admin/payments';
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
            root: 'paymentList',
            models: {
                paymentList: {
                    defaults: {
                        total: 0,
                        payments: [],
                    },
                    properties: {
                        payments: {
                            items: 'payment',
                        },
                    },
                },
                payment: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        invoiceId: '',
                        teamId: '',
                        providerPaymentId: '',
                        paymentMethodId: '',
                        amount: 0,
                        currency: '',
                        status: '',
                        date: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get a payment attempt by its unique ID, with its provider ID, status and last error.
     *
     * @param {string} params.paymentId - Payment ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Payment>}
     */
    getPayment(params: { paymentId: string }): Promise<Models.Payment>;
    /**
     * Get a payment attempt by its unique ID, with its provider ID, status and last error.
     *
     * @param {string} paymentId - Payment ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Payment>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getPayment(paymentId: string): Promise<Models.Payment>;
    getPayment(
        paramsOrFirst: { paymentId: string } | string,
    ): Promise<Models.Payment> {
        let params: { paymentId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { paymentId: string };
        } else {
            params = {
                paymentId: paramsOrFirst as string,
            };
        }

        const paymentId = params.paymentId;

        if (typeof paymentId === 'undefined' || paymentId === '') {
            throw new AppwriteException(
                'Missing required parameter: "paymentId"',
            );
        }
        const apiPath = '/admin/payments/{paymentId}'.replace(
            '{paymentId}',
            encodePath(paymentId),
        );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'payment',
            models: {
                payment: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        invoiceId: '',
                        teamId: '',
                        providerPaymentId: '',
                        paymentMethodId: '',
                        amount: 0,
                        currency: '',
                        status: '',
                        date: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Recalculate a project's usage for its organization's current billing cycle now instead of at its next scheduled run. The recalculation runs in the background, in the project's region; the organization's invoice picks it up at its own next recalculation.
     *
     * @param {string} params.projectId - Project ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    createProjectAggregation(params: { projectId: string }): Promise<{}>;
    /**
     * Recalculate a project's usage for its organization's current billing cycle now instead of at its next scheduled run. The recalculation runs in the background, in the project's region; the organization's invoice picks it up at its own next recalculation.
     *
     * @param {string} projectId - Project ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createProjectAggregation(projectId: string): Promise<{}>;
    createProjectAggregation(
        paramsOrFirst: { projectId: string } | string,
    ): Promise<{}> {
        let params: { projectId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { projectId: string };
        } else {
            params = {
                projectId: paramsOrFirst as string,
            };
        }

        const projectId = params.projectId;

        if (typeof projectId === 'undefined' || projectId === '') {
            throw new AppwriteException(
                'Missing required parameter: "projectId"',
            );
        }
        const apiPath = '/admin/projects/{projectId}/aggregations'.replace(
            '{projectId}',
            encodePath(projectId),
        );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        return this.client.call('post', uri, apiHeaders, apiPayload);
    }

    /**
     * List threats recorded across the platform. Use queries to narrow the list to a project, a resource type, a threat type or a triage status.
     *
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: projectId, teamId, region, resourceType, resourceId, type, status, description, hashSignature, analysisVerdict, scanDomain, scanVerdict
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.ThreatList>}
     */
    listThreats(params?: {
        queries?: string[];
        total?: boolean;
    }): Promise<Models.ThreatList>;
    /**
     * List threats recorded across the platform. Use queries to narrow the list to a project, a resource type, a threat type or a triage status.
     *
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: projectId, teamId, region, resourceType, resourceId, type, status, description, hashSignature, analysisVerdict, scanDomain, scanVerdict
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.ThreatList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listThreats(
        queries?: string[],
        total?: boolean,
    ): Promise<Models.ThreatList>;
    listThreats(
        paramsOrFirst?: { queries?: string[]; total?: boolean } | string[],
        ...rest: [boolean?]
    ): Promise<Models.ThreatList> {
        let params: { queries?: string[]; total?: boolean };

        if (
            (typeof paramsOrFirst === 'undefined' && rest.length === 0) ||
            (paramsOrFirst &&
                typeof paramsOrFirst === 'object' &&
                !Array.isArray(paramsOrFirst))
        ) {
            params = (paramsOrFirst || {}) as {
                queries?: string[];
                total?: boolean;
            };
        } else {
            params = {
                queries: paramsOrFirst as string[],
                total: rest[0] as boolean,
            };
        }

        const queries = params.queries;
        const total = params.total;

        const apiPath = '/admin/threats';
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
            root: 'threatList',
            models: {
                threatList: {
                    defaults: {
                        total: 0,
                        threats: [],
                    },
                    properties: {
                        threats: {
                            items: 'threat',
                        },
                    },
                },
                threat: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        projectId: '',
                        teamId: '',
                        userId: '',
                        region: '',
                        resourceType: '',
                        resourceId: '',
                        resourceCreatedAt: '',
                        type: '',
                        status: 'open',
                        description: '',
                        createdBy: '',
                        hashSignature: '',
                        analysisVerdict: '',
                        analysisFiles: [],
                        scanDomain: '',
                        scanVerdict: '',
                        scanSeverity: '',
                        scanReportId: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Record a threat an operator found on a project resource. The record is of type `manual`; the other types are written by the threats worker's detectors.
     *
     * @param {string} params.projectId - Project ID.
     * @param {ThreatResourceType} params.resourceType - Type of the flagged resource.
     * @param {string} params.resourceId - ID of the flagged resource.
     * @param {string} params.description - What was found, in the operator's words.
     * @param {ThreatStatus} params.status - Triage status to record the threat with. `open` by default; `resolved` or `dismissed` for a threat already dealt with.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Threat>}
     */
    createThreat(params: {
        projectId: string;
        resourceType: ThreatResourceType;
        resourceId: string;
        description?: string;
        status?: ThreatStatus;
    }): Promise<Models.Threat>;
    /**
     * Record a threat an operator found on a project resource. The record is of type `manual`; the other types are written by the threats worker's detectors.
     *
     * @param {string} projectId - Project ID.
     * @param {ThreatResourceType} resourceType - Type of the flagged resource.
     * @param {string} resourceId - ID of the flagged resource.
     * @param {string} description - What was found, in the operator's words.
     * @param {ThreatStatus} status - Triage status to record the threat with. `open` by default; `resolved` or `dismissed` for a threat already dealt with.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Threat>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createThreat(
        projectId: string,
        resourceType: ThreatResourceType,
        resourceId: string,
        description?: string,
        status?: ThreatStatus,
    ): Promise<Models.Threat>;
    createThreat(
        paramsOrFirst:
            | {
                  projectId: string;
                  resourceType: ThreatResourceType;
                  resourceId: string;
                  description?: string;
                  status?: ThreatStatus;
              }
            | string,
        ...rest: [ThreatResourceType?, string?, string?, ThreatStatus?]
    ): Promise<Models.Threat> {
        let params: {
            projectId: string;
            resourceType: ThreatResourceType;
            resourceId: string;
            description?: string;
            status?: ThreatStatus;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                projectId: string;
                resourceType: ThreatResourceType;
                resourceId: string;
                description?: string;
                status?: ThreatStatus;
            };
        } else {
            params = {
                projectId: paramsOrFirst as string,
                resourceType: rest[0] as ThreatResourceType,
                resourceId: rest[1] as string,
                description: rest[2] as string,
                status: rest[3] as ThreatStatus,
            };
        }

        const projectId = params.projectId;
        const resourceType = params.resourceType;
        const resourceId = params.resourceId;
        const description = params.description;
        const status = params.status;

        if (typeof projectId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "projectId"',
            );
        }
        if (typeof resourceType === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "resourceType"',
            );
        }
        if (typeof resourceId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "resourceId"',
            );
        }
        const apiPath = '/admin/threats';
        const apiPayload: Payload = {};
        if (typeof projectId !== 'undefined') {
            apiPayload['projectId'] = projectId;
        }
        if (typeof resourceType !== 'undefined') {
            apiPayload['resourceType'] = resourceType;
        }
        if (typeof resourceId !== 'undefined') {
            apiPayload['resourceId'] = resourceId;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof status !== 'undefined') {
            apiPayload['status'] = status;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'threat',
            models: {
                threat: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        projectId: '',
                        teamId: '',
                        userId: '',
                        region: '',
                        resourceType: '',
                        resourceId: '',
                        resourceCreatedAt: '',
                        type: '',
                        status: 'open',
                        description: '',
                        createdBy: '',
                        hashSignature: '',
                        analysisVerdict: '',
                        analysisFiles: [],
                        scanDomain: '',
                        scanVerdict: '',
                        scanSeverity: '',
                        scanReportId: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get a threat by its unique ID, including the detection details.
     *
     * @param {string} params.threatId - Threat ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Threat>}
     */
    getThreat(params: { threatId: string }): Promise<Models.Threat>;
    /**
     * Get a threat by its unique ID, including the detection details.
     *
     * @param {string} threatId - Threat ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Threat>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getThreat(threatId: string): Promise<Models.Threat>;
    getThreat(
        paramsOrFirst: { threatId: string } | string,
    ): Promise<Models.Threat> {
        let params: { threatId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { threatId: string };
        } else {
            params = {
                threatId: paramsOrFirst as string,
            };
        }

        const threatId = params.threatId;

        if (typeof threatId === 'undefined' || threatId === '') {
            throw new AppwriteException(
                'Missing required parameter: "threatId"',
            );
        }
        const apiPath = '/admin/threats/{threatId}'.replace(
            '{threatId}',
            encodePath(threatId),
        );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'threat',
            models: {
                threat: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        projectId: '',
                        teamId: '',
                        userId: '',
                        region: '',
                        resourceType: '',
                        resourceId: '',
                        resourceCreatedAt: '',
                        type: '',
                        status: 'open',
                        description: '',
                        createdBy: '',
                        hashSignature: '',
                        analysisVerdict: '',
                        analysisFiles: [],
                        scanDomain: '',
                        scanVerdict: '',
                        scanSeverity: '',
                        scanReportId: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Delete a threat record.
     *
     * @param {string} params.threatId - Threat ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    deleteThreat(params: { threatId: string }): Promise<{}>;
    /**
     * Delete a threat record.
     *
     * @param {string} threatId - Threat ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deleteThreat(threatId: string): Promise<{}>;
    deleteThreat(paramsOrFirst: { threatId: string } | string): Promise<{}> {
        let params: { threatId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { threatId: string };
        } else {
            params = {
                threatId: paramsOrFirst as string,
            };
        }

        const threatId = params.threatId;

        if (typeof threatId === 'undefined' || threatId === '') {
            throw new AppwriteException(
                'Missing required parameter: "threatId"',
            );
        }
        const apiPath = '/admin/threats/{threatId}'.replace(
            '{threatId}',
            encodePath(threatId),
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
     * Triage a threat: mark it resolved once the resource was dealt with, dismissed for a false positive, or open to revisit it.
     *
     * @param {string} params.threatId - Threat ID.
     * @param {ThreatStatus} params.status - Triage status. `resolved` once the resource was dealt with, `dismissed` for a false positive, `open` to reopen.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Threat>}
     */
    updateThreatStatus(params: {
        threatId: string;
        status: ThreatStatus;
    }): Promise<Models.Threat>;
    /**
     * Triage a threat: mark it resolved once the resource was dealt with, dismissed for a false positive, or open to revisit it.
     *
     * @param {string} threatId - Threat ID.
     * @param {ThreatStatus} status - Triage status. `resolved` once the resource was dealt with, `dismissed` for a false positive, `open` to reopen.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Threat>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateThreatStatus(
        threatId: string,
        status: ThreatStatus,
    ): Promise<Models.Threat>;
    updateThreatStatus(
        paramsOrFirst: { threatId: string; status: ThreatStatus } | string,
        ...rest: [ThreatStatus?]
    ): Promise<Models.Threat> {
        let params: { threatId: string; status: ThreatStatus };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                threatId: string;
                status: ThreatStatus;
            };
        } else {
            params = {
                threatId: paramsOrFirst as string,
                status: rest[0] as ThreatStatus,
            };
        }

        const threatId = params.threatId;
        const status = params.status;

        if (typeof threatId === 'undefined' || threatId === '') {
            throw new AppwriteException(
                'Missing required parameter: "threatId"',
            );
        }
        if (typeof status === 'undefined') {
            throw new AppwriteException('Missing required parameter: "status"');
        }
        const apiPath = '/admin/threats/{threatId}/status'.replace(
            '{threatId}',
            encodePath(threatId),
        );
        const apiPayload: Payload = {};
        if (typeof status !== 'undefined') {
            apiPayload['status'] = status;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'threat',
            models: {
                threat: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        projectId: '',
                        teamId: '',
                        userId: '',
                        region: '',
                        resourceType: '',
                        resourceId: '',
                        resourceCreatedAt: '',
                        type: '',
                        status: 'open',
                        description: '',
                        createdBy: '',
                        hashSignature: '',
                        analysisVerdict: '',
                        analysisFiles: [],
                        scanDomain: '',
                        scanVerdict: '',
                        scanSeverity: '',
                        scanReportId: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Mark a console user as a platform admin, giving them access to the admin API, or unmark them to remove it.
     *
     * @param {string} params.userId - Console user ID.
     * @param {boolean} params.admin - Whether the user is a platform admin. When true, the user can call the admin API.
     * @throws {AppwriteException}
     * @returns {Promise<Models.User<Preferences>>}
     */
    updateUserAdmin<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params: {
        userId: string;
        admin: boolean;
    }): Promise<Models.User<Preferences>>;
    /**
     * Mark a console user as a platform admin, giving them access to the admin API, or unmark them to remove it.
     *
     * @param {string} userId - Console user ID.
     * @param {boolean} admin - Whether the user is a platform admin. When true, the user can call the admin API.
     * @throws {AppwriteException}
     * @returns {Promise<Models.User<Preferences>>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateUserAdmin<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(userId: string, admin: boolean): Promise<Models.User<Preferences>>;
    updateUserAdmin<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        paramsOrFirst: { userId: string; admin: boolean } | string,
        ...rest: [boolean?]
    ): Promise<Models.User<Preferences>> {
        let params: { userId: string; admin: boolean };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                userId: string;
                admin: boolean;
            };
        } else {
            params = {
                userId: paramsOrFirst as string,
                admin: rest[0] as boolean,
            };
        }

        const userId = params.userId;
        const admin = params.admin;

        if (typeof userId === 'undefined' || userId === '') {
            throw new AppwriteException('Missing required parameter: "userId"');
        }
        if (typeof admin === 'undefined') {
            throw new AppwriteException('Missing required parameter: "admin"');
        }
        const apiPath = '/admin/users/{userId}/admin'.replace(
            '{userId}',
            encodePath(userId),
        );
        const apiPayload: Payload = {};
        if (typeof admin !== 'undefined') {
            apiPayload['admin'] = admin;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'user',
            models: {
                user: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        registration: '',
                        status: true,
                        labels: [],
                        passwordUpdate: '',
                        email: '',
                        phone: '',
                        emailVerification: false,
                        phoneVerification: false,
                        mfa: false,
                        targets: [],
                        accessedAt: '',
                    },
                    properties: {
                        targets: {
                            items: 'target',
                        },
                    },
                },
                target: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        userId: '',
                        providerType: '',
                        identifier: '',
                        expired: false,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Mark a console user's email as verified or unverified, for a user whose verification emails never arrive. No email is sent. The reason goes to the audit log.
     *
     * @param {string} params.userId - Console user ID.
     * @param {boolean} params.emailVerification - Whether the user's email is verified.
     * @param {string} params.reason - Why the verification is changed, for the audit log: a ticket link or a short note. One line, at most 256 chars.
     * @throws {AppwriteException}
     * @returns {Promise<Models.User<Preferences>>}
     */
    updateUserEmailVerification<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params: {
        userId: string;
        emailVerification: boolean;
        reason: string;
    }): Promise<Models.User<Preferences>>;
    /**
     * Mark a console user's email as verified or unverified, for a user whose verification emails never arrive. No email is sent. The reason goes to the audit log.
     *
     * @param {string} userId - Console user ID.
     * @param {boolean} emailVerification - Whether the user's email is verified.
     * @param {string} reason - Why the verification is changed, for the audit log: a ticket link or a short note. One line, at most 256 chars.
     * @throws {AppwriteException}
     * @returns {Promise<Models.User<Preferences>>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateUserEmailVerification<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        userId: string,
        emailVerification: boolean,
        reason: string,
    ): Promise<Models.User<Preferences>>;
    updateUserEmailVerification<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        paramsOrFirst:
            | { userId: string; emailVerification: boolean; reason: string }
            | string,
        ...rest: [boolean?, string?]
    ): Promise<Models.User<Preferences>> {
        let params: {
            userId: string;
            emailVerification: boolean;
            reason: string;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                userId: string;
                emailVerification: boolean;
                reason: string;
            };
        } else {
            params = {
                userId: paramsOrFirst as string,
                emailVerification: rest[0] as boolean,
                reason: rest[1] as string,
            };
        }

        const userId = params.userId;
        const emailVerification = params.emailVerification;
        const reason = params.reason;

        if (typeof userId === 'undefined' || userId === '') {
            throw new AppwriteException('Missing required parameter: "userId"');
        }
        if (typeof emailVerification === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "emailVerification"',
            );
        }
        if (typeof reason === 'undefined') {
            throw new AppwriteException('Missing required parameter: "reason"');
        }
        const apiPath = '/admin/users/{userId}/email-verification'.replace(
            '{userId}',
            encodePath(userId),
        );
        const apiPayload: Payload = {};
        if (typeof emailVerification !== 'undefined') {
            apiPayload['emailVerification'] = emailVerification;
        }
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'user',
            models: {
                user: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        registration: '',
                        status: true,
                        labels: [],
                        passwordUpdate: '',
                        email: '',
                        phone: '',
                        emailVerification: false,
                        phoneVerification: false,
                        mfa: false,
                        targets: [],
                        accessedAt: '',
                    },
                    properties: {
                        targets: {
                            items: 'target',
                        },
                    },
                },
                target: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        userId: '',
                        providerType: '',
                        identifier: '',
                        expired: false,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Enable or disable a console user's impersonator capability. An impersonator can browse console users to pick a target and pass impersonation headers to act as that user, and can call the manager API. While impersonating, the request runs as the target for API behavior, account endpoints are read-only, and audit logs still attribute the action to the impersonator.
     *
     * @param {string} params.userId - Console user ID.
     * @param {boolean} params.impersonator - Whether the user can impersonate other console users. When true, the user can browse console users, act as one of them with impersonation headers, and call the manager API.
     * @throws {AppwriteException}
     * @returns {Promise<Models.User<Preferences>>}
     */
    updateUserImpersonator<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params: {
        userId: string;
        impersonator: boolean;
    }): Promise<Models.User<Preferences>>;
    /**
     * Enable or disable a console user's impersonator capability. An impersonator can browse console users to pick a target and pass impersonation headers to act as that user, and can call the manager API. While impersonating, the request runs as the target for API behavior, account endpoints are read-only, and audit logs still attribute the action to the impersonator.
     *
     * @param {string} userId - Console user ID.
     * @param {boolean} impersonator - Whether the user can impersonate other console users. When true, the user can browse console users, act as one of them with impersonation headers, and call the manager API.
     * @throws {AppwriteException}
     * @returns {Promise<Models.User<Preferences>>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateUserImpersonator<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(userId: string, impersonator: boolean): Promise<Models.User<Preferences>>;
    updateUserImpersonator<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        paramsOrFirst: { userId: string; impersonator: boolean } | string,
        ...rest: [boolean?]
    ): Promise<Models.User<Preferences>> {
        let params: { userId: string; impersonator: boolean };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                userId: string;
                impersonator: boolean;
            };
        } else {
            params = {
                userId: paramsOrFirst as string,
                impersonator: rest[0] as boolean,
            };
        }

        const userId = params.userId;
        const impersonator = params.impersonator;

        if (typeof userId === 'undefined' || userId === '') {
            throw new AppwriteException('Missing required parameter: "userId"');
        }
        if (typeof impersonator === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "impersonator"',
            );
        }
        const apiPath = '/admin/users/{userId}/impersonator'.replace(
            '{userId}',
            encodePath(userId),
        );
        const apiPayload: Payload = {};
        if (typeof impersonator !== 'undefined') {
            apiPayload['impersonator'] = impersonator;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'user',
            models: {
                user: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        registration: '',
                        status: true,
                        labels: [],
                        passwordUpdate: '',
                        email: '',
                        phone: '',
                        emailVerification: false,
                        phoneVerification: false,
                        mfa: false,
                        targets: [],
                        accessedAt: '',
                    },
                    properties: {
                        targets: {
                            items: 'target',
                        },
                    },
                },
                target: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        userId: '',
                        providerType: '',
                        identifier: '',
                        expired: false,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Turn off a console user's MFA, for a user who lost their authenticator and their recovery codes. Their authenticators and recovery codes are deleted, MFA is turned off, and they are signed out of every session; they sign in again with their password alone and can set MFA up again. Verify who is asking before calling it. No email is sent. The reason goes to the audit log.
     *
     * @param {string} params.userId - Console user ID.
     * @param {string} params.reason - Why MFA is turned off and how the user proved who they are, for the audit log: a ticket link or a short note. One line, at most 256 chars.
     * @throws {AppwriteException}
     * @returns {Promise<Models.User<Preferences>>}
     */
    deleteUserMFA<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params: {
        userId: string;
        reason: string;
    }): Promise<Models.User<Preferences>>;
    /**
     * Turn off a console user's MFA, for a user who lost their authenticator and their recovery codes. Their authenticators and recovery codes are deleted, MFA is turned off, and they are signed out of every session; they sign in again with their password alone and can set MFA up again. Verify who is asking before calling it. No email is sent. The reason goes to the audit log.
     *
     * @param {string} userId - Console user ID.
     * @param {string} reason - Why MFA is turned off and how the user proved who they are, for the audit log: a ticket link or a short note. One line, at most 256 chars.
     * @throws {AppwriteException}
     * @returns {Promise<Models.User<Preferences>>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deleteUserMFA<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(userId: string, reason: string): Promise<Models.User<Preferences>>;
    deleteUserMFA<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        paramsOrFirst: { userId: string; reason: string } | string,
        ...rest: [string?]
    ): Promise<Models.User<Preferences>> {
        let params: { userId: string; reason: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                userId: string;
                reason: string;
            };
        } else {
            params = {
                userId: paramsOrFirst as string,
                reason: rest[0] as string,
            };
        }

        const userId = params.userId;
        const reason = params.reason;

        if (typeof userId === 'undefined' || userId === '') {
            throw new AppwriteException('Missing required parameter: "userId"');
        }
        if (typeof reason === 'undefined') {
            throw new AppwriteException('Missing required parameter: "reason"');
        }
        const apiPath = '/admin/users/{userId}/mfa'.replace(
            '{userId}',
            encodePath(userId),
        );
        const apiPayload: Payload = {};
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('delete', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'user',
            models: {
                user: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        registration: '',
                        status: true,
                        labels: [],
                        passwordUpdate: '',
                        email: '',
                        phone: '',
                        emailVerification: false,
                        phoneVerification: false,
                        mfa: false,
                        targets: [],
                        accessedAt: '',
                    },
                    properties: {
                        targets: {
                            items: 'target',
                        },
                    },
                },
                target: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        userId: '',
                        providerType: '',
                        identifier: '',
                        expired: false,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Delete a console user's password, for a password that leaked. Their pending password recovery requests are cancelled, and they are signed out of every session. Nobody can sign in with a password any more; the user sets a new one through password recovery. No email is sent. The reason goes to the audit log.
     *
     * @param {string} params.userId - Console user ID.
     * @param {string} params.reason - Why the password is deleted, for the audit log: a ticket link or a short note. One line, at most 256 chars.
     * @throws {AppwriteException}
     * @returns {Promise<Models.User<Preferences>>}
     */
    deleteUserPassword<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params: {
        userId: string;
        reason: string;
    }): Promise<Models.User<Preferences>>;
    /**
     * Delete a console user's password, for a password that leaked. Their pending password recovery requests are cancelled, and they are signed out of every session. Nobody can sign in with a password any more; the user sets a new one through password recovery. No email is sent. The reason goes to the audit log.
     *
     * @param {string} userId - Console user ID.
     * @param {string} reason - Why the password is deleted, for the audit log: a ticket link or a short note. One line, at most 256 chars.
     * @throws {AppwriteException}
     * @returns {Promise<Models.User<Preferences>>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deleteUserPassword<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(userId: string, reason: string): Promise<Models.User<Preferences>>;
    deleteUserPassword<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        paramsOrFirst: { userId: string; reason: string } | string,
        ...rest: [string?]
    ): Promise<Models.User<Preferences>> {
        let params: { userId: string; reason: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                userId: string;
                reason: string;
            };
        } else {
            params = {
                userId: paramsOrFirst as string,
                reason: rest[0] as string,
            };
        }

        const userId = params.userId;
        const reason = params.reason;

        if (typeof userId === 'undefined' || userId === '') {
            throw new AppwriteException('Missing required parameter: "userId"');
        }
        if (typeof reason === 'undefined') {
            throw new AppwriteException('Missing required parameter: "reason"');
        }
        const apiPath = '/admin/users/{userId}/password'.replace(
            '{userId}',
            encodePath(userId),
        );
        const apiPayload: Payload = {};
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('delete', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'user',
            models: {
                user: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        registration: '',
                        status: true,
                        labels: [],
                        passwordUpdate: '',
                        email: '',
                        phone: '',
                        emailVerification: false,
                        phoneVerification: false,
                        mfa: false,
                        targets: [],
                        accessedAt: '',
                    },
                    properties: {
                        targets: {
                            items: 'target',
                        },
                    },
                },
                target: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        userId: '',
                        providerType: '',
                        identifier: '',
                        expired: false,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Sign a console user out of every session, for a session that was stolen. Their password, MFA and API keys stay as they are, so they can sign in again right away. No email is sent. The reason goes to the audit log.
     *
     * @param {string} params.userId - Console user ID.
     * @param {string} params.reason - Why the sessions are deleted, for the audit log: a ticket link or a short note. One line, at most 256 chars.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    deleteUserSessions(params: { userId: string; reason: string }): Promise<{}>;
    /**
     * Sign a console user out of every session, for a session that was stolen. Their password, MFA and API keys stay as they are, so they can sign in again right away. No email is sent. The reason goes to the audit log.
     *
     * @param {string} userId - Console user ID.
     * @param {string} reason - Why the sessions are deleted, for the audit log: a ticket link or a short note. One line, at most 256 chars.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deleteUserSessions(userId: string, reason: string): Promise<{}>;
    deleteUserSessions(
        paramsOrFirst: { userId: string; reason: string } | string,
        ...rest: [string?]
    ): Promise<{}> {
        let params: { userId: string; reason: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                userId: string;
                reason: string;
            };
        } else {
            params = {
                userId: paramsOrFirst as string,
                reason: rest[0] as string,
            };
        }

        const userId = params.userId;
        const reason = params.reason;

        if (typeof userId === 'undefined' || userId === '') {
            throw new AppwriteException('Missing required parameter: "userId"');
        }
        if (typeof reason === 'undefined') {
            throw new AppwriteException('Missing required parameter: "reason"');
        }
        const apiPath = '/admin/users/{userId}/sessions'.replace(
            '{userId}',
            encodePath(userId),
        );
        const apiPayload: Payload = {};
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        return this.client.call('delete', uri, apiHeaders, apiPayload);
    }

    /**
     * List WAF rules for the current project.
     *
     *
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.
     * @param {string} params.search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.WafRuleList>}
     */
    listRules(params?: {
        queries?: string[];
        search?: string;
        total?: boolean;
    }): Promise<Models.WafRuleList>;
    /**
     * List WAF rules for the current project.
     *
     *
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.
     * @param {string} search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.WafRuleList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listRules(
        queries?: string[],
        search?: string,
        total?: boolean,
    ): Promise<Models.WafRuleList>;
    listRules(
        paramsOrFirst?:
            { queries?: string[]; search?: string; total?: boolean } | string[],
        ...rest: [string?, boolean?]
    ): Promise<Models.WafRuleList> {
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

        const apiPath = '/admin/waf/rules';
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
            root: 'wafRuleList',
            models: {
                wafRuleList: {
                    defaults: {
                        total: 0,
                        rules: [],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a bypass WAF rule. Conditions can match request attributes including `ip` (plain IPs or CIDR blocks like `10.0.0.0/8`), `method`, `path`, `host`, `country`, `continent`, `headers.<name>`, `query.<key>`, `queryKeys`, `accept`, `acceptLanguage`, `cookie`, `userAgent`, `os`, `osVersion`, `browser`, and `browserVersion`. Conditions on `city` and `state` require the premium Geo DB addon.
     *
     *
     * @param {string} params.ruleId - Rule ID. Choose a custom ID or pass `ID.unique()` to generate a unique one.
     * @param {string} params.resourceType - Resource type the rule applies to.
     * @param {string} params.name - Rule name.
     * @param {string | null} params.resourceId - Resource identifier. Leave empty for the API resource type.
     * @param {string} params.description - Optional description for the rule.
     * @param {number} params.priority - Evaluation priority. Lower numbers run earlier.
     * @param {boolean} params.enabled - Set to false to create the rule in a disabled state.
     * @param {string[]} params.conditions - Array of condition strings generated using the WAF Condition builder. Maximum of 100 conditions are allowed, each 4096 characters long.
     * @param {object | null} params.schedule - When the rule is active: mode, days, interval, anchor, startTime and endTime (HH:MM), and an optional IANA timezone (UTC by default). Leave out for always on; on update, leave out to keep the current schedule and pass an empty object to remove it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.WafRuleBypass>}
     */
    createBypassRule(params: {
        ruleId: string;
        resourceType: string;
        name: string;
        resourceId?: string | null;
        description?: string;
        priority?: number;
        enabled?: boolean;
        conditions?: string[];
        schedule?: object | null;
    }): Promise<Models.WafRuleBypass>;
    /**
     * Create a bypass WAF rule. Conditions can match request attributes including `ip` (plain IPs or CIDR blocks like `10.0.0.0/8`), `method`, `path`, `host`, `country`, `continent`, `headers.<name>`, `query.<key>`, `queryKeys`, `accept`, `acceptLanguage`, `cookie`, `userAgent`, `os`, `osVersion`, `browser`, and `browserVersion`. Conditions on `city` and `state` require the premium Geo DB addon.
     *
     *
     * @param {string} ruleId - Rule ID. Choose a custom ID or pass `ID.unique()` to generate a unique one.
     * @param {string} resourceType - Resource type the rule applies to.
     * @param {string} name - Rule name.
     * @param {string | null} resourceId - Resource identifier. Leave empty for the API resource type.
     * @param {string} description - Optional description for the rule.
     * @param {number} priority - Evaluation priority. Lower numbers run earlier.
     * @param {boolean} enabled - Set to false to create the rule in a disabled state.
     * @param {string[]} conditions - Array of condition strings generated using the WAF Condition builder. Maximum of 100 conditions are allowed, each 4096 characters long.
     * @param {object | null} schedule - When the rule is active: mode, days, interval, anchor, startTime and endTime (HH:MM), and an optional IANA timezone (UTC by default). Leave out for always on; on update, leave out to keep the current schedule and pass an empty object to remove it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.WafRuleBypass>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createBypassRule(
        ruleId: string,
        resourceType: string,
        name: string,
        resourceId?: string | null,
        description?: string,
        priority?: number,
        enabled?: boolean,
        conditions?: string[],
        schedule?: object | null,
    ): Promise<Models.WafRuleBypass>;
    createBypassRule(
        paramsOrFirst:
            | {
                  ruleId: string;
                  resourceType: string;
                  name: string;
                  resourceId?: string | null;
                  description?: string;
                  priority?: number;
                  enabled?: boolean;
                  conditions?: string[];
                  schedule?: object | null;
              }
            | string,
        ...rest: [
            string?,
            string?,
            (string | null)?,
            string?,
            number?,
            boolean?,
            string[]?,
            (object | null)?,
        ]
    ): Promise<Models.WafRuleBypass> {
        let params: {
            ruleId: string;
            resourceType: string;
            name: string;
            resourceId?: string | null;
            description?: string;
            priority?: number;
            enabled?: boolean;
            conditions?: string[];
            schedule?: object | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                ruleId: string;
                resourceType: string;
                name: string;
                resourceId?: string | null;
                description?: string;
                priority?: number;
                enabled?: boolean;
                conditions?: string[];
                schedule?: object | null;
            };
        } else {
            params = {
                ruleId: paramsOrFirst as string,
                resourceType: rest[0] as string,
                name: rest[1] as string,
                resourceId: rest[2] as string | null,
                description: rest[3] as string,
                priority: rest[4] as number,
                enabled: rest[5] as boolean,
                conditions: rest[6] as string[],
                schedule: rest[7] as object | null,
            };
        }

        const ruleId = params.ruleId;
        const resourceType = params.resourceType;
        const name = params.name;
        const resourceId = params.resourceId;
        const description = params.description;
        const priority = params.priority;
        const enabled = params.enabled;
        const conditions = params.conditions;
        const schedule = params.schedule;

        if (typeof ruleId === 'undefined') {
            throw new AppwriteException('Missing required parameter: "ruleId"');
        }
        if (typeof resourceType === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "resourceType"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        const apiPath = '/admin/waf/rules/bypass';
        const apiPayload: Payload = {};
        if (typeof ruleId !== 'undefined') {
            apiPayload['ruleId'] = ruleId;
        }
        if (typeof resourceType !== 'undefined') {
            apiPayload['resourceType'] = resourceType;
        }
        if (typeof resourceId !== 'undefined') {
            apiPayload['resourceId'] = resourceId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof priority !== 'undefined') {
            apiPayload['priority'] = priority;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof conditions !== 'undefined') {
            apiPayload['conditions'] = conditions;
        }
        if (typeof schedule !== 'undefined') {
            apiPayload['schedule'] = schedule;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'wafRuleBypass',
            models: {
                wafRuleBypass: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        description: '',
                        teamId: '',
                        projectId: '',
                        resourceType: 'api',
                        resourceId: '',
                        priority: 0,
                        enabled: true,
                        conditions: [],
                        config: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a bypass WAF rule. Conditions can match request attributes including `ip` (plain IPs or CIDR blocks like `10.0.0.0/8`), `method`, `path`, `host`, `country`, `continent`, `headers.<name>`, `query.<key>`, `queryKeys`, `accept`, `acceptLanguage`, `cookie`, `userAgent`, `os`, `osVersion`, `browser`, and `browserVersion`. Conditions on `city` and `state` require the premium Geo DB addon.
     *
     *
     * @param {string} params.ruleId - Rule ID.
     * @param {string | null} params.resourceType - Resource type the rule applies to.
     * @param {string | null} params.resourceId - Resource identifier. Required for functions and sites.
     * @param {string | null} params.name - Rule name.
     * @param {string | null} params.description - Optional description for the rule.
     * @param {number | null} params.priority - Evaluation priority. Lower numbers run earlier.
     * @param {boolean | null} params.enabled - Set to false to disable the rule.
     * @param {string[] | null} params.conditions - Array of condition strings generated using the WAF Condition builder. Maximum of 100 conditions are allowed, each 4096 characters long.
     * @param {object | null} params.schedule - When the rule is active: mode, days, interval, anchor, startTime and endTime (HH:MM), and an optional IANA timezone (UTC by default). Leave out for always on; on update, leave out to keep the current schedule and pass an empty object to remove it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.WafRuleBypass>}
     */
    updateBypassRule(params: {
        ruleId: string;
        resourceType?: string | null;
        resourceId?: string | null;
        name?: string | null;
        description?: string | null;
        priority?: number | null;
        enabled?: boolean | null;
        conditions?: string[] | null;
        schedule?: object | null;
    }): Promise<Models.WafRuleBypass>;
    /**
     * Update a bypass WAF rule. Conditions can match request attributes including `ip` (plain IPs or CIDR blocks like `10.0.0.0/8`), `method`, `path`, `host`, `country`, `continent`, `headers.<name>`, `query.<key>`, `queryKeys`, `accept`, `acceptLanguage`, `cookie`, `userAgent`, `os`, `osVersion`, `browser`, and `browserVersion`. Conditions on `city` and `state` require the premium Geo DB addon.
     *
     *
     * @param {string} ruleId - Rule ID.
     * @param {string | null} resourceType - Resource type the rule applies to.
     * @param {string | null} resourceId - Resource identifier. Required for functions and sites.
     * @param {string | null} name - Rule name.
     * @param {string | null} description - Optional description for the rule.
     * @param {number | null} priority - Evaluation priority. Lower numbers run earlier.
     * @param {boolean | null} enabled - Set to false to disable the rule.
     * @param {string[] | null} conditions - Array of condition strings generated using the WAF Condition builder. Maximum of 100 conditions are allowed, each 4096 characters long.
     * @param {object | null} schedule - When the rule is active: mode, days, interval, anchor, startTime and endTime (HH:MM), and an optional IANA timezone (UTC by default). Leave out for always on; on update, leave out to keep the current schedule and pass an empty object to remove it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.WafRuleBypass>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateBypassRule(
        ruleId: string,
        resourceType?: string | null,
        resourceId?: string | null,
        name?: string | null,
        description?: string | null,
        priority?: number | null,
        enabled?: boolean | null,
        conditions?: string[] | null,
        schedule?: object | null,
    ): Promise<Models.WafRuleBypass>;
    updateBypassRule(
        paramsOrFirst:
            | {
                  ruleId: string;
                  resourceType?: string | null;
                  resourceId?: string | null;
                  name?: string | null;
                  description?: string | null;
                  priority?: number | null;
                  enabled?: boolean | null;
                  conditions?: string[] | null;
                  schedule?: object | null;
              }
            | string,
        ...rest: [
            (string | null)?,
            (string | null)?,
            (string | null)?,
            (string | null)?,
            (number | null)?,
            (boolean | null)?,
            (string[] | null)?,
            (object | null)?,
        ]
    ): Promise<Models.WafRuleBypass> {
        let params: {
            ruleId: string;
            resourceType?: string | null;
            resourceId?: string | null;
            name?: string | null;
            description?: string | null;
            priority?: number | null;
            enabled?: boolean | null;
            conditions?: string[] | null;
            schedule?: object | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                ruleId: string;
                resourceType?: string | null;
                resourceId?: string | null;
                name?: string | null;
                description?: string | null;
                priority?: number | null;
                enabled?: boolean | null;
                conditions?: string[] | null;
                schedule?: object | null;
            };
        } else {
            params = {
                ruleId: paramsOrFirst as string,
                resourceType: rest[0] as string | null,
                resourceId: rest[1] as string | null,
                name: rest[2] as string | null,
                description: rest[3] as string | null,
                priority: rest[4] as number | null,
                enabled: rest[5] as boolean | null,
                conditions: rest[6] as string[] | null,
                schedule: rest[7] as object | null,
            };
        }

        const ruleId = params.ruleId;
        const resourceType = params.resourceType;
        const resourceId = params.resourceId;
        const name = params.name;
        const description = params.description;
        const priority = params.priority;
        const enabled = params.enabled;
        const conditions = params.conditions;
        const schedule = params.schedule;

        if (typeof ruleId === 'undefined' || ruleId === '') {
            throw new AppwriteException('Missing required parameter: "ruleId"');
        }
        const apiPath = '/admin/waf/rules/bypass/{ruleId}'.replace(
            '{ruleId}',
            encodePath(ruleId),
        );
        const apiPayload: Payload = {};
        if (typeof resourceType !== 'undefined') {
            apiPayload['resourceType'] = resourceType;
        }
        if (typeof resourceId !== 'undefined') {
            apiPayload['resourceId'] = resourceId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof priority !== 'undefined') {
            apiPayload['priority'] = priority;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof conditions !== 'undefined') {
            apiPayload['conditions'] = conditions;
        }
        if (typeof schedule !== 'undefined') {
            apiPayload['schedule'] = schedule;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'wafRuleBypass',
            models: {
                wafRuleBypass: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        description: '',
                        teamId: '',
                        projectId: '',
                        resourceType: 'api',
                        resourceId: '',
                        priority: 0,
                        enabled: true,
                        conditions: [],
                        config: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a challenge WAF rule. Use `difficulty` (1 easiest to 5 hardest) to tune the client-side proof-of-work cost, and `ttl` to control how long, in seconds, a visitor stays cleared after passing the challenge before being challenged again. Set `challengeType` to `password` and pass `password` (8 to 256 characters) to ask visitors for a password instead. On a password challenge, `attempts` (1 to 100) sets how many wrong passwords one visitor (per IP) may try before waiting, and `attemptsInterval` (60 to 86400) sets the window, in seconds, those attempts are counted over. They default to 10 attempts per 300 seconds. Password challenges apply to sites and functions only, not the API. Only a hash of the password is stored, and responses never include it. Conditions can match request attributes including `ip` (plain IPs or CIDR blocks like `10.0.0.0/8`), `method`, `path`, `host`, `country`, `continent`, `headers.<name>`, `query.<key>`, `queryKeys`, `accept`, `acceptLanguage`, `cookie`, `userAgent`, `os`, `osVersion`, `browser`, and `browserVersion`. Conditions on `city` and `state` require the premium Geo DB addon.
     *
     *
     * @param {string} params.ruleId - Rule ID. Choose a custom ID or pass `ID.unique()` to generate a unique one.
     * @param {string} params.resourceType - Resource type the rule applies to.
     * @param {string} params.name - Rule name.
     * @param {string | null} params.resourceId - Resource identifier. Required for functions and sites.
     * @param {string} params.description - Optional description for the rule.
     * @param {string} params.challengeType - Challenge type enforced by the rule.
     * @param {number} params.priority - Evaluation priority. Lower numbers run earlier.
     * @param {boolean} params.enabled - Set to false to create the rule in a disabled state.
     * @param {string[]} params.conditions - Array of condition strings generated using the WAF Condition builder. Maximum of 100 conditions are allowed, each 4096 characters long.
     * @param {number} params.difficulty - Challenge difficulty from 1 (easiest) to 5 (hardest). Higher values demand more client-side proof-of-work. Ignored for password challenges.
     * @param {number} params.ttl - How long, in seconds, a visitor stays cleared after passing the challenge before being challenged again.
     * @param {string | null} params.password - Password visitors enter to pass the challenge, 8 to 256 characters. Required when `challengeType` is `password`, and only accepted then. Only a hash is stored.
     * @param {number | null} params.attempts - How many wrong passwords one visitor (per IP) may try before waiting, from 1 to 100. Only accepted for password challenges; defaults to 10.
     * @param {number | null} params.attemptsInterval - The window, in seconds, those attempts are counted over, from 60 to 86400. Only accepted for password challenges; defaults to 300.
     * @param {object | null} params.schedule - When the rule is active: mode, days, interval, anchor, startTime and endTime (HH:MM), and an optional IANA timezone (UTC by default). Leave out for always on; on update, leave out to keep the current schedule and pass an empty object to remove it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.WafRuleChallenge>}
     */
    createChallengeRule(params: {
        ruleId: string;
        resourceType: string;
        name: string;
        resourceId?: string | null;
        description?: string;
        challengeType?: string;
        priority?: number;
        enabled?: boolean;
        conditions?: string[];
        difficulty?: number;
        ttl?: number;
        password?: string | null;
        attempts?: number | null;
        attemptsInterval?: number | null;
        schedule?: object | null;
    }): Promise<Models.WafRuleChallenge>;
    /**
     * Create a challenge WAF rule. Use `difficulty` (1 easiest to 5 hardest) to tune the client-side proof-of-work cost, and `ttl` to control how long, in seconds, a visitor stays cleared after passing the challenge before being challenged again. Set `challengeType` to `password` and pass `password` (8 to 256 characters) to ask visitors for a password instead. On a password challenge, `attempts` (1 to 100) sets how many wrong passwords one visitor (per IP) may try before waiting, and `attemptsInterval` (60 to 86400) sets the window, in seconds, those attempts are counted over. They default to 10 attempts per 300 seconds. Password challenges apply to sites and functions only, not the API. Only a hash of the password is stored, and responses never include it. Conditions can match request attributes including `ip` (plain IPs or CIDR blocks like `10.0.0.0/8`), `method`, `path`, `host`, `country`, `continent`, `headers.<name>`, `query.<key>`, `queryKeys`, `accept`, `acceptLanguage`, `cookie`, `userAgent`, `os`, `osVersion`, `browser`, and `browserVersion`. Conditions on `city` and `state` require the premium Geo DB addon.
     *
     *
     * @param {string} ruleId - Rule ID. Choose a custom ID or pass `ID.unique()` to generate a unique one.
     * @param {string} resourceType - Resource type the rule applies to.
     * @param {string} name - Rule name.
     * @param {string | null} resourceId - Resource identifier. Required for functions and sites.
     * @param {string} description - Optional description for the rule.
     * @param {string} challengeType - Challenge type enforced by the rule.
     * @param {number} priority - Evaluation priority. Lower numbers run earlier.
     * @param {boolean} enabled - Set to false to create the rule in a disabled state.
     * @param {string[]} conditions - Array of condition strings generated using the WAF Condition builder. Maximum of 100 conditions are allowed, each 4096 characters long.
     * @param {number} difficulty - Challenge difficulty from 1 (easiest) to 5 (hardest). Higher values demand more client-side proof-of-work. Ignored for password challenges.
     * @param {number} ttl - How long, in seconds, a visitor stays cleared after passing the challenge before being challenged again.
     * @param {string | null} password - Password visitors enter to pass the challenge, 8 to 256 characters. Required when `challengeType` is `password`, and only accepted then. Only a hash is stored.
     * @param {number | null} attempts - How many wrong passwords one visitor (per IP) may try before waiting, from 1 to 100. Only accepted for password challenges; defaults to 10.
     * @param {number | null} attemptsInterval - The window, in seconds, those attempts are counted over, from 60 to 86400. Only accepted for password challenges; defaults to 300.
     * @param {object | null} schedule - When the rule is active: mode, days, interval, anchor, startTime and endTime (HH:MM), and an optional IANA timezone (UTC by default). Leave out for always on; on update, leave out to keep the current schedule and pass an empty object to remove it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.WafRuleChallenge>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createChallengeRule(
        ruleId: string,
        resourceType: string,
        name: string,
        resourceId?: string | null,
        description?: string,
        challengeType?: string,
        priority?: number,
        enabled?: boolean,
        conditions?: string[],
        difficulty?: number,
        ttl?: number,
        password?: string | null,
        attempts?: number | null,
        attemptsInterval?: number | null,
        schedule?: object | null,
    ): Promise<Models.WafRuleChallenge>;
    createChallengeRule(
        paramsOrFirst:
            | {
                  ruleId: string;
                  resourceType: string;
                  name: string;
                  resourceId?: string | null;
                  description?: string;
                  challengeType?: string;
                  priority?: number;
                  enabled?: boolean;
                  conditions?: string[];
                  difficulty?: number;
                  ttl?: number;
                  password?: string | null;
                  attempts?: number | null;
                  attemptsInterval?: number | null;
                  schedule?: object | null;
              }
            | string,
        ...rest: [
            string?,
            string?,
            (string | null)?,
            string?,
            string?,
            number?,
            boolean?,
            string[]?,
            number?,
            number?,
            (string | null)?,
            (number | null)?,
            (number | null)?,
            (object | null)?,
        ]
    ): Promise<Models.WafRuleChallenge> {
        let params: {
            ruleId: string;
            resourceType: string;
            name: string;
            resourceId?: string | null;
            description?: string;
            challengeType?: string;
            priority?: number;
            enabled?: boolean;
            conditions?: string[];
            difficulty?: number;
            ttl?: number;
            password?: string | null;
            attempts?: number | null;
            attemptsInterval?: number | null;
            schedule?: object | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                ruleId: string;
                resourceType: string;
                name: string;
                resourceId?: string | null;
                description?: string;
                challengeType?: string;
                priority?: number;
                enabled?: boolean;
                conditions?: string[];
                difficulty?: number;
                ttl?: number;
                password?: string | null;
                attempts?: number | null;
                attemptsInterval?: number | null;
                schedule?: object | null;
            };
        } else {
            params = {
                ruleId: paramsOrFirst as string,
                resourceType: rest[0] as string,
                name: rest[1] as string,
                resourceId: rest[2] as string | null,
                description: rest[3] as string,
                challengeType: rest[4] as string,
                priority: rest[5] as number,
                enabled: rest[6] as boolean,
                conditions: rest[7] as string[],
                difficulty: rest[8] as number,
                ttl: rest[9] as number,
                password: rest[10] as string | null,
                attempts: rest[11] as number | null,
                attemptsInterval: rest[12] as number | null,
                schedule: rest[13] as object | null,
            };
        }

        const ruleId = params.ruleId;
        const resourceType = params.resourceType;
        const name = params.name;
        const resourceId = params.resourceId;
        const description = params.description;
        const challengeType = params.challengeType;
        const priority = params.priority;
        const enabled = params.enabled;
        const conditions = params.conditions;
        const difficulty = params.difficulty;
        const ttl = params.ttl;
        const password = params.password;
        const attempts = params.attempts;
        const attemptsInterval = params.attemptsInterval;
        const schedule = params.schedule;

        if (typeof ruleId === 'undefined') {
            throw new AppwriteException('Missing required parameter: "ruleId"');
        }
        if (typeof resourceType === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "resourceType"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        const apiPath = '/admin/waf/rules/challenge';
        const apiPayload: Payload = {};
        if (typeof ruleId !== 'undefined') {
            apiPayload['ruleId'] = ruleId;
        }
        if (typeof resourceType !== 'undefined') {
            apiPayload['resourceType'] = resourceType;
        }
        if (typeof resourceId !== 'undefined') {
            apiPayload['resourceId'] = resourceId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof challengeType !== 'undefined') {
            apiPayload['challengeType'] = challengeType;
        }
        if (typeof priority !== 'undefined') {
            apiPayload['priority'] = priority;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof conditions !== 'undefined') {
            apiPayload['conditions'] = conditions;
        }
        if (typeof difficulty !== 'undefined') {
            apiPayload['difficulty'] = difficulty;
        }
        if (typeof ttl !== 'undefined') {
            apiPayload['ttl'] = ttl;
        }
        if (typeof password !== 'undefined') {
            apiPayload['password'] = password;
        }
        if (typeof attempts !== 'undefined') {
            apiPayload['attempts'] = attempts;
        }
        if (typeof attemptsInterval !== 'undefined') {
            apiPayload['attemptsInterval'] = attemptsInterval;
        }
        if (typeof schedule !== 'undefined') {
            apiPayload['schedule'] = schedule;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'wafRuleChallenge',
            models: {
                wafRuleChallenge: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        description: '',
                        teamId: '',
                        projectId: '',
                        resourceType: 'api',
                        resourceId: '',
                        priority: 0,
                        enabled: true,
                        conditions: [],
                        config: {},
                        challengeType: 'compute',
                        difficulty: 3,
                        ttl: 1800,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a challenge WAF rule. Use `difficulty` (1 easiest to 5 hardest) to tune the client-side proof-of-work cost, and `ttl` to control how long, in seconds, a visitor stays cleared after passing the challenge before being challenged again. Set `challengeType` to `password` and pass `password` (8 to 256 characters) to ask visitors for a password instead. On a password challenge, leave `password` out to keep the current one or send a new one to replace it. `attempts` (1 to 100) sets how many wrong passwords one visitor (per IP) may try before waiting, and `attemptsInterval` (60 to 86400) sets the window, in seconds, those attempts are counted over. Leave them out to keep the current values; a rule switched to `password` without them gets 10 attempts per 300 seconds. Password challenges apply to sites and functions only, not the API. Only a hash of the password is stored, and responses never include it. Conditions can match request attributes including `ip` (plain IPs or CIDR blocks like `10.0.0.0/8`), `method`, `path`, `host`, `country`, `continent`, `headers.<name>`, `query.<key>`, `queryKeys`, `accept`, `acceptLanguage`, `cookie`, `userAgent`, `os`, `osVersion`, `browser`, and `browserVersion`. Conditions on `city` and `state` require the premium Geo DB addon.
     *
     *
     * @param {string} params.ruleId - Rule ID.
     * @param {string | null} params.resourceType - Resource type the rule applies to.
     * @param {string | null} params.resourceId - Resource identifier. Required for functions and sites.
     * @param {string | null} params.name - Rule name.
     * @param {string | null} params.description - Optional description for the rule.
     * @param {string | null} params.challengeType - Challenge type enforced by the rule.
     * @param {number | null} params.priority - Evaluation priority. Lower numbers run earlier.
     * @param {boolean | null} params.enabled - Set to false to disable the rule.
     * @param {string[] | null} params.conditions - Array of condition strings generated using the WAF Condition builder. Maximum of 100 conditions are allowed, each 4096 characters long.
     * @param {number | null} params.difficulty - Challenge difficulty from 1 (easiest) to 5 (hardest). Higher values demand more client-side proof-of-work. Ignored for password challenges.
     * @param {number | null} params.ttl - How long, in seconds, a visitor stays cleared after passing the challenge before being challenged again.
     * @param {string | null} params.password - Password visitors enter to pass the challenge, 8 to 256 characters. Only accepted for password challenges. Leave out to keep the current password; required when switching to `password`. Only a hash is stored.
     * @param {number | null} params.attempts - How many wrong passwords one visitor (per IP) may try before waiting, from 1 to 100. Only accepted for password challenges. Leave out to keep the current value; switching to `password` without it uses 10.
     * @param {number | null} params.attemptsInterval - The window, in seconds, those attempts are counted over, from 60 to 86400. Only accepted for password challenges. Leave out to keep the current value; switching to `password` without it uses 300.
     * @param {object | null} params.schedule - When the rule is active: mode, days, interval, anchor, startTime and endTime (HH:MM), and an optional IANA timezone (UTC by default). Leave out for always on; on update, leave out to keep the current schedule and pass an empty object to remove it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.WafRuleChallenge>}
     */
    updateChallengeRule(params: {
        ruleId: string;
        resourceType?: string | null;
        resourceId?: string | null;
        name?: string | null;
        description?: string | null;
        challengeType?: string | null;
        priority?: number | null;
        enabled?: boolean | null;
        conditions?: string[] | null;
        difficulty?: number | null;
        ttl?: number | null;
        password?: string | null;
        attempts?: number | null;
        attemptsInterval?: number | null;
        schedule?: object | null;
    }): Promise<Models.WafRuleChallenge>;
    /**
     * Update a challenge WAF rule. Use `difficulty` (1 easiest to 5 hardest) to tune the client-side proof-of-work cost, and `ttl` to control how long, in seconds, a visitor stays cleared after passing the challenge before being challenged again. Set `challengeType` to `password` and pass `password` (8 to 256 characters) to ask visitors for a password instead. On a password challenge, leave `password` out to keep the current one or send a new one to replace it. `attempts` (1 to 100) sets how many wrong passwords one visitor (per IP) may try before waiting, and `attemptsInterval` (60 to 86400) sets the window, in seconds, those attempts are counted over. Leave them out to keep the current values; a rule switched to `password` without them gets 10 attempts per 300 seconds. Password challenges apply to sites and functions only, not the API. Only a hash of the password is stored, and responses never include it. Conditions can match request attributes including `ip` (plain IPs or CIDR blocks like `10.0.0.0/8`), `method`, `path`, `host`, `country`, `continent`, `headers.<name>`, `query.<key>`, `queryKeys`, `accept`, `acceptLanguage`, `cookie`, `userAgent`, `os`, `osVersion`, `browser`, and `browserVersion`. Conditions on `city` and `state` require the premium Geo DB addon.
     *
     *
     * @param {string} ruleId - Rule ID.
     * @param {string | null} resourceType - Resource type the rule applies to.
     * @param {string | null} resourceId - Resource identifier. Required for functions and sites.
     * @param {string | null} name - Rule name.
     * @param {string | null} description - Optional description for the rule.
     * @param {string | null} challengeType - Challenge type enforced by the rule.
     * @param {number | null} priority - Evaluation priority. Lower numbers run earlier.
     * @param {boolean | null} enabled - Set to false to disable the rule.
     * @param {string[] | null} conditions - Array of condition strings generated using the WAF Condition builder. Maximum of 100 conditions are allowed, each 4096 characters long.
     * @param {number | null} difficulty - Challenge difficulty from 1 (easiest) to 5 (hardest). Higher values demand more client-side proof-of-work. Ignored for password challenges.
     * @param {number | null} ttl - How long, in seconds, a visitor stays cleared after passing the challenge before being challenged again.
     * @param {string | null} password - Password visitors enter to pass the challenge, 8 to 256 characters. Only accepted for password challenges. Leave out to keep the current password; required when switching to `password`. Only a hash is stored.
     * @param {number | null} attempts - How many wrong passwords one visitor (per IP) may try before waiting, from 1 to 100. Only accepted for password challenges. Leave out to keep the current value; switching to `password` without it uses 10.
     * @param {number | null} attemptsInterval - The window, in seconds, those attempts are counted over, from 60 to 86400. Only accepted for password challenges. Leave out to keep the current value; switching to `password` without it uses 300.
     * @param {object | null} schedule - When the rule is active: mode, days, interval, anchor, startTime and endTime (HH:MM), and an optional IANA timezone (UTC by default). Leave out for always on; on update, leave out to keep the current schedule and pass an empty object to remove it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.WafRuleChallenge>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateChallengeRule(
        ruleId: string,
        resourceType?: string | null,
        resourceId?: string | null,
        name?: string | null,
        description?: string | null,
        challengeType?: string | null,
        priority?: number | null,
        enabled?: boolean | null,
        conditions?: string[] | null,
        difficulty?: number | null,
        ttl?: number | null,
        password?: string | null,
        attempts?: number | null,
        attemptsInterval?: number | null,
        schedule?: object | null,
    ): Promise<Models.WafRuleChallenge>;
    updateChallengeRule(
        paramsOrFirst:
            | {
                  ruleId: string;
                  resourceType?: string | null;
                  resourceId?: string | null;
                  name?: string | null;
                  description?: string | null;
                  challengeType?: string | null;
                  priority?: number | null;
                  enabled?: boolean | null;
                  conditions?: string[] | null;
                  difficulty?: number | null;
                  ttl?: number | null;
                  password?: string | null;
                  attempts?: number | null;
                  attemptsInterval?: number | null;
                  schedule?: object | null;
              }
            | string,
        ...rest: [
            (string | null)?,
            (string | null)?,
            (string | null)?,
            (string | null)?,
            (string | null)?,
            (number | null)?,
            (boolean | null)?,
            (string[] | null)?,
            (number | null)?,
            (number | null)?,
            (string | null)?,
            (number | null)?,
            (number | null)?,
            (object | null)?,
        ]
    ): Promise<Models.WafRuleChallenge> {
        let params: {
            ruleId: string;
            resourceType?: string | null;
            resourceId?: string | null;
            name?: string | null;
            description?: string | null;
            challengeType?: string | null;
            priority?: number | null;
            enabled?: boolean | null;
            conditions?: string[] | null;
            difficulty?: number | null;
            ttl?: number | null;
            password?: string | null;
            attempts?: number | null;
            attemptsInterval?: number | null;
            schedule?: object | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                ruleId: string;
                resourceType?: string | null;
                resourceId?: string | null;
                name?: string | null;
                description?: string | null;
                challengeType?: string | null;
                priority?: number | null;
                enabled?: boolean | null;
                conditions?: string[] | null;
                difficulty?: number | null;
                ttl?: number | null;
                password?: string | null;
                attempts?: number | null;
                attemptsInterval?: number | null;
                schedule?: object | null;
            };
        } else {
            params = {
                ruleId: paramsOrFirst as string,
                resourceType: rest[0] as string | null,
                resourceId: rest[1] as string | null,
                name: rest[2] as string | null,
                description: rest[3] as string | null,
                challengeType: rest[4] as string | null,
                priority: rest[5] as number | null,
                enabled: rest[6] as boolean | null,
                conditions: rest[7] as string[] | null,
                difficulty: rest[8] as number | null,
                ttl: rest[9] as number | null,
                password: rest[10] as string | null,
                attempts: rest[11] as number | null,
                attemptsInterval: rest[12] as number | null,
                schedule: rest[13] as object | null,
            };
        }

        const ruleId = params.ruleId;
        const resourceType = params.resourceType;
        const resourceId = params.resourceId;
        const name = params.name;
        const description = params.description;
        const challengeType = params.challengeType;
        const priority = params.priority;
        const enabled = params.enabled;
        const conditions = params.conditions;
        const difficulty = params.difficulty;
        const ttl = params.ttl;
        const password = params.password;
        const attempts = params.attempts;
        const attemptsInterval = params.attemptsInterval;
        const schedule = params.schedule;

        if (typeof ruleId === 'undefined' || ruleId === '') {
            throw new AppwriteException('Missing required parameter: "ruleId"');
        }
        const apiPath = '/admin/waf/rules/challenge/{ruleId}'.replace(
            '{ruleId}',
            encodePath(ruleId),
        );
        const apiPayload: Payload = {};
        if (typeof resourceType !== 'undefined') {
            apiPayload['resourceType'] = resourceType;
        }
        if (typeof resourceId !== 'undefined') {
            apiPayload['resourceId'] = resourceId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof challengeType !== 'undefined') {
            apiPayload['challengeType'] = challengeType;
        }
        if (typeof priority !== 'undefined') {
            apiPayload['priority'] = priority;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof conditions !== 'undefined') {
            apiPayload['conditions'] = conditions;
        }
        if (typeof difficulty !== 'undefined') {
            apiPayload['difficulty'] = difficulty;
        }
        if (typeof ttl !== 'undefined') {
            apiPayload['ttl'] = ttl;
        }
        if (typeof password !== 'undefined') {
            apiPayload['password'] = password;
        }
        if (typeof attempts !== 'undefined') {
            apiPayload['attempts'] = attempts;
        }
        if (typeof attemptsInterval !== 'undefined') {
            apiPayload['attemptsInterval'] = attemptsInterval;
        }
        if (typeof schedule !== 'undefined') {
            apiPayload['schedule'] = schedule;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'wafRuleChallenge',
            models: {
                wafRuleChallenge: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        description: '',
                        teamId: '',
                        projectId: '',
                        resourceType: 'api',
                        resourceId: '',
                        priority: 0,
                        enabled: true,
                        conditions: [],
                        config: {},
                        challengeType: 'compute',
                        difficulty: 3,
                        ttl: 1800,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a deny WAF rule. Conditions can match request attributes including `ip` (plain IPs or CIDR blocks like `10.0.0.0/8`), `method`, `path`, `host`, `country`, `continent`, `headers.<name>`, `query.<key>`, `queryKeys`, `accept`, `acceptLanguage`, `cookie`, `userAgent`, `os`, `osVersion`, `browser`, and `browserVersion`. Conditions on `city` and `state` require the premium Geo DB addon. `sessionAge` and `mfaAge` hold the seconds since the request's session was created and since its last MFA challenge. Both are null for requests without a session, such as guests and API keys, while a request authenticated with the `x-appwrite-jwt` header carries the age of the session its token is bound to; on `functions` rules the session comes from the `x-appwrite-user-jwt` header, and `mfaAge` is null when the session never completed MFA. A deny matching on `mfaAge` returns `user_challenge_required` and one matching on `sessionAge` returns `user_reauthentication_required`, both with status 401, so the user can sign in again and retry. To also deny requests without a session, combine `isNull` and `greaterThan` in an `or` condition.
     *
     *
     * @param {string} params.ruleId - Rule ID. Choose a custom ID or pass `ID.unique()` to generate a unique one.
     * @param {string} params.resourceType - Resource type the rule applies to.
     * @param {string} params.name - Rule name.
     * @param {string | null} params.resourceId - Resource identifier. Required for functions and sites.
     * @param {string} params.description - Optional description for the rule.
     * @param {number} params.priority - Evaluation priority. Lower numbers run earlier.
     * @param {boolean} params.enabled - Set to false to create the rule in a disabled state.
     * @param {string[]} params.conditions - Array of condition strings generated using the WAF Condition builder. Maximum of 100 conditions are allowed, each 4096 characters long.
     * @param {object | null} params.schedule - When the rule is active: mode, days, interval, anchor, startTime and endTime (HH:MM), and an optional IANA timezone (UTC by default). Leave out for always on; on update, leave out to keep the current schedule and pass an empty object to remove it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.WafRuleDeny>}
     */
    createDenyRule(params: {
        ruleId: string;
        resourceType: string;
        name: string;
        resourceId?: string | null;
        description?: string;
        priority?: number;
        enabled?: boolean;
        conditions?: string[];
        schedule?: object | null;
    }): Promise<Models.WafRuleDeny>;
    /**
     * Create a deny WAF rule. Conditions can match request attributes including `ip` (plain IPs or CIDR blocks like `10.0.0.0/8`), `method`, `path`, `host`, `country`, `continent`, `headers.<name>`, `query.<key>`, `queryKeys`, `accept`, `acceptLanguage`, `cookie`, `userAgent`, `os`, `osVersion`, `browser`, and `browserVersion`. Conditions on `city` and `state` require the premium Geo DB addon. `sessionAge` and `mfaAge` hold the seconds since the request's session was created and since its last MFA challenge. Both are null for requests without a session, such as guests and API keys, while a request authenticated with the `x-appwrite-jwt` header carries the age of the session its token is bound to; on `functions` rules the session comes from the `x-appwrite-user-jwt` header, and `mfaAge` is null when the session never completed MFA. A deny matching on `mfaAge` returns `user_challenge_required` and one matching on `sessionAge` returns `user_reauthentication_required`, both with status 401, so the user can sign in again and retry. To also deny requests without a session, combine `isNull` and `greaterThan` in an `or` condition.
     *
     *
     * @param {string} ruleId - Rule ID. Choose a custom ID or pass `ID.unique()` to generate a unique one.
     * @param {string} resourceType - Resource type the rule applies to.
     * @param {string} name - Rule name.
     * @param {string | null} resourceId - Resource identifier. Required for functions and sites.
     * @param {string} description - Optional description for the rule.
     * @param {number} priority - Evaluation priority. Lower numbers run earlier.
     * @param {boolean} enabled - Set to false to create the rule in a disabled state.
     * @param {string[]} conditions - Array of condition strings generated using the WAF Condition builder. Maximum of 100 conditions are allowed, each 4096 characters long.
     * @param {object | null} schedule - When the rule is active: mode, days, interval, anchor, startTime and endTime (HH:MM), and an optional IANA timezone (UTC by default). Leave out for always on; on update, leave out to keep the current schedule and pass an empty object to remove it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.WafRuleDeny>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createDenyRule(
        ruleId: string,
        resourceType: string,
        name: string,
        resourceId?: string | null,
        description?: string,
        priority?: number,
        enabled?: boolean,
        conditions?: string[],
        schedule?: object | null,
    ): Promise<Models.WafRuleDeny>;
    createDenyRule(
        paramsOrFirst:
            | {
                  ruleId: string;
                  resourceType: string;
                  name: string;
                  resourceId?: string | null;
                  description?: string;
                  priority?: number;
                  enabled?: boolean;
                  conditions?: string[];
                  schedule?: object | null;
              }
            | string,
        ...rest: [
            string?,
            string?,
            (string | null)?,
            string?,
            number?,
            boolean?,
            string[]?,
            (object | null)?,
        ]
    ): Promise<Models.WafRuleDeny> {
        let params: {
            ruleId: string;
            resourceType: string;
            name: string;
            resourceId?: string | null;
            description?: string;
            priority?: number;
            enabled?: boolean;
            conditions?: string[];
            schedule?: object | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                ruleId: string;
                resourceType: string;
                name: string;
                resourceId?: string | null;
                description?: string;
                priority?: number;
                enabled?: boolean;
                conditions?: string[];
                schedule?: object | null;
            };
        } else {
            params = {
                ruleId: paramsOrFirst as string,
                resourceType: rest[0] as string,
                name: rest[1] as string,
                resourceId: rest[2] as string | null,
                description: rest[3] as string,
                priority: rest[4] as number,
                enabled: rest[5] as boolean,
                conditions: rest[6] as string[],
                schedule: rest[7] as object | null,
            };
        }

        const ruleId = params.ruleId;
        const resourceType = params.resourceType;
        const name = params.name;
        const resourceId = params.resourceId;
        const description = params.description;
        const priority = params.priority;
        const enabled = params.enabled;
        const conditions = params.conditions;
        const schedule = params.schedule;

        if (typeof ruleId === 'undefined') {
            throw new AppwriteException('Missing required parameter: "ruleId"');
        }
        if (typeof resourceType === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "resourceType"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        const apiPath = '/admin/waf/rules/deny';
        const apiPayload: Payload = {};
        if (typeof ruleId !== 'undefined') {
            apiPayload['ruleId'] = ruleId;
        }
        if (typeof resourceType !== 'undefined') {
            apiPayload['resourceType'] = resourceType;
        }
        if (typeof resourceId !== 'undefined') {
            apiPayload['resourceId'] = resourceId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof priority !== 'undefined') {
            apiPayload['priority'] = priority;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof conditions !== 'undefined') {
            apiPayload['conditions'] = conditions;
        }
        if (typeof schedule !== 'undefined') {
            apiPayload['schedule'] = schedule;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'wafRuleDeny',
            models: {
                wafRuleDeny: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        description: '',
                        teamId: '',
                        projectId: '',
                        resourceType: 'api',
                        resourceId: '',
                        priority: 0,
                        enabled: true,
                        conditions: [],
                        config: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a deny WAF rule. Conditions can match request attributes including `ip` (plain IPs or CIDR blocks like `10.0.0.0/8`), `method`, `path`, `host`, `country`, `continent`, `headers.<name>`, `query.<key>`, `queryKeys`, `accept`, `acceptLanguage`, `cookie`, `userAgent`, `os`, `osVersion`, `browser`, and `browserVersion`. Conditions on `city` and `state` require the premium Geo DB addon. `sessionAge` and `mfaAge` hold the seconds since the request's session was created and since its last MFA challenge. Both are null for requests without a session, such as guests and API keys, while a request authenticated with the `x-appwrite-jwt` header carries the age of the session its token is bound to; on `functions` rules the session comes from the `x-appwrite-user-jwt` header, and `mfaAge` is null when the session never completed MFA. A deny matching on `mfaAge` returns `user_challenge_required` and one matching on `sessionAge` returns `user_reauthentication_required`, both with status 401, so the user can sign in again and retry. To also deny requests without a session, combine `isNull` and `greaterThan` in an `or` condition.
     *
     *
     * @param {string} params.ruleId - Rule ID.
     * @param {string | null} params.resourceType - Resource type the rule applies to.
     * @param {string | null} params.resourceId - Resource identifier. Required for functions and sites.
     * @param {string | null} params.name - Rule name.
     * @param {string | null} params.description - Optional description for the rule.
     * @param {number | null} params.priority - Evaluation priority. Lower numbers run earlier.
     * @param {boolean | null} params.enabled - Set to false to disable the rule.
     * @param {string[] | null} params.conditions - Array of condition strings generated using the WAF Condition builder. Maximum of 100 conditions are allowed, each 4096 characters long.
     * @param {object | null} params.schedule - When the rule is active: mode, days, interval, anchor, startTime and endTime (HH:MM), and an optional IANA timezone (UTC by default). Leave out for always on; on update, leave out to keep the current schedule and pass an empty object to remove it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.WafRuleDeny>}
     */
    updateDenyRule(params: {
        ruleId: string;
        resourceType?: string | null;
        resourceId?: string | null;
        name?: string | null;
        description?: string | null;
        priority?: number | null;
        enabled?: boolean | null;
        conditions?: string[] | null;
        schedule?: object | null;
    }): Promise<Models.WafRuleDeny>;
    /**
     * Update a deny WAF rule. Conditions can match request attributes including `ip` (plain IPs or CIDR blocks like `10.0.0.0/8`), `method`, `path`, `host`, `country`, `continent`, `headers.<name>`, `query.<key>`, `queryKeys`, `accept`, `acceptLanguage`, `cookie`, `userAgent`, `os`, `osVersion`, `browser`, and `browserVersion`. Conditions on `city` and `state` require the premium Geo DB addon. `sessionAge` and `mfaAge` hold the seconds since the request's session was created and since its last MFA challenge. Both are null for requests without a session, such as guests and API keys, while a request authenticated with the `x-appwrite-jwt` header carries the age of the session its token is bound to; on `functions` rules the session comes from the `x-appwrite-user-jwt` header, and `mfaAge` is null when the session never completed MFA. A deny matching on `mfaAge` returns `user_challenge_required` and one matching on `sessionAge` returns `user_reauthentication_required`, both with status 401, so the user can sign in again and retry. To also deny requests without a session, combine `isNull` and `greaterThan` in an `or` condition.
     *
     *
     * @param {string} ruleId - Rule ID.
     * @param {string | null} resourceType - Resource type the rule applies to.
     * @param {string | null} resourceId - Resource identifier. Required for functions and sites.
     * @param {string | null} name - Rule name.
     * @param {string | null} description - Optional description for the rule.
     * @param {number | null} priority - Evaluation priority. Lower numbers run earlier.
     * @param {boolean | null} enabled - Set to false to disable the rule.
     * @param {string[] | null} conditions - Array of condition strings generated using the WAF Condition builder. Maximum of 100 conditions are allowed, each 4096 characters long.
     * @param {object | null} schedule - When the rule is active: mode, days, interval, anchor, startTime and endTime (HH:MM), and an optional IANA timezone (UTC by default). Leave out for always on; on update, leave out to keep the current schedule and pass an empty object to remove it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.WafRuleDeny>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateDenyRule(
        ruleId: string,
        resourceType?: string | null,
        resourceId?: string | null,
        name?: string | null,
        description?: string | null,
        priority?: number | null,
        enabled?: boolean | null,
        conditions?: string[] | null,
        schedule?: object | null,
    ): Promise<Models.WafRuleDeny>;
    updateDenyRule(
        paramsOrFirst:
            | {
                  ruleId: string;
                  resourceType?: string | null;
                  resourceId?: string | null;
                  name?: string | null;
                  description?: string | null;
                  priority?: number | null;
                  enabled?: boolean | null;
                  conditions?: string[] | null;
                  schedule?: object | null;
              }
            | string,
        ...rest: [
            (string | null)?,
            (string | null)?,
            (string | null)?,
            (string | null)?,
            (number | null)?,
            (boolean | null)?,
            (string[] | null)?,
            (object | null)?,
        ]
    ): Promise<Models.WafRuleDeny> {
        let params: {
            ruleId: string;
            resourceType?: string | null;
            resourceId?: string | null;
            name?: string | null;
            description?: string | null;
            priority?: number | null;
            enabled?: boolean | null;
            conditions?: string[] | null;
            schedule?: object | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                ruleId: string;
                resourceType?: string | null;
                resourceId?: string | null;
                name?: string | null;
                description?: string | null;
                priority?: number | null;
                enabled?: boolean | null;
                conditions?: string[] | null;
                schedule?: object | null;
            };
        } else {
            params = {
                ruleId: paramsOrFirst as string,
                resourceType: rest[0] as string | null,
                resourceId: rest[1] as string | null,
                name: rest[2] as string | null,
                description: rest[3] as string | null,
                priority: rest[4] as number | null,
                enabled: rest[5] as boolean | null,
                conditions: rest[6] as string[] | null,
                schedule: rest[7] as object | null,
            };
        }

        const ruleId = params.ruleId;
        const resourceType = params.resourceType;
        const resourceId = params.resourceId;
        const name = params.name;
        const description = params.description;
        const priority = params.priority;
        const enabled = params.enabled;
        const conditions = params.conditions;
        const schedule = params.schedule;

        if (typeof ruleId === 'undefined' || ruleId === '') {
            throw new AppwriteException('Missing required parameter: "ruleId"');
        }
        const apiPath = '/admin/waf/rules/deny/{ruleId}'.replace(
            '{ruleId}',
            encodePath(ruleId),
        );
        const apiPayload: Payload = {};
        if (typeof resourceType !== 'undefined') {
            apiPayload['resourceType'] = resourceType;
        }
        if (typeof resourceId !== 'undefined') {
            apiPayload['resourceId'] = resourceId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof priority !== 'undefined') {
            apiPayload['priority'] = priority;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof conditions !== 'undefined') {
            apiPayload['conditions'] = conditions;
        }
        if (typeof schedule !== 'undefined') {
            apiPayload['schedule'] = schedule;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'wafRuleDeny',
            models: {
                wafRuleDeny: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        description: '',
                        teamId: '',
                        projectId: '',
                        resourceType: 'api',
                        resourceId: '',
                        priority: 0,
                        enabled: true,
                        conditions: [],
                        config: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a rate limit WAF rule. Use `key` to choose the counter: `ip` limits per client IP, while `userId` limits per authenticated user (requests without an authenticated user skip `userId` rules). Conditions can match request attributes including `ip` (plain IPs or CIDR blocks like `10.0.0.0/8`), `method`, `path`, `host`, `country`, `continent`, `headers.<name>`, `query.<key>`, `queryKeys`, `accept`, `acceptLanguage`, `cookie`, `userAgent`, `os`, `osVersion`, `browser`, and `browserVersion`. Conditions on `city` and `state` require the premium Geo DB addon.
     *
     *
     * @param {string} params.ruleId - Rule ID. Choose a custom ID or pass `ID.unique()` to generate a unique one.
     * @param {string} params.resourceType - Resource type the rule applies to.
     * @param {string} params.name - Rule name.
     * @param {number} params.limit - Maximum number of matching requests allowed in the configured interval.
     * @param {number} params.interval - Interval in seconds used for rate limiting.
     * @param {string | null} params.resourceId - Resource identifier. Required for functions and sites.
     * @param {string} params.description - Optional description for the rule.
     * @param {string} params.key - Rate limit key. Use `ip` to limit per client IP or `userId` to limit per authenticated user. Requests without an authenticated user skip `userId` rules.
     * @param {string} params.strategy - Rate limit strategy. `fixedWindow` counts requests in discrete intervals, `slidingWindow` weights the previous interval for smoother limiting, and `tokenBucket` refills allowance continuously to permit short bursts.
     * @param {number | null} params.maxBucketSize - Maximum number of tokens the bucket can hold for the `tokenBucket` strategy, controlling how large a burst is allowed. The sustained refill rate is `limit / interval`. Defaults to `limit` when omitted. Ignored by other strategies.
     * @param {number} params.priority - Evaluation priority. Lower numbers run earlier.
     * @param {boolean} params.enabled - Set to false to create the rule in a disabled state.
     * @param {string[]} params.conditions - Array of condition strings generated using the WAF Condition builder. Maximum of 100 conditions are allowed, each 4096 characters long.
     * @param {object | null} params.schedule - When the rule is active: mode, days, interval, anchor, startTime and endTime (HH:MM), and an optional IANA timezone (UTC by default). Leave out for always on; on update, leave out to keep the current schedule and pass an empty object to remove it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.WafRuleRateLimit>}
     */
    createRateLimitRule(params: {
        ruleId: string;
        resourceType: string;
        name: string;
        limit: number;
        interval: number;
        resourceId?: string | null;
        description?: string;
        key?: string;
        strategy?: string;
        maxBucketSize?: number | null;
        priority?: number;
        enabled?: boolean;
        conditions?: string[];
        schedule?: object | null;
    }): Promise<Models.WafRuleRateLimit>;
    /**
     * Create a rate limit WAF rule. Use `key` to choose the counter: `ip` limits per client IP, while `userId` limits per authenticated user (requests without an authenticated user skip `userId` rules). Conditions can match request attributes including `ip` (plain IPs or CIDR blocks like `10.0.0.0/8`), `method`, `path`, `host`, `country`, `continent`, `headers.<name>`, `query.<key>`, `queryKeys`, `accept`, `acceptLanguage`, `cookie`, `userAgent`, `os`, `osVersion`, `browser`, and `browserVersion`. Conditions on `city` and `state` require the premium Geo DB addon.
     *
     *
     * @param {string} ruleId - Rule ID. Choose a custom ID or pass `ID.unique()` to generate a unique one.
     * @param {string} resourceType - Resource type the rule applies to.
     * @param {string} name - Rule name.
     * @param {number} limit - Maximum number of matching requests allowed in the configured interval.
     * @param {number} interval - Interval in seconds used for rate limiting.
     * @param {string | null} resourceId - Resource identifier. Required for functions and sites.
     * @param {string} description - Optional description for the rule.
     * @param {string} key - Rate limit key. Use `ip` to limit per client IP or `userId` to limit per authenticated user. Requests without an authenticated user skip `userId` rules.
     * @param {string} strategy - Rate limit strategy. `fixedWindow` counts requests in discrete intervals, `slidingWindow` weights the previous interval for smoother limiting, and `tokenBucket` refills allowance continuously to permit short bursts.
     * @param {number | null} maxBucketSize - Maximum number of tokens the bucket can hold for the `tokenBucket` strategy, controlling how large a burst is allowed. The sustained refill rate is `limit / interval`. Defaults to `limit` when omitted. Ignored by other strategies.
     * @param {number} priority - Evaluation priority. Lower numbers run earlier.
     * @param {boolean} enabled - Set to false to create the rule in a disabled state.
     * @param {string[]} conditions - Array of condition strings generated using the WAF Condition builder. Maximum of 100 conditions are allowed, each 4096 characters long.
     * @param {object | null} schedule - When the rule is active: mode, days, interval, anchor, startTime and endTime (HH:MM), and an optional IANA timezone (UTC by default). Leave out for always on; on update, leave out to keep the current schedule and pass an empty object to remove it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.WafRuleRateLimit>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createRateLimitRule(
        ruleId: string,
        resourceType: string,
        name: string,
        limit: number,
        interval: number,
        resourceId?: string | null,
        description?: string,
        key?: string,
        strategy?: string,
        maxBucketSize?: number | null,
        priority?: number,
        enabled?: boolean,
        conditions?: string[],
        schedule?: object | null,
    ): Promise<Models.WafRuleRateLimit>;
    createRateLimitRule(
        paramsOrFirst:
            | {
                  ruleId: string;
                  resourceType: string;
                  name: string;
                  limit: number;
                  interval: number;
                  resourceId?: string | null;
                  description?: string;
                  key?: string;
                  strategy?: string;
                  maxBucketSize?: number | null;
                  priority?: number;
                  enabled?: boolean;
                  conditions?: string[];
                  schedule?: object | null;
              }
            | string,
        ...rest: [
            string?,
            string?,
            number?,
            number?,
            (string | null)?,
            string?,
            string?,
            string?,
            (number | null)?,
            number?,
            boolean?,
            string[]?,
            (object | null)?,
        ]
    ): Promise<Models.WafRuleRateLimit> {
        let params: {
            ruleId: string;
            resourceType: string;
            name: string;
            limit: number;
            interval: number;
            resourceId?: string | null;
            description?: string;
            key?: string;
            strategy?: string;
            maxBucketSize?: number | null;
            priority?: number;
            enabled?: boolean;
            conditions?: string[];
            schedule?: object | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                ruleId: string;
                resourceType: string;
                name: string;
                limit: number;
                interval: number;
                resourceId?: string | null;
                description?: string;
                key?: string;
                strategy?: string;
                maxBucketSize?: number | null;
                priority?: number;
                enabled?: boolean;
                conditions?: string[];
                schedule?: object | null;
            };
        } else {
            params = {
                ruleId: paramsOrFirst as string,
                resourceType: rest[0] as string,
                name: rest[1] as string,
                limit: rest[2] as number,
                interval: rest[3] as number,
                resourceId: rest[4] as string | null,
                description: rest[5] as string,
                key: rest[6] as string,
                strategy: rest[7] as string,
                maxBucketSize: rest[8] as number | null,
                priority: rest[9] as number,
                enabled: rest[10] as boolean,
                conditions: rest[11] as string[],
                schedule: rest[12] as object | null,
            };
        }

        const ruleId = params.ruleId;
        const resourceType = params.resourceType;
        const name = params.name;
        const limit = params.limit;
        const interval = params.interval;
        const resourceId = params.resourceId;
        const description = params.description;
        const key = params.key;
        const strategy = params.strategy;
        const maxBucketSize = params.maxBucketSize;
        const priority = params.priority;
        const enabled = params.enabled;
        const conditions = params.conditions;
        const schedule = params.schedule;

        if (typeof ruleId === 'undefined') {
            throw new AppwriteException('Missing required parameter: "ruleId"');
        }
        if (typeof resourceType === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "resourceType"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        if (typeof limit === 'undefined') {
            throw new AppwriteException('Missing required parameter: "limit"');
        }
        if (typeof interval === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "interval"',
            );
        }
        const apiPath = '/admin/waf/rules/rate-limit';
        const apiPayload: Payload = {};
        if (typeof ruleId !== 'undefined') {
            apiPayload['ruleId'] = ruleId;
        }
        if (typeof resourceType !== 'undefined') {
            apiPayload['resourceType'] = resourceType;
        }
        if (typeof resourceId !== 'undefined') {
            apiPayload['resourceId'] = resourceId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof limit !== 'undefined') {
            apiPayload['limit'] = limit;
        }
        if (typeof interval !== 'undefined') {
            apiPayload['interval'] = interval;
        }
        if (typeof key !== 'undefined') {
            apiPayload['key'] = key;
        }
        if (typeof strategy !== 'undefined') {
            apiPayload['strategy'] = strategy;
        }
        if (typeof maxBucketSize !== 'undefined') {
            apiPayload['maxBucketSize'] = maxBucketSize;
        }
        if (typeof priority !== 'undefined') {
            apiPayload['priority'] = priority;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof conditions !== 'undefined') {
            apiPayload['conditions'] = conditions;
        }
        if (typeof schedule !== 'undefined') {
            apiPayload['schedule'] = schedule;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'wafRuleRateLimit',
            models: {
                wafRuleRateLimit: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        description: '',
                        teamId: '',
                        projectId: '',
                        resourceType: 'api',
                        resourceId: '',
                        priority: 0,
                        enabled: true,
                        conditions: [],
                        config: {},
                        limit: 100,
                        interval: 3600,
                        key: 'ip',
                        strategy: 'fixedWindow',
                        maxBucketSize: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a rate limit WAF rule. Use `key` to choose the counter: `ip` limits per client IP, while `userId` limits per authenticated user (requests without an authenticated user skip `userId` rules). Conditions can match request attributes including `ip` (plain IPs or CIDR blocks like `10.0.0.0/8`), `method`, `path`, `host`, `country`, `continent`, `headers.<name>`, `query.<key>`, `queryKeys`, `accept`, `acceptLanguage`, `cookie`, `userAgent`, `os`, `osVersion`, `browser`, and `browserVersion`. Conditions on `city` and `state` require the premium Geo DB addon.
     *
     *
     * @param {string} params.ruleId - Rule ID.
     * @param {string | null} params.resourceType - Resource type the rule applies to.
     * @param {string | null} params.resourceId - Resource identifier. Required for functions and sites.
     * @param {string | null} params.name - Rule name.
     * @param {string | null} params.description - Optional description for the rule.
     * @param {number | null} params.limit - Maximum number of matching requests allowed in the configured interval.
     * @param {number | null} params.interval - Interval in seconds used for rate limiting.
     * @param {string | null} params.key - Rate limit key. Use `ip` to limit per client IP or `userId` to limit per authenticated user. Requests without an authenticated user skip `userId` rules.
     * @param {number | null} params.maxBucketSize - Maximum number of tokens the bucket can hold for the `tokenBucket` strategy, controlling how large a burst is allowed. The sustained refill rate is `limit / interval`. Ignored by other strategies. The strategy itself cannot be changed after creation.
     * @param {number | null} params.priority - Evaluation priority. Lower numbers run earlier.
     * @param {boolean | null} params.enabled - Set to false to disable the rule.
     * @param {string[] | null} params.conditions - Array of condition strings generated using the WAF Condition builder. Maximum of 100 conditions are allowed, each 4096 characters long.
     * @param {object | null} params.schedule - When the rule is active: mode, days, interval, anchor, startTime and endTime (HH:MM), and an optional IANA timezone (UTC by default). Leave out for always on; on update, leave out to keep the current schedule and pass an empty object to remove it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.WafRuleRateLimit>}
     */
    updateRateLimitRule(params: {
        ruleId: string;
        resourceType?: string | null;
        resourceId?: string | null;
        name?: string | null;
        description?: string | null;
        limit?: number | null;
        interval?: number | null;
        key?: string | null;
        maxBucketSize?: number | null;
        priority?: number | null;
        enabled?: boolean | null;
        conditions?: string[] | null;
        schedule?: object | null;
    }): Promise<Models.WafRuleRateLimit>;
    /**
     * Update a rate limit WAF rule. Use `key` to choose the counter: `ip` limits per client IP, while `userId` limits per authenticated user (requests without an authenticated user skip `userId` rules). Conditions can match request attributes including `ip` (plain IPs or CIDR blocks like `10.0.0.0/8`), `method`, `path`, `host`, `country`, `continent`, `headers.<name>`, `query.<key>`, `queryKeys`, `accept`, `acceptLanguage`, `cookie`, `userAgent`, `os`, `osVersion`, `browser`, and `browserVersion`. Conditions on `city` and `state` require the premium Geo DB addon.
     *
     *
     * @param {string} ruleId - Rule ID.
     * @param {string | null} resourceType - Resource type the rule applies to.
     * @param {string | null} resourceId - Resource identifier. Required for functions and sites.
     * @param {string | null} name - Rule name.
     * @param {string | null} description - Optional description for the rule.
     * @param {number | null} limit - Maximum number of matching requests allowed in the configured interval.
     * @param {number | null} interval - Interval in seconds used for rate limiting.
     * @param {string | null} key - Rate limit key. Use `ip` to limit per client IP or `userId` to limit per authenticated user. Requests without an authenticated user skip `userId` rules.
     * @param {number | null} maxBucketSize - Maximum number of tokens the bucket can hold for the `tokenBucket` strategy, controlling how large a burst is allowed. The sustained refill rate is `limit / interval`. Ignored by other strategies. The strategy itself cannot be changed after creation.
     * @param {number | null} priority - Evaluation priority. Lower numbers run earlier.
     * @param {boolean | null} enabled - Set to false to disable the rule.
     * @param {string[] | null} conditions - Array of condition strings generated using the WAF Condition builder. Maximum of 100 conditions are allowed, each 4096 characters long.
     * @param {object | null} schedule - When the rule is active: mode, days, interval, anchor, startTime and endTime (HH:MM), and an optional IANA timezone (UTC by default). Leave out for always on; on update, leave out to keep the current schedule and pass an empty object to remove it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.WafRuleRateLimit>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateRateLimitRule(
        ruleId: string,
        resourceType?: string | null,
        resourceId?: string | null,
        name?: string | null,
        description?: string | null,
        limit?: number | null,
        interval?: number | null,
        key?: string | null,
        maxBucketSize?: number | null,
        priority?: number | null,
        enabled?: boolean | null,
        conditions?: string[] | null,
        schedule?: object | null,
    ): Promise<Models.WafRuleRateLimit>;
    updateRateLimitRule(
        paramsOrFirst:
            | {
                  ruleId: string;
                  resourceType?: string | null;
                  resourceId?: string | null;
                  name?: string | null;
                  description?: string | null;
                  limit?: number | null;
                  interval?: number | null;
                  key?: string | null;
                  maxBucketSize?: number | null;
                  priority?: number | null;
                  enabled?: boolean | null;
                  conditions?: string[] | null;
                  schedule?: object | null;
              }
            | string,
        ...rest: [
            (string | null)?,
            (string | null)?,
            (string | null)?,
            (string | null)?,
            (number | null)?,
            (number | null)?,
            (string | null)?,
            (number | null)?,
            (number | null)?,
            (boolean | null)?,
            (string[] | null)?,
            (object | null)?,
        ]
    ): Promise<Models.WafRuleRateLimit> {
        let params: {
            ruleId: string;
            resourceType?: string | null;
            resourceId?: string | null;
            name?: string | null;
            description?: string | null;
            limit?: number | null;
            interval?: number | null;
            key?: string | null;
            maxBucketSize?: number | null;
            priority?: number | null;
            enabled?: boolean | null;
            conditions?: string[] | null;
            schedule?: object | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                ruleId: string;
                resourceType?: string | null;
                resourceId?: string | null;
                name?: string | null;
                description?: string | null;
                limit?: number | null;
                interval?: number | null;
                key?: string | null;
                maxBucketSize?: number | null;
                priority?: number | null;
                enabled?: boolean | null;
                conditions?: string[] | null;
                schedule?: object | null;
            };
        } else {
            params = {
                ruleId: paramsOrFirst as string,
                resourceType: rest[0] as string | null,
                resourceId: rest[1] as string | null,
                name: rest[2] as string | null,
                description: rest[3] as string | null,
                limit: rest[4] as number | null,
                interval: rest[5] as number | null,
                key: rest[6] as string | null,
                maxBucketSize: rest[7] as number | null,
                priority: rest[8] as number | null,
                enabled: rest[9] as boolean | null,
                conditions: rest[10] as string[] | null,
                schedule: rest[11] as object | null,
            };
        }

        const ruleId = params.ruleId;
        const resourceType = params.resourceType;
        const resourceId = params.resourceId;
        const name = params.name;
        const description = params.description;
        const limit = params.limit;
        const interval = params.interval;
        const key = params.key;
        const maxBucketSize = params.maxBucketSize;
        const priority = params.priority;
        const enabled = params.enabled;
        const conditions = params.conditions;
        const schedule = params.schedule;

        if (typeof ruleId === 'undefined' || ruleId === '') {
            throw new AppwriteException('Missing required parameter: "ruleId"');
        }
        const apiPath = '/admin/waf/rules/rate-limit/{ruleId}'.replace(
            '{ruleId}',
            encodePath(ruleId),
        );
        const apiPayload: Payload = {};
        if (typeof resourceType !== 'undefined') {
            apiPayload['resourceType'] = resourceType;
        }
        if (typeof resourceId !== 'undefined') {
            apiPayload['resourceId'] = resourceId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof limit !== 'undefined') {
            apiPayload['limit'] = limit;
        }
        if (typeof interval !== 'undefined') {
            apiPayload['interval'] = interval;
        }
        if (typeof key !== 'undefined') {
            apiPayload['key'] = key;
        }
        if (typeof maxBucketSize !== 'undefined') {
            apiPayload['maxBucketSize'] = maxBucketSize;
        }
        if (typeof priority !== 'undefined') {
            apiPayload['priority'] = priority;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof conditions !== 'undefined') {
            apiPayload['conditions'] = conditions;
        }
        if (typeof schedule !== 'undefined') {
            apiPayload['schedule'] = schedule;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'wafRuleRateLimit',
            models: {
                wafRuleRateLimit: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        description: '',
                        teamId: '',
                        projectId: '',
                        resourceType: 'api',
                        resourceId: '',
                        priority: 0,
                        enabled: true,
                        conditions: [],
                        config: {},
                        limit: 100,
                        interval: 3600,
                        key: 'ip',
                        strategy: 'fixedWindow',
                        maxBucketSize: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a redirect WAF rule. Conditions can match request attributes including `ip` (plain IPs or CIDR blocks like `10.0.0.0/8`), `method`, `path`, `host`, `country`, `continent`, `headers.<name>`, `query.<key>`, `queryKeys`, `accept`, `acceptLanguage`, `cookie`, `userAgent`, `os`, `osVersion`, `browser`, and `browserVersion`. Conditions on `city` and `state` require the premium Geo DB addon.
     *
     *
     * @param {string} params.ruleId - Rule ID. Choose a custom ID or pass `ID.unique()` to generate a unique one.
     * @param {string} params.resourceType - Resource type the rule applies to.
     * @param {string} params.name - Rule name.
     * @param {string} params.location - Location used for redirect responses.
     * @param {number} params.statusCode - Integer status code used for redirect responses.
     * @param {string | null} params.resourceId - Resource identifier. Required for functions and sites.
     * @param {string} params.description - Optional description for the rule.
     * @param {number} params.priority - Evaluation priority. Lower numbers run earlier.
     * @param {boolean} params.enabled - Set to false to create the rule in a disabled state.
     * @param {string[]} params.conditions - Array of condition strings generated using the WAF Condition builder. Maximum of 100 conditions are allowed, each 4096 characters long.
     * @param {object | null} params.schedule - When the rule is active: mode, days, interval, anchor, startTime and endTime (HH:MM), and an optional IANA timezone (UTC by default). Leave out for always on; on update, leave out to keep the current schedule and pass an empty object to remove it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.WafRuleRedirect>}
     */
    createRedirectRule(params: {
        ruleId: string;
        resourceType: string;
        name: string;
        location: string;
        statusCode: number;
        resourceId?: string | null;
        description?: string;
        priority?: number;
        enabled?: boolean;
        conditions?: string[];
        schedule?: object | null;
    }): Promise<Models.WafRuleRedirect>;
    /**
     * Create a redirect WAF rule. Conditions can match request attributes including `ip` (plain IPs or CIDR blocks like `10.0.0.0/8`), `method`, `path`, `host`, `country`, `continent`, `headers.<name>`, `query.<key>`, `queryKeys`, `accept`, `acceptLanguage`, `cookie`, `userAgent`, `os`, `osVersion`, `browser`, and `browserVersion`. Conditions on `city` and `state` require the premium Geo DB addon.
     *
     *
     * @param {string} ruleId - Rule ID. Choose a custom ID or pass `ID.unique()` to generate a unique one.
     * @param {string} resourceType - Resource type the rule applies to.
     * @param {string} name - Rule name.
     * @param {string} location - Location used for redirect responses.
     * @param {number} statusCode - Integer status code used for redirect responses.
     * @param {string | null} resourceId - Resource identifier. Required for functions and sites.
     * @param {string} description - Optional description for the rule.
     * @param {number} priority - Evaluation priority. Lower numbers run earlier.
     * @param {boolean} enabled - Set to false to create the rule in a disabled state.
     * @param {string[]} conditions - Array of condition strings generated using the WAF Condition builder. Maximum of 100 conditions are allowed, each 4096 characters long.
     * @param {object | null} schedule - When the rule is active: mode, days, interval, anchor, startTime and endTime (HH:MM), and an optional IANA timezone (UTC by default). Leave out for always on; on update, leave out to keep the current schedule and pass an empty object to remove it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.WafRuleRedirect>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createRedirectRule(
        ruleId: string,
        resourceType: string,
        name: string,
        location: string,
        statusCode: number,
        resourceId?: string | null,
        description?: string,
        priority?: number,
        enabled?: boolean,
        conditions?: string[],
        schedule?: object | null,
    ): Promise<Models.WafRuleRedirect>;
    createRedirectRule(
        paramsOrFirst:
            | {
                  ruleId: string;
                  resourceType: string;
                  name: string;
                  location: string;
                  statusCode: number;
                  resourceId?: string | null;
                  description?: string;
                  priority?: number;
                  enabled?: boolean;
                  conditions?: string[];
                  schedule?: object | null;
              }
            | string,
        ...rest: [
            string?,
            string?,
            string?,
            number?,
            (string | null)?,
            string?,
            number?,
            boolean?,
            string[]?,
            (object | null)?,
        ]
    ): Promise<Models.WafRuleRedirect> {
        let params: {
            ruleId: string;
            resourceType: string;
            name: string;
            location: string;
            statusCode: number;
            resourceId?: string | null;
            description?: string;
            priority?: number;
            enabled?: boolean;
            conditions?: string[];
            schedule?: object | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                ruleId: string;
                resourceType: string;
                name: string;
                location: string;
                statusCode: number;
                resourceId?: string | null;
                description?: string;
                priority?: number;
                enabled?: boolean;
                conditions?: string[];
                schedule?: object | null;
            };
        } else {
            params = {
                ruleId: paramsOrFirst as string,
                resourceType: rest[0] as string,
                name: rest[1] as string,
                location: rest[2] as string,
                statusCode: rest[3] as number,
                resourceId: rest[4] as string | null,
                description: rest[5] as string,
                priority: rest[6] as number,
                enabled: rest[7] as boolean,
                conditions: rest[8] as string[],
                schedule: rest[9] as object | null,
            };
        }

        const ruleId = params.ruleId;
        const resourceType = params.resourceType;
        const name = params.name;
        const location = params.location;
        const statusCode = params.statusCode;
        const resourceId = params.resourceId;
        const description = params.description;
        const priority = params.priority;
        const enabled = params.enabled;
        const conditions = params.conditions;
        const schedule = params.schedule;

        if (typeof ruleId === 'undefined') {
            throw new AppwriteException('Missing required parameter: "ruleId"');
        }
        if (typeof resourceType === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "resourceType"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        if (typeof location === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "location"',
            );
        }
        if (typeof statusCode === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "statusCode"',
            );
        }
        const apiPath = '/admin/waf/rules/redirect';
        const apiPayload: Payload = {};
        if (typeof ruleId !== 'undefined') {
            apiPayload['ruleId'] = ruleId;
        }
        if (typeof resourceType !== 'undefined') {
            apiPayload['resourceType'] = resourceType;
        }
        if (typeof resourceId !== 'undefined') {
            apiPayload['resourceId'] = resourceId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof location !== 'undefined') {
            apiPayload['location'] = location;
        }
        if (typeof statusCode !== 'undefined') {
            apiPayload['statusCode'] = statusCode;
        }
        if (typeof priority !== 'undefined') {
            apiPayload['priority'] = priority;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof conditions !== 'undefined') {
            apiPayload['conditions'] = conditions;
        }
        if (typeof schedule !== 'undefined') {
            apiPayload['schedule'] = schedule;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'wafRuleRedirect',
            models: {
                wafRuleRedirect: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        description: '',
                        teamId: '',
                        projectId: '',
                        resourceType: 'api',
                        resourceId: '',
                        priority: 0,
                        enabled: true,
                        conditions: [],
                        config: {},
                        location: '/',
                        statusCode: 302,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a redirect WAF rule. Conditions can match request attributes including `ip` (plain IPs or CIDR blocks like `10.0.0.0/8`), `method`, `path`, `host`, `country`, `continent`, `headers.<name>`, `query.<key>`, `queryKeys`, `accept`, `acceptLanguage`, `cookie`, `userAgent`, `os`, `osVersion`, `browser`, and `browserVersion`. Conditions on `city` and `state` require the premium Geo DB addon.
     *
     *
     * @param {string} params.ruleId - Rule ID.
     * @param {string | null} params.resourceType - Resource type the rule applies to.
     * @param {string | null} params.resourceId - Resource identifier. Required for functions and sites.
     * @param {string | null} params.name - Rule name.
     * @param {string | null} params.description - Optional description for the rule.
     * @param {string | null} params.location - Location used for redirect responses.
     * @param {number | null} params.statusCode - Integer status code used for redirect responses.
     * @param {number | null} params.priority - Evaluation priority. Lower numbers run earlier.
     * @param {boolean | null} params.enabled - Set to false to disable the rule.
     * @param {string[] | null} params.conditions - Array of condition strings generated using the WAF Condition builder. Maximum of 100 conditions are allowed, each 4096 characters long.
     * @param {object | null} params.schedule - When the rule is active: mode, days, interval, anchor, startTime and endTime (HH:MM), and an optional IANA timezone (UTC by default). Leave out for always on; on update, leave out to keep the current schedule and pass an empty object to remove it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.WafRuleRedirect>}
     */
    updateRedirectRule(params: {
        ruleId: string;
        resourceType?: string | null;
        resourceId?: string | null;
        name?: string | null;
        description?: string | null;
        location?: string | null;
        statusCode?: number | null;
        priority?: number | null;
        enabled?: boolean | null;
        conditions?: string[] | null;
        schedule?: object | null;
    }): Promise<Models.WafRuleRedirect>;
    /**
     * Update a redirect WAF rule. Conditions can match request attributes including `ip` (plain IPs or CIDR blocks like `10.0.0.0/8`), `method`, `path`, `host`, `country`, `continent`, `headers.<name>`, `query.<key>`, `queryKeys`, `accept`, `acceptLanguage`, `cookie`, `userAgent`, `os`, `osVersion`, `browser`, and `browserVersion`. Conditions on `city` and `state` require the premium Geo DB addon.
     *
     *
     * @param {string} ruleId - Rule ID.
     * @param {string | null} resourceType - Resource type the rule applies to.
     * @param {string | null} resourceId - Resource identifier. Required for functions and sites.
     * @param {string | null} name - Rule name.
     * @param {string | null} description - Optional description for the rule.
     * @param {string | null} location - Location used for redirect responses.
     * @param {number | null} statusCode - Integer status code used for redirect responses.
     * @param {number | null} priority - Evaluation priority. Lower numbers run earlier.
     * @param {boolean | null} enabled - Set to false to disable the rule.
     * @param {string[] | null} conditions - Array of condition strings generated using the WAF Condition builder. Maximum of 100 conditions are allowed, each 4096 characters long.
     * @param {object | null} schedule - When the rule is active: mode, days, interval, anchor, startTime and endTime (HH:MM), and an optional IANA timezone (UTC by default). Leave out for always on; on update, leave out to keep the current schedule and pass an empty object to remove it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.WafRuleRedirect>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateRedirectRule(
        ruleId: string,
        resourceType?: string | null,
        resourceId?: string | null,
        name?: string | null,
        description?: string | null,
        location?: string | null,
        statusCode?: number | null,
        priority?: number | null,
        enabled?: boolean | null,
        conditions?: string[] | null,
        schedule?: object | null,
    ): Promise<Models.WafRuleRedirect>;
    updateRedirectRule(
        paramsOrFirst:
            | {
                  ruleId: string;
                  resourceType?: string | null;
                  resourceId?: string | null;
                  name?: string | null;
                  description?: string | null;
                  location?: string | null;
                  statusCode?: number | null;
                  priority?: number | null;
                  enabled?: boolean | null;
                  conditions?: string[] | null;
                  schedule?: object | null;
              }
            | string,
        ...rest: [
            (string | null)?,
            (string | null)?,
            (string | null)?,
            (string | null)?,
            (string | null)?,
            (number | null)?,
            (number | null)?,
            (boolean | null)?,
            (string[] | null)?,
            (object | null)?,
        ]
    ): Promise<Models.WafRuleRedirect> {
        let params: {
            ruleId: string;
            resourceType?: string | null;
            resourceId?: string | null;
            name?: string | null;
            description?: string | null;
            location?: string | null;
            statusCode?: number | null;
            priority?: number | null;
            enabled?: boolean | null;
            conditions?: string[] | null;
            schedule?: object | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                ruleId: string;
                resourceType?: string | null;
                resourceId?: string | null;
                name?: string | null;
                description?: string | null;
                location?: string | null;
                statusCode?: number | null;
                priority?: number | null;
                enabled?: boolean | null;
                conditions?: string[] | null;
                schedule?: object | null;
            };
        } else {
            params = {
                ruleId: paramsOrFirst as string,
                resourceType: rest[0] as string | null,
                resourceId: rest[1] as string | null,
                name: rest[2] as string | null,
                description: rest[3] as string | null,
                location: rest[4] as string | null,
                statusCode: rest[5] as number | null,
                priority: rest[6] as number | null,
                enabled: rest[7] as boolean | null,
                conditions: rest[8] as string[] | null,
                schedule: rest[9] as object | null,
            };
        }

        const ruleId = params.ruleId;
        const resourceType = params.resourceType;
        const resourceId = params.resourceId;
        const name = params.name;
        const description = params.description;
        const location = params.location;
        const statusCode = params.statusCode;
        const priority = params.priority;
        const enabled = params.enabled;
        const conditions = params.conditions;
        const schedule = params.schedule;

        if (typeof ruleId === 'undefined' || ruleId === '') {
            throw new AppwriteException('Missing required parameter: "ruleId"');
        }
        const apiPath = '/admin/waf/rules/redirect/{ruleId}'.replace(
            '{ruleId}',
            encodePath(ruleId),
        );
        const apiPayload: Payload = {};
        if (typeof resourceType !== 'undefined') {
            apiPayload['resourceType'] = resourceType;
        }
        if (typeof resourceId !== 'undefined') {
            apiPayload['resourceId'] = resourceId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof location !== 'undefined') {
            apiPayload['location'] = location;
        }
        if (typeof statusCode !== 'undefined') {
            apiPayload['statusCode'] = statusCode;
        }
        if (typeof priority !== 'undefined') {
            apiPayload['priority'] = priority;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof conditions !== 'undefined') {
            apiPayload['conditions'] = conditions;
        }
        if (typeof schedule !== 'undefined') {
            apiPayload['schedule'] = schedule;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'wafRuleRedirect',
            models: {
                wafRuleRedirect: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        description: '',
                        teamId: '',
                        projectId: '',
                        resourceType: 'api',
                        resourceId: '',
                        priority: 0,
                        enabled: true,
                        conditions: [],
                        config: {},
                        location: '/',
                        statusCode: 302,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get a WAF rule by its ID.
     *
     *
     * @param {string} params.ruleId - Rule ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.WafRuleBypass | Models.WafRuleDeny | Models.WafRuleChallenge | Models.WafRuleRateLimit | Models.WafRuleRedirect>}
     */
    getRule(params: {
        ruleId: string;
    }): Promise<
        | Models.WafRuleBypass
        | Models.WafRuleDeny
        | Models.WafRuleChallenge
        | Models.WafRuleRateLimit
        | Models.WafRuleRedirect
    >;
    /**
     * Get a WAF rule by its ID.
     *
     *
     * @param {string} ruleId - Rule ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.WafRuleBypass | Models.WafRuleDeny | Models.WafRuleChallenge | Models.WafRuleRateLimit | Models.WafRuleRedirect>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getRule(
        ruleId: string,
    ): Promise<
        | Models.WafRuleBypass
        | Models.WafRuleDeny
        | Models.WafRuleChallenge
        | Models.WafRuleRateLimit
        | Models.WafRuleRedirect
    >;
    getRule(
        paramsOrFirst: { ruleId: string } | string,
    ): Promise<
        | Models.WafRuleBypass
        | Models.WafRuleDeny
        | Models.WafRuleChallenge
        | Models.WafRuleRateLimit
        | Models.WafRuleRedirect
    > {
        let params: { ruleId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { ruleId: string };
        } else {
            params = {
                ruleId: paramsOrFirst as string,
            };
        }

        const ruleId = params.ruleId;

        if (typeof ruleId === 'undefined' || ruleId === '') {
            throw new AppwriteException('Missing required parameter: "ruleId"');
        }
        const apiPath = '/admin/waf/rules/{ruleId}'.replace(
            '{ruleId}',
            encodePath(ruleId),
        );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        return this.client.call('get', uri, apiHeaders, apiPayload);
    }

    /**
     * Delete a WAF rule.
     *
     *
     * @param {string} params.ruleId - Rule ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    deleteRule(params: { ruleId: string }): Promise<{}>;
    /**
     * Delete a WAF rule.
     *
     *
     * @param {string} ruleId - Rule ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deleteRule(ruleId: string): Promise<{}>;
    deleteRule(paramsOrFirst: { ruleId: string } | string): Promise<{}> {
        let params: { ruleId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { ruleId: string };
        } else {
            params = {
                ruleId: paramsOrFirst as string,
            };
        }

        const ruleId = params.ruleId;

        if (typeof ruleId === 'undefined' || ruleId === '') {
            throw new AppwriteException('Missing required parameter: "ruleId"');
        }
        const apiPath = '/admin/waf/rules/{ruleId}'.replace(
            '{ruleId}',
            encodePath(ruleId),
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
}
