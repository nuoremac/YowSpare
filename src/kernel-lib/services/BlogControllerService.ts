/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Blog } from '../models/Blog';
import type { BlogCreateDTO } from '../models/BlogCreateDTO';
import type { DataBuffer } from '../models/DataBuffer';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class BlogControllerService {
    /**
     * Obtenir un blog par son Id
     * @param id
     * @returns Blog Succès
     * @throws ApiError
     */
    public static getBlogById(
        id: string,
    ): CancelablePromise<Blog> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/blogs/{id}',
            path: {
                'id': id,
            },
            errors: {
                400: `Mauvaise requête`,
            },
        });
    }
    /**
     * Modifier un blog en utilisant l'Id du blog concerné
     * @param id
     * @param requestBody
     * @returns Blog Succès
     * @throws ApiError
     */
    public static updateBlog(
        id: string,
        requestBody: BlogCreateDTO,
    ): CancelablePromise<Blog> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/education/blogs/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                404: `Id non trouvé`,
            },
        });
    }
    /**
     * Uploader la couverture du blog
     * @param id
     * @param formData
     * @returns Blog Image mise à jour avec succès
     * @throws ApiError
     */
    public static uploadCover3(
        id: string,
        formData?: {
            cover: Blob;
        },
    ): CancelablePromise<Blog> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/education/blogs/{id}/cover',
            path: {
                'id': id,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
            errors: {
                404: `Blog non trouvé`,
                500: `Erreur interne du serveur`,
            },
        });
    }
    /**
     * Uploader l'audio du blog
     * @param id
     * @param formData
     * @returns Blog Audio du blog mis à jour avec succès
     * @throws ApiError
     */
    public static uploadAudio2(
        id: string,
        formData?: {
            audio: Blob;
        },
    ): CancelablePromise<Blog> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/education/blogs/{id}/audio',
            path: {
                'id': id,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
            errors: {
                404: `Blog non trouvé`,
                500: `Erreur interne du serveur`,
            },
        });
    }
    /**
     * Obtenir tous les blogs
     * @param authorId
     * @param status
     * @returns Blog Succès
     * @throws ApiError
     */
    public static getAllBlogs(
        authorId?: string,
        status?: string,
    ): CancelablePromise<Array<Blog>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/blogs',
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
     * Créer un blog
     * @param requestBody
     * @returns Blog Blog créé avec succès
     * @throws ApiError
     */
    public static createBlog(
        requestBody: BlogCreateDTO,
    ): CancelablePromise<Blog> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/education/blogs',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Requête invalide`,
                500: `Erreur serveur`,
            },
        });
    }
    /**
     * Soumettre un brouillon de blog pour validation par l'admin
     * @param id
     * @returns Blog Soumis pour validation
     * @throws ApiError
     */
    public static submitBlog(
        id: string,
    ): CancelablePromise<Blog> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/education/blogs/{id}/submit',
            path: {
                'id': id,
            },
            errors: {
                400: `Le blog n'est pas un brouillon`,
                404: `Id non trouvé`,
            },
        });
    }
    /**
     * Rejeter un blog soumis en utilisant son Id
     * @param id
     * @returns Blog Succès
     * @throws ApiError
     */
    public static rejectBlog(
        id: string,
    ): CancelablePromise<Blog> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/education/blogs/{id}/reject',
            path: {
                'id': id,
            },
            errors: {
                404: `Id non trouvé`,
            },
        });
    }
    /**
     * Publier un blog en utilisant son Id
     * @param id
     * @returns Blog Succès
     * @throws ApiError
     */
    public static publishBlog(
        id: string,
    ): CancelablePromise<Blog> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/education/blogs/{id}/publish',
            path: {
                'id': id,
            },
            errors: {
                404: `Id non trouvé`,
            },
        });
    }
    /**
     * Supprimer un blog par son Id (l'action de suppression est traitée comme une archive)
     * @param id
     * @returns any Blog supprimé avec succès
     * @throws ApiError
     */
    public static deleteBlog(
        id: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/education/blogs/{id}/archive',
            path: {
                'id': id,
            },
            errors: {
                400: `Le blog est déjà supprimé`,
                404: `Blog non trouvé`,
            },
        });
    }
    /**
     * @param idblogs
     * @returns string OK
     * @throws ApiError
     */
    public static getTagsByBlogs1(
        idblogs: string,
    ): CancelablePromise<Array<string>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/blogs/{idblogs}/tags',
            path: {
                'idblogs': idblogs,
            },
        });
    }
    /**
     * @param idblogs
     * @returns string OK
     * @throws ApiError
     */
    public static getCategoriesByBlogs1(
        idblogs: string,
    ): CancelablePromise<Array<string>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/blogs/{idblogs}/categories',
            path: {
                'idblogs': idblogs,
            },
        });
    }
    /**
     * @param idBlog
     * @returns DataBuffer OK
     * @throws ApiError
     */
    public static cover2(
        idBlog: string,
    ): CancelablePromise<Array<DataBuffer>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/blogs/{idBlog}/coverblog',
            path: {
                'idBlog': idBlog,
            },
        });
    }
    /**
     * @returns DataBuffer OK
     * @throws ApiError
     */
    public static audio2(): CancelablePromise<Array<DataBuffer>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/blogs/{idBlog}/blogpodcast',
        });
    }
    /**
     * @returns string OK
     * @throws ApiError
     */
    public static getMethodName(): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/blogs/test',
        });
    }
    /**
     * Obtenir tous les blogs avec des paramètres optionnels
     * @param status
     * @returns any Succès
     * @throws ApiError
     */
    public static getAllBlogs1(
        status: string,
    ): CancelablePromise<Array<any>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/blogs/published',
            query: {
                'status': status,
            },
            errors: {
                404: `Id non trouvé`,
            },
        });
    }
    /**
     * Nombre de contenus par auteur
     * @param id
     * @returns number  succès
     * @throws ApiError
     */
    public static getCountByAuthor2(
        id: string,
    ): CancelablePromise<number> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/blogs/count-by-author/{id}',
            path: {
                'id': id,
            },
        });
    }
}
