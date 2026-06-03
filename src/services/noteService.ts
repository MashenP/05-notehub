import axios from "axios";
import type { Note, NoteTag } from "../types/note";

const BASE_URL = 'https://notehub-public.goit.study/api';

const notehub = axios.create({
    baseURL: BASE_URL,
    headers: {
        Authorization: `Bearer ${import.meta.env.VITE_NOTEHUB_TOKEN}`,
    },
});

export interface FetchNotesParams {
    page: number;
    perPage: number;
    search?: string;
}

export interface FetchNotesResponse {
    notes: Note[];
    totalPages: number;
}

export interface CreateNoteData {
    title: string;
    content: string;
    tag: NoteTag;
}

export const fetchNotes = async ({
    page,
    perPage,
    search,
}: FetchNotesParams): Promise<FetchNotesResponse> => {
    const response = await notehub.get<FetchNotesResponse>('/notes', {
        params: {
            page,
            perPage,
            search: search || undefined,
        },
    });
    return response.data;
};

export const createNote = async (
    newNote: CreateNoteData,
): Promise<Note> => {
    const response = await notehub.post<Note>('/notes', newNote);
    return response.data;
};

export const deleteNote = async (noteId: string): Promise<Note> => {
    const response = await notehub.delete<Note>(`/notes/${noteId}`);
    return response.data;
};