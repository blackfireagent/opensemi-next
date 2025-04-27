import React, { useState } from 'react';
import Head from 'next/head';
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

const mockArticles = [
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
    id: 7,
    title: 'Wellness in the Digital Age',
    excerpt: 'Maintaining your health in an always-connected world...',
    category: 'Health',
    coverImage: '/images/articles/health-1.jpg',
    date: 'June 7, 2023',
    readTime: '5 min read'
  },
  {
    id: 8,
    title: 'Social Media Impact',
    excerpt: 'Understanding how social platforms are changing our culture...',
    category: 'Culture',
    coverImage: '/images/articles/culture-1.jpg',
    date: 'June 3, 2023',
    readTime: '9 min read'
  },
];

const ITEMS_PER_PAGE = 4;

export default function CategoriesPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  
  const handleCategoryClick = (category) => {
    setActiveCategory(category);
    setCurrentPage(1); // Reset to page 1 when changing category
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
  
  const filteredArticles = activeCategory === 'All'
    ? mockArticles
    : mockArticles.filter(article => article.category === activeCategory);
  
  const searchedArticles = searchQuery
    ? filteredArticles.filter(article => 
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : filteredArticles;
  
  // Calculate pagination
  const totalPages = Math.ceil(searchedArticles.length / ITEMS_PER_PAGE);
  const paginatedArticles = searchedArticles.slice(
    (currentPage - 1) * ITEMS_PER_PAGE, 
    currentPage * ITEMS_PER_PAGE
  );
  
  return (
    <>
      <Head>
        <title>Categories | InsightMail</title>
        <meta name="description" content="Browse all articles by topic" />
      </Head>
      
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Categories</h1>
          <p className="page-subtitle">Browse all articles by topic</p>
        </div>
        
        <CategoryList 
          categories={mockCategories} 
          activeCategory={activeCategory} 
          onCategoryClick={handleCategoryClick} 
        />
        
        <div className="search-container">
          <SearchBar 
            placeholder={`Search in ${activeCategory} category...`} 
            onSearch={handleSearch}
          />
          <div className="filter-button">
            <span>Filter</span>
            <span>▼</span>
          </div>
        </div>
        
        <div className="category-header">
          <h2 className="category-title">{activeCategory === 'All' ? 'All Articles' : `${activeCategory} Articles`}</h2>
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