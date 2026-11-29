import { skills } from '../data/Skills'

export function Skills() {
    return (
        <section id="skills" className="max-w-6xl pb-20 pt-12 text-base md:text-lg text-start">
            <h2 className="text-2xl text-content font-bold mb-6">Minha Stack Principal </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {skills.map((skills) => (
                    <span key={skills.id} className=" text-white py-3 px-5 rounded-full bg-accent text-center font-medium hover:opacity-80 transition-opacity">
                        {skills.name}
                    </span>
                ))}
            </div>
        </section>
    )
}