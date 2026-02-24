import { TITLE_PREFIXES } from '../constants/constants'
export const initialsName = (name: string): string => {
    if (!name) return "";

    const cleanNames = name
        .trim()
        .split(/\s+/)
        .filter(n => n && !TITLE_PREFIXES.includes(n.toUpperCase()));

    if (cleanNames.length === 0) return "";

    const firstName = cleanNames[0].charAt(0).toUpperCase();
    const lastName = cleanNames.length > 1 ? cleanNames[1].charAt(0).toUpperCase() : "";

    return `${firstName}${lastName}`;
}