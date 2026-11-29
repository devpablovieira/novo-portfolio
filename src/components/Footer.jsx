export function Footer() {
    return (
        <footer className="bg-surface text-content p-10 flex">
            <div className="max-w-6xl mx-auto">
                <p>&copy; {new Date().getFullYear()} Pablo Henrique Vieira da Silva. Todos os direitos reservados.</p>
            </div>
        </footer>
    )
}