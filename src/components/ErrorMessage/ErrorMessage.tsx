import css from './ErrorMessage.module.css';

interface ErrorMessageProps {
    message: string;
}

export default function ErrorMessage({
    message = 'An error occured. Please try again.',
}: ErrorMessageProps) {
    return <p className={css.error}>{message}</p>;
}