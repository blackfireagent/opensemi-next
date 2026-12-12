import React, { useEffect } from 'react';
import Head from 'next/head';
import PostHeader from '../../components/post/PostHeader';
import PostLayout from '../../components/post/PostLayout';
import PostContent from '../../components/post/PostContent';
import TableOfContents from '../../components/post/TableOfContents';
import RelatedPosts from '../../components/post/RelatedPosts';
import PostSubscription from '../../components/post/PostSubscription';
import ReadingBeacon from '../../components/common/ReadingBeacon';
import { SITE_NAME } from '../../lib/constants';
import { getPostBySlug, getAllPostSlugs, getRelatedPosts } from '../../lib/posts';

export default function Post({ post, relatedPosts = [] }) {
  useEffect(() => {
    if (!post?.style) {
      return undefined;
    }
    document.documentElement.setAttribute('data-theme', post.style);
    return () => document.documentElement.removeAttribute('data-theme');
  }, [post?.style]);

  if (!post) return null;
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

      <ReadingBeacon slug={post.slug} topic={post.categorySlug} />
      
      <PostHeader 
        title={post.title} 
        description={post.description}
        headerImage={post.featuredImage || post.imageUrl}
        headerImageAlt={post.featuredImageCaption || post.title}
        author={post.author?.name || 'OpenSemiconductor Team'}
        date={post.date}
        readTime={post.readTime}
        category={post.category}
      />
      
      <PostLayout 
        sidebar={
          <TableOfContents headings={post.headings || []} />
        }
      >
        <PostContent 
          content={post.content}
          author={post.author}
        />
        
        {relatedPosts.length > 0 && (
          <RelatedPosts 
            posts={relatedPosts} 
            currentPostSlug={post.slug} 
          />
        )}
      </PostLayout>
      
      <PostSubscription topic={post.categorySlug} stylePreference={post.style} />
    </>
  );
}

export async function getStaticPaths() {
  const paths = getAllPostSlugs();
  return {
    paths,
    fallback: false
  };
}

export async function getStaticProps({ params }) {
  const post = getPostBySlug(params.slug);
  if (!post) {
    return {
      notFound: true
    };
  }

  const relatedPosts = getRelatedPosts(post.slug, post.category?.slug, 3);
  return {
    props: {
      post,
      relatedPosts
    }
  };
}
