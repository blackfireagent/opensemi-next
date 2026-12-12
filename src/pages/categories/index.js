import { useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';

/**
 * Legacy route: /categories was renamed to /posts.
 * Keep this page so old links do not 404.
 */
export default function CategoriesRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/posts');
  }, [router]);

  return (
    <>
      <Head>
        <meta name="robots" content="noindex" />
      </Head>
      <div className="container">
        <p className="page-subtitle" style={{ marginTop: 'var(--section-gap)' }}>
          Redirecting to <Link href="/posts">Posts</Link>…
        </p>
      </div>
    </>
  );
}
