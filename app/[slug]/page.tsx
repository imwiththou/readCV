import { promises as fs } from 'fs';
import path from 'path';
import { notFound } from 'next/navigation';
import CaseStudy from './CaseStudy';

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const slug = (await params).slug;
  if (!/^[a-zA-Z0-9_-]+$/.test(slug)) notFound();

  let file: string;
  try {
    file = await fs.readFile(path.join(process.cwd(), 'public/content/writing', `${slug}.md`), 'utf8');
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') notFound();
    throw error;
  }

  const cvFile = await fs.readFile(process.cwd() + '/public/content/profileData.json', 'utf8');
  const cv = JSON.parse(cvFile);

  return (
    <div>
      <CaseStudy cv={cv} markdownText={file} />
    </div>
  );
}
