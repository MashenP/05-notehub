import css from './Loader.module.css';

interface LoaderProps {
    message?: string
}

export default function Loader({
    message = 'Loading... Please wait.',
}: LoaderProps) {
    return <p className={css.loader}>{message}</p>;
}