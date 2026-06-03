import { useId } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import * as Yup from 'yup';
import type { NoteTag } from '../../types/note';
import { createNote } from '../../services/noteService';
import type { CreateNoteData } from '../../services/noteService';
import css from './NoteForm.module.css';

const noteTags: NoteTag[] = [
    'Todo',
    'Work',
    'Personal',
    'Meeting',
    'Shopping',
];

const initialValues: CreateNoteData = {
    title: '',
    content: '',
    tag: 'Todo',
};

const validationSchema = Yup.object().shape({
    title: Yup.string()
        .min(3, 'Title must be at least 3 characters')
        .max(50, 'Title cannot exceed 50 characters')
        .required('Title is required'),
    content: Yup.string().max(
        500,
        'Content cannot exceed 500 characters',
    ),
    tag: Yup.string()
        .oneOf(noteTags, 'Invalid Tag')
        .required('Tag is required'),
});

interface NoteFormProps {
    onClose: () => void;
}

export default function NoteForm({ onClose }: NoteFormProps) {
    const fieldId = useId();
    const queryClient = useQueryClient();

    const { mutate, isPending } = useMutation({
        mutationFn: createNote,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['notes'] });
            onClose();
        },
    });

    const handleSubmit = (values: CreateNoteData) => {
        mutate(values);
    };

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
        >
            <Form className={css.form}>
                <div className={css.formGroup}>
                    <label htmlFor={`${fieldId}-title`}>Title</label>
                    <Field
                        id={`${fieldId}-title`}
                        type="text"
                        name="title"
                        className={css.input}
                    />
                    <ErrorMessage
                        name="title"
                        component="span"
                        className={css.error}
                    />
                </div>

                <div className={css.formGroup}>
                    <label htmlFor={`${fieldId}-content`}>Content</label>
                    <Field
                        as="textarea"
                        id={`${fieldId}-content`}
                        name="content"
                        rows={8}
                        className={css.textarea}
                    />
                    <ErrorMessage
                        name="content"
                        component="span"
                        className={css.error}
                    />
                </div>

                <div className={css.formGroup}>
                    <label htmlFor={`${fieldId}-tag`}>Tag</label>
                    <Field
                        as="select"
                        id={`${fieldId}-tag`}
                        name="tag"
                        className={css.select}
                    >
                        <option value="Todo">Todo</option>
                        <option value="Work">Work</option>
                        <option value="Personal">Personal</option>
                        <option value="Meeting">Meeting</option>
                        <option value="Shopping">Shopping</option>
                    </Field>
                    <ErrorMessage
                        name="tag"
                        component="span"
                        className={css.error}
                    />
                </div>

                <div className={css.actions}>
                    <button
                        type="button"
                        className={css.cancelButton}
                        onClick={onClose}
                    >
                        Cancel
                    </button>
                    
                    <button
                        type="submit"
                        className={css.submitButton}
                        disabled={isPending}
                    >
                        {isPending ? 'Creating...' : 'Create note'}
                    </button>
                </div>
            </Form>
        </Formik>
    );
}