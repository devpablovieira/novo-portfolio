import { skills } from '../data/Skills'

export function Skills() {
    return (
        <section id="skills" className="max-w-6xl mx-auto pb-20 pt-12 px-10">
            <h2 className="text-2xl text-content font-bold mb-6">Minha Stack Principal </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 pr-20 mr-20">
                {skills.map((skills) => (
                    <span key={skills.id} className=" text-white py-3 px-5 rounded-full bg-accent text-center font-medium hover:opacity-80 transition-opacity">
                        {skills.name}
                    </span>
                ))}
            </div>
        </section>
    )
}