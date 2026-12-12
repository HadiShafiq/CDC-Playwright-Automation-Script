import { BASE_URL } from "../../../../../base-url";
import { Language } from "../../../shared/data";

export const FORM_PREFIX = "_pmOrganisation_WAR_NGePportlet_:form:";

export const URLS = {
    HOME: `${BASE_URL}/home`,
    ORGANISATION_PROFILE: `${BASE_URL}/organisation-profile`,
};

const LABELS_EN = {
    NEXT: "Next",
    PREVIOUS: "Previous",
    SAVE: "Save",
    OK: "OK",
    CANCEL: "Cancel",
    CREATE: "Create",
    VIEW_MAP: "View Map",
    YES: "Yes",
    ORGANISATION_AND_USER: "Organisation and User Administration",
    ORGANISATION_PROFILE: "Organisation Profile",
    CONTACT_PERSON: "Contact Person",
    CONFIRM_SAVE: "Are you sure to save this",
};

const LABELS_MY = {
    NEXT: "Seterusnya",
    PREVIOUS: "Sebelum",
    SAVE: "Simpan",
    OK: "OK",
    CANCEL: "Batal",
    CREATE: "Cipta",
    VIEW_MAP: "Lihat Peta",
    YES: "Ya",
    ORGANISATION_AND_USER: "Pentadbiran Organisasi dan Pengguna",
    ORGANISATION_PROFILE: "Profil Organisasi",
    CONTACT_PERSON: "Pegawai Untuk Dihubungi",
    CONFIRM_SAVE: "Adakah anda pasti untuk menyimpan",
};

export const LABELS: Record<Language, typeof LABELS_EN> = {
    en: LABELS_EN,
    my: LABELS_MY,
};

export const DROPDOWN_OPTIONS = {
    ORG_CATEGORY: {
        GOVERNMENT: { en: "Government", my: "Kerajaan" },
        STATUTORY_BODY: { en: "Statutory Body", my: "Badan Berkanun" },
        OTHERS: { en: "Others", my: "Lain-lain" },
    },

    ORG_TYPE: {
        GOVERNMENT_LINK_COMPANIES: { en: "Government Link Companies", my: "Syarikat Berkaitan Kerajaan" },
        FEDERAL_STATUTORY_BODY: { en: "Federal Statutory Body", my: "Badan Berkanun Persekutuan" },
        STATE_STATUTORY_BODY: { en: "State Statutory Body", my: "Badan Berkanun Negeri" },
        STATE_GOVERNMENT: { en: "State Government", my: "Kerajaan Negeri" },
        LOCAL_AUTHORITY: { en: "Local Authority", my: "Pihak Berkuasa Tempatan" },
        OTHERS: { en: "OTHERS", my: "Lain-Lain" },
    },
    STATE: {
        JOHOR: "JOHOR",
        KEDAH: "KEDAH",
        KELANTAN: "KELANTAN",
        MELAKA: "MELAKA",
        NEGERI_SEMBILAN: "NEGERI SEMBILAN",
        PAHANG: "PAHANG",
        PERAK: "PERAK",
        PERLIS: "PERLIS",
        PULAU_PINANG: "PULAU PINANG",
        SABAH: "SABAH",
        SARAWAK: "SARAWAK",
        SELANGOR: "SELANGOR",
        TERENGGANU: "TERENGGANU",
        WP_KUALA_LUMPUR: "W.P. KUALA LUMPUR",
        WP_LABUAN: "W.P. LABUAN",
        WP_PUTRAJAYA: "W.P. PUTRAJAYA",
    },
    DIVISION: {
        BEAUFORT: "BEAUFORT",
    },
    DISTRICT: {
        BEAUFORT: "BEAUFORT",
        KOTA_KINABALU: "KOTA KINABALU",
    },
    CITY: {
        BEAUFORT: "BEAUFORT",
        KOTA_KINABALU: "KOTA KINABALU",
    },
};