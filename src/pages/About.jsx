{/*import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";*/}

import { CTA } from "../components";
import {
  achievements,
  certifications,
  education,
  experiences,
  languages,
  skills,
} from "../constants";

{/*import "react-vertical-timeline-component/style.min.css";*/}

const About = () => {
  return (
    <section className='max-container'>
      <h1 className='head-text'>
        Hello, I'm{" "}
        <span className='blue-gradient_text font-semibold drop-shadow'>
          {" "}
          Aaditya
        </span>{" "}
        👋
      </h1>

      <div className='mt-5 flex flex-col gap-3 text-slate-500'>
        <p>
          M.Sc. student at TU Munich (AI in Society) and full-stack software
          developer specializing in Python, FastAPI, React, TypeScript, Java,
          Spring Boot and C#/.NET. I build AI-powered applications end-to-end
          with Azure OpenAI and design reliable, secure systems.
        </p>
      </div>

      <div className='py-10 flex flex-col'>
        <h3 className='subhead-text'>My Skills</h3>

        <div className='mt-12 flex flex-wrap gap-4'>
          {skills.map((skill) => (
            <div className='px-4 py-3 rounded-xl bg-white shadow-card border border-slate-100 flex items-center gap-3' key={skill.name}>
              {skill.imageUrl && (
                <img src={skill.imageUrl} alt='' className='w-7 h-7 object-contain' />
              )}
              <div>
                <p className='font-semibold text-slate-800'>{skill.name}</p>
                <p className='text-xs text-slate-500'>{skill.type}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className='py-10'>
        <h3 className='subhead-text'>Work Experience</h3>
        <div className='mt-8 grid gap-6'>
          {experiences.map((experience) => (
            <article className='rounded-2xl bg-white p-6 shadow-card' key={experience.company_name}>
              <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2'>
                <div>
                  <h4 className='text-xl font-poppins font-semibold'>{experience.title}</h4>
                  <p className='text-blue-600'>{experience.company_name}</p>
                </div>
                <p className='text-sm text-slate-500'>{experience.date}</p>
              </div>
              <ul className='mt-4 list-disc pl-5 space-y-2 text-slate-500'>
                {experience.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>

      <div className='py-10'>
        <h3 className='subhead-text'>Education</h3>
        <div className='mt-8 grid md:grid-cols-2 gap-6'>
          {education.map((item) => (
            <article className='rounded-2xl bg-white p-6 shadow-card' key={item.degree}>
              <p className='text-sm text-blue-600'>{item.date}</p>
              <h4 className='mt-2 text-xl font-poppins font-semibold'>{item.degree}</h4>
              <p className='mt-1 text-slate-600'>{item.institution}</p>
              <p className='mt-2 text-sm text-slate-500'>{item.detail}</p>
            </article>
          ))}
        </div>
      </div>

      <div className='py-10'>
        <h3 className='subhead-text'>Certifications & Achievements</h3>
        <div className='mt-8 grid md:grid-cols-2 gap-6'>
          {certifications.map((certification) => (
            <article className='rounded-2xl bg-white p-6 shadow-card' key={certification.name}>
              <p className='text-sm text-blue-600'>{certification.date}</p>
              <h4 className='mt-2 text-lg font-poppins font-semibold'>{certification.name}</h4>
              <p className='mt-1 text-slate-600'>{certification.issuer}</p>
            </article>
          ))}
          {achievements.map((achievement) => (
            <article className='rounded-2xl bg-white p-6 shadow-card md:col-span-2' key={achievement}>
              <p className='font-semibold text-slate-800'>🏆 {achievement}</p>
            </article>
          ))}
        </div>
      </div>

      <div className='py-10'>
        <h3 className='subhead-text'>Languages</h3>
        <div className='mt-8 flex flex-wrap gap-4'>
          {languages.map((language) => (
            <div className='px-5 py-3 rounded-xl bg-white shadow-card' key={language.name}>
              <p className='font-semibold text-slate-800'>{language.name}</p>
              <p className='text-sm text-slate-500'>{language.level}</p>
            </div>
          ))}
        </div>
      </div>

      <hr className='border-slate-200' />

      <CTA />
    </section>
  );
};

export default About;
