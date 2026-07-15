/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { DataBuffer } from '../models/DataBuffer';
import type { PodcastCreateDTO } from '../models/PodcastCreateDTO';
import type { PodcastEntity } from '../models/PodcastEntity';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class PodcastControllerService {
    /**
     * Récupérer un podcast par son ID
     * @param id
     * @returns PodcastEntity Succès
     * @throws ApiError
     */
    public static getPodcastById(
        id: string,
    ): CancelablePromise<PodcastEntity> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/podcasts/{id}',
            path: {
                'id': id,
            },
            errors: {
                404: `Podcast non trouvé`,
            },
        });
    }
    /**
     * Mettre à jour un podcast
     * @param id
     * @param requestBody
     * @returns PodcastEntity Podcast mis à jour
     * @throws ApiError
     */
    public static updatePodcast(
        id: string,
        requestBody: PodcastCreateDTO,
    ): CancelablePromise<PodcastEntity> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/education/podcasts/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                404: `Podcast non trouvé`,
            },
        });
    }
    /**
     * Uploader la couverture d'un podcast
     * @param id
     * @param formData
     * @returns PodcastEntity OK
     * @throws ApiError
     */
    public static uploadCover1(
        id: string,
        formData?: {
            cover: Blob;
        },
    ): CancelablePromise<PodcastEntity> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/education/podcasts/{id}/cover',
            path: {
                'id': id,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }
    /**
     * Uploader l'audio d'un podcast
     * @param id
     * @param formData
     * @returns PodcastEntity OK
     * @throws ApiError
     */
    public static uploadAudio(
        id: string,
        formData?: {
            audio: Blob;
        },
    ): CancelablePromise<PodcastEntity> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/education/podcasts/{id}/audio',
            path: {
                'id': id,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }
    /**
     * Obtenir tous les podcasts ✅
     * @param authorId
     * @param status
     * @returns PodcastEntity Succès
     * @throws ApiError
     */
    public static getAll(
        authorId?: string,
        status?: string,
    ): CancelablePromise<Array<PodcastEntity>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/podcasts',
            query: {
                'authorId': authorId,
                'status': status,
            },
            errors: {
                404: `Id non trouvé`,
            },
        });
    }
    /**
     * Créer un podcast
     * @param requestBody
     * @returns PodcastEntity Podcast créé avec succès
     * @throws ApiError
     */
    public static createPodcast(
        requestBody: PodcastCreateDTO,
    ): CancelablePromise<PodcastEntity> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/education/podcasts',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Requête invalide`,
            },
        });
    }
    /**
     * Soumettre un brouillon de podcast pour validation par l'admin
     * @param id
     * @returns PodcastEntity Soumis pour validation
     * @throws ApiError
     */
    public static submitPodcast(
        id: string,
    ): CancelablePromise<PodcastEntity> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/education/podcasts/{id}/submit',
            path: {
                'id': id,
            },
            errors: {
                400: `Le podcast n'est pas un brouillon`,
                404: `Podcast non trouvé`,
            },
        });
    }
    /**
     * Rejeter un podcast soumis
     * @param id
     * @returns PodcastEntity Succès
     * @throws ApiError
     */
    public static rejectPodcast(
        id: string,
    ): CancelablePromise<PodcastEntity> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/education/podcasts/{id}/reject',
            path: {
                'id': id,
            },
            errors: {
                404: `Podcast non trouvé`,
            },
        });
    }
    /**
     * Publier un podcast
     * @param id
     * @returns PodcastEntity Podcast publié
     * @throws ApiError
     */
    public static publishPodcast(
        id: string,
    ): CancelablePromise<PodcastEntity> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/education/podcasts/{id}/publish',
            path: {
                'id': id,
            },
            errors: {
                404: `Podcast non trouvé`,
            },
        });
    }
    /**
     * Supprimer un podcast par son Id (traité comme une archive)
     * @param id
     * @returns any Podcast supprimé avec succès
     * @throws ApiError
     */
    public static archivePodcast(
        id: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/education/podcasts/{id}/archive',
            path: {
                'id': id,
            },
            errors: {
                400: `Le podcast est déjà supprimé`,
                404: `Podcast non trouvé`,
            },
        });
    }
    /**
     * @param idpodcast
     * @returns string OK
     * @throws ApiError
     */
    public static getTagsByBlogs(
        idpodcast: string,
    ): CancelablePromise<Array<string>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/podcasts/{idpodcast}/tags',
            path: {
                'idpodcast': idpodcast,
            },
        });
    }
    /**
     * @param idpodcast
     * @returns string OK
     * @throws ApiError
     */
    public static getCategoriesByBlogs(
        idpodcast: string,
    ): CancelablePromise<Array<string>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/podcasts/{idpodcast}/categories',
            path: {
                'idpodcast': idpodcast,
            },
        });
    }
    /**
     * @param idPodcast
     * @returns DataBuffer OK
     * @throws ApiError
     */
    public static cover(
        idPodcast: string,
    ): CancelablePromise<Array<DataBuffer>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/podcasts/{idPodcast}/coverpodcast',
            path: {
                'idPodcast': idPodcast,
            },
        });
    }
    /**
     * @param idPodcast
     * @returns DataBuffer OK
     * @throws ApiError
     */
    public static audio(
        idPodcast: string,
    ): CancelablePromise<Array<DataBuffer>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/podcasts/{idPodcast}/audiopodcast',
            path: {
                'idPodcast': idPodcast,
            },
        });
    }
    /**
     * Nombre de contenus par auteur
     * @param id
     * @returns number  succès
     * @throws ApiError
     */
    public static getCountByAuthor(
        id: string,
    ): CancelablePromise<number> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/podcasts/count-by-author/{id}',
            path: {
                'id': id,
            },
        });
    }
}
