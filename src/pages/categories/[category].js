import React, { useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import CategoryList from '@/components/category/CategoryList';
import ArticleGrid from '@/components/category/ArticleGrid';
import SearchBar from '@/components/common/SearchBar';
import Newsletter from '@/components/common/Newsletter';
import Pagination from '@/components/common/Pagination';

const mockCategories = [
  'Tech',
  'Business',
  'Health',
  'Culture',
  'Science'
];

const mockArticles = {
  tech: [
    {
      id: 1,
      title: 'The Future of AI Development',
      excerpt: 'How machine learning is reshaping the tech landscape...',
      category: 'Tech',
      coverImage: '/images/articles/tech-1.jpg',
      date: 'June 12, 2023',
      readTime: '5 min read'
    },
    {
      id: 2,
      title: 'Web Development Trends 2023',
      excerpt: 'Exploring the latest frameworks and technologies...',
      category: 'Tech',
      coverImage: '/images/articles/tech-2.jpg',
      date: 'June 10, 2023',
      readTime: '7 min read'
    },
    {
      id: 3,
      title: 'Cybersecurity Essentials',
      excerpt: 'Protecting your digital assets in an increasingly connected world...',
      category: 'Tech',
      coverImage: '/images/articles/tech-3.jpg',
      date: 'June 8, 2023',
      readTime: '6 min read'
    },
    {
      id: 4,
      title: 'Cloud Computing Revolution',
      excerpt: 'How cloud technologies are transforming business operations...',
      category: 'Tech',
      coverImage: '/images/articles/tech-4.jpg',
      date: 'June 5, 2023',
      readTime: '8 min read'
    },
    {
      id: 9,
      title: 'The Rise of Edge Computing',
      excerpt: 'How edge computing is changing the game for IoT and real-time applications...',
      category: 'Tech',
      coverImage: '/images/articles/tech-5.jpg',
      date: 'May 28, 2023',
      readTime: '7 min read'
    },
    {
      id: 10,
      title: 'Blockchain Beyond Cryptocurrency',
      excerpt: 'Exploring practical applications of blockchain technology in various industries...',
      category: 'Tech',
      coverImage: '/images/articles/tech-6.jpg',
      date: 'May 22, 2023',
      readTime: '9 min read'
    },
  ],
  business: [
    {
      id: 5,
      title: 'Startup Funding Strategies',
      excerpt: 'How to secure investment for your new business venture...',
      category: 'Business',
      coverImage: '/images/articles/business-1.jpg',
      date: 'June 11, 2023',
      readTime: '6 min read'
    },
    {
      id: 6,
      title: 'Remote Work Revolution',
      excerpt: 'How companies are adapting to the new normal of distributed teams...',
      category: 'Business',
      coverImage: '/images/articles/business-2.jpg',
      date: 'June 9, 2023',
      readTime: '7 min read'
    },
    {
      id: 11,
      title: 'Sustainable Business Practices',
      excerpt: 'How businesses are incorporating eco-friendly initiatives into their operations...',
      category: 'Business',
      coverImage: '/images/articles/business-3.jpg',
      date: 'May 18, 2023',
      readTime: '6 min read'
    },
    {
      id: 12,
      title: 'The Future of E-commerce',
      excerpt: 'Emerging trends and technologies reshaping online retail experiences...',
      category: 'Business',
      coverImage: '/images/articles/business-4.jpg',
      date: 'May 14, 2023',
      readTime: '8 min read'
    },
  ],
  health: [
    {
      id: 7,
      title: 'Wellness in the Digital Age',
      excerpt: 'Maintaining your health in an always-connected world...',
      category: 'Health',
      coverImage: '/images/articles/health-1.jpg',
      date: 'June 7, 2023',
      readTime: '5 min read'
    },
  ],
  culture: [
    {
      id: 8,
      title: 'Social Media Impact',
      excerpt: 'Understanding how social platforms are changing our culture...',
      category: 'Culture',
      coverImage: '/images/articles/culture-1.jpg',
      date: 'June 3, 2023',
      readTime: '9 min read'
    },
  ],
  science: [
    {
      id: 13,
      title: 'Advances in Quantum Computing',
      excerpt: 'Breaking down recent breakthroughs in quantum computing research...',
      category: 'Science',
      coverImage: '/images/articles/science-1.jpg',
      date: 'May 10, 2023',
      readTime: '11 min read'
    },
  ],
};

const ITEMS_PER_PAGE = 4;

export default function CategoryPage() {
  const router = useRouter();
  const { category } = router.query;
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  
  // Handle case when page is being generated
  if (!category) {
    return <div>Loading...</div>;
  }
  
  const formattedCategory = category.charAt(0).toUpperCase() + category.slice(1).toLowerCase();
  const articles = mockArticles[category.toLowerCase()] || [];
  
  const handleCategoryClick = (newCategory) => {
    if (newCategory === 'All') {
      router.push('/categories');
    } else {
      router.push(`/categories/${newCategory.toLowerCase()}`);
    }
  };
  
  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentPage(1); // Reset to page 1 when searching
  };
  
  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    // Scroll to top when changing page
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  const searchedArticles = searchQuery
    ? articles.filter(article => 
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : articles;
  
  // Calculate pagination
  const totalPages = Math.ceil(searchedArticles.length / ITEMS_PER_PAGE);
  const paginatedArticles = searchedArticles.slice(
    (currentPage - 1) * ITEMS_PER_PAGE, 
    currentPage * ITEMS_PER_PAGE
  );
  
  return (
    <>
      <Head>
        <title>{formattedCategory} | InsightMail</title>
        <meta name="description" content={`Browse articles about ${formattedCategory}`} />
      </Head>
      
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Categories</h1>
          <p className="page-subtitle">Browse all articles by topic</p>
        </div>
        
        <CategoryList 
          categories={mockCategories} 
          activeCategory={formattedCategory} 
          onCategoryClick={handleCategoryClick} 
        />
        
        <div className="search-container">
          <SearchBar 
            placeholder={`Search in ${formattedCategory} category...`} 
            onSearch={handleSearch}
          />
          <div className="filter-button">
            <span>Filter</span>
            <span>▼</span>
          </div>
        </div>
        
        <div className="category-header">
          <h2 className="category-title">{formattedCategory} Articles</h2>
          <span className="article-count">{searchedArticles.length} articles</span>
        </div>
        
        <ArticleGrid articles={paginatedArticles} />
        
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
        
        <div className="newsletter-section">
          <Newsletter />
        </div>
      </div>
    </>
  );
}

export async function getStaticPaths() {
  // Pre-render pages for all categories
  const paths = mockCategories.map((category) => ({
    params: { category: category.toLowerCase() },
  }));
  
  return { paths, fallback: false };
}

export async function getStaticProps() {
  // This could fetch data for the specific category
  return {
    props: {},
  };
} 