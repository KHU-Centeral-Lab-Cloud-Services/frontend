import { HOME_BLOGS } from '@/constants/ui';
import SectionHeading from './SectionHeading';
import BlogCard from './BlogCard';

export default function BlogsSection() {
  return (
    <section className="w-full px-11 py-20 bg-transparent">
      <SectionHeading className="mb-12">
        <span className="text-sky-08">جدیدترین</span> بلاگ های ما!
      </SectionHeading>
      <div className="grid grid-cols-2 gap-20 justify-items-center max-w-[1350px] mx-auto">
        {HOME_BLOGS.map((blog, i) => (
          <BlogCard key={`${blog.title}-${i}`} {...blog} />
        ))}
      </div>
    </section>
  );
}
