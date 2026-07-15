/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { NotificationDelivery } from '../models/NotificationDelivery';
import type { NotificationPreference } from '../models/NotificationPreference';
import type { NotificationProvider } from '../models/NotificationProvider';
import type { NotificationReminder } from '../models/NotificationReminder';
import type { NotificationTemplate } from '../models/NotificationTemplate';
import type { SavePreferenceRequest } from '../models/SavePreferenceRequest';
import type { SaveProviderRequest } from '../models/SaveProviderRequest';
import type { SaveReminderRequest } from '../models/SaveReminderRequest';
import type { SaveTemplateRequest } from '../models/SaveTemplateRequest';
import type { SendNotificationRequest } from '../models/SendNotificationRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class NotificationControllerService {
    /**
     * @returns NotificationTemplate OK
     * @throws ApiError
     */
    public static listTemplates(): CancelablePromise<Array<NotificationTemplate>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/notifications/templates',
            errors: {
                400: `Bad Request`,
            },
        });
    }
    /**
     * @param requestBody
     * @returns NotificationTemplate OK
     * @throws ApiError
     */
    public static saveTemplate(
        requestBody: SaveTemplateRequest,
    ): CancelablePromise<NotificationTemplate> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/notifications/templates',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Bad Request`,
            },
        });
    }
    /**
     * @returns NotificationReminder OK
     * @throws ApiError
     */
    public static listReminders(): CancelablePromise<Array<NotificationReminder>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/notifications/reminders',
            errors: {
                400: `Bad Request`,
            },
        });
    }
    /**
     * @param requestBody
     * @returns NotificationReminder OK
     * @throws ApiError
     */
    public static saveReminder(
        requestBody: SaveReminderRequest,
    ): CancelablePromise<NotificationReminder> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/notifications/reminders',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Bad Request`,
            },
        });
    }
    /**
     * @returns NotificationProvider OK
     * @throws ApiError
     */
    public static listProviders(): CancelablePromise<Array<NotificationProvider>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/notifications/providers',
            errors: {
                400: `Bad Request`,
            },
        });
    }
    /**
     * @param requestBody
     * @returns NotificationProvider OK
     * @throws ApiError
     */
    public static saveProvider(
        requestBody: SaveProviderRequest,
    ): CancelablePromise<NotificationProvider> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/notifications/providers',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Bad Request`,
            },
        });
    }
    /**
     * @param requestBody
     * @returns NotificationPreference OK
     * @throws ApiError
     */
    public static savePreference(
        requestBody: SavePreferenceRequest,
    ): CancelablePromise<NotificationPreference> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/notifications/preferences',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Bad Request`,
            },
        });
    }
    /**
     * @returns NotificationDelivery OK
     * @throws ApiError
     */
    public static listDeliveries(): CancelablePromise<Array<NotificationDelivery>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/notifications/deliveries',
            errors: {
                400: `Bad Request`,
            },
        });
    }
    /**
     * @param requestBody
     * @returns NotificationDelivery OK
     * @throws ApiError
     */
    public static send(
        requestBody: SendNotificationRequest,
    ): CancelablePromise<NotificationDelivery> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/notifications/deliveries',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Bad Request`,
            },
        });
    }
    /**
     * @param userId
     * @returns NotificationPreference OK
     * @throws ApiError
     */
    public static listPreferences(
        userId: string,
    ): CancelablePromise<Array<NotificationPreference>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/notifications/preferences/users/{userId}',
            path: {
                'userId': userId,
            },
            errors: {
                400: `Bad Request`,
            },
        });
    }
}
