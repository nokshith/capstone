'use client';

import { useState, useMemo, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import {
  Search, Calendar, User, ArrowRight, Brain, BookOpen, Target, Users,
  Clock, Tag, X, Heart, Briefcase, Twitter, Facebook, Linkedin, Bot,
  Gamepad2, Calculator, Fish // Icons are available for use
} from 'lucide-react';

// --- TYPES AND DATA ---
type BlogPost = {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  readTime: string;
  image: string;
  tags: string[];
  featured: boolean;
};

// --- FULL LIST OF 12 BLOG POSTS ---
const blogPosts: BlogPost[] = [
  {
    id: 12,
    title: "Nutrition for the Brain: Foods That Boost Focus",
    excerpt: "Discover the essential foods and nutrients that can significantly improve your child's concentration, memory, and overall brain health.",
    content: `A Direct Link\n\nThe connection between diet and brain function is undeniable. Providing the right nutrients is like giving the brain premium fuel to operate at its best.\n\nKey Brain-Boosting Foods\n\nOmega-3 Fatty Acids:\nFound in fatty fish like salmon, these are critical for brain development and function. They help build brain cells and improve signaling.\n\nAntioxidants:\nBerries, leafy greens, and colorful vegetables are packed with antioxidants that protect the brain from cellular stress.\n\nComplex Carbohydrates:\nOatmeal and brown rice provide a steady supply of glucose, the brain's primary energy source, preventing energy crashes and maintaining focus.`,
    author: "Dr. Rajesh Sharma",
    date: "2025-08-10",
    category: "Parenting Tips",
    readTime: "5 min read",
    image: "https://images.pexels.com/photos/5638645/pexels-photo-5638645.jpeg",
    tags: ["Nutrition", "Brain Health", "Focus"],
    featured: false
  },
  {
    id: 11,
    title: "Overcoming Math Anxiety: Practical Tips for Parents",
    excerpt: "Learn how to create a positive environment around mathematics and help your child build confidence and overcome their anxiety.",
    content: `Understanding Math Anxiety\n\nMath anxiety is a real emotional reaction to mathematics that can block learning and performance. It often stems from negative experiences or the belief that one is simply 'bad at math'.\n\nStrategies to Help\n\n1. Positive Framing:\nAvoid negative language about math. Frame challenges as 'puzzles' to be solved rather than 'tests' to be failed.\n\n2. Focus on Effort, Not Just Answers:\nPraise the process of trying different strategies and the persistence your child shows, regardless of the final answer.\n\n3. Connect Math to Real Life:\nShow how math is used every day, from cooking and shopping to sports and games. This makes it more relevant and less abstract.`,
    author: "Vikram Singh",
    date: "2025-08-09",
    category: "Parenting Tips",
    readTime: "6 min read",
    image: "https://images.pexels.com/photos/8992797/pexels-photo-8992797.jpeg",
    tags: ["Math Anxiety", "Parenting", "Confidence"],
    featured: false
  },
  {
    id: 10,
    title: "The Power of Play: How Games Boost Cognitive Skills",
    excerpt: "Play is not just for fun; it's one of the most effective ways for children to develop critical cognitive and problem-solving skills.",
    content: `Play as a Learning Tool\n\nFor children, play is serious work. It's how they learn to navigate the world, understand rules, and think strategically. Structured play and board games are particularly effective for cognitive development.\n\nSkills Developed Through Games\n\nStrategic Thinking:\nGames like chess or checkers teach children to think ahead and plan multiple steps in advance.\n\nWorking Memory:\nMany card games require players to remember which cards have been played, strengthening their working memory.\n\nProblem-Solving:\nCooperative games encourage teamwork and creative problem-solving to achieve a common goal.`,
    author: "Anita Kumar",
    date: "2025-08-05",
    category: "Child Development",
    readTime: "5 min read",
    image: "https://images.pexels.com/photos/4491537/pexels-photo-4491537.jpeg",
    tags: ["Play", "Cognitive Skills", "Development"],
    featured: false
  },
  {
    id: 9,
    title: "AI Tutors: The Future of Personalized Learning",
    excerpt: "Explore how artificial intelligence is shaping the next generation of educational tools.",
    content: `The Rise of AI in Education\n\nArtificial Intelligence is actively reshaping the educational landscape...`,
    author: "Dr. Lena Petrova",
    date: "2025-08-08",
    category: "Program Science",
    readTime: "6 min read",
    image: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg",
    tags: ["AI in Education", "Personalized Learning", "EdTech"],
    featured: true
  },
  {
    id: 1,
    title: "10 Signs Your Child Has Exceptional Memory Potential",
    excerpt: "Discover the early indicators that suggest your child might benefit from advanced memory training programs.",
    content: `Introduction\n\nMany parents wonder if their child has exceptional memory potential...`,
    author: "Dr. Rajesh Sharma",
    date: "2025-07-15",
    category: "Child Development",
    readTime: "5 min read",
    image: "https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg",
    tags: ["Memory", "Child Development", "Assessment"],
    featured: true
  },
  {
    id: 2,
    title: "The Science Behind Midbrain Activation",
    excerpt: "Understanding the neurological basis of midbrain activation and its impact on cognitive development.",
    content: `Understanding the Midbrain\n\nThe midbrain...`,
    author: "Priya Reddy",
    date: "2025-07-12",
    category: "Program Science",
    readTime: "7 min read",
    image: "https://images.pexels.com/photos/8617634/pexels-photo-8617634.jpeg",
    tags: ["Midbrain", "Neuroscience", "Brain Training"],
    featured: true
  },
  {
    id: 3,
    title: "How to Support Your Child's Learning Journey at Home",
    excerpt: "Practical tips for parents to reinforce brain training concepts and create a supportive learning environment.",
    content: `Creating the Right Environment\n\nCreating the right environment at home is crucial...`,
    author: "Anita Kumar",
    date: "2025-07-10",
    category: "Parenting Tips",
    readTime: "6 min read",
    image: "https://images.pexels.com/photos/8471691/pexels-photo-8471691.jpeg",
    tags: ["Parenting", "Home Learning", "Support"],
    featured: false
  },
  {
    id: 4,
    title: "Speed Reading vs. Quantum Speed Reading",
    excerpt: "A comprehensive comparison of traditional speed reading techniques and quantum speed reading methods.",
    content: `Traditional Speed Reading\n\nTraditional speed reading focuses on techniques...`,
    author: "Vikram Singh",
    date: "2025-07-08",
    category: "Program Science",
    readTime: "8 min read",
    image: "https://images.pexels.com/photos/8471709/pexels-photo-8471709.jpeg",
    tags: ["Speed Reading", "Quantum Reading", "Techniques"],
    featured: false
  },
  {
    id: 5,
    title: "Building Confidence in Children Through Brain Training",
    excerpt: "How structured brain training programs help children develop self-confidence and academic success.",
    content: `The Confidence-Learning Connection\n\nConfidence is a key factor...`,
    author: "Dr. Rajesh Sharma",
    date: "2025-07-05",
    category: "Motivation",
    readTime: "5 min read",
    image: "https://images.pexels.com/photos/8613097/pexels-photo-8613097.jpeg",
    tags: ["Confidence", "Success", "Motivation"],
    featured: false
  },
  {
    id: 6,
    title: "The Role of DMIT in Career Guidance for Teenagers",
    excerpt: "How Dermatoglyphics Multiple Intelligence Test helps teenagers make informed career decisions.",
    content: `Career Decision Challenges\n\nChoosing the right career path is crucial...`,
    author: "Priya Reddy",
    date: "2025-07-03",
    category: "Career Guidance",
    readTime: "6 min read",
    image: "https://images.pexels.com/photos/8471688/pexels-photo-8471688.jpeg",
    tags: ["DMIT", "Career", "Teenagers"],
    featured: true
  },
  {
    id: 7,
    title: "Ancient Wisdom Meets Modern Learning: The Power of Abacus",
    excerpt: "Exploring how the ancient abacus technique enhances mathematical abilities in the digital age.",
    content: `The Timeless Abacus\n\nThe abacus, an ancient calculating tool...`,
    author: "Anita Kumar",
    date: "2025-07-01",
    category: "Program Science",
    readTime: "7 min read",
    image: "https://images.pexels.com/photos/8471685/pexels-photo-8471685.jpeg",
    tags: ["Abacus", "Mathematics", "Ancient Wisdom"],
    featured: false
  },
  {
    id: 8,
    title: "Creating a Growth Mindset in Your Child",
    excerpt: "Strategies to help children develop resilience, curiosity, and a love for learning.",
    content: `Understanding Growth Mindset\n\nA growth mindset is essential...`,
    author: "Vikram Singh",
    date: "2025-06-28",
    category: "Parenting Tips",
    readTime: "5 min read",
    image: "https://images.pexels.com/photos/8613092/pexels-photo-8613092.jpeg",
    tags: ["Growth Mindset", "Parenting", "Development"],
    featured: false
  }
];

const categories = [
  "All Categories", "Child Development", "Program Science", "Parenting Tips", "Motivation", "Career Guidance"
];

const categoryIcons: { [key: string]: React.ElementType } = {
  "All Categories": BookOpen,
  "Child Development": Brain,
  "Program Science": Calculator,
  "Parenting Tips": Users,
  "Motivation": Target,
  "Career Guidance": Briefcase
};

const POSTS_PER_PAGE = 6;

// --- REUSABLE COMPONENTS ---

const BlogPostCardSkeleton = () => (
  <div className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-md">
    <div className="aspect-video bg-gray-200 animate-pulse"></div>
    <div className="p-6 flex flex-col flex-grow">
      <div className="flex justify-between items-center mb-4">
        <div className="h-5 w-24 bg-gray-200 rounded-full animate-pulse"></div>
        <div className="h-4 w-16 bg-gray-200 rounded-full animate-pulse"></div>
      </div>
      <div className="h-6 w-5/6 bg-gray-300 rounded-md animate-pulse mb-2"></div>
      <div className="h-6 w-4/6 bg-gray-300 rounded-md animate-pulse mb-4"></div>
      <div className="h-4 w-full bg-gray-200 rounded-md animate-pulse mb-1"></div>
      <div className="h-4 w-full bg-gray-200 rounded-md animate-pulse mb-4"></div>
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
        <div className="h-5 w-28 bg-gray-200 rounded-full animate-pulse"></div>
        <div className="h-8 w-24 bg-gray-200 rounded-md animate-pulse"></div>
      </div>
    </div>
  </div>
);

const BlogPostCard = ({ post, onReadMore }: { post: BlogPost; onReadMore: (post: BlogPost) => void; }) => (
  <Card className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 group">
    <div className="aspect-video overflow-hidden">
      <img
        src={post.image}
        alt={post.title}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
    </div>
    <CardContent className="p-6 flex flex-col flex-grow">
      <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
        <span className="inline-block bg-blue-100 text-blue-800 font-semibold px-3 py-1 rounded-full">
          {post.category}
        </span>
        <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {post.readTime}
        </div>
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-3 flex-grow group-hover:text-blue-600 transition-colors">
        {post.title}
      </h3>
      <p className="text-gray-600 leading-relaxed mb-4 text-sm">
        {post.excerpt}
      </p>
      <div className="flex items-center justify-between text-sm text-gray-500 mt-auto pt-4 border-t border-gray-100">
        <div className="flex items-center">
          <User className="h-4 w-4 mr-2" />
          {post.author}
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="text-blue-600 hover:text-blue-700 font-semibold"
          onClick={() => onReadMore(post)}
        >
          Read More <ArrowRight className="h-4 w-4 ml-1 transition-transform duration-200 group-hover:translate-x-1" />
        </Button>
      </div>
    </CardContent>
  </Card>
);

const BlogArticleSheet = ({ post, isOpen, onClose }: { post: BlogPost | null; isOpen: boolean; onClose: () => void; }) => {
  if (!post) return null;

  const postUrl = typeof window !== 'undefined' ? `${window.location.origin}/blog/${post.id}` : '';
  const encodedUrl = encodeURIComponent(postUrl);
  const encodedTitle = encodeURIComponent(post.title);

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent
        side="right"
        className="w-full max-w-full sm:max-w-2xl lg:max-w-3xl p-0"
        aria-describedby={undefined}
      >
        <div className="h-full flex flex-col">
          <SheetHeader className="p-6 relative border-b">
             <SheetTitle className="sr-only">{post.title}</SheetTitle>
             <Button variant="ghost" size="icon" className="absolute top-3 right-4 rounded-full h-9 w-9 z-10" onClick={onClose}>
               <X className="h-5 w-5" />
               <span className="sr-only">Close</span>
             </Button>
          </SheetHeader>
          <div className="overflow-y-auto flex-grow px-6 md:px-12 py-8">
             <div className="text-center mb-8">
                 <span className="inline-block bg-blue-100 text-blue-800 font-semibold px-4 py-1.5 rounded-full mb-4">
                     {post.category}
                 </span>
                 <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
                     {post.title}
                 </h2>
                 <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-base text-gray-500 mt-6 font-medium">
                     <div className="flex items-center"><User className="h-5 w-5 mr-2" /> {post.author}</div>
                     <div className="flex items-center"><Calendar className="h-5 w-5 mr-2" /> {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
                 </div>
             </div>
             <div className="aspect-video overflow-hidden rounded-2xl mb-10 shadow-lg">
                 <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
             </div>
             <div className="prose prose-lg max-w-none text-gray-800 leading-relaxed whitespace-pre-wrap font-sans">
               {post.content}
             </div>
             <div className="mt-12 pt-8 border-t flex flex-col sm:flex-row justify-between items-center gap-6">
                 <div className="flex flex-wrap gap-3">
                   {post.tags.map((tag) => (
                       <span key={tag} className="inline-flex items-center text-sm bg-gray-100 text-gray-700 px-3 py-1.5 rounded-full font-medium">
                           <Tag className="h-4 w-4 mr-2" />
                           {tag}
                       </span>
                   ))}
                 </div>
                 <div className="flex items-center gap-2">
                   <span className="text-sm font-semibold text-gray-600 mr-2">Share:</span>
                   <a href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`} target="_blank" rel="noopener noreferrer">
                     <Button variant="outline" size="icon" className="rounded-full"><Twitter className="h-4 w-4" /></Button>
                   </a>
                   <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`} target="_blank" rel="noopener noreferrer">
                     <Button variant="outline" size="icon" className="rounded-full"><Facebook className="h-4 w-4" /></Button>
                   </a>
                    <a href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}`} target="_blank" rel="noopener noreferrer">
                     <Button variant="outline" size="icon" className="rounded-full"><Linkedin className="h-4 w-4" /></Button>
                   </a>
                 </div>
             </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};


// --- MAIN PAGE COMPONENT ---
export default function BlogPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const filteredPosts = useMemo(() => {
    return blogPosts.filter(post => {
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch = post.title.toLowerCase().includes(searchLower) ||
                            post.excerpt.toLowerCase().includes(searchLower) ||
                            post.tags.some(tag => tag.toLowerCase().includes(searchLower));
      const matchesCategory = selectedCategory === 'All Categories' || post.category === selectedCategory;
      return matchesSearch && matchesCategory;
    }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [searchTerm, selectedCategory]);

  const featuredPosts = useMemo(() => blogPosts.filter(post => post.featured), []);
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const currentPosts = filteredPosts.slice((currentPage - 1) * POSTS_PER_PAGE, currentPage * POSTS_PER_PAGE);

  const openPost = (post: BlogPost) => setSelectedPost(post);
  const closePost = () => setSelectedPost(null);

  return (
    <div className="bg-slate-50 text-gray-800">
      <main>
        {/* Hero Section */}
        <section className="py-20 text-center bg-white">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-4">Knowledge Hub</h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Discover insights, tips, and scientific knowledge about brain training, child development, and learning enhancement.
            </p>
            <div className="max-w-lg mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                className="pl-12 pr-4 py-3 h-14 w-full rounded-full shadow-sm"
              />
            </div>
          </div>
        </section>

        {/* Featured Articles */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Featured Articles</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {isLoading
                ? Array.from({ length: 3 }).map((_, index) => <BlogPostCardSkeleton key={index} />)
                : featuredPosts.map((post) => (
                    <BlogPostCard key={post.id} post={post} onReadMore={openPost} />
                  ))}
            </div>
          </div>
        </section>

        {/* Latest Articles Section */}
        <section id="latest-articles" className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Latest Articles</h2>
              <div className="flex flex-wrap justify-center gap-3 mt-8">
                {categories.map((category) => {
                  const Icon = categoryIcons[category];
                  return (
                    <Button
                      key={category}
                      variant={selectedCategory === category ? "default" : "outline"}
                      onClick={() => handleCategorySelect(category)}
                      className={`rounded-full transition-all duration-200 ${
                        selectedCategory === category
                          ? "bg-blue-600 hover:bg-blue-700 shadow"
                          : "bg-white hover:bg-blue-50 hover:border-blue-400"
                      }`}
                    >
                      {Icon && <Icon className="h-4 w-4 mr-2" />}
                      {category}
                    </Button>
                  );
                })}
              </div>
            </div>

            {isLoading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                {Array.from({ length: 6 }).map((_, index) => <BlogPostCardSkeleton key={index} />)}
              </div>
            ) : currentPosts.length > 0 ? (
              <>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                  {currentPosts.map((post) => (
                    <BlogPostCard key={post.id} post={post} onReadMore={openPost} />
                  ))}
                </div>
                {totalPages > 1 && (
                  <div className="flex justify-center items-center space-x-2">
                    <Button variant="outline" onClick={() => setCurrentPage(p => Math.max(p - 1, 1))} disabled={currentPage === 1}>Previous</Button>
                    <span className="text-gray-600 font-medium">Page {currentPage} of {totalPages}</span>
                    <Button variant="outline" onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))} disabled={currentPage === totalPages}>Next</Button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-16">
                <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-2xl font-semibold text-gray-700 mb-2">No Articles Found</h3>
                <p className="text-gray-500">Try adjusting your search or clearing the category filter.</p>
              </div>
            )}
          </div>
        </section>
      </main>

      <BlogArticleSheet post={selectedPost} isOpen={!!selectedPost} onClose={closePost} />
    </div>
  );
}