import { HOME_BLOGS, HOME_BLOGS_TITLE } from '@/constants/ui';
import SectionHeading from './SectionHeading';
import BlogCard from './BlogCard';

export default function BlogsSection() {
  return (
    <section className="w-full px-4 sm:px-8 lg:px-11 py-12 lg:py-20 bg-sky-02/60">
      <SectionHeading className="mb-10 lg:mb-12">{HOME_BLOGS_TITLE}</SectionHeading>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 justify-items-center max-w-[1350px] mx-auto">
        {HOME_BLOGS.map((blog, i) => (
          <BlogCard key={`${blog.title}-${i}`} {...blog} />
        ))}
      </div>
    </section>
  );
}
