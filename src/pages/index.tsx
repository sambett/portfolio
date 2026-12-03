// import { useState, useEffect } from 'react';
import { GetStaticProps } from 'next';
import { Navigation } from '../components/layout/Navigation';
import { ThemeToggle } from '../components/layout/ThemeToggle';
import { ScrollProgress } from '../components/layout/ScrollProgress';
import { CustomCursor } from '../components/ui/CustomCursor';
import Hero from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { Experience } from '../components/sections/Experience';
import { Volunteering } from '../components/sections/Volunteering';
import Skills from '../components/sections/Skills';
import Projects from '../components/sections/Projects';
import Contact from '../components/sections/Contact';
import { Project, Experience as ExperienceType } from '../types';

interface HomeProps {
  projects: Project[];
  technicalExperiences: ExperienceType[];
  volunteerExperiences: ExperienceType[];
}

export default function Home({ projects: _projects, technicalExperiences, volunteerExperiences }: HomeProps) { // eslint-disable-line @typescript-eslint/no-unused-vars
  return (
    <main className="scroll-smooth-offset">
      <ScrollProgress />
      <CustomCursor />
      <Navigation />
      <ThemeToggle />
      <Hero />
      <About />
      <Experience technicalExperiences={technicalExperiences} />
      <Volunteering volunteerExperiences={volunteerExperiences} />
      <Skills />
      <Projects />
      <Contact />
    </main>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  try {
    const projectsData = await import('../data/projects.json');
    const experiencesData = await import('../data/experiences.json');

    return {
      props: {
        projects: projectsData.projects || [],
        technicalExperiences: experiencesData.technical || [],
        volunteerExperiences: experiencesData.volunteer || [],
      },
    };
  } catch (error) {
    console.error('Error loading data:', error);
    return {
      props: {
        projects: [],
        technicalExperiences: [],
        volunteerExperiences: [],
      },
    };
  }
};
