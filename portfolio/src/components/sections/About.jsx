import GradientText from "@/components/ui/GradientText";
import Lanyard from "@/components/ui/Lanyard";
import profilePicture from "@/assets/profile_picture_raw.jpg";
import Logo from "@/assets/favicon.svg";

function About() {
  return (
    <section
      id="about"
      className="flex min-h-svh scroll-mt-0 items-center px-4 pt-28 pb-20 sm:px-6"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        {/* Left: content */}
        <div>
          <GradientText className="text-4xl font-bold tracking-tight sm:text-5xl">
            About
          </GradientText>
          <span
            aria-hidden="true"
            className="mt-3 block h-[3px] w-16 bg-foreground"
          />

          <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-muted-foreground">
            <p>
              I’m a fourth-year{" "}
              <strong className="font-semibold text-foreground">
                Bachelor of Science in Information Technology
              </strong>{" "}
              student at Cebu Technological University – Main Campus, interested
              in backend development, database management, and full-stack
              application development.
            </p>

            <p>
              I have hands-on experience building academic and practical
              software projects using Python, Django, Django REST Framework,
              JavaScript, React.js, and PostgreSQL. My experience includes
              developing backend APIs, designing database structures,
              implementing application features, and working with web
              application deployment.
            </p>

            <div className="border-l-[3px] border-foreground pl-4">
              <p>
                One of my current projects is{" "}
                <strong className="font-semibold text-foreground">
                  HIVe: A Gamified HIV Education with AI-Driven Behavioral Risk
                  Assessment and Public Health Decision Support in the
                  Philippines
                </strong>
                .
              </p>
              <p className="mt-3">
                This capstone project combines a React frontend, Django backend,
                PostgreSQL through Supabase, and a Unity-based 3D educational
                game. It also incorporates an Ordinal Logistic Regression model
                to analyze aggregated player decision-making patterns and
                classify behavioral risk levels. Through this project, I’m
                gaining experience in application development, data processing
                workflows, and integrating software components into a larger
                system.
              </p>
            </div>

            <p>
              I enjoy learning through hands-on development, solving technical
              problems, and building systems that address practical needs. I’m
              also interested in API development, database administration, and
              software quality assurance, and I continue to strengthen my skills
              through project work.
            </p>

            <p>
              I’m open to{" "}
              <strong className="font-semibold text-foreground">
                internship and OJT opportunities
              </strong>
              , as well as suitable entry-level IT and software development
              roles, where I can contribute to a team, gain industry experience,
              and continue developing as a software professional.
            </p>
          </div>
        </div>

        {/* Right: lanyard (stretches to the section edges on large screens) */}
        <div className="relative h-[520px] lg:-mt-28 lg:-mb-20 lg:h-auto lg:min-h-svh lg:self-stretch">
          <Lanyard
            frontImage={profilePicture}
            backImage={Logo}
            size={0.5}
            style={{ position: "absolute", inset: 0 }}
          />
        </div>
      </div>
    </section>
  );
}

export default About;
