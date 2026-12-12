import React, { useState } from 'react';
import Head from 'next/head';
import CategoryList from '@/components/category/CategoryList';
import ArticleGrid from '@/components/category/ArticleGrid';
import SearchBar from '@/components/common/SearchBar';
import Newsletter from '@/components/common/Newsletter';
import Pagination from '@/components/common/Pagination';
import { getAllPosts } from '../../lib/posts';
import { subscribeToNewsletter } from '../../lib/firestore';
import { SITE_NAME, CATEGORIES } from '@/lib/constants';

const ITEMS_PER_PAGE = 6;

export default function PostsPage({ posts = [] }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const categoriesList = ['All', ...CATEGORIES.map(c => c.name)];

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredArticles = activeCategory === 'All'
    ? posts
    : posts.filter(article => {
        const postCat = (article.category || '').toLowerCase().replace(/[\s_-]/g, '');
        const targetCat = activeCategory.toLowerCase().replace(/[\s_-]/g, '');
        return postCat === targetCat;
      });

  const searchedArticles = searchQuery
    ? filteredArticles.filter(article =>
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (article.description && article.description.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : filteredArticles;

  const totalPages = Math.ceil(searchedArticles.length / ITEMS_PER_PAGE) || 1;
  const paginatedArticles = searchedArticles.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <>
      <Head>
        <title>{`Posts | ${SITE_NAME}`}</title>
        <meta name="description" content={`Browse every newsletter, briefing, and technical deep dive from ${SITE_NAME}`} />
      </Head>

      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Posts</h1>
          <p className="page-subtitle">Every briefing, deep dive, and archive entry</p>
        </div>

        <CategoryList
          categories={categoriesList}
          activeCategory={activeCategory}
          onCategoryClick={handleCategoryClick}
        />

        <div className="search-container">
          <SearchBar
            placeholder={activeCategory === 'All' ? 'Search posts...' : `Search in ${activeCategory}...`}
            onSearch={handleSearch}
          />
        </div>

        <div className="category-header">
          <h2 className="category-title">{activeCategory === 'All' ? 'All Posts' : `${activeCategory} Posts`}</h2>
          <span className="article-count">{searchedArticles.length} posts</span>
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
          <Newsletter onSubmit={(email) => subscribeToNewsletter({ email })} />
        </div>
      </div>
    </>
  );
}

export async function getStaticProps() {
  const posts = getAllPosts();
  return {
    props: {
      posts
    }
  };
}
