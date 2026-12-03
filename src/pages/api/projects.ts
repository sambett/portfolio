import { NextApiRequest, NextApiResponse } from 'next';
import fs from 'fs/promises';
import path from 'path';
import { Project } from '../../types';

const PROJECTS_FILE = path.join(process.cwd(), 'src/data/projects.json');

/**
 * Read-only projects endpoint used by the Projects section.
 * Content is edited in src/data/projects.json and deployed with the site.
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET']);
    return res.status(405).json({ message: 'Method not allowed' });
  }
  try {
    await handleGet(req, res);
  } catch (error) {
    console.error('API Error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}

async function handleGet(req: NextApiRequest, res: NextApiResponse) {
  const { category, technology, published = 'true' } = req.query;
  
  const data = await fs.readFile(PROJECTS_FILE, 'utf8');
  const { projects } = JSON.parse(data);
  
  let filteredProjects = projects.filter((project: Project) => 
    published === 'false' || project.published
  );
  
  if (category && category !== 'all') {
    filteredProjects = filteredProjects.filter((project: Project) => 
      project.category === category
    );
  }
  
  if (technology) {
    const techQuery = String(technology).toLowerCase();
    filteredProjects = filteredProjects.filter((project: Project) =>
      project.techStack.some(tech => tech.toLowerCase().includes(techQuery))
    );
  }
  
  res.status(200).json({ projects: filteredProjects });
}
