/**
 * Appwrite Console SDK
 *
 * This SDK targets Appwrite server version 2.8.x as shipped on Appwrite Cloud.
 * Self-hosted releases can lag behind Cloud — if you run an older self-hosted
 * build, use a matching older SDK from
 * [previous releases](https://github.com/appwrite/sdk-for-console/releases)
 * when APIs differ.
 */
export {
    Client,
    Query,
    QueryBuilder,
    flattenParam,
    AppwriteException,
} from './client';
export { Account } from './services/account';
export { Activities } from './services/activities';
export { Admin } from './services/admin';
export { Affiliates } from './services/affiliates';
export { Ai } from './services/ai';
export { Alerts } from './services/alerts';
export { Analytics } from './services/analytics';
export { Apps } from './services/apps';
export { Avatars } from './services/avatars';
export { Backups } from './services/backups';
export { Console } from './services/console';
export { Databases } from './services/databases';
export { DocumentsDB } from './services/documents-db';
export { Domains } from './services/domains';
export { Embeddings } from './services/embeddings';
export { Functions } from './services/functions';
export { Graphql } from './services/graphql';
export { Growth } from './services/growth';
export { Locale } from './services/locale';
export { Logs } from './services/logs';
export { Manager } from './services/manager';
export { Messaging } from './services/messaging';
export { Migrations } from './services/migrations';
export { Mongo } from './services/mongo';
export { Monitors } from './services/monitors';
export { Mysql } from './services/mysql';
export { Notifications } from './services/notifications';
export { Oauth2 } from './services/oauth-2';
export { Organization } from './services/organization';
export { Organizations } from './services/organizations';
export { Postgresql } from './services/postgresql';
export { Presences } from './services/presences';
export { Project } from './services/project';
export { Projects } from './services/projects';
export { Proxy } from './services/proxy';
export { Advisor } from './services/advisor';
export { Sandboxes } from './services/sandboxes';
export { Sites } from './services/sites';
export { Storage } from './services/storage';
export { TablesDB } from './services/tables-db';
export { Teams } from './services/teams';
export { Tokens } from './services/tokens';
export { Usage } from './services/usage';
export { Users } from './services/users';
export { Vcs } from './services/vcs';
export { VectorsDB } from './services/vectors-db';
export { Videos } from './services/videos';
export { Waf } from './services/waf';
export { Webhooks } from './services/webhooks';
export { Realtime } from './services/realtime';
export { Push } from './services/push';
export { Tracking } from './services/analytics-tracking';
export type {
    Models,
    Payload,
    RealtimeResponseEvent,
    StreamEvent,
    UploadProgress,
} from './client';
export type { RealtimeSubscription } from './services/realtime';
export type {
    PushMessage,
    PushNotificationOpened,
    PushSubscription,
    SubscribeOptions,
    MessageCallback,
} from './services/push';
export type {
    DownloadTrackingOptions,
    OutboundTrackingOptions,
    TrackingEventOptions,
    TrackingOptions,
} from './services/analytics-tracking';
export type { QueryTypes, QueryTypesList, QueryInput } from './query';
export { Permission } from './permission';
export { Role } from './role';
export { ID } from './id';
export { Topic } from './topic';
export { Channel } from './channel';
export { Operator, Condition } from './operator';
export { AccountKeyScopes } from './enums/account-key-scopes';
export { AuthenticatorType } from './enums/authenticator-type';
export { AuthenticationFactor } from './enums/authentication-factor';
export { IdTokenProvider } from './enums/id-token-provider';
export { OAuthProvider } from './enums/o-auth-provider';
export { QRTokenStatus } from './enums/qr-token-status';
export { BlockResourceType } from './enums/block-resource-type';
export { BlockMode } from './enums/block-mode';
export { PlatformResourceType } from './enums/platform-resource-type';
export { ProjectResourceType } from './enums/project-resource-type';
export { CreditStatus } from './enums/credit-status';
export { InvoiceStatus } from './enums/invoice-status';
export { NotificationType } from './enums/notification-type';
export { PlanEffective } from './enums/plan-effective';
export { ThreatResourceType } from './enums/threat-resource-type';
export { ThreatStatus } from './enums/threat-status';
export { AIImageQuality } from './enums/ai-image-quality';
export { AISpeechFormat } from './enums/ai-speech-format';
export { AITextFormat } from './enums/ai-text-format';
export { AITextToolChoice } from './enums/ai-text-tool-choice';
export { AITextVerbosity } from './enums/ai-text-verbosity';
export { AIReasoningEffort } from './enums/ai-reasoning-effort';
export { AIVideoResolution } from './enums/ai-video-resolution';
export { AIVideoAspectRatio } from './enums/ai-video-aspect-ratio';
export { AIGuardrailPersonalDataType } from './enums/ai-guardrail-personal-data-type';
export { AIGuardrailAction } from './enums/ai-guardrail-action';
export { AIGuardrailTarget } from './enums/ai-guardrail-target';
export { AIRegion } from './enums/ai-region';
export { AnalyticsPropertyType } from './enums/analytics-property-type';
export { AnalyticsGoalType } from './enums/analytics-goal-type';
export { AnalyticsInterval } from './enums/analytics-interval';
export { AnalyticsDimension } from './enums/analytics-dimension';
export { UsageRange } from './enums/usage-range';
export { Browser } from './enums/browser';
export { CreditCard } from './enums/credit-card';
export { Flag } from './enums/flag';
export { BrowserTheme } from './enums/browser-theme';
export { Timezone } from './enums/timezone';
export { BrowserPermission } from './enums/browser-permission';
export { ImageFormat } from './enums/image-format';
export { BackupServices } from './enums/backup-services';
export { Platform } from './enums/platform';
export { ConsoleResourceType } from './enums/console-resource-type';
export { QuerySuggestionResource } from './enums/query-suggestion-resource';
export { ProjectEmailTemplateId } from './enums/project-email-template-id';
export { ProjectEmailTemplateLocale } from './enums/project-email-template-locale';
export { RelationshipType } from './enums/relationship-type';
export { RelationMutate } from './enums/relation-mutate';
export { DatabasesIndexType } from './enums/databases-index-type';
export { OrderBy } from './enums/order-by';
export { DocumentsDBIndexType } from './enums/documents-db-index-type';
export { DomainRegistrationType } from './enums/domain-registration-type';
export { DomainSuggestionType } from './enums/domain-suggestion-type';
export { EmbeddingModel } from './enums/embedding-model';
export { Runtime } from './enums/runtime';
export { ProjectKeyScopes } from './enums/project-key-scopes';
export { TemplateReferenceType } from './enums/template-reference-type';
export { VCSReferenceType } from './enums/vcs-reference-type';
export { DeploymentDownloadType } from './enums/deployment-download-type';
export { ExecutionMethod } from './enums/execution-method';
export { ConversationType } from './enums/conversation-type';
export { Region } from './enums/region';
export { CacheTarget } from './enums/cache-target';
export { CacheDatabase } from './enums/cache-database';
export { MessagePriority } from './enums/message-priority';
export { SmtpEncryption } from './enums/smtp-encryption';
export { AppwriteMigrationResource } from './enums/appwrite-migration-resource';
export { OnDuplicate } from './enums/on-duplicate';
export { FirebaseMigrationResource } from './enums/firebase-migration-resource';
export { NHostMigrationResource } from './enums/n-host-migration-resource';
export { PlausibleMigrationResource } from './enums/plausible-migration-resource';
export { SupabaseMigrationResource } from './enums/supabase-migration-resource';
export { MonitorRecord } from './enums/monitor-record';
export { MonitorSeverity } from './enums/monitor-severity';
export { MonitorMethod } from './enums/monitor-method';
export { MonitorTlsMode } from './enums/monitor-tls-mode';
export { OrganizationKeyScopes } from './enums/organization-key-scopes';
export { AddonKey } from './enums/addon-key';
export { ProjectAuthMethodId } from './enums/project-auth-method-id';
export { EnvironmentResource } from './enums/environment-resource';
export { ProjectLDAPEncryption } from './enums/project-ldap-encryption';
export { ProjectOAuth2Auth0Prompt } from './enums/project-o-auth-2-auth-0-prompt';
export { ProjectOAuth2DiscordPrompt } from './enums/project-o-auth-2-discord-prompt';
export { ProjectOAuth2GitHubPrompt } from './enums/project-o-auth-2-git-hub-prompt';
export { ProjectOAuth2GooglePrompt } from './enums/project-o-auth-2-google-prompt';
export { ProjectOAuth2KakaoPrompt } from './enums/project-o-auth-2-kakao-prompt';
export { ProjectOAuth2MicrosoftPrompt } from './enums/project-o-auth-2-microsoft-prompt';
export { ProjectOAuth2OidcPrompt } from './enums/project-o-auth-2-oidc-prompt';
export { ProjectOAuth2OktaPrompt } from './enums/project-o-auth-2-okta-prompt';
export { ProjectOAuth2SalesforcePrompt } from './enums/project-o-auth-2-salesforce-prompt';
export { ProjectOAuth2ZohoPrompt } from './enums/project-o-auth-2-zoho-prompt';
export { ProjectOAuthProviderId } from './enums/project-o-auth-provider-id';
export { ProjectPolicyId } from './enums/project-policy-id';
export { ProjectProtocolId } from './enums/project-protocol-id';
export { ProjectServiceId } from './enums/project-service-id';
export { ProjectSMTPSecure } from './enums/project-smtp-secure';
export { VideoCodecId } from './enums/video-codec-id';
export { ScheduleResourceType } from './enums/schedule-resource-type';
export { Status } from './enums/status';
export { InvalidationType } from './enums/invalidation-type';
export { StatusCode } from './enums/status-code';
export { ProxyResourceType } from './enums/proxy-resource-type';
export { Framework } from './enums/framework';
export { BuildRuntime } from './enums/build-runtime';
export { Adapter } from './enums/adapter';
export { Compression } from './enums/compression';
export { ImageGravity } from './enums/image-gravity';
export { TablesDBIndexType } from './enums/tables-db-index-type';
export { UsageEventMetric } from './enums/usage-event-metric';
export { UsageInterval } from './enums/usage-interval';
export { UsageEventDimension } from './enums/usage-event-dimension';
export { UsageOrderBy } from './enums/usage-order-by';
export { UsageOrderDirection } from './enums/usage-order-direction';
export { UsageGaugeMetric } from './enums/usage-gauge-metric';
export { UsageGaugeDimension } from './enums/usage-gauge-dimension';
export { PasswordHash } from './enums/password-hash';
export { MessagingProviderType } from './enums/messaging-provider-type';
export { VCSDetectionType } from './enums/vcs-detection-type';
export { VectorsDBIndexType } from './enums/vectors-db-index-type';
export { VideoOutput } from './enums/video-output';
export { DatabaseType } from './enums/database-type';
export { DatabaseStatus } from './enums/database-status';
export { AttributeStatus } from './enums/attribute-status';
export { ColumnStatus } from './enums/column-status';
export { IndexStatus } from './enums/index-status';
export { DetectionFrameworkType } from './enums/detection-framework-type';
export { DetectionRuntimeType } from './enums/detection-runtime-type';
export { DeploymentStatus } from './enums/deployment-status';
export { ExecutionResourceType } from './enums/execution-resource-type';
export { ExecutionTrigger } from './enums/execution-trigger';
export { ExecutionStatus } from './enums/execution-status';
export { MonitorType } from './enums/monitor-type';
export { MonitorResourceType } from './enums/monitor-resource-type';
export { MonitorStatus } from './enums/monitor-status';
export { MonitorResult } from './enums/monitor-result';
export { AlertStatus } from './enums/alert-status';
export { AlertMetric } from './enums/alert-metric';
export { AlertComparator } from './enums/alert-comparator';
export { OAuth2GithubPrompt } from './enums/o-auth-2-github-prompt';
export { OAuth2DiscordPrompt } from './enums/o-auth-2-discord-prompt';
export { OAuth2GooglePrompt } from './enums/o-auth-2-google-prompt';
export { OAuth2ZohoPrompt } from './enums/o-auth-2-zoho-prompt';
export { OAuth2SalesforcePrompt } from './enums/o-auth-2-salesforce-prompt';
export { OAuth2Auth0Prompt } from './enums/o-auth-2-auth-0-prompt';
export { OAuth2OidcPrompt } from './enums/o-auth-2-oidc-prompt';
export { OAuth2OktaPrompt } from './enums/o-auth-2-okta-prompt';
export { OAuth2MicrosoftPrompt } from './enums/o-auth-2-microsoft-prompt';
export { OAuth2KakaoPrompt } from './enums/o-auth-2-kakao-prompt';
export { PlatformType } from './enums/platform-type';
export { ProxyRuleDeploymentResourceType } from './enums/proxy-rule-deployment-resource-type';
export { ProxyRuleStatus } from './enums/proxy-rule-status';
export { ProxyRuleProtocol } from './enums/proxy-rule-protocol';
export { ConsoleOAuth2ProviderParameterType } from './enums/console-o-auth-2-provider-parameter-type';
export { MessageStatus } from './enums/message-status';
export { VideoTimelineStatus } from './enums/video-timeline-status';
export { VideoRenditionStatus } from './enums/video-rendition-status';
export { VideoCaptionStatus } from './enums/video-caption-status';
export { AIProviderType } from './enums/ai-provider-type';
export { AIGenerationType } from './enums/ai-generation-type';
export { AIGenerationStatus } from './enums/ai-generation-status';
export { AITextFinishReason } from './enums/ai-text-finish-reason';
export { AITextRepairStatus } from './enums/ai-text-repair-status';
export { AIGuardrailType } from './enums/ai-guardrail-type';
export { BillingPlanGroup } from './enums/billing-plan-group';
export { DNSRecordReview } from './enums/dns-record-review';
export { SsoDomainStatus } from './enums/sso-domain-status';
export { SsoProviderType } from './enums/sso-provider-type';
export { DomainTransferStatusEnum } from './enums/domain-transfer-status-enum';
export { DomainDelegation } from './enums/domain-delegation';
export { DomainDnssecStatus } from './enums/domain-dnssec-status';
export { DomainPurchaseStatus } from './enums/domain-purchase-status';
export { WafRuleAction } from './enums/waf-rule-action';
