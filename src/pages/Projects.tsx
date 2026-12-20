import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import Projectcard from "../Components/Projectcard";
import { projectdata } from "../Assets/Arrays";

export interface projectdatatype {
  img?: string;
  title: string;
  description: string;
  link: string;
}

function Projects() {
  const projects = "<Projects/>";

  return (
    <div className="page-shell font-Raleway">
      <Navbar />
      <main className="mx-auto flex w-[min(980px,92%)] flex-col items-center px-2 pb-16 pt-12 md:pt-16">
        <p className="fade-up max-w-2xl text-center text-base text-gray-400 md:text-xl">
          Here is list to some of my{" "}
          <span className="font-semibold text-white">{projects}</span>
        </p>

        <div className="fade-up fade-up-delay-1 mt-12 flex w-full flex-col items-center gap-6 md:gap-8">
          {projectdata.map((item, index) => (
            <Projectcard
              key={index}
              img={item.img}
              title={item.title}
              description={item.description}
              link={item.link}
            />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Projects;
