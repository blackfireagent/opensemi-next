import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import SearchBar from '@/components/common/SearchBar';
import TimelineView from '@/components/archive/TimelineView';
import Newsletter from '@/components/common/Newsletter';
import Pagination from '@/components/common/Pagination';

// Sample post data to simulate fetching from an API
const samplePosts = [
  {
    title: 'The Future of AI in Content Creation',
    excerpt: 'Exploring how artificial intelligence is revolutionizing how we create and consume content.',
    slug: 'ai-in-content-creation',
    date: 'June 12, 2023',
    category: 'Tech',
  },
  {
    title: 'Remote Work Trends',
    excerpt: 'New data reveals surprising shifts in how teams collaborate across distances.',
    slug: 'remote-work-trends',
    date: 'June 8, 2023',
    category: 'Business',
  },
  {
    title: 'Financial Outlook Q3 2023',
    excerpt: 'Expert predictions for market trends in the coming quarter.',
    slug: 'financial-outlook-q3',
    date: 'June 5, 2023',
    category: 'Finance',
  },
  {
    title: 'Health Tech Innovations',
    excerpt: 'Exploring breakthrough technologies changing healthcare delivery.',
    slug: 'health-tech-innovations',
    date: 'May 29, 2023',
    category: 'Health',
  },
  {
    title: 'Blockchain Beyond Cryptocurrency',
    excerpt: 'Exploring practical applications of blockchain technology in various industries.',
    slug: 'blockchain-beyond-crypto',
    date: 'May 22, 2023',
    category: 'Tech',
  },
  {
    title: 'Sustainable Business Practices',
    excerpt: 'How businesses are incorporating eco-friendly initiatives into their operations.',
    slug: 'sustainable-business',
    date: 'May 18, 2023',
    category: 'Business',
  },
  {
    title: 'The Future of E-commerce',
    excerpt: 'Emerging trends and technologies reshaping online retail experiences.',
    slug: 'future-of-ecommerce',
    date: 'May 14, 2023',
    category: 'Business',
  },
  {
    title: 'Advances in Quantum Computing',
    excerpt: 'Breaking down recent breakthroughs in quantum computing research.',
    slug: 'quantum-computing-advances',
    date: 'May 10, 2023',
    category: 'Science',
  },
  {
    title: 'Social Media Impact on Culture',
    excerpt: 'Understanding how social platforms are changing our societal norms.',
    slug: 'social-media-culture',
    date: 'April 28, 2023',
    category: 'Culture',
  },
  {
    title: 'Cybersecurity Best Practices',
    excerpt: 'Protecting your digital assets in an increasingly connected world.',
    slug: 'cybersecurity-best-practices',
    date: 'April 22, 2023',
    category: 'Tech',
  },
  {
    title: 'Wellness in the Digital Age',
    excerpt: 'Maintaining your health in an always-connected world.',
    slug: 'wellness-digital-age',
    date: 'April 15, 2023',
    category: 'Health',
  },
  {
    title: 'Investment Strategies for Uncertain Times',
    excerpt: 'How to position your portfolio during market volatility.',
    slug: 'investment-strategies',
    date: 'April 8, 2023',
    category: 'Finance',
  },
];

// Number of items to display per page
const ITEMS_PER_PAGE = 6;

// Available years for filtering
const availableYears = ['2023', '2022', '2021', 'All Time'];

export default function ArchivePage() {
  const [activeYear, setActiveYear] = useState('2023');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [postsData, setPostsData] = useState({});

  // Group posts by month
  const organizePostsByMonth = (posts) => {
    const organized = {};
    
    posts.forEach(post => {
      // Extract month from date
      const dateParts = post.date.split(' ');
      if (dateParts.length >= 2) {
        const month = `${dateParts[0]} ${dateParts[2]}`;
        
        if (!organized[month]) {
          organized[month] = [];
        }
        
        organized[month].push(post);
      }
    });
    
    return organized;
  };

  // Filter posts by year and search query
  useEffect(() => {
    let filteredPosts = [...samplePosts];
    
    // Filter by year (except for 'All Time')
    if (activeYear !== 'All Time') {
      filteredPosts = filteredPosts.filter(post => {
        const postYear = post.date.split(' ').pop();
        return postYear === activeYear;
      });
    }
    
    // Filter by search query
    if (searchQuery) {
      filteredPosts = filteredPosts.filter(post => 
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    // Apply pagination
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginatedPosts = filteredPosts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
    
    // Organize by month
    const organizedPosts = organizePostsByMonth(paginatedPosts);
    setPostsData(organizedPosts);
  }, [activeYear, searchQuery, currentPage]);

  // Calculate total pages
  const totalPosts = samplePosts.filter(post => {
    // Filter by year
    if (activeYear !== 'All Time') {
      const postYear = post.date.split(' ').pop();
      if (postYear !== activeYear) return false;
    }
    
    // Filter by search query
    if (searchQuery) {
      return (
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    return true;
  }).length;
  
  const totalPages = Math.ceil(totalPosts / ITEMS_PER_PAGE);

  const handleYearClick = (year) => {
    setActiveYear(year);
    setCurrentPage(1); // Reset to first page when changing filter
  };
  
  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentPage(1); // Reset to first page when searching
  };
  
  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    // Scroll to top when changing page
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Head>
        <title>Archive | InsightMail</title>
        <meta name="description" content="Browse all past newsletters by date" />
      </Head>
      
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Archive</h1>
          <p className="page-subtitle">Browse all past newsletters by date</p>
        </div>
        
        <div className="search-container">
          <SearchBar 
            placeholder="Search the archive..." 
            onSearch={handleSearch} 
          />
        </div>
        
        <div className="year-filter">
          {availableYears.map((year) => (
            <button
              key={year}
              onClick={() => handleYearClick(year)}
              className={`year-button ${activeYear === year ? 'active' : ''}`}
              aria-pressed={activeYear === year}
            >
              {year}
            </button>
          ))}
        </div>
        
        <TimelineView postsData={postsData} />
        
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