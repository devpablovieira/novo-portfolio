import { useState } from "react"
import { faSquareLinkedin, faGithub } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export function Contact() {
    const [copied, setCopied] = useState(false);

    async function handleCopy() {
        try {
            await navigator.clipboard.writeText("pablohvieira.dev@gmail.com");
            setCopied(true);

            setTimeout(() => {
                setCopied(false);
            }, 2000);

        } catch (error) {
            console.error("Erro ao copiar:", error);
        }
    }
    return (
        <section id="contato" className="max-w-6xl mx-auto mb-5">
            <div className="grid-cols-1 md:grid-cols-2 gap-12 p-6">
                <h2 className="text-3xl font-bold text-content mb-6">Contato</h2>
                <p>Estou sempre a disposição para novas conexões com outros profissionais da área. Fique a vontade para entrar em contato comigo através das seguintes formas:</p>
                <div className="flex flex-wrap gap-7 p-6">
                        <a href="https://www.linkedin.com/in/devpablovieira/" target="_blank" rel="noreferrer" className="flex items-center bg-surface font-medium rounded-lg shadow-md gap-2 p-5 transition-colors">
                            <FontAwesomeIcon icon={faSquareLinkedin} />
                            <span>Linkedin</span>
                        </a>
                    <a href="https://github.com/devpablovieira" target="_blank" rel="noreferrer" className="flex items-center bg-surface font-medium rounded-lg shadow-md gap-2 p-5  transition-colors">
                        <FontAwesomeIcon icon={faGithub} />
                        <span>GitHub</span>
                    </a>
                    <button
                        onClick={handleCopy}
                        className={`
                            flex items-center bg-surface font-medium rounded-lg cursor-pointer shadow-md p-5 gap-2 transition-all duration-200
                            ${copied
                            ? "bg-accent"
                            : "bg-surface text-content"
                            }
                        `}
                        >
                            {copied ? 
                            "Copiado!" 
                            :
                            <>
                                <FontAwesomeIcon icon={faEnvelope} />
                                <span>pablohvieira.dev@gmail.com</span>
                            </>
                        }
                            
                    </button>
                </div>
            </div>
        </section>
    )
}