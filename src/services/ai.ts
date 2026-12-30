import {
    AppwriteException,
    Client,
    type Payload,
    type StreamEvent,
    applyDefaults,
    encodePath,
} from '../client';
import type { Models } from '../models';

import { AIImageQuality } from '../enums/ai-image-quality';
import { AISpeechFormat } from '../enums/ai-speech-format';
import { AITextFormat } from '../enums/ai-text-format';
import { AITextToolChoice } from '../enums/ai-text-tool-choice';
import { AITextVerbosity } from '../enums/ai-text-verbosity';
import { AIReasoningEffort } from '../enums/ai-reasoning-effort';
import { AIVideoResolution } from '../enums/ai-video-resolution';
import { AIVideoAspectRatio } from '../enums/ai-video-aspect-ratio';
import { AIGuardrailPersonalDataType } from '../enums/ai-guardrail-personal-data-type';
import { AIGuardrailAction } from '../enums/ai-guardrail-action';
import { AIGuardrailTarget } from '../enums/ai-guardrail-target';
import { AIRegion } from '../enums/ai-region';
export class Ai {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * List the project's generations of every type, failed ones too, newest first: what each model made and how it went, never the prompt or the messages. Each one's `type` tells which fields it has. Filter on `type` to list one type only. A field of some types only, such as `outputDuration`, is null on the others: a comparison on it leaves them out, and `isNull` finds them. Generations are kept as long as your plan keeps logs, and their files stay in their buckets.
     *
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: type, model, status, error, async, duration, apiKeyId, guardrailIds, inputTokens, outputTokens, cacheReadTokens, cacheWriteTokens, reasoningTokens, inputCharacters, outputDuration, cost, finishReason, repairs, repairStatus, streamed, timeToFirstToken, bucketId, fileId, size, quality, voice, format, speed, seconds, resolution, aspectRatio, $createdAt, $updatedAt, $id
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiGenerationList>}
     */
    listGenerations(params?: {
        queries?: string[];
        total?: boolean;
    }): Promise<Models.AiGenerationList>;
    /**
     * List the project's generations of every type, failed ones too, newest first: what each model made and how it went, never the prompt or the messages. Each one's `type` tells which fields it has. Filter on `type` to list one type only. A field of some types only, such as `outputDuration`, is null on the others: a comparison on it leaves them out, and `isNull` finds them. Generations are kept as long as your plan keeps logs, and their files stay in their buckets.
     *
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: type, model, status, error, async, duration, apiKeyId, guardrailIds, inputTokens, outputTokens, cacheReadTokens, cacheWriteTokens, reasoningTokens, inputCharacters, outputDuration, cost, finishReason, repairs, repairStatus, streamed, timeToFirstToken, bucketId, fileId, size, quality, voice, format, speed, seconds, resolution, aspectRatio, $createdAt, $updatedAt, $id
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiGenerationList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listGenerations(
        queries?: string[],
        total?: boolean,
    ): Promise<Models.AiGenerationList>;
    listGenerations(
        paramsOrFirst?: { queries?: string[]; total?: boolean } | string[],
        ...rest: [boolean?]
    ): Promise<Models.AiGenerationList> {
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

        const apiPath = '/ai/generations';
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
            root: 'aiGenerationList',
            models: {
                aiGenerationList: {
                    defaults: {
                        total: 0,
                        generations: [],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Generate an image from a prompt and save it to a Storage bucket. The model is one of the image models Appwrite offers, named `appwrite/<name>`, or a model of one of the project's OpenAI, OpenRouter or custom providers, with its own key. The request waits for the image and returns the completed generation, with the ID of the file it was saved as. Saving the file needs the `files.write` scope too.
     *
     * Set `async` to `true` to get the generation right away, with status code 202 and `status` set to `processing`, while the image is made in the background. Get it with `getGeneration` once its `status` is `completed`, or listen to the `generations.[generationId].update` event.
     *
     * The generation keeps what happened, never the prompt, as long as your plan keeps logs. The file stays in the bucket.
     *
     * @param {string} params.model - Provider ID and image model as `<providerId>/<model>`, such as `appwrite/gpt-image-2`, one of the models Appwrite offers, or `openai/gpt-image-2` through the project's own provider.
     * @param {string} params.prompt - Description of the image to make. It is sent to the model and never stored.
     * @param {string} params.bucketId - ID of the Storage bucket to save the file to. The bucket's rules apply, such as its allowed file extensions and maximum file size.
     * @param {string | null} params.size - Size of the image as the model takes it, such as `1024x1024`, `1536x1024` or `auto`. Defaults to the model's own default.
     * @param {AIImageQuality | null} params.quality - Quality of the image: `low`, `medium`, `high` or `auto`, on models that take it. Defaults to the model's own default.
     * @param {string} params.fileId - ID of the file to save it as. Choose a custom ID or generate a random ID with `ID.unique()`.
     * @param {string[] | null} params.permissions - Permissions of the file. Only the project's API keys and the Console can read it by default. [Learn more about permissions](https://appwrite.io/docs/permissions).
     * @param {string | null} params.safetyIdentifier - Identifier of the end user the generation is for, such as an ID or a hash from your app. Up to 128 characters. Appwrite sends the model's provider only a hash of it, so the provider can detect abuse by one user without seeing the value. Appwrite doesn't store it.
     * @param {boolean} params.async - Return the generation right away, with status code 202 and `status` set to `processing`, and run it in the background. Get it with `getGeneration` once its `status` is `completed`, or listen to the `generations.[generationId].update` event.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiGenerationImage>}
     */
    createImageGeneration(params: {
        model: string;
        prompt: string;
        bucketId: string;
        size?: string | null;
        quality?: AIImageQuality | null;
        fileId?: string;
        permissions?: string[] | null;
        safetyIdentifier?: string | null;
        async?: boolean;
    }): Promise<Models.AiGenerationImage>;
    /**
     * Generate an image from a prompt and save it to a Storage bucket. The model is one of the image models Appwrite offers, named `appwrite/<name>`, or a model of one of the project's OpenAI, OpenRouter or custom providers, with its own key. The request waits for the image and returns the completed generation, with the ID of the file it was saved as. Saving the file needs the `files.write` scope too.
     *
     * Set `async` to `true` to get the generation right away, with status code 202 and `status` set to `processing`, while the image is made in the background. Get it with `getGeneration` once its `status` is `completed`, or listen to the `generations.[generationId].update` event.
     *
     * The generation keeps what happened, never the prompt, as long as your plan keeps logs. The file stays in the bucket.
     *
     * @param {string} model - Provider ID and image model as `<providerId>/<model>`, such as `appwrite/gpt-image-2`, one of the models Appwrite offers, or `openai/gpt-image-2` through the project's own provider.
     * @param {string} prompt - Description of the image to make. It is sent to the model and never stored.
     * @param {string} bucketId - ID of the Storage bucket to save the file to. The bucket's rules apply, such as its allowed file extensions and maximum file size.
     * @param {string | null} size - Size of the image as the model takes it, such as `1024x1024`, `1536x1024` or `auto`. Defaults to the model's own default.
     * @param {AIImageQuality | null} quality - Quality of the image: `low`, `medium`, `high` or `auto`, on models that take it. Defaults to the model's own default.
     * @param {string} fileId - ID of the file to save it as. Choose a custom ID or generate a random ID with `ID.unique()`.
     * @param {string[] | null} permissions - Permissions of the file. Only the project's API keys and the Console can read it by default. [Learn more about permissions](https://appwrite.io/docs/permissions).
     * @param {string | null} safetyIdentifier - Identifier of the end user the generation is for, such as an ID or a hash from your app. Up to 128 characters. Appwrite sends the model's provider only a hash of it, so the provider can detect abuse by one user without seeing the value. Appwrite doesn't store it.
     * @param {boolean} async - Return the generation right away, with status code 202 and `status` set to `processing`, and run it in the background. Get it with `getGeneration` once its `status` is `completed`, or listen to the `generations.[generationId].update` event.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiGenerationImage>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createImageGeneration(
        model: string,
        prompt: string,
        bucketId: string,
        size?: string | null,
        quality?: AIImageQuality | null,
        fileId?: string,
        permissions?: string[] | null,
        safetyIdentifier?: string | null,
        async?: boolean,
    ): Promise<Models.AiGenerationImage>;
    createImageGeneration(
        paramsOrFirst:
            | {
                  model: string;
                  prompt: string;
                  bucketId: string;
                  size?: string | null;
                  quality?: AIImageQuality | null;
                  fileId?: string;
                  permissions?: string[] | null;
                  safetyIdentifier?: string | null;
                  async?: boolean;
              }
            | string,
        ...rest: [
            string?,
            string?,
            (string | null)?,
            (AIImageQuality | null)?,
            string?,
            (string[] | null)?,
            (string | null)?,
            boolean?,
        ]
    ): Promise<Models.AiGenerationImage> {
        let params: {
            model: string;
            prompt: string;
            bucketId: string;
            size?: string | null;
            quality?: AIImageQuality | null;
            fileId?: string;
            permissions?: string[] | null;
            safetyIdentifier?: string | null;
            async?: boolean;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                model: string;
                prompt: string;
                bucketId: string;
                size?: string | null;
                quality?: AIImageQuality | null;
                fileId?: string;
                permissions?: string[] | null;
                safetyIdentifier?: string | null;
                async?: boolean;
            };
        } else {
            params = {
                model: paramsOrFirst as string,
                prompt: rest[0] as string,
                bucketId: rest[1] as string,
                size: rest[2] as string | null,
                quality: rest[3] as AIImageQuality | null,
                fileId: rest[4] as string,
                permissions: rest[5] as string[] | null,
                safetyIdentifier: rest[6] as string | null,
                async: rest[7] as boolean,
            };
        }

        const model = params.model;
        const prompt = params.prompt;
        const bucketId = params.bucketId;
        const size = params.size;
        const quality = params.quality;
        const fileId = params.fileId;
        const permissions = params.permissions;
        const safetyIdentifier = params.safetyIdentifier;
        const async = params.async;

        if (typeof model === 'undefined') {
            throw new AppwriteException('Missing required parameter: "model"');
        }
        if (typeof prompt === 'undefined') {
            throw new AppwriteException('Missing required parameter: "prompt"');
        }
        if (typeof bucketId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "bucketId"',
            );
        }
        const apiPath = '/ai/generations/image';
        const apiPayload: Payload = {};
        if (typeof model !== 'undefined') {
            apiPayload['model'] = model;
        }
        if (typeof prompt !== 'undefined') {
            apiPayload['prompt'] = prompt;
        }
        if (typeof size !== 'undefined') {
            apiPayload['size'] = size;
        }
        if (typeof quality !== 'undefined') {
            apiPayload['quality'] = quality;
        }
        if (typeof bucketId !== 'undefined') {
            apiPayload['bucketId'] = bucketId;
        }
        if (typeof fileId !== 'undefined') {
            apiPayload['fileId'] = fileId;
        }
        if (typeof permissions !== 'undefined') {
            apiPayload['permissions'] = permissions;
        }
        if (typeof safetyIdentifier !== 'undefined') {
            apiPayload['safetyIdentifier'] = safetyIdentifier;
        }
        if (typeof async !== 'undefined') {
            apiPayload['async'] = async;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'aiGenerationImage',
            models: {
                aiGenerationImage: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        type: 'image',
                        model: '',
                        status: 'completed',
                        error: '',
                        async: false,
                        duration: 0,
                        apiKeyId: '',
                        guardrailIds: [],
                        bucketId: '',
                        fileId: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Turn text into speech and save the audio to a Storage bucket. The model is one of the speech models Appwrite offers, named `appwrite/<name>`, or a model of one of the project's OpenAI, OpenRouter or custom providers, with its own key. The request waits for the audio and returns the completed generation, with the ID of the file it was saved as. Saving the file needs the `files.write` scope too.
     *
     * Set `async` to `true` to get the generation right away, with status code 202 and `status` set to `processing`, while the audio is made in the background. Get it with `getGeneration` once its `status` is `completed`, or listen to the `generations.[generationId].update` event.
     *
     * The generation keeps what happened and how many characters were spoken, never the text, as long as your plan keeps logs. The file stays in the bucket.
     *
     * @param {string} params.model - Provider ID and speech model as `<providerId>/<model>`, such as `appwrite/gpt-4o-mini-tts`, one of the models Appwrite offers, or `openai/gpt-4o-mini-tts` through the project's own provider.
     * @param {string} params.text - Text to speak, up to 4096 characters. It is sent to the model and never stored.
     * @param {string} params.voice - Voice to speak with, as the model names it, such as `alloy`, `coral` or `nova`.
     * @param {string} params.bucketId - ID of the Storage bucket to save the file to. The bucket's rules apply, such as its allowed file extensions and maximum file size.
     * @param {AISpeechFormat} params.format - Audio format of the file: `mp3`, `opus`, `aac`, `flac`, `wav`, or `pcm` for raw 24 kHz 16-bit mono samples. Defaults to `mp3`.
     * @param {string | null} params.instructions - How to speak, such as the tone or the accent, on models that take it.
     * @param {number | null} params.speed - Speed of the speech, from 0.25 to 4. Defaults to the model's own, 1.
     * @param {string} params.fileId - ID of the file to save it as. Choose a custom ID or generate a random ID with `ID.unique()`.
     * @param {string[] | null} params.permissions - Permissions of the file. Only the project's API keys and the Console can read it by default. [Learn more about permissions](https://appwrite.io/docs/permissions).
     * @param {string | null} params.safetyIdentifier - Identifier of the end user the generation is for, such as an ID or a hash from your app. Up to 128 characters. Appwrite sends the model's provider only a hash of it, so the provider can detect abuse by one user without seeing the value. Appwrite doesn't store it.
     * @param {boolean} params.async - Return the generation right away, with status code 202 and `status` set to `processing`, and run it in the background. Get it with `getGeneration` once its `status` is `completed`, or listen to the `generations.[generationId].update` event.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiGenerationSpeech>}
     */
    createSpeechGeneration(params: {
        model: string;
        text: string;
        voice: string;
        bucketId: string;
        format?: AISpeechFormat;
        instructions?: string | null;
        speed?: number | null;
        fileId?: string;
        permissions?: string[] | null;
        safetyIdentifier?: string | null;
        async?: boolean;
    }): Promise<Models.AiGenerationSpeech>;
    /**
     * Turn text into speech and save the audio to a Storage bucket. The model is one of the speech models Appwrite offers, named `appwrite/<name>`, or a model of one of the project's OpenAI, OpenRouter or custom providers, with its own key. The request waits for the audio and returns the completed generation, with the ID of the file it was saved as. Saving the file needs the `files.write` scope too.
     *
     * Set `async` to `true` to get the generation right away, with status code 202 and `status` set to `processing`, while the audio is made in the background. Get it with `getGeneration` once its `status` is `completed`, or listen to the `generations.[generationId].update` event.
     *
     * The generation keeps what happened and how many characters were spoken, never the text, as long as your plan keeps logs. The file stays in the bucket.
     *
     * @param {string} model - Provider ID and speech model as `<providerId>/<model>`, such as `appwrite/gpt-4o-mini-tts`, one of the models Appwrite offers, or `openai/gpt-4o-mini-tts` through the project's own provider.
     * @param {string} text - Text to speak, up to 4096 characters. It is sent to the model and never stored.
     * @param {string} voice - Voice to speak with, as the model names it, such as `alloy`, `coral` or `nova`.
     * @param {string} bucketId - ID of the Storage bucket to save the file to. The bucket's rules apply, such as its allowed file extensions and maximum file size.
     * @param {AISpeechFormat} format - Audio format of the file: `mp3`, `opus`, `aac`, `flac`, `wav`, or `pcm` for raw 24 kHz 16-bit mono samples. Defaults to `mp3`.
     * @param {string | null} instructions - How to speak, such as the tone or the accent, on models that take it.
     * @param {number | null} speed - Speed of the speech, from 0.25 to 4. Defaults to the model's own, 1.
     * @param {string} fileId - ID of the file to save it as. Choose a custom ID or generate a random ID with `ID.unique()`.
     * @param {string[] | null} permissions - Permissions of the file. Only the project's API keys and the Console can read it by default. [Learn more about permissions](https://appwrite.io/docs/permissions).
     * @param {string | null} safetyIdentifier - Identifier of the end user the generation is for, such as an ID or a hash from your app. Up to 128 characters. Appwrite sends the model's provider only a hash of it, so the provider can detect abuse by one user without seeing the value. Appwrite doesn't store it.
     * @param {boolean} async - Return the generation right away, with status code 202 and `status` set to `processing`, and run it in the background. Get it with `getGeneration` once its `status` is `completed`, or listen to the `generations.[generationId].update` event.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiGenerationSpeech>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createSpeechGeneration(
        model: string,
        text: string,
        voice: string,
        bucketId: string,
        format?: AISpeechFormat,
        instructions?: string | null,
        speed?: number | null,
        fileId?: string,
        permissions?: string[] | null,
        safetyIdentifier?: string | null,
        async?: boolean,
    ): Promise<Models.AiGenerationSpeech>;
    createSpeechGeneration(
        paramsOrFirst:
            | {
                  model: string;
                  text: string;
                  voice: string;
                  bucketId: string;
                  format?: AISpeechFormat;
                  instructions?: string | null;
                  speed?: number | null;
                  fileId?: string;
                  permissions?: string[] | null;
                  safetyIdentifier?: string | null;
                  async?: boolean;
              }
            | string,
        ...rest: [
            string?,
            string?,
            string?,
            AISpeechFormat?,
            (string | null)?,
            (number | null)?,
            string?,
            (string[] | null)?,
            (string | null)?,
            boolean?,
        ]
    ): Promise<Models.AiGenerationSpeech> {
        let params: {
            model: string;
            text: string;
            voice: string;
            bucketId: string;
            format?: AISpeechFormat;
            instructions?: string | null;
            speed?: number | null;
            fileId?: string;
            permissions?: string[] | null;
            safetyIdentifier?: string | null;
            async?: boolean;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                model: string;
                text: string;
                voice: string;
                bucketId: string;
                format?: AISpeechFormat;
                instructions?: string | null;
                speed?: number | null;
                fileId?: string;
                permissions?: string[] | null;
                safetyIdentifier?: string | null;
                async?: boolean;
            };
        } else {
            params = {
                model: paramsOrFirst as string,
                text: rest[0] as string,
                voice: rest[1] as string,
                bucketId: rest[2] as string,
                format: rest[3] as AISpeechFormat,
                instructions: rest[4] as string | null,
                speed: rest[5] as number | null,
                fileId: rest[6] as string,
                permissions: rest[7] as string[] | null,
                safetyIdentifier: rest[8] as string | null,
                async: rest[9] as boolean,
            };
        }

        const model = params.model;
        const text = params.text;
        const voice = params.voice;
        const bucketId = params.bucketId;
        const format = params.format;
        const instructions = params.instructions;
        const speed = params.speed;
        const fileId = params.fileId;
        const permissions = params.permissions;
        const safetyIdentifier = params.safetyIdentifier;
        const async = params.async;

        if (typeof model === 'undefined') {
            throw new AppwriteException('Missing required parameter: "model"');
        }
        if (typeof text === 'undefined') {
            throw new AppwriteException('Missing required parameter: "text"');
        }
        if (typeof voice === 'undefined') {
            throw new AppwriteException('Missing required parameter: "voice"');
        }
        if (typeof bucketId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "bucketId"',
            );
        }
        const apiPath = '/ai/generations/speech';
        const apiPayload: Payload = {};
        if (typeof model !== 'undefined') {
            apiPayload['model'] = model;
        }
        if (typeof text !== 'undefined') {
            apiPayload['text'] = text;
        }
        if (typeof voice !== 'undefined') {
            apiPayload['voice'] = voice;
        }
        if (typeof format !== 'undefined') {
            apiPayload['format'] = format;
        }
        if (typeof instructions !== 'undefined') {
            apiPayload['instructions'] = instructions;
        }
        if (typeof speed !== 'undefined') {
            apiPayload['speed'] = speed;
        }
        if (typeof bucketId !== 'undefined') {
            apiPayload['bucketId'] = bucketId;
        }
        if (typeof fileId !== 'undefined') {
            apiPayload['fileId'] = fileId;
        }
        if (typeof permissions !== 'undefined') {
            apiPayload['permissions'] = permissions;
        }
        if (typeof safetyIdentifier !== 'undefined') {
            apiPayload['safetyIdentifier'] = safetyIdentifier;
        }
        if (typeof async !== 'undefined') {
            apiPayload['async'] = async;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'aiGenerationSpeech',
            models: {
                aiGenerationSpeech: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        type: 'speech',
                        model: '',
                        status: 'completed',
                        error: '',
                        async: false,
                        duration: 0,
                        apiKeyId: '',
                        guardrailIds: [],
                        bucketId: '',
                        fileId: '',
                        voice: '',
                        format: 'mp3',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Send messages to a model and get its answer. The model starts with the ID of the project's AI provider to send it through, as `<providerId>/<model>`. Through a provider with the project's own API key, the provider bills its owner and Appwrite charges nothing for it. The provider ID `appwrite` needs no key: it sends the request to a model Appwrite offers itself.
     *
     * Send a `schema` to get the answer as JSON that follows it, or set `format` to `json` for any JSON object. The answer is checked, and small mistakes, such as a code fence around the JSON or a trailing comma, are repaired for free, without asking the model again. Set `maxRepairs` to ask the model again, with what was wrong, when the answer is still not valid.
     *
     * The model can ask to call the `tools` you describe. Appwrite never runs them: run the `toolCalls` of the answer yourself, then send the conversation again with the answer as an `assistant` message and each result as a `tool` message.
     *
     * The guardrails of the API key that sends the request check the messages before the model and the answer after it: the ones the key names in its `guardrailIds`, in that order. A function or site that sends it with the key it runs with is checked by the `guardrailIds` of the function or site. The IDs of those that found something are in `guardrailIds`, and a guardrail that blocks the messages refuses the request before anything reaches the model. Any other request, such as one from the Console, is not checked.
     *
     * Set `async` to `true` to get the generation right away, with status code 202 and `status` set to `processing`, while it runs in the background. Get its answer with `getGeneration` once its `status` is `completed`, or listen to the `generations.[generationId].update` event. The guardrails there are when the request is sent check an `async` generation when it runs: one they block ends `failed`, with the error `ai_guardrail_blocked`.
     *
     * @param {string} params.model - Provider ID and model as `<providerId>/<model>`, such as `anthropic/claude-sonnet-5-5` or `openai/gpt-6.1-terra`. Everything after the first `/` goes to the provider as it is, so through an OpenRouter provider the model is one of OpenRouter's IDs: `openrouter/anthropic/claude-sonnet-5.5`. Without a key of your own, use one of the models Appwrite offers under `appwrite/`, such as `appwrite/gpt-5.2`.
     * @param {object[]} params.messages - Conversation so far, oldest first. Each message has a `role` (`system`, `user`, `assistant` or `tool`) and its `content`: a string, or a list of parts. A part is text, as `{"type": "text", "text": "Hello!"}`, or, in user messages, an image, as `{"type": "image", "url": "https://..."}`, a file, as `{"type": "file", "url": "data:application/pdf;base64,..."}` with an optional `name`, audio, as `{"type": "audio", "url": "data:audio/wav;base64,..."}`, or a video, as `{"type": "video", "url": "https://..."}`. An image `url` is an HTTPS URL the model's provider can fetch, such as the URL of a Storage file with a file token, or a `data:` URL with the image in base64. A request takes up to 20 images, as PNG, JPEG, WebP or GIF, and up to 5 MB each in a data URL. A file is a PDF, or a text file such as CSV, JSON or Markdown, which the model gets as text. Audio is WAV or MP3. Files and audio come in a `data:` URL only, up to 8 MB each, and a request takes up to 20 files and 20 audio clips. A video is MP4, MPEG, MOV or WebM, by HTTPS URL or in a `data:` URL up to 8 MB, and a request takes up to 10. Not every model reads PDFs, audio or video: some refuse them. An `assistant` message can carry the `toolCalls` the model made, and a `tool` message is the result of the one its `toolCallId` names, with its `content` as a string.
     * @param {AITextFormat | null} params.format - Format of the answer: `text`, or `json` for a JSON object of any shape (some models need the word JSON in the messages). The object is returned in `json`, repaired like an answer to a `schema`. Left out, it is `text`, or `json` with a `schema`: a `schema` with `text` is refused.
     * @param {object | null} params.schema - JSON Schema of the answer, with `type` set to `object`. Every object lists its `properties`: maps and free-form objects are refused. The model is asked for JSON that follows it, and the answer is returned in `json`, with small mistakes repaired. `json` is null when the answer can't be made to follow it. A property that is not `required` is left out of `json` when the model has no value for it. With `tools`, an answer that asks to call them is not checked: `json` is null then.
     * @param {object[]} params.tools - Tools the model may ask to call. Each tool has a `name`, a `description` and its `parameters` as a JSON Schema of type `object`.
     * @param {AITextToolChoice} params.toolChoice - Whether the model calls a tool: `auto` lets it decide, `none` forbids it and `required` makes it call at least one.
     * @param {string} params.toolName - Name of the one tool the model must call. Needs `toolChoice` set to `required`.
     * @param {number | null} params.maxOutputTokens - Most tokens the model may write. Defaults to the model's own limit. Appwrite's models may cap it lower.
     * @param {number | null} params.temperature - Sampling temperature between 0 and 2. Some reasoning models ignore or refuse it.
     * @param {number | null} params.topP - Nucleus sampling between 0 and 1: the model picks only from the likeliest next tokens that together reach this probability. Some reasoning models ignore or refuse it.
     * @param {number | null} params.topK - Top-k sampling between 1 and 1000: the model picks the next token only from this many likeliest ones. Not every model supports it: some ignore it and some refuse it.
     * @param {number | null} params.minP - Minimum probability between 0 and 1: the model picks only from tokens at least this likely, compared to the likeliest one. Not every model supports it: some ignore it and some refuse it.
     * @param {number | null} params.topA - Top-a sampling between 0 and 1: the model drops tokens that are unlikely next to the likeliest one, more of them the surer it is of that one. Not every model supports it: some ignore it and some refuse it.
     * @param {number | null} params.frequencyPenalty - Frequency penalty between -2 and 2: above 0, a token gets less likely each time the answer has used it, so the model repeats itself less. Not every model supports it: some ignore it and some refuse it.
     * @param {number | null} params.presencePenalty - Presence penalty between -2 and 2: above 0, a token gets less likely once the answer has used it, so the model turns to new topics sooner. Not every model supports it: some ignore it and some refuse it.
     * @param {number | null} params.repetitionPenalty - Repetition penalty above 0 and up to 2: above 1, tokens the conversation already has get less likely, and 1 turns it off. Not every model supports it: some ignore it and some refuse it.
     * @param {number | null} params.seed - Seed for sampling, a whole number from 0. The same request with the same seed gets the same answer, as far as the model can repeat one. Not every model supports it: some ignore it and some refuse it.
     * @param {string[]} params.stop - Up to 4 stop sequences, each up to 128 characters. The answer ends before the first one the model would write, and does not include it. Some reasoning models refuse them.
     * @param {AITextVerbosity | null} params.verbosity - How much the model writes: `low` for a short answer, `high` for a thorough one. Defaults to the model's own default. Not every model supports it: some ignore it and some refuse it.
     * @param {AIReasoningEffort | null} params.reasoningEffort - How much the model reasons before it answers. Defaults to the model's own default. The level is sent to the model as it is: a model that doesn't reason, or doesn't take that level, refuses the request or ignores it. Reasoning tokens count towards `maxOutputTokens`. Set this or `maxReasoningTokens`, not both.
     * @param {number | null} params.maxReasoningTokens - Most tokens the model may spend on reasoning before it answers. Reasoning tokens count towards `maxOutputTokens`. Set this or `reasoningEffort`, not both. Not every model supports it: some ignore it and some refuse it.
     * @param {boolean | null} params.parallelToolCalls - Whether the model may ask to call several tools in one answer. With `false`, it asks for one at most. Needs `tools`. Not every model supports it: some ignore it and some refuse it.
     * @param {boolean | null} params.logprobs - Whether to return the log probability of each token of the answer, in `logprobs`. Not every model supports it: some ignore it and some refuse it.
     * @param {number | null} params.topLogprobs - How many of the likeliest tokens to return for each token of the answer, between 0 and 20, each with its log probability. Needs `logprobs` set to `true`.
     * @param {number} params.maxRepairs - Most extra model calls, up to 2, to fix an answer that is still not valid JSON after the free repair. The model gets what was wrong with its answer. Each call is a full call to the model, and its tokens count. Needs a `schema`, or `format` set to `json`.
     * @param {string | null} params.safetyIdentifier - Identifier of the end user the generation is for, such as an ID or a hash from your app. Up to 128 characters. Appwrite sends the model's provider only a hash of it, so the provider can detect abuse by one user without seeing the value. Appwrite doesn't store it.
     * @param {boolean} params.async - Return the generation right away, with `status` set to `processing`, and run it in the background. Its answer is kept with it until your plan's log retention removes it: get it with `getGeneration`, or listen to the `generations.[generationId].update` event. The request can be up to 10 MB: send large images and videos by HTTPS URL instead of in a `data:` URL.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiGenerationText>}
     */
    createTextGeneration(params: {
        model: string;
        messages: object[];
        format?: AITextFormat | null;
        schema?: object | null;
        tools?: object[];
        toolChoice?: AITextToolChoice;
        toolName?: string;
        maxOutputTokens?: number | null;
        temperature?: number | null;
        topP?: number | null;
        topK?: number | null;
        minP?: number | null;
        topA?: number | null;
        frequencyPenalty?: number | null;
        presencePenalty?: number | null;
        repetitionPenalty?: number | null;
        seed?: number | null;
        stop?: string[];
        verbosity?: AITextVerbosity | null;
        reasoningEffort?: AIReasoningEffort | null;
        maxReasoningTokens?: number | null;
        parallelToolCalls?: boolean | null;
        logprobs?: boolean | null;
        topLogprobs?: number | null;
        maxRepairs?: number;
        safetyIdentifier?: string | null;
        async?: boolean;
    }): Promise<Models.AiGenerationText>;
    /**
     * Send messages to a model and get its answer. The model starts with the ID of the project's AI provider to send it through, as `<providerId>/<model>`. Through a provider with the project's own API key, the provider bills its owner and Appwrite charges nothing for it. The provider ID `appwrite` needs no key: it sends the request to a model Appwrite offers itself.
     *
     * Send a `schema` to get the answer as JSON that follows it, or set `format` to `json` for any JSON object. The answer is checked, and small mistakes, such as a code fence around the JSON or a trailing comma, are repaired for free, without asking the model again. Set `maxRepairs` to ask the model again, with what was wrong, when the answer is still not valid.
     *
     * The model can ask to call the `tools` you describe. Appwrite never runs them: run the `toolCalls` of the answer yourself, then send the conversation again with the answer as an `assistant` message and each result as a `tool` message.
     *
     * The guardrails of the API key that sends the request check the messages before the model and the answer after it: the ones the key names in its `guardrailIds`, in that order. A function or site that sends it with the key it runs with is checked by the `guardrailIds` of the function or site. The IDs of those that found something are in `guardrailIds`, and a guardrail that blocks the messages refuses the request before anything reaches the model. Any other request, such as one from the Console, is not checked.
     *
     * Set `async` to `true` to get the generation right away, with status code 202 and `status` set to `processing`, while it runs in the background. Get its answer with `getGeneration` once its `status` is `completed`, or listen to the `generations.[generationId].update` event. The guardrails there are when the request is sent check an `async` generation when it runs: one they block ends `failed`, with the error `ai_guardrail_blocked`.
     *
     * @param {string} model - Provider ID and model as `<providerId>/<model>`, such as `anthropic/claude-sonnet-5-5` or `openai/gpt-6.1-terra`. Everything after the first `/` goes to the provider as it is, so through an OpenRouter provider the model is one of OpenRouter's IDs: `openrouter/anthropic/claude-sonnet-5.5`. Without a key of your own, use one of the models Appwrite offers under `appwrite/`, such as `appwrite/gpt-5.2`.
     * @param {object[]} messages - Conversation so far, oldest first. Each message has a `role` (`system`, `user`, `assistant` or `tool`) and its `content`: a string, or a list of parts. A part is text, as `{"type": "text", "text": "Hello!"}`, or, in user messages, an image, as `{"type": "image", "url": "https://..."}`, a file, as `{"type": "file", "url": "data:application/pdf;base64,..."}` with an optional `name`, audio, as `{"type": "audio", "url": "data:audio/wav;base64,..."}`, or a video, as `{"type": "video", "url": "https://..."}`. An image `url` is an HTTPS URL the model's provider can fetch, such as the URL of a Storage file with a file token, or a `data:` URL with the image in base64. A request takes up to 20 images, as PNG, JPEG, WebP or GIF, and up to 5 MB each in a data URL. A file is a PDF, or a text file such as CSV, JSON or Markdown, which the model gets as text. Audio is WAV or MP3. Files and audio come in a `data:` URL only, up to 8 MB each, and a request takes up to 20 files and 20 audio clips. A video is MP4, MPEG, MOV or WebM, by HTTPS URL or in a `data:` URL up to 8 MB, and a request takes up to 10. Not every model reads PDFs, audio or video: some refuse them. An `assistant` message can carry the `toolCalls` the model made, and a `tool` message is the result of the one its `toolCallId` names, with its `content` as a string.
     * @param {AITextFormat | null} format - Format of the answer: `text`, or `json` for a JSON object of any shape (some models need the word JSON in the messages). The object is returned in `json`, repaired like an answer to a `schema`. Left out, it is `text`, or `json` with a `schema`: a `schema` with `text` is refused.
     * @param {object | null} schema - JSON Schema of the answer, with `type` set to `object`. Every object lists its `properties`: maps and free-form objects are refused. The model is asked for JSON that follows it, and the answer is returned in `json`, with small mistakes repaired. `json` is null when the answer can't be made to follow it. A property that is not `required` is left out of `json` when the model has no value for it. With `tools`, an answer that asks to call them is not checked: `json` is null then.
     * @param {object[]} tools - Tools the model may ask to call. Each tool has a `name`, a `description` and its `parameters` as a JSON Schema of type `object`.
     * @param {AITextToolChoice} toolChoice - Whether the model calls a tool: `auto` lets it decide, `none` forbids it and `required` makes it call at least one.
     * @param {string} toolName - Name of the one tool the model must call. Needs `toolChoice` set to `required`.
     * @param {number | null} maxOutputTokens - Most tokens the model may write. Defaults to the model's own limit. Appwrite's models may cap it lower.
     * @param {number | null} temperature - Sampling temperature between 0 and 2. Some reasoning models ignore or refuse it.
     * @param {number | null} topP - Nucleus sampling between 0 and 1: the model picks only from the likeliest next tokens that together reach this probability. Some reasoning models ignore or refuse it.
     * @param {number | null} topK - Top-k sampling between 1 and 1000: the model picks the next token only from this many likeliest ones. Not every model supports it: some ignore it and some refuse it.
     * @param {number | null} minP - Minimum probability between 0 and 1: the model picks only from tokens at least this likely, compared to the likeliest one. Not every model supports it: some ignore it and some refuse it.
     * @param {number | null} topA - Top-a sampling between 0 and 1: the model drops tokens that are unlikely next to the likeliest one, more of them the surer it is of that one. Not every model supports it: some ignore it and some refuse it.
     * @param {number | null} frequencyPenalty - Frequency penalty between -2 and 2: above 0, a token gets less likely each time the answer has used it, so the model repeats itself less. Not every model supports it: some ignore it and some refuse it.
     * @param {number | null} presencePenalty - Presence penalty between -2 and 2: above 0, a token gets less likely once the answer has used it, so the model turns to new topics sooner. Not every model supports it: some ignore it and some refuse it.
     * @param {number | null} repetitionPenalty - Repetition penalty above 0 and up to 2: above 1, tokens the conversation already has get less likely, and 1 turns it off. Not every model supports it: some ignore it and some refuse it.
     * @param {number | null} seed - Seed for sampling, a whole number from 0. The same request with the same seed gets the same answer, as far as the model can repeat one. Not every model supports it: some ignore it and some refuse it.
     * @param {string[]} stop - Up to 4 stop sequences, each up to 128 characters. The answer ends before the first one the model would write, and does not include it. Some reasoning models refuse them.
     * @param {AITextVerbosity | null} verbosity - How much the model writes: `low` for a short answer, `high` for a thorough one. Defaults to the model's own default. Not every model supports it: some ignore it and some refuse it.
     * @param {AIReasoningEffort | null} reasoningEffort - How much the model reasons before it answers. Defaults to the model's own default. The level is sent to the model as it is: a model that doesn't reason, or doesn't take that level, refuses the request or ignores it. Reasoning tokens count towards `maxOutputTokens`. Set this or `maxReasoningTokens`, not both.
     * @param {number | null} maxReasoningTokens - Most tokens the model may spend on reasoning before it answers. Reasoning tokens count towards `maxOutputTokens`. Set this or `reasoningEffort`, not both. Not every model supports it: some ignore it and some refuse it.
     * @param {boolean | null} parallelToolCalls - Whether the model may ask to call several tools in one answer. With `false`, it asks for one at most. Needs `tools`. Not every model supports it: some ignore it and some refuse it.
     * @param {boolean | null} logprobs - Whether to return the log probability of each token of the answer, in `logprobs`. Not every model supports it: some ignore it and some refuse it.
     * @param {number | null} topLogprobs - How many of the likeliest tokens to return for each token of the answer, between 0 and 20, each with its log probability. Needs `logprobs` set to `true`.
     * @param {number} maxRepairs - Most extra model calls, up to 2, to fix an answer that is still not valid JSON after the free repair. The model gets what was wrong with its answer. Each call is a full call to the model, and its tokens count. Needs a `schema`, or `format` set to `json`.
     * @param {string | null} safetyIdentifier - Identifier of the end user the generation is for, such as an ID or a hash from your app. Up to 128 characters. Appwrite sends the model's provider only a hash of it, so the provider can detect abuse by one user without seeing the value. Appwrite doesn't store it.
     * @param {boolean} async - Return the generation right away, with `status` set to `processing`, and run it in the background. Its answer is kept with it until your plan's log retention removes it: get it with `getGeneration`, or listen to the `generations.[generationId].update` event. The request can be up to 10 MB: send large images and videos by HTTPS URL instead of in a `data:` URL.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiGenerationText>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createTextGeneration(
        model: string,
        messages: object[],
        format?: AITextFormat | null,
        schema?: object | null,
        tools?: object[],
        toolChoice?: AITextToolChoice,
        toolName?: string,
        maxOutputTokens?: number | null,
        temperature?: number | null,
        topP?: number | null,
        topK?: number | null,
        minP?: number | null,
        topA?: number | null,
        frequencyPenalty?: number | null,
        presencePenalty?: number | null,
        repetitionPenalty?: number | null,
        seed?: number | null,
        stop?: string[],
        verbosity?: AITextVerbosity | null,
        reasoningEffort?: AIReasoningEffort | null,
        maxReasoningTokens?: number | null,
        parallelToolCalls?: boolean | null,
        logprobs?: boolean | null,
        topLogprobs?: number | null,
        maxRepairs?: number,
        safetyIdentifier?: string | null,
        async?: boolean,
    ): Promise<Models.AiGenerationText>;
    createTextGeneration(
        paramsOrFirst:
            | {
                  model: string;
                  messages: object[];
                  format?: AITextFormat | null;
                  schema?: object | null;
                  tools?: object[];
                  toolChoice?: AITextToolChoice;
                  toolName?: string;
                  maxOutputTokens?: number | null;
                  temperature?: number | null;
                  topP?: number | null;
                  topK?: number | null;
                  minP?: number | null;
                  topA?: number | null;
                  frequencyPenalty?: number | null;
                  presencePenalty?: number | null;
                  repetitionPenalty?: number | null;
                  seed?: number | null;
                  stop?: string[];
                  verbosity?: AITextVerbosity | null;
                  reasoningEffort?: AIReasoningEffort | null;
                  maxReasoningTokens?: number | null;
                  parallelToolCalls?: boolean | null;
                  logprobs?: boolean | null;
                  topLogprobs?: number | null;
                  maxRepairs?: number;
                  safetyIdentifier?: string | null;
                  async?: boolean;
              }
            | string,
        ...rest: [
            object[]?,
            (AITextFormat | null)?,
            (object | null)?,
            object[]?,
            AITextToolChoice?,
            string?,
            (number | null)?,
            (number | null)?,
            (number | null)?,
            (number | null)?,
            (number | null)?,
            (number | null)?,
            (number | null)?,
            (number | null)?,
            (number | null)?,
            (number | null)?,
            string[]?,
            (AITextVerbosity | null)?,
            (AIReasoningEffort | null)?,
            (number | null)?,
            (boolean | null)?,
            (boolean | null)?,
            (number | null)?,
            number?,
            (string | null)?,
            boolean?,
        ]
    ): Promise<Models.AiGenerationText> {
        let params: {
            model: string;
            messages: object[];
            format?: AITextFormat | null;
            schema?: object | null;
            tools?: object[];
            toolChoice?: AITextToolChoice;
            toolName?: string;
            maxOutputTokens?: number | null;
            temperature?: number | null;
            topP?: number | null;
            topK?: number | null;
            minP?: number | null;
            topA?: number | null;
            frequencyPenalty?: number | null;
            presencePenalty?: number | null;
            repetitionPenalty?: number | null;
            seed?: number | null;
            stop?: string[];
            verbosity?: AITextVerbosity | null;
            reasoningEffort?: AIReasoningEffort | null;
            maxReasoningTokens?: number | null;
            parallelToolCalls?: boolean | null;
            logprobs?: boolean | null;
            topLogprobs?: number | null;
            maxRepairs?: number;
            safetyIdentifier?: string | null;
            async?: boolean;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                model: string;
                messages: object[];
                format?: AITextFormat | null;
                schema?: object | null;
                tools?: object[];
                toolChoice?: AITextToolChoice;
                toolName?: string;
                maxOutputTokens?: number | null;
                temperature?: number | null;
                topP?: number | null;
                topK?: number | null;
                minP?: number | null;
                topA?: number | null;
                frequencyPenalty?: number | null;
                presencePenalty?: number | null;
                repetitionPenalty?: number | null;
                seed?: number | null;
                stop?: string[];
                verbosity?: AITextVerbosity | null;
                reasoningEffort?: AIReasoningEffort | null;
                maxReasoningTokens?: number | null;
                parallelToolCalls?: boolean | null;
                logprobs?: boolean | null;
                topLogprobs?: number | null;
                maxRepairs?: number;
                safetyIdentifier?: string | null;
                async?: boolean;
            };
        } else {
            params = {
                model: paramsOrFirst as string,
                messages: rest[0] as object[],
                format: rest[1] as AITextFormat | null,
                schema: rest[2] as object | null,
                tools: rest[3] as object[],
                toolChoice: rest[4] as AITextToolChoice,
                toolName: rest[5] as string,
                maxOutputTokens: rest[6] as number | null,
                temperature: rest[7] as number | null,
                topP: rest[8] as number | null,
                topK: rest[9] as number | null,
                minP: rest[10] as number | null,
                topA: rest[11] as number | null,
                frequencyPenalty: rest[12] as number | null,
                presencePenalty: rest[13] as number | null,
                repetitionPenalty: rest[14] as number | null,
                seed: rest[15] as number | null,
                stop: rest[16] as string[],
                verbosity: rest[17] as AITextVerbosity | null,
                reasoningEffort: rest[18] as AIReasoningEffort | null,
                maxReasoningTokens: rest[19] as number | null,
                parallelToolCalls: rest[20] as boolean | null,
                logprobs: rest[21] as boolean | null,
                topLogprobs: rest[22] as number | null,
                maxRepairs: rest[23] as number,
                safetyIdentifier: rest[24] as string | null,
                async: rest[25] as boolean,
            };
        }

        const model = params.model;
        const messages = params.messages;
        const format = params.format;
        const schema = params.schema;
        const tools = params.tools;
        const toolChoice = params.toolChoice;
        const toolName = params.toolName;
        const maxOutputTokens = params.maxOutputTokens;
        const temperature = params.temperature;
        const topP = params.topP;
        const topK = params.topK;
        const minP = params.minP;
        const topA = params.topA;
        const frequencyPenalty = params.frequencyPenalty;
        const presencePenalty = params.presencePenalty;
        const repetitionPenalty = params.repetitionPenalty;
        const seed = params.seed;
        const stop = params.stop;
        const verbosity = params.verbosity;
        const reasoningEffort = params.reasoningEffort;
        const maxReasoningTokens = params.maxReasoningTokens;
        const parallelToolCalls = params.parallelToolCalls;
        const logprobs = params.logprobs;
        const topLogprobs = params.topLogprobs;
        const maxRepairs = params.maxRepairs;
        const safetyIdentifier = params.safetyIdentifier;
        const async = params.async;

        if (typeof model === 'undefined') {
            throw new AppwriteException('Missing required parameter: "model"');
        }
        if (typeof messages === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "messages"',
            );
        }
        const apiPath = '/ai/generations/text';
        const apiPayload: Payload = {};
        if (typeof model !== 'undefined') {
            apiPayload['model'] = model;
        }
        if (typeof messages !== 'undefined') {
            apiPayload['messages'] = messages;
        }
        if (typeof format !== 'undefined') {
            apiPayload['format'] = format;
        }
        if (typeof schema !== 'undefined') {
            apiPayload['schema'] = schema;
        }
        if (typeof tools !== 'undefined') {
            apiPayload['tools'] = tools;
        }
        if (typeof toolChoice !== 'undefined') {
            apiPayload['toolChoice'] = toolChoice;
        }
        if (typeof toolName !== 'undefined') {
            apiPayload['toolName'] = toolName;
        }
        if (typeof maxOutputTokens !== 'undefined') {
            apiPayload['maxOutputTokens'] = maxOutputTokens;
        }
        if (typeof temperature !== 'undefined') {
            apiPayload['temperature'] = temperature;
        }
        if (typeof topP !== 'undefined') {
            apiPayload['topP'] = topP;
        }
        if (typeof topK !== 'undefined') {
            apiPayload['topK'] = topK;
        }
        if (typeof minP !== 'undefined') {
            apiPayload['minP'] = minP;
        }
        if (typeof topA !== 'undefined') {
            apiPayload['topA'] = topA;
        }
        if (typeof frequencyPenalty !== 'undefined') {
            apiPayload['frequencyPenalty'] = frequencyPenalty;
        }
        if (typeof presencePenalty !== 'undefined') {
            apiPayload['presencePenalty'] = presencePenalty;
        }
        if (typeof repetitionPenalty !== 'undefined') {
            apiPayload['repetitionPenalty'] = repetitionPenalty;
        }
        if (typeof seed !== 'undefined') {
            apiPayload['seed'] = seed;
        }
        if (typeof stop !== 'undefined') {
            apiPayload['stop'] = stop;
        }
        if (typeof verbosity !== 'undefined') {
            apiPayload['verbosity'] = verbosity;
        }
        if (typeof reasoningEffort !== 'undefined') {
            apiPayload['reasoningEffort'] = reasoningEffort;
        }
        if (typeof maxReasoningTokens !== 'undefined') {
            apiPayload['maxReasoningTokens'] = maxReasoningTokens;
        }
        if (typeof parallelToolCalls !== 'undefined') {
            apiPayload['parallelToolCalls'] = parallelToolCalls;
        }
        if (typeof logprobs !== 'undefined') {
            apiPayload['logprobs'] = logprobs;
        }
        if (typeof topLogprobs !== 'undefined') {
            apiPayload['topLogprobs'] = topLogprobs;
        }
        if (typeof maxRepairs !== 'undefined') {
            apiPayload['maxRepairs'] = maxRepairs;
        }
        if (typeof safetyIdentifier !== 'undefined') {
            apiPayload['safetyIdentifier'] = safetyIdentifier;
        }
        if (typeof async !== 'undefined') {
            apiPayload['async'] = async;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'aiGenerationText',
            models: {
                aiGenerationText: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        type: 'text',
                        model: '',
                        status: 'completed',
                        error: '',
                        async: false,
                        duration: 0,
                        apiKeyId: '',
                        guardrailIds: [],
                        content: '',
                        reasoning: '',
                        toolCalls: [],
                        logprobs: [],
                        repairs: 0,
                        streamed: false,
                    },
                    properties: {
                        toolCalls: {
                            items: 'aiToolCall',
                        },
                        logprobs: {
                            items: 'aiLogprob',
                        },
                    },
                },
                aiToolCall: {
                    defaults: {
                        id: '',
                        name: '',
                        arguments: {},
                    },
                },
                aiLogprob: {
                    defaults: {
                        token: '',
                        logprob: 0,
                        topLogprobs: [],
                    },
                    properties: {
                        topLogprobs: {
                            items: 'aiTopLogprob',
                        },
                    },
                },
                aiTopLogprob: {
                    defaults: {
                        token: '',
                        logprob: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Send messages to a model and get its answer as the model writes it, as server-sent events (`text/event-stream`). It takes the params of `createTextGeneration`, but `async` and `maxRepairs`.
     *
     * A `delta` event carries each piece of the answer's text, as `{"content": "..."}`, and a `reasoning` event each piece of reasoning, when the model shows it. The last event is `generation`, with the whole generation as `createTextGeneration` returns it: its `json`, repaired for free, the `toolCalls` the model asked for, and its token counts. When the model fails after the stream started, the last event is `error`, with its `message`, `code` and `type`. While the model is quiet, a `: ping` comment line keeps the connection open every 15 seconds: skip lines that start with `:`.
     *
     * A request refused before the model writes anything, by Appwrite or by the model's provider, is answered with an error and its status code, as `createTextGeneration` answers it. When the connection closes while the model writes, nothing more is sent, but the model still finishes its answer: the generation is logged with the status `canceled`, the error `ai_generation_canceled` and the tokens of the whole answer, which are counted as any generation's. Once the model has finished, the generation is `completed`, even when the connection closes before the `generation` event arrives.
     *
     * @param {string} params.model - Provider ID and model as `<providerId>/<model>`, such as `anthropic/claude-sonnet-5-5` or `openai/gpt-6.1-terra`. Everything after the first `/` goes to the provider as it is, so through an OpenRouter provider the model is one of OpenRouter's IDs: `openrouter/anthropic/claude-sonnet-5.5`. Without a key of your own, use one of the models Appwrite offers under `appwrite/`, such as `appwrite/gpt-5.2`.
     * @param {object[]} params.messages - Conversation so far, oldest first. Each message has a `role` (`system`, `user`, `assistant` or `tool`) and its `content`: a string, or a list of parts. A part is text, as `{"type": "text", "text": "Hello!"}`, or, in user messages, an image, as `{"type": "image", "url": "https://..."}`, a file, as `{"type": "file", "url": "data:application/pdf;base64,..."}` with an optional `name`, audio, as `{"type": "audio", "url": "data:audio/wav;base64,..."}`, or a video, as `{"type": "video", "url": "https://..."}`. An image `url` is an HTTPS URL the model's provider can fetch, such as the URL of a Storage file with a file token, or a `data:` URL with the image in base64. A request takes up to 20 images, as PNG, JPEG, WebP or GIF, and up to 5 MB each in a data URL. A file is a PDF, or a text file such as CSV, JSON or Markdown, which the model gets as text. Audio is WAV or MP3. Files and audio come in a `data:` URL only, up to 8 MB each, and a request takes up to 20 files and 20 audio clips. A video is MP4, MPEG, MOV or WebM, by HTTPS URL or in a `data:` URL up to 8 MB, and a request takes up to 10. Not every model reads PDFs, audio or video: some refuse them. An `assistant` message can carry the `toolCalls` the model made, and a `tool` message is the result of the one its `toolCallId` names, with its `content` as a string.
     * @param {AITextFormat | null} params.format - Format of the answer: `text`, or `json` for a JSON object of any shape (some models need the word JSON in the messages). The object is returned in `json`, repaired like an answer to a `schema`. Left out, it is `text`, or `json` with a `schema`: a `schema` with `text` is refused.
     * @param {object | null} params.schema - JSON Schema of the answer, with `type` set to `object`. Every object lists its `properties`: maps and free-form objects are refused. The model is asked for JSON that follows it, and the answer is returned in `json`, with small mistakes repaired. `json` is null when the answer can't be made to follow it. A property that is not `required` is left out of `json` when the model has no value for it. With `tools`, an answer that asks to call them is not checked: `json` is null then.
     * @param {object[]} params.tools - Tools the model may ask to call. Each tool has a `name`, a `description` and its `parameters` as a JSON Schema of type `object`.
     * @param {AITextToolChoice} params.toolChoice - Whether the model calls a tool: `auto` lets it decide, `none` forbids it and `required` makes it call at least one.
     * @param {string} params.toolName - Name of the one tool the model must call. Needs `toolChoice` set to `required`.
     * @param {number | null} params.maxOutputTokens - Most tokens the model may write. Defaults to the model's own limit. Appwrite's models may cap it lower.
     * @param {number | null} params.temperature - Sampling temperature between 0 and 2. Some reasoning models ignore or refuse it.
     * @param {number | null} params.topP - Nucleus sampling between 0 and 1: the model picks only from the likeliest next tokens that together reach this probability. Some reasoning models ignore or refuse it.
     * @param {number | null} params.topK - Top-k sampling between 1 and 1000: the model picks the next token only from this many likeliest ones. Not every model supports it: some ignore it and some refuse it.
     * @param {number | null} params.minP - Minimum probability between 0 and 1: the model picks only from tokens at least this likely, compared to the likeliest one. Not every model supports it: some ignore it and some refuse it.
     * @param {number | null} params.topA - Top-a sampling between 0 and 1: the model drops tokens that are unlikely next to the likeliest one, more of them the surer it is of that one. Not every model supports it: some ignore it and some refuse it.
     * @param {number | null} params.frequencyPenalty - Frequency penalty between -2 and 2: above 0, a token gets less likely each time the answer has used it, so the model repeats itself less. Not every model supports it: some ignore it and some refuse it.
     * @param {number | null} params.presencePenalty - Presence penalty between -2 and 2: above 0, a token gets less likely once the answer has used it, so the model turns to new topics sooner. Not every model supports it: some ignore it and some refuse it.
     * @param {number | null} params.repetitionPenalty - Repetition penalty above 0 and up to 2: above 1, tokens the conversation already has get less likely, and 1 turns it off. Not every model supports it: some ignore it and some refuse it.
     * @param {number | null} params.seed - Seed for sampling, a whole number from 0. The same request with the same seed gets the same answer, as far as the model can repeat one. Not every model supports it: some ignore it and some refuse it.
     * @param {string[]} params.stop - Up to 4 stop sequences, each up to 128 characters. The answer ends before the first one the model would write, and does not include it. Some reasoning models refuse them.
     * @param {AITextVerbosity | null} params.verbosity - How much the model writes: `low` for a short answer, `high` for a thorough one. Defaults to the model's own default. Not every model supports it: some ignore it and some refuse it.
     * @param {AIReasoningEffort | null} params.reasoningEffort - How much the model reasons before it answers. Defaults to the model's own default. The level is sent to the model as it is: a model that doesn't reason, or doesn't take that level, refuses the request or ignores it. Reasoning tokens count towards `maxOutputTokens`. Set this or `maxReasoningTokens`, not both.
     * @param {number | null} params.maxReasoningTokens - Most tokens the model may spend on reasoning before it answers. Reasoning tokens count towards `maxOutputTokens`. Set this or `reasoningEffort`, not both. Not every model supports it: some ignore it and some refuse it.
     * @param {boolean | null} params.parallelToolCalls - Whether the model may ask to call several tools in one answer. With `false`, it asks for one at most. Needs `tools`. Not every model supports it: some ignore it and some refuse it.
     * @param {boolean | null} params.logprobs - Whether to return the log probability of each token of the answer, in `logprobs`. Not every model supports it: some ignore it and some refuse it.
     * @param {number | null} params.topLogprobs - How many of the likeliest tokens to return for each token of the answer, between 0 and 20, each with its log probability. Needs `logprobs` set to `true`.
     * @param {string | null} params.safetyIdentifier - Identifier of the end user the generation is for, such as an ID or a hash from your app. Up to 128 characters. Appwrite sends the model's provider only a hash of it, so the provider can detect abuse by one user without seeing the value. Appwrite doesn't store it.
     * @throws {AppwriteException}
     * @returns {AsyncGenerator<StreamEvent, void, undefined>}
     */
    createTextGenerationStream(params: {
        model: string;
        messages: object[];
        format?: AITextFormat | null;
        schema?: object | null;
        tools?: object[];
        toolChoice?: AITextToolChoice;
        toolName?: string;
        maxOutputTokens?: number | null;
        temperature?: number | null;
        topP?: number | null;
        topK?: number | null;
        minP?: number | null;
        topA?: number | null;
        frequencyPenalty?: number | null;
        presencePenalty?: number | null;
        repetitionPenalty?: number | null;
        seed?: number | null;
        stop?: string[];
        verbosity?: AITextVerbosity | null;
        reasoningEffort?: AIReasoningEffort | null;
        maxReasoningTokens?: number | null;
        parallelToolCalls?: boolean | null;
        logprobs?: boolean | null;
        topLogprobs?: number | null;
        safetyIdentifier?: string | null;
    }): AsyncGenerator<StreamEvent, void, undefined>;
    /**
     * Send messages to a model and get its answer as the model writes it, as server-sent events (`text/event-stream`). It takes the params of `createTextGeneration`, but `async` and `maxRepairs`.
     *
     * A `delta` event carries each piece of the answer's text, as `{"content": "..."}`, and a `reasoning` event each piece of reasoning, when the model shows it. The last event is `generation`, with the whole generation as `createTextGeneration` returns it: its `json`, repaired for free, the `toolCalls` the model asked for, and its token counts. When the model fails after the stream started, the last event is `error`, with its `message`, `code` and `type`. While the model is quiet, a `: ping` comment line keeps the connection open every 15 seconds: skip lines that start with `:`.
     *
     * A request refused before the model writes anything, by Appwrite or by the model's provider, is answered with an error and its status code, as `createTextGeneration` answers it. When the connection closes while the model writes, nothing more is sent, but the model still finishes its answer: the generation is logged with the status `canceled`, the error `ai_generation_canceled` and the tokens of the whole answer, which are counted as any generation's. Once the model has finished, the generation is `completed`, even when the connection closes before the `generation` event arrives.
     *
     * @param {string} model - Provider ID and model as `<providerId>/<model>`, such as `anthropic/claude-sonnet-5-5` or `openai/gpt-6.1-terra`. Everything after the first `/` goes to the provider as it is, so through an OpenRouter provider the model is one of OpenRouter's IDs: `openrouter/anthropic/claude-sonnet-5.5`. Without a key of your own, use one of the models Appwrite offers under `appwrite/`, such as `appwrite/gpt-5.2`.
     * @param {object[]} messages - Conversation so far, oldest first. Each message has a `role` (`system`, `user`, `assistant` or `tool`) and its `content`: a string, or a list of parts. A part is text, as `{"type": "text", "text": "Hello!"}`, or, in user messages, an image, as `{"type": "image", "url": "https://..."}`, a file, as `{"type": "file", "url": "data:application/pdf;base64,..."}` with an optional `name`, audio, as `{"type": "audio", "url": "data:audio/wav;base64,..."}`, or a video, as `{"type": "video", "url": "https://..."}`. An image `url` is an HTTPS URL the model's provider can fetch, such as the URL of a Storage file with a file token, or a `data:` URL with the image in base64. A request takes up to 20 images, as PNG, JPEG, WebP or GIF, and up to 5 MB each in a data URL. A file is a PDF, or a text file such as CSV, JSON or Markdown, which the model gets as text. Audio is WAV or MP3. Files and audio come in a `data:` URL only, up to 8 MB each, and a request takes up to 20 files and 20 audio clips. A video is MP4, MPEG, MOV or WebM, by HTTPS URL or in a `data:` URL up to 8 MB, and a request takes up to 10. Not every model reads PDFs, audio or video: some refuse them. An `assistant` message can carry the `toolCalls` the model made, and a `tool` message is the result of the one its `toolCallId` names, with its `content` as a string.
     * @param {AITextFormat | null} format - Format of the answer: `text`, or `json` for a JSON object of any shape (some models need the word JSON in the messages). The object is returned in `json`, repaired like an answer to a `schema`. Left out, it is `text`, or `json` with a `schema`: a `schema` with `text` is refused.
     * @param {object | null} schema - JSON Schema of the answer, with `type` set to `object`. Every object lists its `properties`: maps and free-form objects are refused. The model is asked for JSON that follows it, and the answer is returned in `json`, with small mistakes repaired. `json` is null when the answer can't be made to follow it. A property that is not `required` is left out of `json` when the model has no value for it. With `tools`, an answer that asks to call them is not checked: `json` is null then.
     * @param {object[]} tools - Tools the model may ask to call. Each tool has a `name`, a `description` and its `parameters` as a JSON Schema of type `object`.
     * @param {AITextToolChoice} toolChoice - Whether the model calls a tool: `auto` lets it decide, `none` forbids it and `required` makes it call at least one.
     * @param {string} toolName - Name of the one tool the model must call. Needs `toolChoice` set to `required`.
     * @param {number | null} maxOutputTokens - Most tokens the model may write. Defaults to the model's own limit. Appwrite's models may cap it lower.
     * @param {number | null} temperature - Sampling temperature between 0 and 2. Some reasoning models ignore or refuse it.
     * @param {number | null} topP - Nucleus sampling between 0 and 1: the model picks only from the likeliest next tokens that together reach this probability. Some reasoning models ignore or refuse it.
     * @param {number | null} topK - Top-k sampling between 1 and 1000: the model picks the next token only from this many likeliest ones. Not every model supports it: some ignore it and some refuse it.
     * @param {number | null} minP - Minimum probability between 0 and 1: the model picks only from tokens at least this likely, compared to the likeliest one. Not every model supports it: some ignore it and some refuse it.
     * @param {number | null} topA - Top-a sampling between 0 and 1: the model drops tokens that are unlikely next to the likeliest one, more of them the surer it is of that one. Not every model supports it: some ignore it and some refuse it.
     * @param {number | null} frequencyPenalty - Frequency penalty between -2 and 2: above 0, a token gets less likely each time the answer has used it, so the model repeats itself less. Not every model supports it: some ignore it and some refuse it.
     * @param {number | null} presencePenalty - Presence penalty between -2 and 2: above 0, a token gets less likely once the answer has used it, so the model turns to new topics sooner. Not every model supports it: some ignore it and some refuse it.
     * @param {number | null} repetitionPenalty - Repetition penalty above 0 and up to 2: above 1, tokens the conversation already has get less likely, and 1 turns it off. Not every model supports it: some ignore it and some refuse it.
     * @param {number | null} seed - Seed for sampling, a whole number from 0. The same request with the same seed gets the same answer, as far as the model can repeat one. Not every model supports it: some ignore it and some refuse it.
     * @param {string[]} stop - Up to 4 stop sequences, each up to 128 characters. The answer ends before the first one the model would write, and does not include it. Some reasoning models refuse them.
     * @param {AITextVerbosity | null} verbosity - How much the model writes: `low` for a short answer, `high` for a thorough one. Defaults to the model's own default. Not every model supports it: some ignore it and some refuse it.
     * @param {AIReasoningEffort | null} reasoningEffort - How much the model reasons before it answers. Defaults to the model's own default. The level is sent to the model as it is: a model that doesn't reason, or doesn't take that level, refuses the request or ignores it. Reasoning tokens count towards `maxOutputTokens`. Set this or `maxReasoningTokens`, not both.
     * @param {number | null} maxReasoningTokens - Most tokens the model may spend on reasoning before it answers. Reasoning tokens count towards `maxOutputTokens`. Set this or `reasoningEffort`, not both. Not every model supports it: some ignore it and some refuse it.
     * @param {boolean | null} parallelToolCalls - Whether the model may ask to call several tools in one answer. With `false`, it asks for one at most. Needs `tools`. Not every model supports it: some ignore it and some refuse it.
     * @param {boolean | null} logprobs - Whether to return the log probability of each token of the answer, in `logprobs`. Not every model supports it: some ignore it and some refuse it.
     * @param {number | null} topLogprobs - How many of the likeliest tokens to return for each token of the answer, between 0 and 20, each with its log probability. Needs `logprobs` set to `true`.
     * @param {string | null} safetyIdentifier - Identifier of the end user the generation is for, such as an ID or a hash from your app. Up to 128 characters. Appwrite sends the model's provider only a hash of it, so the provider can detect abuse by one user without seeing the value. Appwrite doesn't store it.
     * @throws {AppwriteException}
     * @returns {AsyncGenerator<StreamEvent, void, undefined>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createTextGenerationStream(
        model: string,
        messages: object[],
        format?: AITextFormat | null,
        schema?: object | null,
        tools?: object[],
        toolChoice?: AITextToolChoice,
        toolName?: string,
        maxOutputTokens?: number | null,
        temperature?: number | null,
        topP?: number | null,
        topK?: number | null,
        minP?: number | null,
        topA?: number | null,
        frequencyPenalty?: number | null,
        presencePenalty?: number | null,
        repetitionPenalty?: number | null,
        seed?: number | null,
        stop?: string[],
        verbosity?: AITextVerbosity | null,
        reasoningEffort?: AIReasoningEffort | null,
        maxReasoningTokens?: number | null,
        parallelToolCalls?: boolean | null,
        logprobs?: boolean | null,
        topLogprobs?: number | null,
        safetyIdentifier?: string | null,
    ): AsyncGenerator<StreamEvent, void, undefined>;
    createTextGenerationStream(
        paramsOrFirst:
            | {
                  model: string;
                  messages: object[];
                  format?: AITextFormat | null;
                  schema?: object | null;
                  tools?: object[];
                  toolChoice?: AITextToolChoice;
                  toolName?: string;
                  maxOutputTokens?: number | null;
                  temperature?: number | null;
                  topP?: number | null;
                  topK?: number | null;
                  minP?: number | null;
                  topA?: number | null;
                  frequencyPenalty?: number | null;
                  presencePenalty?: number | null;
                  repetitionPenalty?: number | null;
                  seed?: number | null;
                  stop?: string[];
                  verbosity?: AITextVerbosity | null;
                  reasoningEffort?: AIReasoningEffort | null;
                  maxReasoningTokens?: number | null;
                  parallelToolCalls?: boolean | null;
                  logprobs?: boolean | null;
                  topLogprobs?: number | null;
                  safetyIdentifier?: string | null;
              }
            | string,
        ...rest: [
            object[]?,
            (AITextFormat | null)?,
            (object | null)?,
            object[]?,
            AITextToolChoice?,
            string?,
            (number | null)?,
            (number | null)?,
            (number | null)?,
            (number | null)?,
            (number | null)?,
            (number | null)?,
            (number | null)?,
            (number | null)?,
            (number | null)?,
            (number | null)?,
            string[]?,
            (AITextVerbosity | null)?,
            (AIReasoningEffort | null)?,
            (number | null)?,
            (boolean | null)?,
            (boolean | null)?,
            (number | null)?,
            (string | null)?,
        ]
    ): AsyncGenerator<StreamEvent, void, undefined> {
        let params: {
            model: string;
            messages: object[];
            format?: AITextFormat | null;
            schema?: object | null;
            tools?: object[];
            toolChoice?: AITextToolChoice;
            toolName?: string;
            maxOutputTokens?: number | null;
            temperature?: number | null;
            topP?: number | null;
            topK?: number | null;
            minP?: number | null;
            topA?: number | null;
            frequencyPenalty?: number | null;
            presencePenalty?: number | null;
            repetitionPenalty?: number | null;
            seed?: number | null;
            stop?: string[];
            verbosity?: AITextVerbosity | null;
            reasoningEffort?: AIReasoningEffort | null;
            maxReasoningTokens?: number | null;
            parallelToolCalls?: boolean | null;
            logprobs?: boolean | null;
            topLogprobs?: number | null;
            safetyIdentifier?: string | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                model: string;
                messages: object[];
                format?: AITextFormat | null;
                schema?: object | null;
                tools?: object[];
                toolChoice?: AITextToolChoice;
                toolName?: string;
                maxOutputTokens?: number | null;
                temperature?: number | null;
                topP?: number | null;
                topK?: number | null;
                minP?: number | null;
                topA?: number | null;
                frequencyPenalty?: number | null;
                presencePenalty?: number | null;
                repetitionPenalty?: number | null;
                seed?: number | null;
                stop?: string[];
                verbosity?: AITextVerbosity | null;
                reasoningEffort?: AIReasoningEffort | null;
                maxReasoningTokens?: number | null;
                parallelToolCalls?: boolean | null;
                logprobs?: boolean | null;
                topLogprobs?: number | null;
                safetyIdentifier?: string | null;
            };
        } else {
            params = {
                model: paramsOrFirst as string,
                messages: rest[0] as object[],
                format: rest[1] as AITextFormat | null,
                schema: rest[2] as object | null,
                tools: rest[3] as object[],
                toolChoice: rest[4] as AITextToolChoice,
                toolName: rest[5] as string,
                maxOutputTokens: rest[6] as number | null,
                temperature: rest[7] as number | null,
                topP: rest[8] as number | null,
                topK: rest[9] as number | null,
                minP: rest[10] as number | null,
                topA: rest[11] as number | null,
                frequencyPenalty: rest[12] as number | null,
                presencePenalty: rest[13] as number | null,
                repetitionPenalty: rest[14] as number | null,
                seed: rest[15] as number | null,
                stop: rest[16] as string[],
                verbosity: rest[17] as AITextVerbosity | null,
                reasoningEffort: rest[18] as AIReasoningEffort | null,
                maxReasoningTokens: rest[19] as number | null,
                parallelToolCalls: rest[20] as boolean | null,
                logprobs: rest[21] as boolean | null,
                topLogprobs: rest[22] as number | null,
                safetyIdentifier: rest[23] as string | null,
            };
        }

        const model = params.model;
        const messages = params.messages;
        const format = params.format;
        const schema = params.schema;
        const tools = params.tools;
        const toolChoice = params.toolChoice;
        const toolName = params.toolName;
        const maxOutputTokens = params.maxOutputTokens;
        const temperature = params.temperature;
        const topP = params.topP;
        const topK = params.topK;
        const minP = params.minP;
        const topA = params.topA;
        const frequencyPenalty = params.frequencyPenalty;
        const presencePenalty = params.presencePenalty;
        const repetitionPenalty = params.repetitionPenalty;
        const seed = params.seed;
        const stop = params.stop;
        const verbosity = params.verbosity;
        const reasoningEffort = params.reasoningEffort;
        const maxReasoningTokens = params.maxReasoningTokens;
        const parallelToolCalls = params.parallelToolCalls;
        const logprobs = params.logprobs;
        const topLogprobs = params.topLogprobs;
        const safetyIdentifier = params.safetyIdentifier;

        if (typeof model === 'undefined') {
            throw new AppwriteException('Missing required parameter: "model"');
        }
        if (typeof messages === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "messages"',
            );
        }
        const apiPath = '/ai/generations/text/stream';
        const apiPayload: Payload = {};
        if (typeof model !== 'undefined') {
            apiPayload['model'] = model;
        }
        if (typeof messages !== 'undefined') {
            apiPayload['messages'] = messages;
        }
        if (typeof format !== 'undefined') {
            apiPayload['format'] = format;
        }
        if (typeof schema !== 'undefined') {
            apiPayload['schema'] = schema;
        }
        if (typeof tools !== 'undefined') {
            apiPayload['tools'] = tools;
        }
        if (typeof toolChoice !== 'undefined') {
            apiPayload['toolChoice'] = toolChoice;
        }
        if (typeof toolName !== 'undefined') {
            apiPayload['toolName'] = toolName;
        }
        if (typeof maxOutputTokens !== 'undefined') {
            apiPayload['maxOutputTokens'] = maxOutputTokens;
        }
        if (typeof temperature !== 'undefined') {
            apiPayload['temperature'] = temperature;
        }
        if (typeof topP !== 'undefined') {
            apiPayload['topP'] = topP;
        }
        if (typeof topK !== 'undefined') {
            apiPayload['topK'] = topK;
        }
        if (typeof minP !== 'undefined') {
            apiPayload['minP'] = minP;
        }
        if (typeof topA !== 'undefined') {
            apiPayload['topA'] = topA;
        }
        if (typeof frequencyPenalty !== 'undefined') {
            apiPayload['frequencyPenalty'] = frequencyPenalty;
        }
        if (typeof presencePenalty !== 'undefined') {
            apiPayload['presencePenalty'] = presencePenalty;
        }
        if (typeof repetitionPenalty !== 'undefined') {
            apiPayload['repetitionPenalty'] = repetitionPenalty;
        }
        if (typeof seed !== 'undefined') {
            apiPayload['seed'] = seed;
        }
        if (typeof stop !== 'undefined') {
            apiPayload['stop'] = stop;
        }
        if (typeof verbosity !== 'undefined') {
            apiPayload['verbosity'] = verbosity;
        }
        if (typeof reasoningEffort !== 'undefined') {
            apiPayload['reasoningEffort'] = reasoningEffort;
        }
        if (typeof maxReasoningTokens !== 'undefined') {
            apiPayload['maxReasoningTokens'] = maxReasoningTokens;
        }
        if (typeof parallelToolCalls !== 'undefined') {
            apiPayload['parallelToolCalls'] = parallelToolCalls;
        }
        if (typeof logprobs !== 'undefined') {
            apiPayload['logprobs'] = logprobs;
        }
        if (typeof topLogprobs !== 'undefined') {
            apiPayload['topLogprobs'] = topLogprobs;
        }
        if (typeof safetyIdentifier !== 'undefined') {
            apiPayload['safetyIdentifier'] = safetyIdentifier;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'text/event-stream',
        };

        return this.client.stream('post', uri, apiHeaders, apiPayload);
    }

    /**
     * Generate a video from a prompt and save it to a Storage bucket. The model is one of the video models Appwrite offers, named `appwrite/<name>`, or a model of one of the project's OpenRouter or custom providers, with its own key. Saving the file needs the `files.write` scope too.
     *
     * A video takes minutes, so the request always returns right away, with status code 202 and `status` set to `processing`, while the video is made in the background. Get it with `getGeneration` once its `status` is `completed`, or listen to the `generations.[generationId].update` event. The completed generation has the ID of the file it was saved as, and the video's length in `outputDuration`.
     *
     * The generation keeps what happened, never the prompt, as long as your plan keeps logs. The file stays in the bucket.
     *
     * @param {string} params.model - Provider ID and video model as `<providerId>/<model>`, such as `appwrite/sora-2`, one of the models Appwrite offers, or `openrouter/google/veo-3.1` through the project's own provider.
     * @param {string} params.prompt - Description of the video to make. It is sent to the model and never stored.
     * @param {string} params.bucketId - ID of the Storage bucket to save the file to. The bucket's rules apply, such as its allowed file extensions and maximum file size.
     * @param {number | null} params.seconds - Length of the video in seconds, on models that take it. Models take only some lengths, such as 4, 8 or 12. Defaults to the model's own default.
     * @param {AIVideoResolution | null} params.resolution - Resolution of the video: `480p`, `720p` or `1080p`, on models that take it. Defaults to the model's own default, or to `720p` when only `aspectRatio` is set.
     * @param {AIVideoAspectRatio | null} params.aspectRatio - Aspect ratio of the video: `16:9` or `9:16`, on models that take it. Defaults to `16:9` when `resolution` is set.
     * @param {string} params.fileId - ID of the file to save it as. Choose a custom ID or generate a random ID with `ID.unique()`.
     * @param {string[] | null} params.permissions - Permissions of the file. Only the project's API keys and the Console can read it by default. [Learn more about permissions](https://appwrite.io/docs/permissions).
     * @param {string | null} params.safetyIdentifier - Identifier of the end user the generation is for, such as an ID or a hash from your app. Up to 128 characters. Appwrite sends the model's provider only a hash of it, so the provider can detect abuse by one user without seeing the value. Appwrite doesn't store it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiGenerationVideo>}
     */
    createVideoGeneration(params: {
        model: string;
        prompt: string;
        bucketId: string;
        seconds?: number | null;
        resolution?: AIVideoResolution | null;
        aspectRatio?: AIVideoAspectRatio | null;
        fileId?: string;
        permissions?: string[] | null;
        safetyIdentifier?: string | null;
    }): Promise<Models.AiGenerationVideo>;
    /**
     * Generate a video from a prompt and save it to a Storage bucket. The model is one of the video models Appwrite offers, named `appwrite/<name>`, or a model of one of the project's OpenRouter or custom providers, with its own key. Saving the file needs the `files.write` scope too.
     *
     * A video takes minutes, so the request always returns right away, with status code 202 and `status` set to `processing`, while the video is made in the background. Get it with `getGeneration` once its `status` is `completed`, or listen to the `generations.[generationId].update` event. The completed generation has the ID of the file it was saved as, and the video's length in `outputDuration`.
     *
     * The generation keeps what happened, never the prompt, as long as your plan keeps logs. The file stays in the bucket.
     *
     * @param {string} model - Provider ID and video model as `<providerId>/<model>`, such as `appwrite/sora-2`, one of the models Appwrite offers, or `openrouter/google/veo-3.1` through the project's own provider.
     * @param {string} prompt - Description of the video to make. It is sent to the model and never stored.
     * @param {string} bucketId - ID of the Storage bucket to save the file to. The bucket's rules apply, such as its allowed file extensions and maximum file size.
     * @param {number | null} seconds - Length of the video in seconds, on models that take it. Models take only some lengths, such as 4, 8 or 12. Defaults to the model's own default.
     * @param {AIVideoResolution | null} resolution - Resolution of the video: `480p`, `720p` or `1080p`, on models that take it. Defaults to the model's own default, or to `720p` when only `aspectRatio` is set.
     * @param {AIVideoAspectRatio | null} aspectRatio - Aspect ratio of the video: `16:9` or `9:16`, on models that take it. Defaults to `16:9` when `resolution` is set.
     * @param {string} fileId - ID of the file to save it as. Choose a custom ID or generate a random ID with `ID.unique()`.
     * @param {string[] | null} permissions - Permissions of the file. Only the project's API keys and the Console can read it by default. [Learn more about permissions](https://appwrite.io/docs/permissions).
     * @param {string | null} safetyIdentifier - Identifier of the end user the generation is for, such as an ID or a hash from your app. Up to 128 characters. Appwrite sends the model's provider only a hash of it, so the provider can detect abuse by one user without seeing the value. Appwrite doesn't store it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiGenerationVideo>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createVideoGeneration(
        model: string,
        prompt: string,
        bucketId: string,
        seconds?: number | null,
        resolution?: AIVideoResolution | null,
        aspectRatio?: AIVideoAspectRatio | null,
        fileId?: string,
        permissions?: string[] | null,
        safetyIdentifier?: string | null,
    ): Promise<Models.AiGenerationVideo>;
    createVideoGeneration(
        paramsOrFirst:
            | {
                  model: string;
                  prompt: string;
                  bucketId: string;
                  seconds?: number | null;
                  resolution?: AIVideoResolution | null;
                  aspectRatio?: AIVideoAspectRatio | null;
                  fileId?: string;
                  permissions?: string[] | null;
                  safetyIdentifier?: string | null;
              }
            | string,
        ...rest: [
            string?,
            string?,
            (number | null)?,
            (AIVideoResolution | null)?,
            (AIVideoAspectRatio | null)?,
            string?,
            (string[] | null)?,
            (string | null)?,
        ]
    ): Promise<Models.AiGenerationVideo> {
        let params: {
            model: string;
            prompt: string;
            bucketId: string;
            seconds?: number | null;
            resolution?: AIVideoResolution | null;
            aspectRatio?: AIVideoAspectRatio | null;
            fileId?: string;
            permissions?: string[] | null;
            safetyIdentifier?: string | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                model: string;
                prompt: string;
                bucketId: string;
                seconds?: number | null;
                resolution?: AIVideoResolution | null;
                aspectRatio?: AIVideoAspectRatio | null;
                fileId?: string;
                permissions?: string[] | null;
                safetyIdentifier?: string | null;
            };
        } else {
            params = {
                model: paramsOrFirst as string,
                prompt: rest[0] as string,
                bucketId: rest[1] as string,
                seconds: rest[2] as number | null,
                resolution: rest[3] as AIVideoResolution | null,
                aspectRatio: rest[4] as AIVideoAspectRatio | null,
                fileId: rest[5] as string,
                permissions: rest[6] as string[] | null,
                safetyIdentifier: rest[7] as string | null,
            };
        }

        const model = params.model;
        const prompt = params.prompt;
        const bucketId = params.bucketId;
        const seconds = params.seconds;
        const resolution = params.resolution;
        const aspectRatio = params.aspectRatio;
        const fileId = params.fileId;
        const permissions = params.permissions;
        const safetyIdentifier = params.safetyIdentifier;

        if (typeof model === 'undefined') {
            throw new AppwriteException('Missing required parameter: "model"');
        }
        if (typeof prompt === 'undefined') {
            throw new AppwriteException('Missing required parameter: "prompt"');
        }
        if (typeof bucketId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "bucketId"',
            );
        }
        const apiPath = '/ai/generations/video';
        const apiPayload: Payload = {};
        if (typeof model !== 'undefined') {
            apiPayload['model'] = model;
        }
        if (typeof prompt !== 'undefined') {
            apiPayload['prompt'] = prompt;
        }
        if (typeof seconds !== 'undefined') {
            apiPayload['seconds'] = seconds;
        }
        if (typeof resolution !== 'undefined') {
            apiPayload['resolution'] = resolution;
        }
        if (typeof aspectRatio !== 'undefined') {
            apiPayload['aspectRatio'] = aspectRatio;
        }
        if (typeof bucketId !== 'undefined') {
            apiPayload['bucketId'] = bucketId;
        }
        if (typeof fileId !== 'undefined') {
            apiPayload['fileId'] = fileId;
        }
        if (typeof permissions !== 'undefined') {
            apiPayload['permissions'] = permissions;
        }
        if (typeof safetyIdentifier !== 'undefined') {
            apiPayload['safetyIdentifier'] = safetyIdentifier;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'aiGenerationVideo',
            models: {
                aiGenerationVideo: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        type: 'video',
                        model: '',
                        status: 'completed',
                        error: '',
                        async: false,
                        duration: 0,
                        apiKeyId: '',
                        guardrailIds: [],
                        bucketId: '',
                        fileId: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get a generation of any type by its ID: what the model made and how it went, never the prompt or the messages. Its `type` tells which fields it has: the answer of a text generation, or the file an image, speech or video generation was saved as. An `async` generation reads `processing` until it is done, and only an `async` text generation keeps its answer. Generations are kept as long as your plan keeps logs, and their files stay in their buckets.
     *
     * @param {string} params.generationId - Generation ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiGenerationText | Models.AiGenerationImage | Models.AiGenerationSpeech | Models.AiGenerationVideo>}
     */
    getGeneration(params: {
        generationId: string;
    }): Promise<
        | Models.AiGenerationText
        | Models.AiGenerationImage
        | Models.AiGenerationSpeech
        | Models.AiGenerationVideo
    >;
    /**
     * Get a generation of any type by its ID: what the model made and how it went, never the prompt or the messages. Its `type` tells which fields it has: the answer of a text generation, or the file an image, speech or video generation was saved as. An `async` generation reads `processing` until it is done, and only an `async` text generation keeps its answer. Generations are kept as long as your plan keeps logs, and their files stay in their buckets.
     *
     * @param {string} generationId - Generation ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiGenerationText | Models.AiGenerationImage | Models.AiGenerationSpeech | Models.AiGenerationVideo>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getGeneration(
        generationId: string,
    ): Promise<
        | Models.AiGenerationText
        | Models.AiGenerationImage
        | Models.AiGenerationSpeech
        | Models.AiGenerationVideo
    >;
    getGeneration(
        paramsOrFirst: { generationId: string } | string,
    ): Promise<
        | Models.AiGenerationText
        | Models.AiGenerationImage
        | Models.AiGenerationSpeech
        | Models.AiGenerationVideo
    > {
        let params: { generationId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { generationId: string };
        } else {
            params = {
                generationId: paramsOrFirst as string,
            };
        }

        const generationId = params.generationId;

        if (typeof generationId === 'undefined' || generationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "generationId"',
            );
        }
        const apiPath = '/ai/generations/{generationId}'.replace(
            '{generationId}',
            encodePath(generationId),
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
     * Delete a generation of any type by its `$id`, before your plan's log retention would. A generation can name who made it, by its API key, and an `async` text generation keeps its answer. The file an image, speech or video generation saved stays in the bucket: delete it with Storage's `deleteFile`.
     *
     * @param {string} params.generationId - Generation ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    deleteGeneration(params: { generationId: string }): Promise<{}>;
    /**
     * Delete a generation of any type by its `$id`, before your plan's log retention would. A generation can name who made it, by its API key, and an `async` text generation keeps its answer. The file an image, speech or video generation saved stays in the bucket: delete it with Storage's `deleteFile`.
     *
     * @param {string} generationId - Generation ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deleteGeneration(generationId: string): Promise<{}>;
    deleteGeneration(
        paramsOrFirst: { generationId: string } | string,
    ): Promise<{}> {
        let params: { generationId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { generationId: string };
        } else {
            params = {
                generationId: paramsOrFirst as string,
            };
        }

        const generationId = params.generationId;

        if (typeof generationId === 'undefined' || generationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "generationId"',
            );
        }
        const apiPath = '/ai/generations/{generationId}'.replace(
            '{generationId}',
            encodePath(generationId),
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
     * List the project's guardrails, in the order they were created. Filter them with queries on `name`, `type` and `action`.
     *
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: name, type, action
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiGuardrailList>}
     */
    listGuardrails(params?: {
        queries?: string[];
        total?: boolean;
    }): Promise<Models.AiGuardrailList>;
    /**
     * List the project's guardrails, in the order they were created. Filter them with queries on `name`, `type` and `action`.
     *
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: name, type, action
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiGuardrailList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listGuardrails(
        queries?: string[],
        total?: boolean,
    ): Promise<Models.AiGuardrailList>;
    listGuardrails(
        paramsOrFirst?: { queries?: string[]; total?: boolean } | string[],
        ...rest: [boolean?]
    ): Promise<Models.AiGuardrailList> {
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

        const apiPath = '/ai/guardrails';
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
            root: 'aiGuardrailList',
            models: {
                aiGuardrailList: {
                    defaults: {
                        total: 0,
                        guardrails: [],
                    },
                    properties: {
                        guardrails: {
                            items: 'aiGuardrail',
                        },
                    },
                },
                aiGuardrail: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        targets: [],
                        personalDataTypes: [],
                        regexPatterns: [],
                        wordsList: [],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a guardrail that finds the personal data (PII) its `personalDataTypes` name, such as emails, phone numbers and card numbers, in the text sent to a model and in the text of its answer. Its `action` says what it does with what it finds.
     *
     * A guardrail checks nothing on its own. It checks the requests of the API keys, functions and sites that name it: add its ID to the `guardrailIds` of a key, a function or a site. Any other request, such as one from the Console, is never checked.
     *
     * A guardrail does one check. For more, name several guardrails: they run in the order the `guardrailIds` list them, each sees the text as the ones before it left it, and the first that blocks ends the check. List a guardrail that has to see the text whole, such as one for secrets, before any that redacts. The IDs of the guardrails that found something are in the text generation's `guardrailIds`.
     *
     * @param {string} params.guardrailId - Guardrail ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Guardrail name. Max length: 128 chars.
     * @param {AIGuardrailPersonalDataType[]} params.personalDataTypes - Types of personal data (PII) the guardrail looks for: `email`, `phone`, `creditCard`, `iban`, `bankAccount`, `ipAddress`, `url`, `nationalId`, `passport` and `dateOfBirth`, each found by its shape. Values with a check of their own, such as card numbers and IBANs, are found only when they pass it. At least one.
     * @param {AIGuardrailAction} params.action - What the guardrail does with what it finds: `flag` lets the text generation through and reports it, `redact` replaces what was found, and `block` refuses the messages, or leaves the answer without text. A redaction of the messages keeps the data from the model: it sees a numbered placeholder such as `[EMAIL_1]`, and the answer gets the value back. In the answer, a placeholder such as `[EMAIL]`.
     * @param {AIGuardrailTarget[]} params.targets - Where the guardrail looks: `input` for the messages, before they reach the model, and `output` for the answer, after it. Defaults to `["input"]`.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiGuardrail>}
     */
    createPersonalDataGuardrail(params: {
        guardrailId: string;
        name: string;
        personalDataTypes: AIGuardrailPersonalDataType[];
        action: AIGuardrailAction;
        targets?: AIGuardrailTarget[];
    }): Promise<Models.AiGuardrail>;
    /**
     * Create a guardrail that finds the personal data (PII) its `personalDataTypes` name, such as emails, phone numbers and card numbers, in the text sent to a model and in the text of its answer. Its `action` says what it does with what it finds.
     *
     * A guardrail checks nothing on its own. It checks the requests of the API keys, functions and sites that name it: add its ID to the `guardrailIds` of a key, a function or a site. Any other request, such as one from the Console, is never checked.
     *
     * A guardrail does one check. For more, name several guardrails: they run in the order the `guardrailIds` list them, each sees the text as the ones before it left it, and the first that blocks ends the check. List a guardrail that has to see the text whole, such as one for secrets, before any that redacts. The IDs of the guardrails that found something are in the text generation's `guardrailIds`.
     *
     * @param {string} guardrailId - Guardrail ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Guardrail name. Max length: 128 chars.
     * @param {AIGuardrailPersonalDataType[]} personalDataTypes - Types of personal data (PII) the guardrail looks for: `email`, `phone`, `creditCard`, `iban`, `bankAccount`, `ipAddress`, `url`, `nationalId`, `passport` and `dateOfBirth`, each found by its shape. Values with a check of their own, such as card numbers and IBANs, are found only when they pass it. At least one.
     * @param {AIGuardrailAction} action - What the guardrail does with what it finds: `flag` lets the text generation through and reports it, `redact` replaces what was found, and `block` refuses the messages, or leaves the answer without text. A redaction of the messages keeps the data from the model: it sees a numbered placeholder such as `[EMAIL_1]`, and the answer gets the value back. In the answer, a placeholder such as `[EMAIL]`.
     * @param {AIGuardrailTarget[]} targets - Where the guardrail looks: `input` for the messages, before they reach the model, and `output` for the answer, after it. Defaults to `["input"]`.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiGuardrail>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createPersonalDataGuardrail(
        guardrailId: string,
        name: string,
        personalDataTypes: AIGuardrailPersonalDataType[],
        action: AIGuardrailAction,
        targets?: AIGuardrailTarget[],
    ): Promise<Models.AiGuardrail>;
    createPersonalDataGuardrail(
        paramsOrFirst:
            | {
                  guardrailId: string;
                  name: string;
                  personalDataTypes: AIGuardrailPersonalDataType[];
                  action: AIGuardrailAction;
                  targets?: AIGuardrailTarget[];
              }
            | string,
        ...rest: [
            string?,
            AIGuardrailPersonalDataType[]?,
            AIGuardrailAction?,
            AIGuardrailTarget[]?,
        ]
    ): Promise<Models.AiGuardrail> {
        let params: {
            guardrailId: string;
            name: string;
            personalDataTypes: AIGuardrailPersonalDataType[];
            action: AIGuardrailAction;
            targets?: AIGuardrailTarget[];
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                guardrailId: string;
                name: string;
                personalDataTypes: AIGuardrailPersonalDataType[];
                action: AIGuardrailAction;
                targets?: AIGuardrailTarget[];
            };
        } else {
            params = {
                guardrailId: paramsOrFirst as string,
                name: rest[0] as string,
                personalDataTypes: rest[1] as AIGuardrailPersonalDataType[],
                action: rest[2] as AIGuardrailAction,
                targets: rest[3] as AIGuardrailTarget[],
            };
        }

        const guardrailId = params.guardrailId;
        const name = params.name;
        const personalDataTypes = params.personalDataTypes;
        const action = params.action;
        const targets = params.targets;

        if (typeof guardrailId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "guardrailId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        if (typeof personalDataTypes === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "personalDataTypes"',
            );
        }
        if (typeof action === 'undefined') {
            throw new AppwriteException('Missing required parameter: "action"');
        }
        const apiPath = '/ai/guardrails/personal-data';
        const apiPayload: Payload = {};
        if (typeof guardrailId !== 'undefined') {
            apiPayload['guardrailId'] = guardrailId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof personalDataTypes !== 'undefined') {
            apiPayload['personalDataTypes'] = personalDataTypes;
        }
        if (typeof action !== 'undefined') {
            apiPayload['action'] = action;
        }
        if (typeof targets !== 'undefined') {
            apiPayload['targets'] = targets;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'aiGuardrail',
            models: {
                aiGuardrail: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        targets: [],
                        personalDataTypes: [],
                        regexPatterns: [],
                        wordsList: [],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a personal data guardrail by its ID. Only what you send changes. A guardrail of another type is updated with the method of its own type.
     *
     * The change applies to the next request of every API key, function and site that names the guardrail.
     *
     * @param {string} params.guardrailId - Guardrail ID.
     * @param {string | null} params.name - Guardrail name. Max length: 128 chars.
     * @param {AIGuardrailPersonalDataType[] | null} params.personalDataTypes - Types of personal data (PII) the guardrail looks for: `email`, `phone`, `creditCard`, `iban`, `bankAccount`, `ipAddress`, `url`, `nationalId`, `passport` and `dateOfBirth`, each found by its shape. Values with a check of their own, such as card numbers and IBANs, are found only when they pass it. At least one.
     * @param {AIGuardrailAction | null} params.action - What the guardrail does with what it finds: `flag` lets the text generation through and reports it, `redact` replaces what was found, and `block` refuses the messages, or leaves the answer without text. A redaction of the messages keeps the data from the model: it sees a numbered placeholder such as `[EMAIL_1]`, and the answer gets the value back. In the answer, a placeholder such as `[EMAIL]`.
     * @param {AIGuardrailTarget[] | null} params.targets - Where the guardrail looks: `input` for the messages, before they reach the model, and `output` for the answer, after it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiGuardrail>}
     */
    updatePersonalDataGuardrail(params: {
        guardrailId: string;
        name?: string | null;
        personalDataTypes?: AIGuardrailPersonalDataType[] | null;
        action?: AIGuardrailAction | null;
        targets?: AIGuardrailTarget[] | null;
    }): Promise<Models.AiGuardrail>;
    /**
     * Update a personal data guardrail by its ID. Only what you send changes. A guardrail of another type is updated with the method of its own type.
     *
     * The change applies to the next request of every API key, function and site that names the guardrail.
     *
     * @param {string} guardrailId - Guardrail ID.
     * @param {string | null} name - Guardrail name. Max length: 128 chars.
     * @param {AIGuardrailPersonalDataType[] | null} personalDataTypes - Types of personal data (PII) the guardrail looks for: `email`, `phone`, `creditCard`, `iban`, `bankAccount`, `ipAddress`, `url`, `nationalId`, `passport` and `dateOfBirth`, each found by its shape. Values with a check of their own, such as card numbers and IBANs, are found only when they pass it. At least one.
     * @param {AIGuardrailAction | null} action - What the guardrail does with what it finds: `flag` lets the text generation through and reports it, `redact` replaces what was found, and `block` refuses the messages, or leaves the answer without text. A redaction of the messages keeps the data from the model: it sees a numbered placeholder such as `[EMAIL_1]`, and the answer gets the value back. In the answer, a placeholder such as `[EMAIL]`.
     * @param {AIGuardrailTarget[] | null} targets - Where the guardrail looks: `input` for the messages, before they reach the model, and `output` for the answer, after it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiGuardrail>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updatePersonalDataGuardrail(
        guardrailId: string,
        name?: string | null,
        personalDataTypes?: AIGuardrailPersonalDataType[] | null,
        action?: AIGuardrailAction | null,
        targets?: AIGuardrailTarget[] | null,
    ): Promise<Models.AiGuardrail>;
    updatePersonalDataGuardrail(
        paramsOrFirst:
            | {
                  guardrailId: string;
                  name?: string | null;
                  personalDataTypes?: AIGuardrailPersonalDataType[] | null;
                  action?: AIGuardrailAction | null;
                  targets?: AIGuardrailTarget[] | null;
              }
            | string,
        ...rest: [
            (string | null)?,
            (AIGuardrailPersonalDataType[] | null)?,
            (AIGuardrailAction | null)?,
            (AIGuardrailTarget[] | null)?,
        ]
    ): Promise<Models.AiGuardrail> {
        let params: {
            guardrailId: string;
            name?: string | null;
            personalDataTypes?: AIGuardrailPersonalDataType[] | null;
            action?: AIGuardrailAction | null;
            targets?: AIGuardrailTarget[] | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                guardrailId: string;
                name?: string | null;
                personalDataTypes?: AIGuardrailPersonalDataType[] | null;
                action?: AIGuardrailAction | null;
                targets?: AIGuardrailTarget[] | null;
            };
        } else {
            params = {
                guardrailId: paramsOrFirst as string,
                name: rest[0] as string | null,
                personalDataTypes: rest[1] as AIGuardrailPersonalDataType[] | null,
                action: rest[2] as AIGuardrailAction | null,
                targets: rest[3] as AIGuardrailTarget[] | null,
            };
        }

        const guardrailId = params.guardrailId;
        const name = params.name;
        const personalDataTypes = params.personalDataTypes;
        const action = params.action;
        const targets = params.targets;

        if (typeof guardrailId === 'undefined' || guardrailId === '') {
            throw new AppwriteException(
                'Missing required parameter: "guardrailId"',
            );
        }
        const apiPath = '/ai/guardrails/personal-data/{guardrailId}'.replace(
            '{guardrailId}',
            encodePath(guardrailId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof personalDataTypes !== 'undefined') {
            apiPayload['personalDataTypes'] = personalDataTypes;
        }
        if (typeof action !== 'undefined') {
            apiPayload['action'] = action;
        }
        if (typeof targets !== 'undefined') {
            apiPayload['targets'] = targets;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'aiGuardrail',
            models: {
                aiGuardrail: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        targets: [],
                        personalDataTypes: [],
                        regexPatterns: [],
                        wordsList: [],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a guardrail that finds what the regular expressions in its `regexPatterns` match, in the text sent to a model and in the text of its answer. Its `action` says what it does with what it finds.
     *
     * A guardrail checks nothing on its own. It checks the requests of the API keys, functions and sites that name it: add its ID to the `guardrailIds` of a key, a function or a site. Any other request, such as one from the Console, is never checked.
     *
     * A guardrail does one check. For more, name several guardrails: they run in the order the `guardrailIds` list them, each sees the text as the ones before it left it, and the first that blocks ends the check. List a guardrail that has to see the text whole, such as one for secrets, before any that redacts. The IDs of the guardrails that found something are in the text generation's `guardrailIds`.
     *
     * @param {string} params.guardrailId - Guardrail ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Guardrail name. Max length: 128 chars.
     * @param {string[]} params.regexPatterns - Regular expressions the guardrail looks for, in PCRE syntax, such as `ORD-[0-9]{8}`. Case-sensitive unless a pattern starts with `(?i)`. At least one and up to 20 patterns, each up to 1024 chars.
     * @param {AIGuardrailAction} params.action - What the guardrail does with what it finds: `flag` lets the text generation through and reports it, `redact` replaces what was found, and `block` refuses the messages, or leaves the answer without text. A redaction puts `[REDACTED]` in place of each match.
     * @param {AIGuardrailTarget[]} params.targets - Where the guardrail looks: `input` for the messages, before they reach the model, and `output` for the answer, after it. Defaults to `["input"]`.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiGuardrail>}
     */
    createRegexGuardrail(params: {
        guardrailId: string;
        name: string;
        regexPatterns: string[];
        action: AIGuardrailAction;
        targets?: AIGuardrailTarget[];
    }): Promise<Models.AiGuardrail>;
    /**
     * Create a guardrail that finds what the regular expressions in its `regexPatterns` match, in the text sent to a model and in the text of its answer. Its `action` says what it does with what it finds.
     *
     * A guardrail checks nothing on its own. It checks the requests of the API keys, functions and sites that name it: add its ID to the `guardrailIds` of a key, a function or a site. Any other request, such as one from the Console, is never checked.
     *
     * A guardrail does one check. For more, name several guardrails: they run in the order the `guardrailIds` list them, each sees the text as the ones before it left it, and the first that blocks ends the check. List a guardrail that has to see the text whole, such as one for secrets, before any that redacts. The IDs of the guardrails that found something are in the text generation's `guardrailIds`.
     *
     * @param {string} guardrailId - Guardrail ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Guardrail name. Max length: 128 chars.
     * @param {string[]} regexPatterns - Regular expressions the guardrail looks for, in PCRE syntax, such as `ORD-[0-9]{8}`. Case-sensitive unless a pattern starts with `(?i)`. At least one and up to 20 patterns, each up to 1024 chars.
     * @param {AIGuardrailAction} action - What the guardrail does with what it finds: `flag` lets the text generation through and reports it, `redact` replaces what was found, and `block` refuses the messages, or leaves the answer without text. A redaction puts `[REDACTED]` in place of each match.
     * @param {AIGuardrailTarget[]} targets - Where the guardrail looks: `input` for the messages, before they reach the model, and `output` for the answer, after it. Defaults to `["input"]`.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiGuardrail>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createRegexGuardrail(
        guardrailId: string,
        name: string,
        regexPatterns: string[],
        action: AIGuardrailAction,
        targets?: AIGuardrailTarget[],
    ): Promise<Models.AiGuardrail>;
    createRegexGuardrail(
        paramsOrFirst:
            | {
                  guardrailId: string;
                  name: string;
                  regexPatterns: string[];
                  action: AIGuardrailAction;
                  targets?: AIGuardrailTarget[];
              }
            | string,
        ...rest: [string?, string[]?, AIGuardrailAction?, AIGuardrailTarget[]?]
    ): Promise<Models.AiGuardrail> {
        let params: {
            guardrailId: string;
            name: string;
            regexPatterns: string[];
            action: AIGuardrailAction;
            targets?: AIGuardrailTarget[];
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                guardrailId: string;
                name: string;
                regexPatterns: string[];
                action: AIGuardrailAction;
                targets?: AIGuardrailTarget[];
            };
        } else {
            params = {
                guardrailId: paramsOrFirst as string,
                name: rest[0] as string,
                regexPatterns: rest[1] as string[],
                action: rest[2] as AIGuardrailAction,
                targets: rest[3] as AIGuardrailTarget[],
            };
        }

        const guardrailId = params.guardrailId;
        const name = params.name;
        const regexPatterns = params.regexPatterns;
        const action = params.action;
        const targets = params.targets;

        if (typeof guardrailId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "guardrailId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        if (typeof regexPatterns === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "regexPatterns"',
            );
        }
        if (typeof action === 'undefined') {
            throw new AppwriteException('Missing required parameter: "action"');
        }
        const apiPath = '/ai/guardrails/regex';
        const apiPayload: Payload = {};
        if (typeof guardrailId !== 'undefined') {
            apiPayload['guardrailId'] = guardrailId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof regexPatterns !== 'undefined') {
            apiPayload['regexPatterns'] = regexPatterns;
        }
        if (typeof action !== 'undefined') {
            apiPayload['action'] = action;
        }
        if (typeof targets !== 'undefined') {
            apiPayload['targets'] = targets;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'aiGuardrail',
            models: {
                aiGuardrail: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        targets: [],
                        personalDataTypes: [],
                        regexPatterns: [],
                        wordsList: [],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a regex guardrail by its ID. Only what you send changes. A guardrail of another type is updated with the method of its own type.
     *
     * The change applies to the next request of every API key, function and site that names the guardrail.
     *
     * @param {string} params.guardrailId - Guardrail ID.
     * @param {string | null} params.name - Guardrail name. Max length: 128 chars.
     * @param {string[] | null} params.regexPatterns - Regular expressions the guardrail looks for, in PCRE syntax, such as `ORD-[0-9]{8}`. Case-sensitive unless a pattern starts with `(?i)`. At least one and up to 20 patterns, each up to 1024 chars.
     * @param {AIGuardrailAction | null} params.action - What the guardrail does with what it finds: `flag` lets the text generation through and reports it, `redact` replaces what was found, and `block` refuses the messages, or leaves the answer without text. A redaction puts `[REDACTED]` in place of each match.
     * @param {AIGuardrailTarget[] | null} params.targets - Where the guardrail looks: `input` for the messages, before they reach the model, and `output` for the answer, after it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiGuardrail>}
     */
    updateRegexGuardrail(params: {
        guardrailId: string;
        name?: string | null;
        regexPatterns?: string[] | null;
        action?: AIGuardrailAction | null;
        targets?: AIGuardrailTarget[] | null;
    }): Promise<Models.AiGuardrail>;
    /**
     * Update a regex guardrail by its ID. Only what you send changes. A guardrail of another type is updated with the method of its own type.
     *
     * The change applies to the next request of every API key, function and site that names the guardrail.
     *
     * @param {string} guardrailId - Guardrail ID.
     * @param {string | null} name - Guardrail name. Max length: 128 chars.
     * @param {string[] | null} regexPatterns - Regular expressions the guardrail looks for, in PCRE syntax, such as `ORD-[0-9]{8}`. Case-sensitive unless a pattern starts with `(?i)`. At least one and up to 20 patterns, each up to 1024 chars.
     * @param {AIGuardrailAction | null} action - What the guardrail does with what it finds: `flag` lets the text generation through and reports it, `redact` replaces what was found, and `block` refuses the messages, or leaves the answer without text. A redaction puts `[REDACTED]` in place of each match.
     * @param {AIGuardrailTarget[] | null} targets - Where the guardrail looks: `input` for the messages, before they reach the model, and `output` for the answer, after it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiGuardrail>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateRegexGuardrail(
        guardrailId: string,
        name?: string | null,
        regexPatterns?: string[] | null,
        action?: AIGuardrailAction | null,
        targets?: AIGuardrailTarget[] | null,
    ): Promise<Models.AiGuardrail>;
    updateRegexGuardrail(
        paramsOrFirst:
            | {
                  guardrailId: string;
                  name?: string | null;
                  regexPatterns?: string[] | null;
                  action?: AIGuardrailAction | null;
                  targets?: AIGuardrailTarget[] | null;
              }
            | string,
        ...rest: [
            (string | null)?,
            (string[] | null)?,
            (AIGuardrailAction | null)?,
            (AIGuardrailTarget[] | null)?,
        ]
    ): Promise<Models.AiGuardrail> {
        let params: {
            guardrailId: string;
            name?: string | null;
            regexPatterns?: string[] | null;
            action?: AIGuardrailAction | null;
            targets?: AIGuardrailTarget[] | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                guardrailId: string;
                name?: string | null;
                regexPatterns?: string[] | null;
                action?: AIGuardrailAction | null;
                targets?: AIGuardrailTarget[] | null;
            };
        } else {
            params = {
                guardrailId: paramsOrFirst as string,
                name: rest[0] as string | null,
                regexPatterns: rest[1] as string[] | null,
                action: rest[2] as AIGuardrailAction | null,
                targets: rest[3] as AIGuardrailTarget[] | null,
            };
        }

        const guardrailId = params.guardrailId;
        const name = params.name;
        const regexPatterns = params.regexPatterns;
        const action = params.action;
        const targets = params.targets;

        if (typeof guardrailId === 'undefined' || guardrailId === '') {
            throw new AppwriteException(
                'Missing required parameter: "guardrailId"',
            );
        }
        const apiPath = '/ai/guardrails/regex/{guardrailId}'.replace(
            '{guardrailId}',
            encodePath(guardrailId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof regexPatterns !== 'undefined') {
            apiPayload['regexPatterns'] = regexPatterns;
        }
        if (typeof action !== 'undefined') {
            apiPayload['action'] = action;
        }
        if (typeof targets !== 'undefined') {
            apiPayload['targets'] = targets;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'aiGuardrail',
            models: {
                aiGuardrail: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        targets: [],
                        personalDataTypes: [],
                        regexPatterns: [],
                        wordsList: [],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a guardrail that finds secrets: API keys and tokens of AWS, Stripe, GitHub, Slack, Google, OpenAI and Anthropic, JWTs, private keys, and passwords in URLs such as `postgres://user:password@host`, in the text sent to a model and in the text of its answer. Its `action` says what it does with what it finds.
     *
     * A guardrail checks nothing on its own. It checks the requests of the API keys, functions and sites that name it: add its ID to the `guardrailIds` of a key, a function or a site. Any other request, such as one from the Console, is never checked.
     *
     * A guardrail does one check. For more, name several guardrails: they run in the order the `guardrailIds` list them, each sees the text as the ones before it left it, and the first that blocks ends the check. List a guardrail that has to see the text whole, such as one for secrets, before any that redacts. The IDs of the guardrails that found something are in the text generation's `guardrailIds`.
     *
     * @param {string} params.guardrailId - Guardrail ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Guardrail name. Max length: 128 chars.
     * @param {AIGuardrailAction} params.action - What the guardrail does with what it finds: `flag` lets the text generation through and reports it, `redact` replaces what was found, and `block` refuses the messages, or leaves the answer without text. A redaction puts `[REDACTED]` in place of each match.
     * @param {AIGuardrailTarget[]} params.targets - Where the guardrail looks: `input` for the messages, before they reach the model, and `output` for the answer, after it. Defaults to `["input"]`.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiGuardrail>}
     */
    createSecretsGuardrail(params: {
        guardrailId: string;
        name: string;
        action: AIGuardrailAction;
        targets?: AIGuardrailTarget[];
    }): Promise<Models.AiGuardrail>;
    /**
     * Create a guardrail that finds secrets: API keys and tokens of AWS, Stripe, GitHub, Slack, Google, OpenAI and Anthropic, JWTs, private keys, and passwords in URLs such as `postgres://user:password@host`, in the text sent to a model and in the text of its answer. Its `action` says what it does with what it finds.
     *
     * A guardrail checks nothing on its own. It checks the requests of the API keys, functions and sites that name it: add its ID to the `guardrailIds` of a key, a function or a site. Any other request, such as one from the Console, is never checked.
     *
     * A guardrail does one check. For more, name several guardrails: they run in the order the `guardrailIds` list them, each sees the text as the ones before it left it, and the first that blocks ends the check. List a guardrail that has to see the text whole, such as one for secrets, before any that redacts. The IDs of the guardrails that found something are in the text generation's `guardrailIds`.
     *
     * @param {string} guardrailId - Guardrail ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Guardrail name. Max length: 128 chars.
     * @param {AIGuardrailAction} action - What the guardrail does with what it finds: `flag` lets the text generation through and reports it, `redact` replaces what was found, and `block` refuses the messages, or leaves the answer without text. A redaction puts `[REDACTED]` in place of each match.
     * @param {AIGuardrailTarget[]} targets - Where the guardrail looks: `input` for the messages, before they reach the model, and `output` for the answer, after it. Defaults to `["input"]`.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiGuardrail>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createSecretsGuardrail(
        guardrailId: string,
        name: string,
        action: AIGuardrailAction,
        targets?: AIGuardrailTarget[],
    ): Promise<Models.AiGuardrail>;
    createSecretsGuardrail(
        paramsOrFirst:
            | {
                  guardrailId: string;
                  name: string;
                  action: AIGuardrailAction;
                  targets?: AIGuardrailTarget[];
              }
            | string,
        ...rest: [string?, AIGuardrailAction?, AIGuardrailTarget[]?]
    ): Promise<Models.AiGuardrail> {
        let params: {
            guardrailId: string;
            name: string;
            action: AIGuardrailAction;
            targets?: AIGuardrailTarget[];
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                guardrailId: string;
                name: string;
                action: AIGuardrailAction;
                targets?: AIGuardrailTarget[];
            };
        } else {
            params = {
                guardrailId: paramsOrFirst as string,
                name: rest[0] as string,
                action: rest[1] as AIGuardrailAction,
                targets: rest[2] as AIGuardrailTarget[],
            };
        }

        const guardrailId = params.guardrailId;
        const name = params.name;
        const action = params.action;
        const targets = params.targets;

        if (typeof guardrailId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "guardrailId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        if (typeof action === 'undefined') {
            throw new AppwriteException('Missing required parameter: "action"');
        }
        const apiPath = '/ai/guardrails/secrets';
        const apiPayload: Payload = {};
        if (typeof guardrailId !== 'undefined') {
            apiPayload['guardrailId'] = guardrailId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof action !== 'undefined') {
            apiPayload['action'] = action;
        }
        if (typeof targets !== 'undefined') {
            apiPayload['targets'] = targets;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'aiGuardrail',
            models: {
                aiGuardrail: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        targets: [],
                        personalDataTypes: [],
                        regexPatterns: [],
                        wordsList: [],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a secrets guardrail by its ID. Only what you send changes. A guardrail of another type is updated with the method of its own type.
     *
     * The change applies to the next request of every API key, function and site that names the guardrail.
     *
     * @param {string} params.guardrailId - Guardrail ID.
     * @param {string | null} params.name - Guardrail name. Max length: 128 chars.
     * @param {AIGuardrailAction | null} params.action - What the guardrail does with what it finds: `flag` lets the text generation through and reports it, `redact` replaces what was found, and `block` refuses the messages, or leaves the answer without text. A redaction puts `[REDACTED]` in place of each match.
     * @param {AIGuardrailTarget[] | null} params.targets - Where the guardrail looks: `input` for the messages, before they reach the model, and `output` for the answer, after it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiGuardrail>}
     */
    updateSecretsGuardrail(params: {
        guardrailId: string;
        name?: string | null;
        action?: AIGuardrailAction | null;
        targets?: AIGuardrailTarget[] | null;
    }): Promise<Models.AiGuardrail>;
    /**
     * Update a secrets guardrail by its ID. Only what you send changes. A guardrail of another type is updated with the method of its own type.
     *
     * The change applies to the next request of every API key, function and site that names the guardrail.
     *
     * @param {string} guardrailId - Guardrail ID.
     * @param {string | null} name - Guardrail name. Max length: 128 chars.
     * @param {AIGuardrailAction | null} action - What the guardrail does with what it finds: `flag` lets the text generation through and reports it, `redact` replaces what was found, and `block` refuses the messages, or leaves the answer without text. A redaction puts `[REDACTED]` in place of each match.
     * @param {AIGuardrailTarget[] | null} targets - Where the guardrail looks: `input` for the messages, before they reach the model, and `output` for the answer, after it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiGuardrail>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateSecretsGuardrail(
        guardrailId: string,
        name?: string | null,
        action?: AIGuardrailAction | null,
        targets?: AIGuardrailTarget[] | null,
    ): Promise<Models.AiGuardrail>;
    updateSecretsGuardrail(
        paramsOrFirst:
            | {
                  guardrailId: string;
                  name?: string | null;
                  action?: AIGuardrailAction | null;
                  targets?: AIGuardrailTarget[] | null;
              }
            | string,
        ...rest: [
            (string | null)?,
            (AIGuardrailAction | null)?,
            (AIGuardrailTarget[] | null)?,
        ]
    ): Promise<Models.AiGuardrail> {
        let params: {
            guardrailId: string;
            name?: string | null;
            action?: AIGuardrailAction | null;
            targets?: AIGuardrailTarget[] | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                guardrailId: string;
                name?: string | null;
                action?: AIGuardrailAction | null;
                targets?: AIGuardrailTarget[] | null;
            };
        } else {
            params = {
                guardrailId: paramsOrFirst as string,
                name: rest[0] as string | null,
                action: rest[1] as AIGuardrailAction | null,
                targets: rest[2] as AIGuardrailTarget[] | null,
            };
        }

        const guardrailId = params.guardrailId;
        const name = params.name;
        const action = params.action;
        const targets = params.targets;

        if (typeof guardrailId === 'undefined' || guardrailId === '') {
            throw new AppwriteException(
                'Missing required parameter: "guardrailId"',
            );
        }
        const apiPath = '/ai/guardrails/secrets/{guardrailId}'.replace(
            '{guardrailId}',
            encodePath(guardrailId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof action !== 'undefined') {
            apiPayload['action'] = action;
        }
        if (typeof targets !== 'undefined') {
            apiPayload['targets'] = targets;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'aiGuardrail',
            models: {
                aiGuardrail: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        targets: [],
                        personalDataTypes: [],
                        regexPatterns: [],
                        wordsList: [],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a guardrail that finds the words in its `wordsList`, in the text sent to a model and in the text of its answer. Its `action` says what it does with what it finds.
     *
     * A guardrail checks nothing on its own. It checks the requests of the API keys, functions and sites that name it: add its ID to the `guardrailIds` of a key, a function or a site. Any other request, such as one from the Console, is never checked.
     *
     * A guardrail does one check. For more, name several guardrails: they run in the order the `guardrailIds` list them, each sees the text as the ones before it left it, and the first that blocks ends the check. List a guardrail that has to see the text whole, such as one for secrets, before any that redacts. The IDs of the guardrails that found something are in the text generation's `guardrailIds`.
     *
     * @param {string} params.guardrailId - Guardrail ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Guardrail name. Max length: 128 chars.
     * @param {string[]} params.wordsList - Words the guardrail looks for, such as `["Acme Cloud", "Globex"]`. Each matches whole and in any case, and can have spaces in it: `Globex` finds `globex`, not `Globexia`. At least one and up to 100 words, each up to 128 chars.
     * @param {AIGuardrailAction} params.action - What the guardrail does with what it finds: `flag` lets the text generation through and reports it, `redact` replaces what was found, and `block` refuses the messages, or leaves the answer without text. A redaction puts `[REDACTED]` in place of each match.
     * @param {AIGuardrailTarget[]} params.targets - Where the guardrail looks: `input` for the messages, before they reach the model, and `output` for the answer, after it. Defaults to `["input"]`.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiGuardrail>}
     */
    createWordsGuardrail(params: {
        guardrailId: string;
        name: string;
        wordsList: string[];
        action: AIGuardrailAction;
        targets?: AIGuardrailTarget[];
    }): Promise<Models.AiGuardrail>;
    /**
     * Create a guardrail that finds the words in its `wordsList`, in the text sent to a model and in the text of its answer. Its `action` says what it does with what it finds.
     *
     * A guardrail checks nothing on its own. It checks the requests of the API keys, functions and sites that name it: add its ID to the `guardrailIds` of a key, a function or a site. Any other request, such as one from the Console, is never checked.
     *
     * A guardrail does one check. For more, name several guardrails: they run in the order the `guardrailIds` list them, each sees the text as the ones before it left it, and the first that blocks ends the check. List a guardrail that has to see the text whole, such as one for secrets, before any that redacts. The IDs of the guardrails that found something are in the text generation's `guardrailIds`.
     *
     * @param {string} guardrailId - Guardrail ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Guardrail name. Max length: 128 chars.
     * @param {string[]} wordsList - Words the guardrail looks for, such as `["Acme Cloud", "Globex"]`. Each matches whole and in any case, and can have spaces in it: `Globex` finds `globex`, not `Globexia`. At least one and up to 100 words, each up to 128 chars.
     * @param {AIGuardrailAction} action - What the guardrail does with what it finds: `flag` lets the text generation through and reports it, `redact` replaces what was found, and `block` refuses the messages, or leaves the answer without text. A redaction puts `[REDACTED]` in place of each match.
     * @param {AIGuardrailTarget[]} targets - Where the guardrail looks: `input` for the messages, before they reach the model, and `output` for the answer, after it. Defaults to `["input"]`.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiGuardrail>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createWordsGuardrail(
        guardrailId: string,
        name: string,
        wordsList: string[],
        action: AIGuardrailAction,
        targets?: AIGuardrailTarget[],
    ): Promise<Models.AiGuardrail>;
    createWordsGuardrail(
        paramsOrFirst:
            | {
                  guardrailId: string;
                  name: string;
                  wordsList: string[];
                  action: AIGuardrailAction;
                  targets?: AIGuardrailTarget[];
              }
            | string,
        ...rest: [string?, string[]?, AIGuardrailAction?, AIGuardrailTarget[]?]
    ): Promise<Models.AiGuardrail> {
        let params: {
            guardrailId: string;
            name: string;
            wordsList: string[];
            action: AIGuardrailAction;
            targets?: AIGuardrailTarget[];
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                guardrailId: string;
                name: string;
                wordsList: string[];
                action: AIGuardrailAction;
                targets?: AIGuardrailTarget[];
            };
        } else {
            params = {
                guardrailId: paramsOrFirst as string,
                name: rest[0] as string,
                wordsList: rest[1] as string[],
                action: rest[2] as AIGuardrailAction,
                targets: rest[3] as AIGuardrailTarget[],
            };
        }

        const guardrailId = params.guardrailId;
        const name = params.name;
        const wordsList = params.wordsList;
        const action = params.action;
        const targets = params.targets;

        if (typeof guardrailId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "guardrailId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        if (typeof wordsList === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "wordsList"',
            );
        }
        if (typeof action === 'undefined') {
            throw new AppwriteException('Missing required parameter: "action"');
        }
        const apiPath = '/ai/guardrails/words';
        const apiPayload: Payload = {};
        if (typeof guardrailId !== 'undefined') {
            apiPayload['guardrailId'] = guardrailId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof wordsList !== 'undefined') {
            apiPayload['wordsList'] = wordsList;
        }
        if (typeof action !== 'undefined') {
            apiPayload['action'] = action;
        }
        if (typeof targets !== 'undefined') {
            apiPayload['targets'] = targets;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'aiGuardrail',
            models: {
                aiGuardrail: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        targets: [],
                        personalDataTypes: [],
                        regexPatterns: [],
                        wordsList: [],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a words guardrail by its ID. Only what you send changes. A guardrail of another type is updated with the method of its own type.
     *
     * The change applies to the next request of every API key, function and site that names the guardrail.
     *
     * @param {string} params.guardrailId - Guardrail ID.
     * @param {string | null} params.name - Guardrail name. Max length: 128 chars.
     * @param {string[] | null} params.wordsList - Words the guardrail looks for, such as `["Acme Cloud", "Globex"]`. Each matches whole and in any case, and can have spaces in it: `Globex` finds `globex`, not `Globexia`. At least one and up to 100 words, each up to 128 chars.
     * @param {AIGuardrailAction | null} params.action - What the guardrail does with what it finds: `flag` lets the text generation through and reports it, `redact` replaces what was found, and `block` refuses the messages, or leaves the answer without text. A redaction puts `[REDACTED]` in place of each match.
     * @param {AIGuardrailTarget[] | null} params.targets - Where the guardrail looks: `input` for the messages, before they reach the model, and `output` for the answer, after it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiGuardrail>}
     */
    updateWordsGuardrail(params: {
        guardrailId: string;
        name?: string | null;
        wordsList?: string[] | null;
        action?: AIGuardrailAction | null;
        targets?: AIGuardrailTarget[] | null;
    }): Promise<Models.AiGuardrail>;
    /**
     * Update a words guardrail by its ID. Only what you send changes. A guardrail of another type is updated with the method of its own type.
     *
     * The change applies to the next request of every API key, function and site that names the guardrail.
     *
     * @param {string} guardrailId - Guardrail ID.
     * @param {string | null} name - Guardrail name. Max length: 128 chars.
     * @param {string[] | null} wordsList - Words the guardrail looks for, such as `["Acme Cloud", "Globex"]`. Each matches whole and in any case, and can have spaces in it: `Globex` finds `globex`, not `Globexia`. At least one and up to 100 words, each up to 128 chars.
     * @param {AIGuardrailAction | null} action - What the guardrail does with what it finds: `flag` lets the text generation through and reports it, `redact` replaces what was found, and `block` refuses the messages, or leaves the answer without text. A redaction puts `[REDACTED]` in place of each match.
     * @param {AIGuardrailTarget[] | null} targets - Where the guardrail looks: `input` for the messages, before they reach the model, and `output` for the answer, after it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiGuardrail>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateWordsGuardrail(
        guardrailId: string,
        name?: string | null,
        wordsList?: string[] | null,
        action?: AIGuardrailAction | null,
        targets?: AIGuardrailTarget[] | null,
    ): Promise<Models.AiGuardrail>;
    updateWordsGuardrail(
        paramsOrFirst:
            | {
                  guardrailId: string;
                  name?: string | null;
                  wordsList?: string[] | null;
                  action?: AIGuardrailAction | null;
                  targets?: AIGuardrailTarget[] | null;
              }
            | string,
        ...rest: [
            (string | null)?,
            (string[] | null)?,
            (AIGuardrailAction | null)?,
            (AIGuardrailTarget[] | null)?,
        ]
    ): Promise<Models.AiGuardrail> {
        let params: {
            guardrailId: string;
            name?: string | null;
            wordsList?: string[] | null;
            action?: AIGuardrailAction | null;
            targets?: AIGuardrailTarget[] | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                guardrailId: string;
                name?: string | null;
                wordsList?: string[] | null;
                action?: AIGuardrailAction | null;
                targets?: AIGuardrailTarget[] | null;
            };
        } else {
            params = {
                guardrailId: paramsOrFirst as string,
                name: rest[0] as string | null,
                wordsList: rest[1] as string[] | null,
                action: rest[2] as AIGuardrailAction | null,
                targets: rest[3] as AIGuardrailTarget[] | null,
            };
        }

        const guardrailId = params.guardrailId;
        const name = params.name;
        const wordsList = params.wordsList;
        const action = params.action;
        const targets = params.targets;

        if (typeof guardrailId === 'undefined' || guardrailId === '') {
            throw new AppwriteException(
                'Missing required parameter: "guardrailId"',
            );
        }
        const apiPath = '/ai/guardrails/words/{guardrailId}'.replace(
            '{guardrailId}',
            encodePath(guardrailId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof wordsList !== 'undefined') {
            apiPayload['wordsList'] = wordsList;
        }
        if (typeof action !== 'undefined') {
            apiPayload['action'] = action;
        }
        if (typeof targets !== 'undefined') {
            apiPayload['targets'] = targets;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'aiGuardrail',
            models: {
                aiGuardrail: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        targets: [],
                        personalDataTypes: [],
                        regexPatterns: [],
                        wordsList: [],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get a guardrail by its ID.
     *
     * @param {string} params.guardrailId - Guardrail ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiGuardrail>}
     */
    getGuardrail(params: { guardrailId: string }): Promise<Models.AiGuardrail>;
    /**
     * Get a guardrail by its ID.
     *
     * @param {string} guardrailId - Guardrail ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiGuardrail>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getGuardrail(guardrailId: string): Promise<Models.AiGuardrail>;
    getGuardrail(
        paramsOrFirst: { guardrailId: string } | string,
    ): Promise<Models.AiGuardrail> {
        let params: { guardrailId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { guardrailId: string };
        } else {
            params = {
                guardrailId: paramsOrFirst as string,
            };
        }

        const guardrailId = params.guardrailId;

        if (typeof guardrailId === 'undefined' || guardrailId === '') {
            throw new AppwriteException(
                'Missing required parameter: "guardrailId"',
            );
        }
        const apiPath = '/ai/guardrails/{guardrailId}'.replace(
            '{guardrailId}',
            encodePath(guardrailId),
        );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'aiGuardrail',
            models: {
                aiGuardrail: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        targets: [],
                        personalDataTypes: [],
                        regexPatterns: [],
                        wordsList: [],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Delete a guardrail by its ID. It is taken off every API key, function and site that names it, so their requests are no longer checked by it.
     *
     * @param {string} params.guardrailId - Guardrail ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    deleteGuardrail(params: { guardrailId: string }): Promise<{}>;
    /**
     * Delete a guardrail by its ID. It is taken off every API key, function and site that names it, so their requests are no longer checked by it.
     *
     * @param {string} guardrailId - Guardrail ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deleteGuardrail(guardrailId: string): Promise<{}>;
    deleteGuardrail(
        paramsOrFirst: { guardrailId: string } | string,
    ): Promise<{}> {
        let params: { guardrailId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { guardrailId: string };
        } else {
            params = {
                guardrailId: paramsOrFirst as string,
            };
        }

        const guardrailId = params.guardrailId;

        if (typeof guardrailId === 'undefined' || guardrailId === '') {
            throw new AppwriteException(
                'Missing required parameter: "guardrailId"',
            );
        }
        const apiPath = '/ai/guardrails/{guardrailId}'.replace(
            '{guardrailId}',
            encodePath(guardrailId),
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
     * List the providers of the project, `appwrite` first: the provider every project has built in, for the models Appwrite offers itself. API keys are never returned, only a hint of each.
     *
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: name, provider, enabled, retention, training, region
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiProviderList>}
     */
    listProviders(params?: {
        queries?: string[];
        total?: boolean;
    }): Promise<Models.AiProviderList>;
    /**
     * List the providers of the project, `appwrite` first: the provider every project has built in, for the models Appwrite offers itself. API keys are never returned, only a hint of each.
     *
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: name, provider, enabled, retention, training, region
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiProviderList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listProviders(
        queries?: string[],
        total?: boolean,
    ): Promise<Models.AiProviderList>;
    listProviders(
        paramsOrFirst?: { queries?: string[]; total?: boolean } | string[],
        ...rest: [boolean?]
    ): Promise<Models.AiProviderList> {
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

        const apiPath = '/ai/providers';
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
            root: 'aiProviderList',
            models: {
                aiProviderList: {
                    defaults: {
                        total: 0,
                        providers: [],
                    },
                    properties: {
                        providers: {
                            items: 'aiProvider',
                        },
                    },
                },
                aiProvider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        enabled: true,
                        models: [],
                        endpoint: '',
                        retention: true,
                        training: true,
                        hint: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Add a Anthropic API key to the project. Requests sent through the provider use this key and are billed by Anthropic to its owner, not by Appwrite. The key is checked with Anthropic before it is saved and is never returned.
     *
     * @param {string} params.providerId - Provider ID. Generations name it in front of the model, like `anthropic` in `anthropic/claude-sonnet-5-5`, so a short name such as the provider type reads best. `appwrite` and `routers` are reserved. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Provider name.
     * @param {string} params.apiKey - Anthropic API key.
     * @param {boolean} params.enabled - Whether requests can be sent through the provider. Enabled by default.
     * @param {string[]} params.models - Models the provider may be used with, as Anthropic names them, such as `claude-sonnet-5-5`, or patterns where `*` stands for any characters, such as `claude-sonnet-5-5*`. Requests for any other model are refused. Leave empty to allow every model. Maximum of 100 models.
     * @param {boolean} params.retention - Whether the provider may keep the data it is sent, under your agreement with it. Your project's AI data policy is checked against `retention`, `training` and `region` before a generation is sent through the provider. Defaults to true, as for a provider that doesn't say.
     * @param {boolean} params.training - Whether the provider may train on the data it is sent, under your agreement with it. Defaults to true, as for a provider that doesn't say.
     * @param {AIRegion | null} params.region - Region the provider runs in, under your agreement with it. Defaults to null: the provider doesn't say.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiProvider>}
     */
    createAnthropicProvider(params: {
        providerId: string;
        name: string;
        apiKey: string;
        enabled?: boolean;
        models?: string[];
        retention?: boolean;
        training?: boolean;
        region?: AIRegion | null;
    }): Promise<Models.AiProvider>;
    /**
     * Add a Anthropic API key to the project. Requests sent through the provider use this key and are billed by Anthropic to its owner, not by Appwrite. The key is checked with Anthropic before it is saved and is never returned.
     *
     * @param {string} providerId - Provider ID. Generations name it in front of the model, like `anthropic` in `anthropic/claude-sonnet-5-5`, so a short name such as the provider type reads best. `appwrite` and `routers` are reserved. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Provider name.
     * @param {string} apiKey - Anthropic API key.
     * @param {boolean} enabled - Whether requests can be sent through the provider. Enabled by default.
     * @param {string[]} models - Models the provider may be used with, as Anthropic names them, such as `claude-sonnet-5-5`, or patterns where `*` stands for any characters, such as `claude-sonnet-5-5*`. Requests for any other model are refused. Leave empty to allow every model. Maximum of 100 models.
     * @param {boolean} retention - Whether the provider may keep the data it is sent, under your agreement with it. Your project's AI data policy is checked against `retention`, `training` and `region` before a generation is sent through the provider. Defaults to true, as for a provider that doesn't say.
     * @param {boolean} training - Whether the provider may train on the data it is sent, under your agreement with it. Defaults to true, as for a provider that doesn't say.
     * @param {AIRegion | null} region - Region the provider runs in, under your agreement with it. Defaults to null: the provider doesn't say.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiProvider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createAnthropicProvider(
        providerId: string,
        name: string,
        apiKey: string,
        enabled?: boolean,
        models?: string[],
        retention?: boolean,
        training?: boolean,
        region?: AIRegion | null,
    ): Promise<Models.AiProvider>;
    createAnthropicProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name: string;
                  apiKey: string;
                  enabled?: boolean;
                  models?: string[];
                  retention?: boolean;
                  training?: boolean;
                  region?: AIRegion | null;
              }
            | string,
        ...rest: [
            string?,
            string?,
            boolean?,
            string[]?,
            boolean?,
            boolean?,
            (AIRegion | null)?,
        ]
    ): Promise<Models.AiProvider> {
        let params: {
            providerId: string;
            name: string;
            apiKey: string;
            enabled?: boolean;
            models?: string[];
            retention?: boolean;
            training?: boolean;
            region?: AIRegion | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name: string;
                apiKey: string;
                enabled?: boolean;
                models?: string[];
                retention?: boolean;
                training?: boolean;
                region?: AIRegion | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                apiKey: rest[1] as string,
                enabled: rest[2] as boolean,
                models: rest[3] as string[],
                retention: rest[4] as boolean,
                training: rest[5] as boolean,
                region: rest[6] as AIRegion | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const apiKey = params.apiKey;
        const enabled = params.enabled;
        const models = params.models;
        const retention = params.retention;
        const training = params.training;
        const region = params.region;

        if (typeof providerId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        if (typeof apiKey === 'undefined') {
            throw new AppwriteException('Missing required parameter: "apiKey"');
        }
        const apiPath = '/ai/providers/anthropic';
        const apiPayload: Payload = {};
        if (typeof providerId !== 'undefined') {
            apiPayload['providerId'] = providerId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof apiKey !== 'undefined') {
            apiPayload['apiKey'] = apiKey;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof models !== 'undefined') {
            apiPayload['models'] = models;
        }
        if (typeof retention !== 'undefined') {
            apiPayload['retention'] = retention;
        }
        if (typeof training !== 'undefined') {
            apiPayload['training'] = training;
        }
        if (typeof region !== 'undefined') {
            apiPayload['region'] = region;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'aiProvider',
            models: {
                aiProvider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        enabled: true,
                        models: [],
                        endpoint: '',
                        retention: true,
                        training: true,
                        hint: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a Anthropic provider. Only the parameters you send change. A new API key is checked with Anthropic before it is saved.
     *
     * @param {string} params.providerId - Provider ID.
     * @param {string} params.name - Provider name.
     * @param {string} params.apiKey - Anthropic API key.
     * @param {boolean | null} params.enabled - Whether requests can be sent through the provider.
     * @param {string[] | null} params.models - Models the provider may be used with, as Anthropic names them, such as `claude-sonnet-5-5`, or patterns where `*` stands for any characters, such as `claude-sonnet-5-5*`. Requests for any other model are refused. An empty list allows every model. Maximum of 100 models.
     * @param {boolean | null} params.retention - Whether the provider may keep the data it is sent, under your agreement with it. Your project's AI data policy is checked against `retention`, `training` and `region` before a generation is sent through the provider.
     * @param {boolean | null} params.training - Whether the provider may train on the data it is sent, under your agreement with it.
     * @param {AIRegion | null} params.region - Region the provider runs in, under your agreement with it. Send null to clear it; leave it out to keep it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiProvider>}
     */
    updateAnthropicProvider(params: {
        providerId: string;
        name?: string;
        apiKey?: string;
        enabled?: boolean | null;
        models?: string[] | null;
        retention?: boolean | null;
        training?: boolean | null;
        region?: AIRegion | null;
    }): Promise<Models.AiProvider>;
    /**
     * Update a Anthropic provider. Only the parameters you send change. A new API key is checked with Anthropic before it is saved.
     *
     * @param {string} providerId - Provider ID.
     * @param {string} name - Provider name.
     * @param {string} apiKey - Anthropic API key.
     * @param {boolean | null} enabled - Whether requests can be sent through the provider.
     * @param {string[] | null} models - Models the provider may be used with, as Anthropic names them, such as `claude-sonnet-5-5`, or patterns where `*` stands for any characters, such as `claude-sonnet-5-5*`. Requests for any other model are refused. An empty list allows every model. Maximum of 100 models.
     * @param {boolean | null} retention - Whether the provider may keep the data it is sent, under your agreement with it. Your project's AI data policy is checked against `retention`, `training` and `region` before a generation is sent through the provider.
     * @param {boolean | null} training - Whether the provider may train on the data it is sent, under your agreement with it.
     * @param {AIRegion | null} region - Region the provider runs in, under your agreement with it. Send null to clear it; leave it out to keep it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiProvider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateAnthropicProvider(
        providerId: string,
        name?: string,
        apiKey?: string,
        enabled?: boolean | null,
        models?: string[] | null,
        retention?: boolean | null,
        training?: boolean | null,
        region?: AIRegion | null,
    ): Promise<Models.AiProvider>;
    updateAnthropicProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name?: string;
                  apiKey?: string;
                  enabled?: boolean | null;
                  models?: string[] | null;
                  retention?: boolean | null;
                  training?: boolean | null;
                  region?: AIRegion | null;
              }
            | string,
        ...rest: [
            string?,
            string?,
            (boolean | null)?,
            (string[] | null)?,
            (boolean | null)?,
            (boolean | null)?,
            (AIRegion | null)?,
        ]
    ): Promise<Models.AiProvider> {
        let params: {
            providerId: string;
            name?: string;
            apiKey?: string;
            enabled?: boolean | null;
            models?: string[] | null;
            retention?: boolean | null;
            training?: boolean | null;
            region?: AIRegion | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name?: string;
                apiKey?: string;
                enabled?: boolean | null;
                models?: string[] | null;
                retention?: boolean | null;
                training?: boolean | null;
                region?: AIRegion | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                apiKey: rest[1] as string,
                enabled: rest[2] as boolean | null,
                models: rest[3] as string[] | null,
                retention: rest[4] as boolean | null,
                training: rest[5] as boolean | null,
                region: rest[6] as AIRegion | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const apiKey = params.apiKey;
        const enabled = params.enabled;
        const models = params.models;
        const retention = params.retention;
        const training = params.training;
        const region = params.region;

        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        const apiPath = '/ai/providers/anthropic/{providerId}'.replace(
            '{providerId}',
            encodePath(providerId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof apiKey !== 'undefined') {
            apiPayload['apiKey'] = apiKey;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof models !== 'undefined') {
            apiPayload['models'] = models;
        }
        if (typeof retention !== 'undefined') {
            apiPayload['retention'] = retention;
        }
        if (typeof training !== 'undefined') {
            apiPayload['training'] = training;
        }
        if (typeof region !== 'undefined') {
            apiPayload['region'] = region;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'aiProvider',
            models: {
                aiProvider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        enabled: true,
                        models: [],
                        endpoint: '',
                        retention: true,
                        training: true,
                        hint: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Add a provider with an OpenAI-compatible API, such as DigitalOcean, Groq or Together AI, by its URL and API key. Requests sent through the provider use this key and are billed by the provider to its owner, not by Appwrite. Before the provider is saved, Appwrite checks the key and detects its base URL, with requests that spend no tokens. The key is never returned.
     *
     * @param {string} params.providerId - Provider ID. Generations name it in front of the model, like `anthropic` in `anthropic/claude-sonnet-5-5`, so a short name such as the provider type reads best. `appwrite` and `routers` are reserved. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Provider name.
     * @param {string} params.endpoint - URL of the provider's OpenAI-compatible API, such as `https://inference.do-ai.run`. A URL with `/v1`, or copied with an operation on the end such as `/chat/completions`, works too. Must be a public HTTPS address. Appwrite detects the base URL of the API from it, and saves that.
     * @param {string} params.apiKey - API key, sent to the provider as a Bearer token.
     * @param {boolean} params.enabled - Whether requests can be sent through the provider. Enabled by default.
     * @param {string[]} params.models - Models the provider may be used with, as the provider names them, such as `llama3.3-70b-instruct`, or patterns where `*` stands for any characters, such as `llama3.3-70b-instruct*`. Requests for any other model are refused. Leave empty to allow every model. Maximum of 100 models.
     * @param {boolean} params.retention - Whether the provider may keep the data it is sent, under your agreement with it. Your project's AI data policy is checked against `retention`, `training` and `region` before a generation is sent through the provider. Defaults to true, as for a provider that doesn't say.
     * @param {boolean} params.training - Whether the provider may train on the data it is sent, under your agreement with it. Defaults to true, as for a provider that doesn't say.
     * @param {AIRegion | null} params.region - Region the provider runs in, under your agreement with it. Defaults to null: the provider doesn't say.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiProvider>}
     */
    createCustomProvider(params: {
        providerId: string;
        name: string;
        endpoint: string;
        apiKey: string;
        enabled?: boolean;
        models?: string[];
        retention?: boolean;
        training?: boolean;
        region?: AIRegion | null;
    }): Promise<Models.AiProvider>;
    /**
     * Add a provider with an OpenAI-compatible API, such as DigitalOcean, Groq or Together AI, by its URL and API key. Requests sent through the provider use this key and are billed by the provider to its owner, not by Appwrite. Before the provider is saved, Appwrite checks the key and detects its base URL, with requests that spend no tokens. The key is never returned.
     *
     * @param {string} providerId - Provider ID. Generations name it in front of the model, like `anthropic` in `anthropic/claude-sonnet-5-5`, so a short name such as the provider type reads best. `appwrite` and `routers` are reserved. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Provider name.
     * @param {string} endpoint - URL of the provider's OpenAI-compatible API, such as `https://inference.do-ai.run`. A URL with `/v1`, or copied with an operation on the end such as `/chat/completions`, works too. Must be a public HTTPS address. Appwrite detects the base URL of the API from it, and saves that.
     * @param {string} apiKey - API key, sent to the provider as a Bearer token.
     * @param {boolean} enabled - Whether requests can be sent through the provider. Enabled by default.
     * @param {string[]} models - Models the provider may be used with, as the provider names them, such as `llama3.3-70b-instruct`, or patterns where `*` stands for any characters, such as `llama3.3-70b-instruct*`. Requests for any other model are refused. Leave empty to allow every model. Maximum of 100 models.
     * @param {boolean} retention - Whether the provider may keep the data it is sent, under your agreement with it. Your project's AI data policy is checked against `retention`, `training` and `region` before a generation is sent through the provider. Defaults to true, as for a provider that doesn't say.
     * @param {boolean} training - Whether the provider may train on the data it is sent, under your agreement with it. Defaults to true, as for a provider that doesn't say.
     * @param {AIRegion | null} region - Region the provider runs in, under your agreement with it. Defaults to null: the provider doesn't say.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiProvider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createCustomProvider(
        providerId: string,
        name: string,
        endpoint: string,
        apiKey: string,
        enabled?: boolean,
        models?: string[],
        retention?: boolean,
        training?: boolean,
        region?: AIRegion | null,
    ): Promise<Models.AiProvider>;
    createCustomProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name: string;
                  endpoint: string;
                  apiKey: string;
                  enabled?: boolean;
                  models?: string[];
                  retention?: boolean;
                  training?: boolean;
                  region?: AIRegion | null;
              }
            | string,
        ...rest: [
            string?,
            string?,
            string?,
            boolean?,
            string[]?,
            boolean?,
            boolean?,
            (AIRegion | null)?,
        ]
    ): Promise<Models.AiProvider> {
        let params: {
            providerId: string;
            name: string;
            endpoint: string;
            apiKey: string;
            enabled?: boolean;
            models?: string[];
            retention?: boolean;
            training?: boolean;
            region?: AIRegion | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name: string;
                endpoint: string;
                apiKey: string;
                enabled?: boolean;
                models?: string[];
                retention?: boolean;
                training?: boolean;
                region?: AIRegion | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                endpoint: rest[1] as string,
                apiKey: rest[2] as string,
                enabled: rest[3] as boolean,
                models: rest[4] as string[],
                retention: rest[5] as boolean,
                training: rest[6] as boolean,
                region: rest[7] as AIRegion | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const endpoint = params.endpoint;
        const apiKey = params.apiKey;
        const enabled = params.enabled;
        const models = params.models;
        const retention = params.retention;
        const training = params.training;
        const region = params.region;

        if (typeof providerId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        if (typeof endpoint === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "endpoint"',
            );
        }
        if (typeof apiKey === 'undefined') {
            throw new AppwriteException('Missing required parameter: "apiKey"');
        }
        const apiPath = '/ai/providers/custom';
        const apiPayload: Payload = {};
        if (typeof providerId !== 'undefined') {
            apiPayload['providerId'] = providerId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof endpoint !== 'undefined') {
            apiPayload['endpoint'] = endpoint;
        }
        if (typeof apiKey !== 'undefined') {
            apiPayload['apiKey'] = apiKey;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof models !== 'undefined') {
            apiPayload['models'] = models;
        }
        if (typeof retention !== 'undefined') {
            apiPayload['retention'] = retention;
        }
        if (typeof training !== 'undefined') {
            apiPayload['training'] = training;
        }
        if (typeof region !== 'undefined') {
            apiPayload['region'] = region;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'aiProvider',
            models: {
                aiProvider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        enabled: true,
                        models: [],
                        endpoint: '',
                        retention: true,
                        training: true,
                        hint: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a custom provider. Only the parameters you send change. A new endpoint or API key is checked, and the endpoint detected again, before it is saved.
     *
     * @param {string} params.providerId - Provider ID.
     * @param {string} params.name - Provider name.
     * @param {string} params.endpoint - URL of the provider's OpenAI-compatible API, such as `https://inference.do-ai.run`. Must be a public HTTPS address. Appwrite detects the base URL of the API from it, and saves that.
     * @param {string} params.apiKey - API key, sent to the provider as a Bearer token.
     * @param {boolean | null} params.enabled - Whether requests can be sent through the provider.
     * @param {string[] | null} params.models - Models the provider may be used with, as the provider names them, such as `llama3.3-70b-instruct`, or patterns where `*` stands for any characters, such as `llama3.3-70b-instruct*`. Requests for any other model are refused. An empty list allows every model. Maximum of 100 models.
     * @param {boolean | null} params.retention - Whether the provider may keep the data it is sent, under your agreement with it. Your project's AI data policy is checked against `retention`, `training` and `region` before a generation is sent through the provider.
     * @param {boolean | null} params.training - Whether the provider may train on the data it is sent, under your agreement with it.
     * @param {AIRegion | null} params.region - Region the provider runs in, under your agreement with it. Send null to clear it; leave it out to keep it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiProvider>}
     */
    updateCustomProvider(params: {
        providerId: string;
        name?: string;
        endpoint?: string;
        apiKey?: string;
        enabled?: boolean | null;
        models?: string[] | null;
        retention?: boolean | null;
        training?: boolean | null;
        region?: AIRegion | null;
    }): Promise<Models.AiProvider>;
    /**
     * Update a custom provider. Only the parameters you send change. A new endpoint or API key is checked, and the endpoint detected again, before it is saved.
     *
     * @param {string} providerId - Provider ID.
     * @param {string} name - Provider name.
     * @param {string} endpoint - URL of the provider's OpenAI-compatible API, such as `https://inference.do-ai.run`. Must be a public HTTPS address. Appwrite detects the base URL of the API from it, and saves that.
     * @param {string} apiKey - API key, sent to the provider as a Bearer token.
     * @param {boolean | null} enabled - Whether requests can be sent through the provider.
     * @param {string[] | null} models - Models the provider may be used with, as the provider names them, such as `llama3.3-70b-instruct`, or patterns where `*` stands for any characters, such as `llama3.3-70b-instruct*`. Requests for any other model are refused. An empty list allows every model. Maximum of 100 models.
     * @param {boolean | null} retention - Whether the provider may keep the data it is sent, under your agreement with it. Your project's AI data policy is checked against `retention`, `training` and `region` before a generation is sent through the provider.
     * @param {boolean | null} training - Whether the provider may train on the data it is sent, under your agreement with it.
     * @param {AIRegion | null} region - Region the provider runs in, under your agreement with it. Send null to clear it; leave it out to keep it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiProvider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateCustomProvider(
        providerId: string,
        name?: string,
        endpoint?: string,
        apiKey?: string,
        enabled?: boolean | null,
        models?: string[] | null,
        retention?: boolean | null,
        training?: boolean | null,
        region?: AIRegion | null,
    ): Promise<Models.AiProvider>;
    updateCustomProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name?: string;
                  endpoint?: string;
                  apiKey?: string;
                  enabled?: boolean | null;
                  models?: string[] | null;
                  retention?: boolean | null;
                  training?: boolean | null;
                  region?: AIRegion | null;
              }
            | string,
        ...rest: [
            string?,
            string?,
            string?,
            (boolean | null)?,
            (string[] | null)?,
            (boolean | null)?,
            (boolean | null)?,
            (AIRegion | null)?,
        ]
    ): Promise<Models.AiProvider> {
        let params: {
            providerId: string;
            name?: string;
            endpoint?: string;
            apiKey?: string;
            enabled?: boolean | null;
            models?: string[] | null;
            retention?: boolean | null;
            training?: boolean | null;
            region?: AIRegion | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name?: string;
                endpoint?: string;
                apiKey?: string;
                enabled?: boolean | null;
                models?: string[] | null;
                retention?: boolean | null;
                training?: boolean | null;
                region?: AIRegion | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                endpoint: rest[1] as string,
                apiKey: rest[2] as string,
                enabled: rest[3] as boolean | null,
                models: rest[4] as string[] | null,
                retention: rest[5] as boolean | null,
                training: rest[6] as boolean | null,
                region: rest[7] as AIRegion | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const endpoint = params.endpoint;
        const apiKey = params.apiKey;
        const enabled = params.enabled;
        const models = params.models;
        const retention = params.retention;
        const training = params.training;
        const region = params.region;

        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        const apiPath = '/ai/providers/custom/{providerId}'.replace(
            '{providerId}',
            encodePath(providerId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof endpoint !== 'undefined') {
            apiPayload['endpoint'] = endpoint;
        }
        if (typeof apiKey !== 'undefined') {
            apiPayload['apiKey'] = apiKey;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof models !== 'undefined') {
            apiPayload['models'] = models;
        }
        if (typeof retention !== 'undefined') {
            apiPayload['retention'] = retention;
        }
        if (typeof training !== 'undefined') {
            apiPayload['training'] = training;
        }
        if (typeof region !== 'undefined') {
            apiPayload['region'] = region;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'aiProvider',
            models: {
                aiProvider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        enabled: true,
                        models: [],
                        endpoint: '',
                        retention: true,
                        training: true,
                        hint: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Add a Gemini API key to the project. Requests sent through the provider use this key and are billed by Gemini to its owner, not by Appwrite. The key is checked with Gemini before it is saved and is never returned.
     *
     * @param {string} params.providerId - Provider ID. Generations name it in front of the model, like `anthropic` in `anthropic/claude-sonnet-5-5`, so a short name such as the provider type reads best. `appwrite` and `routers` are reserved. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Provider name.
     * @param {string} params.apiKey - Gemini API key.
     * @param {boolean} params.enabled - Whether requests can be sent through the provider. Enabled by default.
     * @param {string[]} params.models - Models the provider may be used with, as Gemini names them, such as `gemini-3.5-flash`, or patterns where `*` stands for any characters, such as `gemini-3.5-flash*`. Requests for any other model are refused. Leave empty to allow every model. Maximum of 100 models.
     * @param {boolean} params.retention - Whether the provider may keep the data it is sent, under your agreement with it. Your project's AI data policy is checked against `retention`, `training` and `region` before a generation is sent through the provider. Defaults to true, as for a provider that doesn't say.
     * @param {boolean} params.training - Whether the provider may train on the data it is sent, under your agreement with it. Defaults to true, as for a provider that doesn't say.
     * @param {AIRegion | null} params.region - Region the provider runs in, under your agreement with it. Defaults to null: the provider doesn't say.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiProvider>}
     */
    createGeminiProvider(params: {
        providerId: string;
        name: string;
        apiKey: string;
        enabled?: boolean;
        models?: string[];
        retention?: boolean;
        training?: boolean;
        region?: AIRegion | null;
    }): Promise<Models.AiProvider>;
    /**
     * Add a Gemini API key to the project. Requests sent through the provider use this key and are billed by Gemini to its owner, not by Appwrite. The key is checked with Gemini before it is saved and is never returned.
     *
     * @param {string} providerId - Provider ID. Generations name it in front of the model, like `anthropic` in `anthropic/claude-sonnet-5-5`, so a short name such as the provider type reads best. `appwrite` and `routers` are reserved. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Provider name.
     * @param {string} apiKey - Gemini API key.
     * @param {boolean} enabled - Whether requests can be sent through the provider. Enabled by default.
     * @param {string[]} models - Models the provider may be used with, as Gemini names them, such as `gemini-3.5-flash`, or patterns where `*` stands for any characters, such as `gemini-3.5-flash*`. Requests for any other model are refused. Leave empty to allow every model. Maximum of 100 models.
     * @param {boolean} retention - Whether the provider may keep the data it is sent, under your agreement with it. Your project's AI data policy is checked against `retention`, `training` and `region` before a generation is sent through the provider. Defaults to true, as for a provider that doesn't say.
     * @param {boolean} training - Whether the provider may train on the data it is sent, under your agreement with it. Defaults to true, as for a provider that doesn't say.
     * @param {AIRegion | null} region - Region the provider runs in, under your agreement with it. Defaults to null: the provider doesn't say.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiProvider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createGeminiProvider(
        providerId: string,
        name: string,
        apiKey: string,
        enabled?: boolean,
        models?: string[],
        retention?: boolean,
        training?: boolean,
        region?: AIRegion | null,
    ): Promise<Models.AiProvider>;
    createGeminiProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name: string;
                  apiKey: string;
                  enabled?: boolean;
                  models?: string[];
                  retention?: boolean;
                  training?: boolean;
                  region?: AIRegion | null;
              }
            | string,
        ...rest: [
            string?,
            string?,
            boolean?,
            string[]?,
            boolean?,
            boolean?,
            (AIRegion | null)?,
        ]
    ): Promise<Models.AiProvider> {
        let params: {
            providerId: string;
            name: string;
            apiKey: string;
            enabled?: boolean;
            models?: string[];
            retention?: boolean;
            training?: boolean;
            region?: AIRegion | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name: string;
                apiKey: string;
                enabled?: boolean;
                models?: string[];
                retention?: boolean;
                training?: boolean;
                region?: AIRegion | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                apiKey: rest[1] as string,
                enabled: rest[2] as boolean,
                models: rest[3] as string[],
                retention: rest[4] as boolean,
                training: rest[5] as boolean,
                region: rest[6] as AIRegion | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const apiKey = params.apiKey;
        const enabled = params.enabled;
        const models = params.models;
        const retention = params.retention;
        const training = params.training;
        const region = params.region;

        if (typeof providerId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        if (typeof apiKey === 'undefined') {
            throw new AppwriteException('Missing required parameter: "apiKey"');
        }
        const apiPath = '/ai/providers/gemini';
        const apiPayload: Payload = {};
        if (typeof providerId !== 'undefined') {
            apiPayload['providerId'] = providerId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof apiKey !== 'undefined') {
            apiPayload['apiKey'] = apiKey;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof models !== 'undefined') {
            apiPayload['models'] = models;
        }
        if (typeof retention !== 'undefined') {
            apiPayload['retention'] = retention;
        }
        if (typeof training !== 'undefined') {
            apiPayload['training'] = training;
        }
        if (typeof region !== 'undefined') {
            apiPayload['region'] = region;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'aiProvider',
            models: {
                aiProvider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        enabled: true,
                        models: [],
                        endpoint: '',
                        retention: true,
                        training: true,
                        hint: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a Gemini provider. Only the parameters you send change. A new API key is checked with Gemini before it is saved.
     *
     * @param {string} params.providerId - Provider ID.
     * @param {string} params.name - Provider name.
     * @param {string} params.apiKey - Gemini API key.
     * @param {boolean | null} params.enabled - Whether requests can be sent through the provider.
     * @param {string[] | null} params.models - Models the provider may be used with, as Gemini names them, such as `gemini-3.5-flash`, or patterns where `*` stands for any characters, such as `gemini-3.5-flash*`. Requests for any other model are refused. An empty list allows every model. Maximum of 100 models.
     * @param {boolean | null} params.retention - Whether the provider may keep the data it is sent, under your agreement with it. Your project's AI data policy is checked against `retention`, `training` and `region` before a generation is sent through the provider.
     * @param {boolean | null} params.training - Whether the provider may train on the data it is sent, under your agreement with it.
     * @param {AIRegion | null} params.region - Region the provider runs in, under your agreement with it. Send null to clear it; leave it out to keep it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiProvider>}
     */
    updateGeminiProvider(params: {
        providerId: string;
        name?: string;
        apiKey?: string;
        enabled?: boolean | null;
        models?: string[] | null;
        retention?: boolean | null;
        training?: boolean | null;
        region?: AIRegion | null;
    }): Promise<Models.AiProvider>;
    /**
     * Update a Gemini provider. Only the parameters you send change. A new API key is checked with Gemini before it is saved.
     *
     * @param {string} providerId - Provider ID.
     * @param {string} name - Provider name.
     * @param {string} apiKey - Gemini API key.
     * @param {boolean | null} enabled - Whether requests can be sent through the provider.
     * @param {string[] | null} models - Models the provider may be used with, as Gemini names them, such as `gemini-3.5-flash`, or patterns where `*` stands for any characters, such as `gemini-3.5-flash*`. Requests for any other model are refused. An empty list allows every model. Maximum of 100 models.
     * @param {boolean | null} retention - Whether the provider may keep the data it is sent, under your agreement with it. Your project's AI data policy is checked against `retention`, `training` and `region` before a generation is sent through the provider.
     * @param {boolean | null} training - Whether the provider may train on the data it is sent, under your agreement with it.
     * @param {AIRegion | null} region - Region the provider runs in, under your agreement with it. Send null to clear it; leave it out to keep it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiProvider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateGeminiProvider(
        providerId: string,
        name?: string,
        apiKey?: string,
        enabled?: boolean | null,
        models?: string[] | null,
        retention?: boolean | null,
        training?: boolean | null,
        region?: AIRegion | null,
    ): Promise<Models.AiProvider>;
    updateGeminiProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name?: string;
                  apiKey?: string;
                  enabled?: boolean | null;
                  models?: string[] | null;
                  retention?: boolean | null;
                  training?: boolean | null;
                  region?: AIRegion | null;
              }
            | string,
        ...rest: [
            string?,
            string?,
            (boolean | null)?,
            (string[] | null)?,
            (boolean | null)?,
            (boolean | null)?,
            (AIRegion | null)?,
        ]
    ): Promise<Models.AiProvider> {
        let params: {
            providerId: string;
            name?: string;
            apiKey?: string;
            enabled?: boolean | null;
            models?: string[] | null;
            retention?: boolean | null;
            training?: boolean | null;
            region?: AIRegion | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name?: string;
                apiKey?: string;
                enabled?: boolean | null;
                models?: string[] | null;
                retention?: boolean | null;
                training?: boolean | null;
                region?: AIRegion | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                apiKey: rest[1] as string,
                enabled: rest[2] as boolean | null,
                models: rest[3] as string[] | null,
                retention: rest[4] as boolean | null,
                training: rest[5] as boolean | null,
                region: rest[6] as AIRegion | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const apiKey = params.apiKey;
        const enabled = params.enabled;
        const models = params.models;
        const retention = params.retention;
        const training = params.training;
        const region = params.region;

        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        const apiPath = '/ai/providers/gemini/{providerId}'.replace(
            '{providerId}',
            encodePath(providerId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof apiKey !== 'undefined') {
            apiPayload['apiKey'] = apiKey;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof models !== 'undefined') {
            apiPayload['models'] = models;
        }
        if (typeof retention !== 'undefined') {
            apiPayload['retention'] = retention;
        }
        if (typeof training !== 'undefined') {
            apiPayload['training'] = training;
        }
        if (typeof region !== 'undefined') {
            apiPayload['region'] = region;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'aiProvider',
            models: {
                aiProvider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        enabled: true,
                        models: [],
                        endpoint: '',
                        retention: true,
                        training: true,
                        hint: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Add a OpenAI API key to the project. Requests sent through the provider use this key and are billed by OpenAI to its owner, not by Appwrite. The key is checked with OpenAI before it is saved and is never returned.
     *
     * @param {string} params.providerId - Provider ID. Generations name it in front of the model, like `anthropic` in `anthropic/claude-sonnet-5-5`, so a short name such as the provider type reads best. `appwrite` and `routers` are reserved. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Provider name.
     * @param {string} params.apiKey - OpenAI API key.
     * @param {boolean} params.enabled - Whether requests can be sent through the provider. Enabled by default.
     * @param {string[]} params.models - Models the provider may be used with, as OpenAI names them, such as `gpt-6.1-terra`, or patterns where `*` stands for any characters, such as `gpt-6.1-terra*`. Requests for any other model are refused. Leave empty to allow every model. Maximum of 100 models.
     * @param {boolean} params.retention - Whether the provider may keep the data it is sent, under your agreement with it. Your project's AI data policy is checked against `retention`, `training` and `region` before a generation is sent through the provider. Defaults to true, as for a provider that doesn't say.
     * @param {boolean} params.training - Whether the provider may train on the data it is sent, under your agreement with it. Defaults to true, as for a provider that doesn't say.
     * @param {AIRegion | null} params.region - Region the provider runs in, under your agreement with it. Defaults to null: the provider doesn't say.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiProvider>}
     */
    createOpenAIProvider(params: {
        providerId: string;
        name: string;
        apiKey: string;
        enabled?: boolean;
        models?: string[];
        retention?: boolean;
        training?: boolean;
        region?: AIRegion | null;
    }): Promise<Models.AiProvider>;
    /**
     * Add a OpenAI API key to the project. Requests sent through the provider use this key and are billed by OpenAI to its owner, not by Appwrite. The key is checked with OpenAI before it is saved and is never returned.
     *
     * @param {string} providerId - Provider ID. Generations name it in front of the model, like `anthropic` in `anthropic/claude-sonnet-5-5`, so a short name such as the provider type reads best. `appwrite` and `routers` are reserved. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Provider name.
     * @param {string} apiKey - OpenAI API key.
     * @param {boolean} enabled - Whether requests can be sent through the provider. Enabled by default.
     * @param {string[]} models - Models the provider may be used with, as OpenAI names them, such as `gpt-6.1-terra`, or patterns where `*` stands for any characters, such as `gpt-6.1-terra*`. Requests for any other model are refused. Leave empty to allow every model. Maximum of 100 models.
     * @param {boolean} retention - Whether the provider may keep the data it is sent, under your agreement with it. Your project's AI data policy is checked against `retention`, `training` and `region` before a generation is sent through the provider. Defaults to true, as for a provider that doesn't say.
     * @param {boolean} training - Whether the provider may train on the data it is sent, under your agreement with it. Defaults to true, as for a provider that doesn't say.
     * @param {AIRegion | null} region - Region the provider runs in, under your agreement with it. Defaults to null: the provider doesn't say.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiProvider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createOpenAIProvider(
        providerId: string,
        name: string,
        apiKey: string,
        enabled?: boolean,
        models?: string[],
        retention?: boolean,
        training?: boolean,
        region?: AIRegion | null,
    ): Promise<Models.AiProvider>;
    createOpenAIProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name: string;
                  apiKey: string;
                  enabled?: boolean;
                  models?: string[];
                  retention?: boolean;
                  training?: boolean;
                  region?: AIRegion | null;
              }
            | string,
        ...rest: [
            string?,
            string?,
            boolean?,
            string[]?,
            boolean?,
            boolean?,
            (AIRegion | null)?,
        ]
    ): Promise<Models.AiProvider> {
        let params: {
            providerId: string;
            name: string;
            apiKey: string;
            enabled?: boolean;
            models?: string[];
            retention?: boolean;
            training?: boolean;
            region?: AIRegion | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name: string;
                apiKey: string;
                enabled?: boolean;
                models?: string[];
                retention?: boolean;
                training?: boolean;
                region?: AIRegion | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                apiKey: rest[1] as string,
                enabled: rest[2] as boolean,
                models: rest[3] as string[],
                retention: rest[4] as boolean,
                training: rest[5] as boolean,
                region: rest[6] as AIRegion | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const apiKey = params.apiKey;
        const enabled = params.enabled;
        const models = params.models;
        const retention = params.retention;
        const training = params.training;
        const region = params.region;

        if (typeof providerId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        if (typeof apiKey === 'undefined') {
            throw new AppwriteException('Missing required parameter: "apiKey"');
        }
        const apiPath = '/ai/providers/openai';
        const apiPayload: Payload = {};
        if (typeof providerId !== 'undefined') {
            apiPayload['providerId'] = providerId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof apiKey !== 'undefined') {
            apiPayload['apiKey'] = apiKey;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof models !== 'undefined') {
            apiPayload['models'] = models;
        }
        if (typeof retention !== 'undefined') {
            apiPayload['retention'] = retention;
        }
        if (typeof training !== 'undefined') {
            apiPayload['training'] = training;
        }
        if (typeof region !== 'undefined') {
            apiPayload['region'] = region;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'aiProvider',
            models: {
                aiProvider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        enabled: true,
                        models: [],
                        endpoint: '',
                        retention: true,
                        training: true,
                        hint: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a OpenAI provider. Only the parameters you send change. A new API key is checked with OpenAI before it is saved.
     *
     * @param {string} params.providerId - Provider ID.
     * @param {string} params.name - Provider name.
     * @param {string} params.apiKey - OpenAI API key.
     * @param {boolean | null} params.enabled - Whether requests can be sent through the provider.
     * @param {string[] | null} params.models - Models the provider may be used with, as OpenAI names them, such as `gpt-6.1-terra`, or patterns where `*` stands for any characters, such as `gpt-6.1-terra*`. Requests for any other model are refused. An empty list allows every model. Maximum of 100 models.
     * @param {boolean | null} params.retention - Whether the provider may keep the data it is sent, under your agreement with it. Your project's AI data policy is checked against `retention`, `training` and `region` before a generation is sent through the provider.
     * @param {boolean | null} params.training - Whether the provider may train on the data it is sent, under your agreement with it.
     * @param {AIRegion | null} params.region - Region the provider runs in, under your agreement with it. Send null to clear it; leave it out to keep it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiProvider>}
     */
    updateOpenAIProvider(params: {
        providerId: string;
        name?: string;
        apiKey?: string;
        enabled?: boolean | null;
        models?: string[] | null;
        retention?: boolean | null;
        training?: boolean | null;
        region?: AIRegion | null;
    }): Promise<Models.AiProvider>;
    /**
     * Update a OpenAI provider. Only the parameters you send change. A new API key is checked with OpenAI before it is saved.
     *
     * @param {string} providerId - Provider ID.
     * @param {string} name - Provider name.
     * @param {string} apiKey - OpenAI API key.
     * @param {boolean | null} enabled - Whether requests can be sent through the provider.
     * @param {string[] | null} models - Models the provider may be used with, as OpenAI names them, such as `gpt-6.1-terra`, or patterns where `*` stands for any characters, such as `gpt-6.1-terra*`. Requests for any other model are refused. An empty list allows every model. Maximum of 100 models.
     * @param {boolean | null} retention - Whether the provider may keep the data it is sent, under your agreement with it. Your project's AI data policy is checked against `retention`, `training` and `region` before a generation is sent through the provider.
     * @param {boolean | null} training - Whether the provider may train on the data it is sent, under your agreement with it.
     * @param {AIRegion | null} region - Region the provider runs in, under your agreement with it. Send null to clear it; leave it out to keep it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiProvider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateOpenAIProvider(
        providerId: string,
        name?: string,
        apiKey?: string,
        enabled?: boolean | null,
        models?: string[] | null,
        retention?: boolean | null,
        training?: boolean | null,
        region?: AIRegion | null,
    ): Promise<Models.AiProvider>;
    updateOpenAIProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name?: string;
                  apiKey?: string;
                  enabled?: boolean | null;
                  models?: string[] | null;
                  retention?: boolean | null;
                  training?: boolean | null;
                  region?: AIRegion | null;
              }
            | string,
        ...rest: [
            string?,
            string?,
            (boolean | null)?,
            (string[] | null)?,
            (boolean | null)?,
            (boolean | null)?,
            (AIRegion | null)?,
        ]
    ): Promise<Models.AiProvider> {
        let params: {
            providerId: string;
            name?: string;
            apiKey?: string;
            enabled?: boolean | null;
            models?: string[] | null;
            retention?: boolean | null;
            training?: boolean | null;
            region?: AIRegion | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name?: string;
                apiKey?: string;
                enabled?: boolean | null;
                models?: string[] | null;
                retention?: boolean | null;
                training?: boolean | null;
                region?: AIRegion | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                apiKey: rest[1] as string,
                enabled: rest[2] as boolean | null,
                models: rest[3] as string[] | null,
                retention: rest[4] as boolean | null,
                training: rest[5] as boolean | null,
                region: rest[6] as AIRegion | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const apiKey = params.apiKey;
        const enabled = params.enabled;
        const models = params.models;
        const retention = params.retention;
        const training = params.training;
        const region = params.region;

        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        const apiPath = '/ai/providers/openai/{providerId}'.replace(
            '{providerId}',
            encodePath(providerId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof apiKey !== 'undefined') {
            apiPayload['apiKey'] = apiKey;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof models !== 'undefined') {
            apiPayload['models'] = models;
        }
        if (typeof retention !== 'undefined') {
            apiPayload['retention'] = retention;
        }
        if (typeof training !== 'undefined') {
            apiPayload['training'] = training;
        }
        if (typeof region !== 'undefined') {
            apiPayload['region'] = region;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'aiProvider',
            models: {
                aiProvider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        enabled: true,
                        models: [],
                        endpoint: '',
                        retention: true,
                        training: true,
                        hint: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Add a OpenRouter API key to the project. Requests sent through the provider use this key and are billed by OpenRouter to its owner, not by Appwrite. The key is checked with OpenRouter before it is saved and is never returned.
     *
     * @param {string} params.providerId - Provider ID. Generations name it in front of the model, like `anthropic` in `anthropic/claude-sonnet-5-5`, so a short name such as the provider type reads best. `appwrite` and `routers` are reserved. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Provider name.
     * @param {string} params.apiKey - OpenRouter API key.
     * @param {boolean} params.enabled - Whether requests can be sent through the provider. Enabled by default.
     * @param {string[]} params.models - Models the provider may be used with, as OpenRouter names them, such as `anthropic/claude-sonnet-5.5`, or patterns where `*` stands for any characters, such as `anthropic/claude-sonnet-5.5*`. Requests for any other model are refused. Leave empty to allow every model. Maximum of 100 models.
     * @param {boolean} params.retention - Whether the provider may keep the data it is sent, under your agreement with it. Your project's AI data policy is checked against `retention`, `training` and `region` before a generation is sent through the provider. Defaults to true, as for a provider that doesn't say.
     * @param {boolean} params.training - Whether the provider may train on the data it is sent, under your agreement with it. Defaults to true, as for a provider that doesn't say.
     * @param {AIRegion | null} params.region - Region the provider runs in, under your agreement with it. Defaults to null: the provider doesn't say.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiProvider>}
     */
    createOpenRouterProvider(params: {
        providerId: string;
        name: string;
        apiKey: string;
        enabled?: boolean;
        models?: string[];
        retention?: boolean;
        training?: boolean;
        region?: AIRegion | null;
    }): Promise<Models.AiProvider>;
    /**
     * Add a OpenRouter API key to the project. Requests sent through the provider use this key and are billed by OpenRouter to its owner, not by Appwrite. The key is checked with OpenRouter before it is saved and is never returned.
     *
     * @param {string} providerId - Provider ID. Generations name it in front of the model, like `anthropic` in `anthropic/claude-sonnet-5-5`, so a short name such as the provider type reads best. `appwrite` and `routers` are reserved. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Provider name.
     * @param {string} apiKey - OpenRouter API key.
     * @param {boolean} enabled - Whether requests can be sent through the provider. Enabled by default.
     * @param {string[]} models - Models the provider may be used with, as OpenRouter names them, such as `anthropic/claude-sonnet-5.5`, or patterns where `*` stands for any characters, such as `anthropic/claude-sonnet-5.5*`. Requests for any other model are refused. Leave empty to allow every model. Maximum of 100 models.
     * @param {boolean} retention - Whether the provider may keep the data it is sent, under your agreement with it. Your project's AI data policy is checked against `retention`, `training` and `region` before a generation is sent through the provider. Defaults to true, as for a provider that doesn't say.
     * @param {boolean} training - Whether the provider may train on the data it is sent, under your agreement with it. Defaults to true, as for a provider that doesn't say.
     * @param {AIRegion | null} region - Region the provider runs in, under your agreement with it. Defaults to null: the provider doesn't say.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiProvider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createOpenRouterProvider(
        providerId: string,
        name: string,
        apiKey: string,
        enabled?: boolean,
        models?: string[],
        retention?: boolean,
        training?: boolean,
        region?: AIRegion | null,
    ): Promise<Models.AiProvider>;
    createOpenRouterProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name: string;
                  apiKey: string;
                  enabled?: boolean;
                  models?: string[];
                  retention?: boolean;
                  training?: boolean;
                  region?: AIRegion | null;
              }
            | string,
        ...rest: [
            string?,
            string?,
            boolean?,
            string[]?,
            boolean?,
            boolean?,
            (AIRegion | null)?,
        ]
    ): Promise<Models.AiProvider> {
        let params: {
            providerId: string;
            name: string;
            apiKey: string;
            enabled?: boolean;
            models?: string[];
            retention?: boolean;
            training?: boolean;
            region?: AIRegion | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name: string;
                apiKey: string;
                enabled?: boolean;
                models?: string[];
                retention?: boolean;
                training?: boolean;
                region?: AIRegion | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                apiKey: rest[1] as string,
                enabled: rest[2] as boolean,
                models: rest[3] as string[],
                retention: rest[4] as boolean,
                training: rest[5] as boolean,
                region: rest[6] as AIRegion | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const apiKey = params.apiKey;
        const enabled = params.enabled;
        const models = params.models;
        const retention = params.retention;
        const training = params.training;
        const region = params.region;

        if (typeof providerId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        if (typeof apiKey === 'undefined') {
            throw new AppwriteException('Missing required parameter: "apiKey"');
        }
        const apiPath = '/ai/providers/openrouter';
        const apiPayload: Payload = {};
        if (typeof providerId !== 'undefined') {
            apiPayload['providerId'] = providerId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof apiKey !== 'undefined') {
            apiPayload['apiKey'] = apiKey;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof models !== 'undefined') {
            apiPayload['models'] = models;
        }
        if (typeof retention !== 'undefined') {
            apiPayload['retention'] = retention;
        }
        if (typeof training !== 'undefined') {
            apiPayload['training'] = training;
        }
        if (typeof region !== 'undefined') {
            apiPayload['region'] = region;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'aiProvider',
            models: {
                aiProvider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        enabled: true,
                        models: [],
                        endpoint: '',
                        retention: true,
                        training: true,
                        hint: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a OpenRouter provider. Only the parameters you send change. A new API key is checked with OpenRouter before it is saved.
     *
     * @param {string} params.providerId - Provider ID.
     * @param {string} params.name - Provider name.
     * @param {string} params.apiKey - OpenRouter API key.
     * @param {boolean | null} params.enabled - Whether requests can be sent through the provider.
     * @param {string[] | null} params.models - Models the provider may be used with, as OpenRouter names them, such as `anthropic/claude-sonnet-5.5`, or patterns where `*` stands for any characters, such as `anthropic/claude-sonnet-5.5*`. Requests for any other model are refused. An empty list allows every model. Maximum of 100 models.
     * @param {boolean | null} params.retention - Whether the provider may keep the data it is sent, under your agreement with it. Your project's AI data policy is checked against `retention`, `training` and `region` before a generation is sent through the provider.
     * @param {boolean | null} params.training - Whether the provider may train on the data it is sent, under your agreement with it.
     * @param {AIRegion | null} params.region - Region the provider runs in, under your agreement with it. Send null to clear it; leave it out to keep it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiProvider>}
     */
    updateOpenRouterProvider(params: {
        providerId: string;
        name?: string;
        apiKey?: string;
        enabled?: boolean | null;
        models?: string[] | null;
        retention?: boolean | null;
        training?: boolean | null;
        region?: AIRegion | null;
    }): Promise<Models.AiProvider>;
    /**
     * Update a OpenRouter provider. Only the parameters you send change. A new API key is checked with OpenRouter before it is saved.
     *
     * @param {string} providerId - Provider ID.
     * @param {string} name - Provider name.
     * @param {string} apiKey - OpenRouter API key.
     * @param {boolean | null} enabled - Whether requests can be sent through the provider.
     * @param {string[] | null} models - Models the provider may be used with, as OpenRouter names them, such as `anthropic/claude-sonnet-5.5`, or patterns where `*` stands for any characters, such as `anthropic/claude-sonnet-5.5*`. Requests for any other model are refused. An empty list allows every model. Maximum of 100 models.
     * @param {boolean | null} retention - Whether the provider may keep the data it is sent, under your agreement with it. Your project's AI data policy is checked against `retention`, `training` and `region` before a generation is sent through the provider.
     * @param {boolean | null} training - Whether the provider may train on the data it is sent, under your agreement with it.
     * @param {AIRegion | null} region - Region the provider runs in, under your agreement with it. Send null to clear it; leave it out to keep it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiProvider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateOpenRouterProvider(
        providerId: string,
        name?: string,
        apiKey?: string,
        enabled?: boolean | null,
        models?: string[] | null,
        retention?: boolean | null,
        training?: boolean | null,
        region?: AIRegion | null,
    ): Promise<Models.AiProvider>;
    updateOpenRouterProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name?: string;
                  apiKey?: string;
                  enabled?: boolean | null;
                  models?: string[] | null;
                  retention?: boolean | null;
                  training?: boolean | null;
                  region?: AIRegion | null;
              }
            | string,
        ...rest: [
            string?,
            string?,
            (boolean | null)?,
            (string[] | null)?,
            (boolean | null)?,
            (boolean | null)?,
            (AIRegion | null)?,
        ]
    ): Promise<Models.AiProvider> {
        let params: {
            providerId: string;
            name?: string;
            apiKey?: string;
            enabled?: boolean | null;
            models?: string[] | null;
            retention?: boolean | null;
            training?: boolean | null;
            region?: AIRegion | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name?: string;
                apiKey?: string;
                enabled?: boolean | null;
                models?: string[] | null;
                retention?: boolean | null;
                training?: boolean | null;
                region?: AIRegion | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                apiKey: rest[1] as string,
                enabled: rest[2] as boolean | null,
                models: rest[3] as string[] | null,
                retention: rest[4] as boolean | null,
                training: rest[5] as boolean | null,
                region: rest[6] as AIRegion | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const apiKey = params.apiKey;
        const enabled = params.enabled;
        const models = params.models;
        const retention = params.retention;
        const training = params.training;
        const region = params.region;

        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        const apiPath = '/ai/providers/openrouter/{providerId}'.replace(
            '{providerId}',
            encodePath(providerId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof apiKey !== 'undefined') {
            apiPayload['apiKey'] = apiKey;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof models !== 'undefined') {
            apiPayload['models'] = models;
        }
        if (typeof retention !== 'undefined') {
            apiPayload['retention'] = retention;
        }
        if (typeof training !== 'undefined') {
            apiPayload['training'] = training;
        }
        if (typeof region !== 'undefined') {
            apiPayload['region'] = region;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'aiProvider',
            models: {
                aiProvider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        enabled: true,
                        models: [],
                        endpoint: '',
                        retention: true,
                        training: true,
                        hint: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get a provider by its ID. The API key is never returned, only a hint of it. `appwrite` is the provider every project has built in, for the models Appwrite offers itself.
     *
     * @param {string} params.providerId - Provider ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiProvider>}
     */
    getProvider(params: { providerId: string }): Promise<Models.AiProvider>;
    /**
     * Get a provider by its ID. The API key is never returned, only a hint of it. `appwrite` is the provider every project has built in, for the models Appwrite offers itself.
     *
     * @param {string} providerId - Provider ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiProvider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getProvider(providerId: string): Promise<Models.AiProvider>;
    getProvider(
        paramsOrFirst: { providerId: string } | string,
    ): Promise<Models.AiProvider> {
        let params: { providerId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { providerId: string };
        } else {
            params = {
                providerId: paramsOrFirst as string,
            };
        }

        const providerId = params.providerId;

        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        const apiPath = '/ai/providers/{providerId}'.replace(
            '{providerId}',
            encodePath(providerId),
        );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'aiProvider',
            models: {
                aiProvider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        enabled: true,
                        models: [],
                        endpoint: '',
                        retention: true,
                        training: true,
                        hint: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Delete a provider and its API key. Requests sent through it fail from then on. `appwrite`, the provider every project has built in, can't be deleted.
     *
     * @param {string} params.providerId - Provider ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    deleteProvider(params: { providerId: string }): Promise<{}>;
    /**
     * Delete a provider and its API key. Requests sent through it fail from then on. `appwrite`, the provider every project has built in, can't be deleted.
     *
     * @param {string} providerId - Provider ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deleteProvider(providerId: string): Promise<{}>;
    deleteProvider(
        paramsOrFirst: { providerId: string } | string,
    ): Promise<{}> {
        let params: { providerId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { providerId: string };
        } else {
            params = {
                providerId: paramsOrFirst as string,
            };
        }

        const providerId = params.providerId;

        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        const apiPath = '/ai/providers/{providerId}'.replace(
            '{providerId}',
            encodePath(providerId),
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
     * List the models a provider offers, with the types of generation each can be used for, the token limits and params of a text model, and what it declares about the data it is sent. `appwrite` lists every model Appwrite offers itself, text, image, speech and video, which the project's AI data policy is checked against. A project's own provider lists the models it offers to its key right now, as the provider reports them, narrowed to the ones it allows. Filter on `types` with `Query.contains('types', ['image'])` for the models of one type of generation. A generation's `model` is the provider ID, a slash, and a model's `$id`.
     *
     * @param {string} params.providerId - Provider ID: `appwrite` for the models Appwrite offers itself.
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: $id, types, contextTokens, maxOutputTokens, supportedParameters, retention, training, region
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiModelList>}
     */
    listModels(params: {
        providerId: string;
        queries?: string[];
        total?: boolean;
    }): Promise<Models.AiModelList>;
    /**
     * List the models a provider offers, with the types of generation each can be used for, the token limits and params of a text model, and what it declares about the data it is sent. `appwrite` lists every model Appwrite offers itself, text, image, speech and video, which the project's AI data policy is checked against. A project's own provider lists the models it offers to its key right now, as the provider reports them, narrowed to the ones it allows. Filter on `types` with `Query.contains('types', ['image'])` for the models of one type of generation. A generation's `model` is the provider ID, a slash, and a model's `$id`.
     *
     * @param {string} providerId - Provider ID: `appwrite` for the models Appwrite offers itself.
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: $id, types, contextTokens, maxOutputTokens, supportedParameters, retention, training, region
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiModelList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listModels(
        providerId: string,
        queries?: string[],
        total?: boolean,
    ): Promise<Models.AiModelList>;
    listModels(
        paramsOrFirst:
            | { providerId: string; queries?: string[]; total?: boolean }
            | string,
        ...rest: [string[]?, boolean?]
    ): Promise<Models.AiModelList> {
        let params: { providerId: string; queries?: string[]; total?: boolean };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                queries?: string[];
                total?: boolean;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                queries: rest[0] as string[],
                total: rest[1] as boolean,
            };
        }

        const providerId = params.providerId;
        const queries = params.queries;
        const total = params.total;

        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        const apiPath = '/ai/providers/{providerId}/models'.replace(
            '{providerId}',
            encodePath(providerId),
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
            root: 'aiModelList',
            models: {
                aiModelList: {
                    defaults: {
                        total: 0,
                        models: [],
                    },
                    properties: {
                        models: {
                            items: 'aiModel',
                        },
                    },
                },
                aiModel: {
                    defaults: {
                        $id: '',
                        providerId: '',
                        types: [],
                        supportedParameters: [],
                        retention: true,
                        training: true,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get a model a provider offers by its `$id`, with the types of generation it can be used for, the token limits and params of a text model, and what it declares about the data it is sent. A model of a project's own provider must be one the provider allows.
     *
     * @param {string} params.providerId - Provider ID: `appwrite` for the models Appwrite offers itself.
     * @param {string} params.modelId - Model ID, as the provider names it, such as `gpt-5.2`. A slash in it, as in OpenRouter's `openai/gpt-5`, is URL-encoded in the path of a REST request: `openai%2Fgpt-5`.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiModel>}
     */
    getModel(params: {
        providerId: string;
        modelId: string;
    }): Promise<Models.AiModel>;
    /**
     * Get a model a provider offers by its `$id`, with the types of generation it can be used for, the token limits and params of a text model, and what it declares about the data it is sent. A model of a project's own provider must be one the provider allows.
     *
     * @param {string} providerId - Provider ID: `appwrite` for the models Appwrite offers itself.
     * @param {string} modelId - Model ID, as the provider names it, such as `gpt-5.2`. A slash in it, as in OpenRouter's `openai/gpt-5`, is URL-encoded in the path of a REST request: `openai%2Fgpt-5`.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AiModel>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getModel(providerId: string, modelId: string): Promise<Models.AiModel>;
    getModel(
        paramsOrFirst: { providerId: string; modelId: string } | string,
        ...rest: [string?]
    ): Promise<Models.AiModel> {
        let params: { providerId: string; modelId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                modelId: string;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                modelId: rest[0] as string,
            };
        }

        const providerId = params.providerId;
        const modelId = params.modelId;

        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        if (typeof modelId === 'undefined' || modelId === '') {
            throw new AppwriteException(
                'Missing required parameter: "modelId"',
            );
        }
        const apiPath = '/ai/providers/{providerId}/models/{modelId}'
            .replace('{providerId}', encodePath(providerId))
            .replace('{modelId}', encodePath(modelId));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'aiModel',
            models: {
                aiModel: {
                    defaults: {
                        $id: '',
                        providerId: '',
                        types: [],
                        supportedParameters: [],
                        retention: true,
                        training: true,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }
}
