/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Course } from '../models/Course';
import type { CourseCreateDto } from '../models/CourseCreateDto';
import type { CourseProgressView } from '../models/CourseProgressView';
import type { DataBuffer } from '../models/DataBuffer';
import type { UnitCourse } from '../models/UnitCourse';
import type { UnitCourseCreateDTO } from '../models/UnitCourseCreateDTO';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class CourseControllerService {
    /**
     * Obtenir un cours par son Id
     * @param id
     * @returns Course Succès
     * @throws ApiError
     */
    public static getCourseById(
        id: string,
    ): CancelablePromise<Course> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/courses/{id}',
            path: {
                'id': id,
            },
            errors: {
                404: `Cours non trouvé`,
            },
        });
    }
    /**
     * Modifier un cours en utilisant l'Id du cours concerné
     * @param id
     * @param requestBody
     * @returns Course Cours mis à jour avec succès
     * @throws ApiError
     */
    public static updateCourse(
        id: string,
        requestBody: CourseCreateDto,
    ): CancelablePromise<Course> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/education/courses/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                404: `Cours non trouvé`,
            },
        });
    }
    /**
     * Obtenir une unité de cours par son Id
     * @param courseId
     * @param unitId
     * @returns UnitCourse OK
     * @throws ApiError
     */
    public static getUnit(
        courseId: string,
        unitId: string,
    ): CancelablePromise<UnitCourse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/courses/{courseId}/units/{unitId}',
            path: {
                'courseId': courseId,
                'unitId': unitId,
            },
        });
    }
    /**
     * Modifier une unité de cours
     * @param courseId
     * @param unitId
     * @param requestBody
     * @returns UnitCourse OK
     * @throws ApiError
     */
    public static updateUnit(
        courseId: string,
        unitId: string,
        requestBody: UnitCourseCreateDTO,
    ): CancelablePromise<UnitCourse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/education/courses/{courseId}/units/{unitId}',
            path: {
                'courseId': courseId,
                'unitId': unitId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Supprimer une unité de cours
     * @param courseId
     * @param unitId
     * @returns any OK
     * @throws ApiError
     */
    public static deleteUnit(
        courseId: string,
        unitId: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/education/courses/{courseId}/units/{unitId}',
            path: {
                'courseId': courseId,
                'unitId': unitId,
            },
        });
    }
    /**
     * S'inscrire à un cours
     * @param id
     * @param xUserId
     * @returns any OK
     * @throws ApiError
     */
    public static enroll(
        id: string,
        xUserId: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/education/courses/{id}/enroll',
            path: {
                'id': id,
            },
            headers: {
                'X-User-Id': xUserId,
            },
        });
    }
    /**
     * Uploader la couverture d'un cours
     * @param id
     * @param formData
     * @returns Course OK
     * @throws ApiError
     */
    public static uploadCover2(
        id: string,
        formData?: {
            cover: Blob;
        },
    ): CancelablePromise<Course> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/education/courses/{id}/cover',
            path: {
                'id': id,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }
    /**
     * Uploader l'audio d'un cours
     * @param id
     * @param formData
     * @returns Course OK
     * @throws ApiError
     */
    public static uploadAudio1(
        id: string,
        formData?: {
            audio: Blob;
        },
    ): CancelablePromise<Course> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/education/courses/{id}/audio',
            path: {
                'id': id,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }
    /**
     * Lister les unités (chapitres) d'un cours
     * @param courseId
     * @returns UnitCourse OK
     * @throws ApiError
     */
    public static listUnits(
        courseId: string,
    ): CancelablePromise<Array<UnitCourse>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/courses/{courseId}/units',
            path: {
                'courseId': courseId,
            },
        });
    }
    /**
     * Créer une unité (chapitre) pour un cours
     * @param courseId
     * @param requestBody
     * @returns UnitCourse OK
     * @throws ApiError
     */
    public static createUnit(
        courseId: string,
        requestBody: UnitCourseCreateDTO,
    ): CancelablePromise<UnitCourse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/education/courses/{courseId}/units',
            path: {
                'courseId': courseId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Marquer une unité de cours comme complétée
     * @param unitId
     * @param xUserId
     * @returns any OK
     * @throws ApiError
     */
    public static completeUnit(
        unitId: string,
        xUserId: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/education/courses/units/{unitId}/complete',
            path: {
                'unitId': unitId,
            },
            headers: {
                'X-User-Id': xUserId,
            },
        });
    }
    /**
     * Obtenir tous les cours
     * @param authorId
     * @param status
     * @returns Course Succès
     * @throws ApiError
     */
    public static getAll1(
        authorId?: string,
        status?: string,
    ): CancelablePromise<Array<Course>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/courses',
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
     * Créer un cours
     * @param requestBody
     * @returns Course Cours créé avec succès
     * @throws ApiError
     */
    public static createCourse(
        requestBody: CourseCreateDto,
    ): CancelablePromise<Course> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/education/courses',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Requête invalide`,
                500: `Erreur serveur`,
            },
        });
    }
    /**
     * Soumettre un brouillon de cours pour validation par l'admin
     * @param id
     * @returns Course Soumis pour validation
     * @throws ApiError
     */
    public static submitCourse(
        id: string,
    ): CancelablePromise<Course> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/education/courses/{id}/submit',
            path: {
                'id': id,
            },
            errors: {
                400: `Le cours n'est pas un brouillon`,
                404: `Id non trouvé`,
            },
        });
    }
    /**
     * Rejeter un cours soumis en utilisant son Id
     * @param id
     * @returns Course Succès
     * @throws ApiError
     */
    public static rejectCourse(
        id: string,
    ): CancelablePromise<Course> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/education/courses/{id}/reject',
            path: {
                'id': id,
            },
            errors: {
                404: `Id non trouvé`,
            },
        });
    }
    /**
     * Publier un cours en utilisant son Id
     * @param id
     * @returns Course Cours publié avec succès
     * @throws ApiError
     */
    public static publishCourse(
        id: string,
    ): CancelablePromise<Course> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/education/courses/{id}/publish',
            path: {
                'id': id,
            },
            errors: {
                404: `Cours non trouvé`,
            },
        });
    }
    /**
     * Supprimer un cours par son Id (l'action de suppression est traitée comme une archive)
     * @param id
     * @returns any Cours supprimé avec succès
     * @throws ApiError
     */
    public static archiveCourse(
        id: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/education/courses/{id}/archive',
            path: {
                'id': id,
            },
            errors: {
                400: `Le cours est déjà supprimé`,
                404: `Cours non trouvé`,
            },
        });
    }
    /**
     * Rejeter une unité de cours indépendamment du cours parent
     * @param courseId
     * @param unitId
     * @returns UnitCourse OK
     * @throws ApiError
     */
    public static rejectUnit(
        courseId: string,
        unitId: string,
    ): CancelablePromise<UnitCourse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/education/courses/{courseId}/units/{unitId}/reject',
            path: {
                'courseId': courseId,
                'unitId': unitId,
            },
        });
    }
    /**
     * Publier une unité de cours indépendamment du cours parent
     * @param courseId
     * @param unitId
     * @returns UnitCourse OK
     * @throws ApiError
     */
    public static publishUnit(
        courseId: string,
        unitId: string,
    ): CancelablePromise<UnitCourse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/education/courses/{courseId}/units/{unitId}/publish',
            path: {
                'courseId': courseId,
                'unitId': unitId,
            },
        });
    }
    /**
     * Obtenir la progression d'un cours
     * @param id
     * @param xUserId
     * @returns CourseProgressView OK
     * @throws ApiError
     */
    public static getProgress(
        id: string,
        xUserId: string,
    ): CancelablePromise<CourseProgressView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/courses/{id}/progress',
            path: {
                'id': id,
            },
            headers: {
                'X-User-Id': xUserId,
            },
        });
    }
    /**
     * Obtenir les tags d'un cours
     * @param idCourse
     * @returns string OK
     * @throws ApiError
     */
    public static getTagsByCourse(
        idCourse: string,
    ): CancelablePromise<Array<string>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/courses/{idCourse}/tags',
            path: {
                'idCourse': idCourse,
            },
        });
    }
    /**
     * Obtenir l'image de couverture d'un cours
     * @param idCourse
     * @returns DataBuffer OK
     * @throws ApiError
     */
    public static cover1(
        idCourse: string,
    ): CancelablePromise<Array<DataBuffer>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/courses/{idCourse}/covercourse',
            path: {
                'idCourse': idCourse,
            },
        });
    }
    /**
     * Obtenir les catégories d'un cours
     * @param idCourse
     * @returns string OK
     * @throws ApiError
     */
    public static getCategoriesByCourse(
        idCourse: string,
    ): CancelablePromise<Array<string>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/courses/{idCourse}/categories',
            path: {
                'idCourse': idCourse,
            },
        });
    }
    /**
     * Obtenir le fichier audio d'un cours
     * @param idCourse
     * @returns DataBuffer OK
     * @throws ApiError
     */
    public static audio1(
        idCourse: string,
    ): CancelablePromise<Array<DataBuffer>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/courses/{idCourse}/audiocourse',
            path: {
                'idCourse': idCourse,
            },
        });
    }
    /**
     * Nombre de contenus par auteur
     * @param id
     * @returns number Succès
     * @throws ApiError
     */
    public static getCountByAuthor1(
        id: string,
    ): CancelablePromise<number> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/education/courses/count-by-author/{id}',
            path: {
                'id': id,
            },
        });
    }
}
