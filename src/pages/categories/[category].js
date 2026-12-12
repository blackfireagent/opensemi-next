import React, { useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import CategoryList from '@/components/category/CategoryList';
import ArticleGrid from '@/components/category/ArticleGrid';
import SearchBar from '@/components/common/SearchBar';
import Newsletter from '@/components/common/Newsletter';
import Pagination from '@/components/common/Pagination';
import { getPostsByCategory } from '@/lib/posts';
import { subscribeToNewsletter } from '@/lib/firestore';
import { SITE_NAME, CATEGORIES, LEGACY_CATEGORY_MAP } from '@/lib/constants';

const ITEMS_PER_PAGE = 6;

export default function CategoryPage({ category, categoryInfo, posts = [] }) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const categoriesList = ['All', ...CATEGORIES.map(c => c.name)];

  const handleCategoryClick = (catName) => {
    if (catName === 'All') {
      router.push('/posts');
    } else {
      const target = CATEGORIES.find(c => c.name.toLowerCase() === catName.toLowerCase());
      if (target) {
        router.push(`/categories/${target.slug}`);
      }
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const searchedArticles = searchQuery
    ? posts.filter(article =>
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (article.description && article.description.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : posts;

  const totalPages = Math.ceil(searchedArticles.length / ITEMS_PER_PAGE) || 1;
  const paginatedArticles = searchedArticles.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const titleName = categoryInfo?.name || category;

  return (
    <>
      <Head>
        <title>{`${titleName} | ${SITE_NAME}`}</title>
        <meta name="description" content={categoryInfo?.description || `Explore ${titleName} articles and updates.`} />
      </Head>

      <div className="container">
        <div className="page-header">
          <h1 className="page-title">{titleName}</h1>
          <p className="page-subtitle">{categoryInfo?.description || `Browse articles in ${titleName}`}</p>
        </div>

        <CategoryList
          categories={categoriesList}
          activeCategory={titleName}
          onCategoryClick={handleCategoryClick}
        />

        <div className="search-container">
          <SearchBar
            placeholder={`Search in ${titleName}...`}
            onSearch={handleSearch}
          />
        </div>

        <div className="category-header">
          <h2 className="category-title">{`${titleName} Articles`}</h2>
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
          <Newsletter onSubmit={(email) => subscribeToNewsletter({ email })} />
        </div>
      </div>
    </>
  );
}

export async function getStaticPaths() {
  const current = CATEGORIES.map(category => ({
    params: { category: category.slug }
  }));
  const legacy = Object.keys(LEGACY_CATEGORY_MAP).map(category => ({
    params: { category }
  }));

  return {
    paths: [...current, ...legacy],
    fallback: false
  };
}

export async function getStaticProps({ params }) {
  const categorySlug = params.category;
  const clean = categorySlug.toLowerCase().replace(/[\s_-]/g, '');
  const mappedSlug = LEGACY_CATEGORY_MAP[clean] || categorySlug;
  const categoryInfo = CATEGORIES.find(c => c.slug.toLowerCase() === mappedSlug.toLowerCase()) || {
    name: categorySlug.charAt(0).toUpperCase() + categorySlug.slice(1),
    slug: categorySlug,
    description: `Articles in ${categorySlug}`
  };

  const posts = getPostsByCategory(mappedSlug);

  return {
    props: {
      category: categorySlug,
      categoryInfo,
      posts
    }
  };
}