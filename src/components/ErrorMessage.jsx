export default function ErrorMessage({ message }) {
    return (
        <div className="error-message">
            <strong>Nie udało się pobrać danych.</strong>
            <p>{message || "Spróbuj ponownie za chwilę."}</p>
        </div>
    );
}