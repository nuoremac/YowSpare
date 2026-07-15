/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type CategoryEntity = {
    id?: string;
    name?: string;
    description?: string;
    domain?: CategoryEntity.domain;
    tenantId?: string;
    createdAt?: string;
    updatedAt?: string;
};
export namespace CategoryEntity {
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

