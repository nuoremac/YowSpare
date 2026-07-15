/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type UnitCourse = {
    id?: string;
    title?: string;
    description?: string;
    authorId?: string;
    tenantId?: string;
    organizationId?: string;
    createdAt?: string;
    publishedAt?: string;
    updatedAt?: string;
    status?: UnitCourse.status;
    contentType?: UnitCourse.contentType;
    domain?: UnitCourse.domain;
    ressourceId?: string;
    audioDuration?: string;
    freeTags?: Array<string>;
    freeCategories?: Array<string>;
    customDomain?: string;
    trainerName?: string;
    duration?: string;
    level?: string;
    idUnitCourse?: string;
    idCours?: string;
    unit?: number;
};
export namespace UnitCourse {
    export enum status {
        CREATED = 'CREATED',
        PUBLISHED = 'PUBLISHED',
        REFUSED = 'REFUSED',
        ARCHIVED = 'ARCHIVED',
        DRAFT = 'DRAFT',
        SUBMITTED = 'SUBMITTED',
        ORG_APPROVED = 'ORG_APPROVED',
    }
    export enum contentType {
        BLOG = 'BLOG',
        PODCAST = 'PODCAST',
        COURSE = 'COURSE',
        COMMENT = 'COMMENT',
    }
    export enum domain {
        TAXI = 'TAXI',
        AGRICULTURE = 'AGRICULTURE',
        TRAFFIC_RESEAU = 'TRAFFIC_RESEAU',
        EDUCATION = 'EDUCATION',
        TECHNOLOGY = 'TECHNOLOGY',
        SCIENCE = 'SCIENCE',
        ASTRONOMY = 'ASTRONOMY',
        INFORMATIQUE = 'INFORMATIQUE',
        LITTERATURE = 'LITTERATURE',
        MUSIQUE = 'MUSIQUE',
        CINEMA = 'CINEMA',
        SPORT = 'SPORT',
        SANTE = 'SANTE',
        CUISINE = 'CUISINE',
        FINANCE = 'FINANCE',
        DROIT = 'DROIT',
        HISTOIRE = 'HISTOIRE',
        GEOGRAPHIE = 'GEOGRAPHIE',
        LANGUES = 'LANGUES',
        ART = 'ART',
        PHOTOGRAPHIE = 'PHOTOGRAPHIE',
        MODE = 'MODE',
        VOYAGE = 'VOYAGE',
        ENVIRONNEMENT = 'ENVIRONNEMENT',
        POLITIQUE = 'POLITIQUE',
        RELIGION = 'RELIGION',
        PSYCHOLOGIE = 'PSYCHOLOGIE',
        ENTREPRENEURIAT = 'ENTREPRENEURIAT',
        MARKETING = 'MARKETING',
        INTELLIGENCE_ARTIFICIELLE = 'INTELLIGENCE_ARTIFICIELLE',
        CYBERSECURITE = 'CYBERSECURITE',
        ELEVAGE = 'ELEVAGE',
        ARTISANAT = 'ARTISANAT',
        AUTOMOBILE = 'AUTOMOBILE',
        IMMOBILIER = 'IMMOBILIER',
        COMMERCE = 'COMMERCE',
        TOURISME = 'TOURISME',
        MEDIA = 'MEDIA',
        COMMUNICATION = 'COMMUNICATION',
        DESIGN = 'DESIGN',
        MATHEMATIQUES = 'MATHEMATIQUES',
        PHILOSOPHIE = 'PHILOSOPHIE',
        ARCHITECTURE = 'ARCHITECTURE',
        INGENIERIE = 'INGENIERIE',
        ENERGIE = 'ENERGIE',
        TRANSPORT = 'TRANSPORT',
        MINES = 'MINES',
        TOURISME_LOCAL = 'TOURISME_LOCAL',
        JEUX_VIDEO = 'JEUX_VIDEO',
        BIEN_ETRE = 'BIEN_ETRE',
        SCIENCES_SOCIALES = 'SCIENCES_SOCIALES',
        DEVELOPPEMENT_WEB = 'DEVELOPPEMENT_WEB',
        DATA_SCIENCE = 'DATA_SCIENCE',
        ROBOTIQUE = 'ROBOTIQUE',
        AGROALIMENTAIRE = 'AGROALIMENTAIRE',
        COMPTABILITE = 'COMPTABILITE',
        RESSOURCES_HUMAINES = 'RESSOURCES_HUMAINES',
        LOGISTIQUE = 'LOGISTIQUE',
        TELECOMMUNICATIONS = 'TELECOMMUNICATIONS',
        BLOCKCHAIN = 'BLOCKCHAIN',
        MENUISERIE = 'MENUISERIE',
        COUTURE = 'COUTURE',
        BEAUTE_COSMETIQUE = 'BEAUTE_COSMETIQUE',
        NONE = 'NONE',
    }
}

