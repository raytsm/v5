import React from 'react';
import PropTypes from 'prop-types';
import Head from 'next/head';
import { useRouter } from 'next/router';
import site from '@lib/site';
import config from '@config';

const SiteHead = ({ title, description, image }) => {
  const { asPath } = useRouter();
  const seo = {
    title: title || site.title,
    description: description || site.description,
    image: `${site.siteUrl}${image || site.image}`,
    url: `${site.siteUrl}${asPath.split(/[?#]/)[0]}`,
  };
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.person.name,
    url: site.siteUrl,
    image: `${site.siteUrl}${site.image}`,
    jobTitle: site.person.jobTitle,
    worksFor: {
      '@type': 'Organization',
      name: site.person.worksFor.name,
      url: site.person.worksFor.url,
    },
    sameAs: config.socialMedia
      .filter(profile => profile.name.toLowerCase() !== 'twitter')
      .map(profile => profile.url),
  };

  return (
    <Head>
      <title>{title ? `${title} | ${site.title}` : site.title}</title>
      <link rel="canonical" href={seo.url} key="canonical" />
      <meta name="description" content={seo.description} key="description" />
      <meta name="image" content={seo.image} key="image" />
      <meta property="og:title" content={seo.title} key="og:title" />
      <meta property="og:description" content={seo.description} key="og:description" />
      <meta property="og:image" content={seo.image} key="og:image" />
      <meta property="og:url" content={seo.url} key="og:url" />
      <meta property="og:type" content="website" key="og:type" />
      <meta name="twitter:card" content="summary_large_image" key="twitter:card" />
      {site.twitterUsername && (
        <meta name="twitter:creator" content={site.twitterUsername} key="twitter:creator" />
      )}
      <meta name="twitter:title" content={seo.title} key="twitter:title" />
      <meta name="twitter:description" content={seo.description} key="twitter:description" />
      <meta name="twitter:image" content={seo.image} key="twitter:image" />
      <meta name="google-site-verification" content="DCl7VAf9tcz6eD9gb67NfkNnJ1PKRNcg8qQiwpbx9Lk" />
      <script
        id="person-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
    </Head>
  );
};

SiteHead.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  image: PropTypes.string,
};

export default SiteHead;
