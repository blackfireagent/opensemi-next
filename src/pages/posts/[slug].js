import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import PostHeader from '../../components/post/PostHeader';
import PostLayout from '../../components/post/PostLayout';
import PostContent from '../../components/post/PostContent';
import TableOfContents from '../../components/post/TableOfContents';
import RelatedPosts from '../../components/post/RelatedPosts';
import PostSubscription from '../../components/post/PostSubscription';
import { SITE_NAME } from '../../lib/constants';

// In a real application, this would be data fetched from your API/CMS
const getPostData = (slug) => {
  // Sample post data - this would come from your API
  const samplePost = {
    slug: 'the-future-of-ai',
    title: 'The Future of AI Development',
    description: 'How artificial intelligence is transforming industries in 2023 and beyond',
    author: {
      name: 'Sarah Johnson',
      avatar: null, // Use default fallback
      bio: 'Sarah is a technology researcher specializing in artificial intelligence and its applications across industries.'
    },
    date: '2023-06-12',
    readTime: '5 min read',
    category: { name: 'Tech', slug: 'tech' },
    featuredImage: '/images/ai-future.jpg',
    featuredImageCaption: 'AI visualization',
    content: `
      <h2 id="introduction">Introduction</h2>
      <p>Artificial intelligence has rapidly evolved from a theoretical concept to a practical tool that is revolutionizing industries worldwide. In this article, we'll explore the current state of AI development and its implications for businesses and society.</p>
      
      <h2 id="current-trends">Current Trends</h2>
      <p>The field of AI is currently experiencing unprecedented growth, with several key trends shaping its development. Machine learning models are becoming increasingly sophisticated, allowing for more accurate predictions and insights. Natural language processing has made remarkable strides, enabling machines to understand and generate human language with impressive fluency.</p>
      <p>Meanwhile, computer vision systems can now recognize and interpret visual information with near-human accuracy, opening up new possibilities in fields ranging from healthcare to autonomous vehicles.</p>
      
      <h2 id="case-studies">Case Studies</h2>
      <div class="highlight">
        <h3>Healthcare: Improving Diagnosis</h3>
        <p>AI systems are now capable of detecting diseases from medical images with accuracy that rivals or exceeds that of human experts.</p>
      </div>
      <p>In addition to healthcare, AI is making significant impacts in finance, manufacturing, and retail. Financial institutions use AI for fraud detection and algorithmic trading, while manufacturers employ it for predictive maintenance and quality control.</p>
      
      <h2 id="future-outlook">Future Outlook</h2>
      <p>As we look to the future, several exciting developments are on the horizon. Quantum computing promises to dramatically accelerate AI capabilities, while neuromorphic computing aims to create machines that more closely mimic the human brain.</p>
      <p>Ethical considerations will also play an increasingly important role in AI development, with growing emphasis on fairness, transparency, and accountability in AI systems.</p>
      
      <h2 id="conclusion">Conclusion</h2>
      <p>The rapid advancement of AI technology presents both tremendous opportunities and significant challenges. Organizations that successfully navigate this evolving landscape will be well-positioned to thrive in an increasingly AI-driven world.</p>
    `,
    headings: [
      { id: 'introduction', text: 'Introduction', level: 2 },
      { id: 'current-trends', text: 'Current Trends', level: 2 },
      { id: 'case-studies', text: 'Case Studies', level: 2 },
      { id: 'future-outlook', text: 'Future Outlook', level: 2 },
      { id: 'conclusion', text: 'Conclusion', level: 2 }
    ]
  };
  
  // For demo purposes, always return the sample post
  // In a real app, you would filter based on the slug
  return samplePost;
};

// Sample related posts
const relatedPosts = [
  {
    slug: 'machine-learning-trends',
    title: 'Top Machine Learning Trends in 2023',
    description: 'An exploration of the most impactful developments in machine learning this year.',
    imageUrl: '/images/ml-trends.jpg',
    date: 'June 20, 2023',
    category: { name: 'Tech', slug: 'tech' }
  },
  {
    slug: 'ethical-ai-development',
    title: 'The Importance of Ethical AI Development',
    description: 'How companies are ensuring their AI systems are fair, transparent, and accountable.',
    imageUrl: '/images/ethical-ai.jpg',
    date: 'June 15, 2023',
    category: { name: 'Tech', slug: 'tech' }
  },
  {
    slug: 'data-science-careers',
    title: 'Career Paths in Data Science',
    description: 'A guide to the various career opportunities in the growing field of data science.',
    imageUrl: '/images/data-science.jpg',
    date: 'June 8, 2023',
    category: { name: 'Business', slug: 'business' }
  }
];

export default function Post() {
  const router = useRouter();
  const { slug } = router.query;
  const [post, setPost] = useState(null);
  
  useEffect(() => {
    if (slug) {
      // In a real app, this would be an API call
      const postData = getPostData(slug);
      setPost(postData);
    }
  }, [slug]);
  
  if (!post) return null; // Loading state
  
  const pageTitle = `${post.title} | ${SITE_NAME}`;
  
  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={post.description} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={post.description} />
        {post.featuredImage && (
          <meta property="og:image" content={post.featuredImage} />
        )}
      </Head>
      
      <PostHeader 
        title={post.title} 
        description={post.description}
        author={post.author.name}
        date={post.date}
        readTime={post.readTime}
        category={post.category}
      />
      
      <PostLayout 
        sidebar={
          <TableOfContents headings={post.headings} />
        }
      >
        <PostContent 
          content={post.content}
          featuredImage={post.featuredImage}
          featuredImageCaption={post.featuredImageCaption}
          author={post.author}
        />
        
        <RelatedPosts 
          posts={relatedPosts} 
          currentPostSlug={post.slug} 
        />
      </PostLayout>
      
      <PostSubscription />
    </>
  );
} 