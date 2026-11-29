import { Skills } from "./Skills";

export function About() {
    return (
        <section id="sobre" className="flex flex-col max-w-6xl mx-auto pt-15 px-10">
            <h2 className="md:text-4xl text-3xl font-bold text-content mb-8">Sobre Mim</h2>
            <p className="text-base md:text-lg text-muted text-justify md:text-start ">Minha relação com disciplina e constância começou muito antes da faculdade. Desde os 15 anos, aprendi a lidar com uma rotina intensa, conciliando o ensino médio, um curso técnico e um curso de aprendizagem ao mesmo tempo — sempre mantendo boas notas e, ainda assim, encontrando espaço para o basquete e a musculação.
                Esse ritmo deixou de ser exceção e se tornou hábito. Quando entrei na universidade, trabalhei como freelancer atendendo em uma lanchonete até conseguir pagar meu primeiro notebook. Olhando para trás, percebo que o maior desafio nunca foi a falta de tempo, mas a decisão diária de não me acomodar e buscar estar sempre um passo à frente.
                Na área de tecnologia, boas notas são apenas o ponto de partida. Construir uma carreira sólida exige ir além do básico, desenvolver repertório técnico e evoluir em todos os aspectos. Sei que ainda estou longe de ser o melhor, mas estou muito à frente de quem eu já fui — e sigo em constante evolução, pronto para o próximo desafio.
            </p>
            <Skills/>    
        </section>
    )
}