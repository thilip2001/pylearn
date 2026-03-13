import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const CONTENT_DIR = path.join(process.cwd(), 'content');

export interface LessonFrontmatter {
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: number;
  category: string;
  order: number;
  prerequisites?: string[];
}

export async function getLessonBySlug(category: string, slug: string) {
  try {
    const filePath = path.join(CONTENT_DIR, category, `${slug}.mdx`);
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const { data, content } = matter(fileContent);

    return {
      slug,
      category,
      content,
      frontmatter: data as LessonFrontmatter,
    };
  } catch (error) {
    console.error(`Error reading lesson ${category}/${slug}:`, error);
    return null;
  }
}

export async function getLessonsByCategory(category: string) {
  try {
    const categoryDir = path.join(CONTENT_DIR, category);

    if (!fs.existsSync(categoryDir)) {
      return [];
    }

    const files = fs.readdirSync(categoryDir).filter((f) => f.endsWith('.mdx'));
    const lessons = files.map((file) => {
      const slug = file.replace('.mdx', '');
      const filePath = path.join(categoryDir, file);
      const fileContent = fs.readFileSync(filePath, 'utf-8');
      const { data } = matter(fileContent);

      return {
        slug,
        category,
        frontmatter: data as LessonFrontmatter,
      };
    });

    return lessons.sort((a, b) => (a.frontmatter.order || 0) - (b.frontmatter.order || 0));
  } catch (error) {
    console.error(`Error reading lessons from ${category}:`, error);
    return [];
  }
}
