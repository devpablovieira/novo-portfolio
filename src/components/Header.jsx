import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMoon, faSun, faX, faBars } from '@fortawesome/free-solid-svg-icons';
import { useState } from 'react';

export function Header({ theme, toggleTheme}){
    const icone = theme === 'dark' ? faMoon : faSun
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    return (
        <>
            {/* {isMenuOpen && ( */}
                {/* <> */}
                    <div 
                        className={`fixed inset-x-0 top-20 bottom-0 bg-black/50 backdrop-blur-sm z-30 md:hidden transition-opacity duration-300
                            ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
                        onClick={() => setIsMenuOpen(false)}
                    />
                    <nav className={`md:hidden flex flex-col fixed top-20 right-0 z-40 bottom-0 gap-10 p-8 shadow-xl w-64 bg-surface transition-transform duration-300 ease-out
                        ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`} 
                        aria-hidden={!isMenuOpen}
                    >
                        <a href="#app" onClick={() => setIsMenuOpen(false)}>Início</a>
                        <a href="#projetos" onClick={() => setIsMenuOpen(false)}>Projetos</a>
                        <a href="#sobre" onClick={() => setIsMenuOpen(false)}>Sobre</a>
                        <a href="#contato" onClick={() => setIsMenuOpen(false)}>Contato</a>
                    </nav>
                {/* </> */}
            {/* )} */}
            <header className="shadow-sm bg-surface sticky top-0 z-50 ">
                <div className="flex items-center justify-between h-20 px-10 pl-10 pr-10" >
                    <FontAwesomeIcon icon={icone} alt={theme} id="toggle-icon" size={40} className=" hover:opacity-80 cursor-pointer" onClick={toggleTheme}/>     
                    <button 
                        className="md:hidden cursor-pointer" 
                        onClick={ () => setIsMenuOpen(!isMenuOpen) }
                        aria-label="Abrir menu" 
                        aria-expanded={isMenuOpen}
                    >
                        {isMenuOpen ? (
                            <FontAwesomeIcon icon={faX} />
                        ) : (
                            <FontAwesomeIcon icon={faBars} />
                        )}
                    </button>
                    <nav className="hidden md:flex gap-6">
                        <a href="#app">Início</a>
                        <a href="#projetos">Projetos</a>
                        <a href="#sobre">Sobre</a>
                        <a href="#contato">Contato</a>
                    </nav>
                </div>
                
            </header>
        </>
    )
}