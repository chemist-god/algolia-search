import React from 'react';
import {
  Configure,
  DynamicWidgets,
  RefinementList,
  Highlight,
  Hits,
  InstantSearch,
  Pagination,
  SearchBox,
} from 'react-instantsearch';

import './App.css';

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || '/api';

const searchClient = {
  async search(requests) {
    const response = await fetch(`${apiBaseUrl}/search`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ requests }),
    });

    if (!response.ok) {
      throw new Error('Search request failed.');
    }

    return response.json();
  },
  async searchForFacetValues(requests) {
    const response = await fetch(`${apiBaseUrl}/facet-search`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ requests }),
    });

    if (!response.ok) {
      throw new Error('Facet search request failed.');
    }

    return response.json();
  },
};

export default function App() {
  return (
    <div className="app-container">
      {/* Move the InstantSearch wrapper to the very top so everything shares the same state */}
      <InstantSearch searchClient={searchClient} indexName="algolia_movie_sample_dataset">
        <Configure hitsPerPage={12} />
        
        <header className="header">
          <div className="header-content">
            <h1 className="logo">Movie<span>Search</span></h1>
            <SearchBox 
              placeholder="Search for movies, actors, or genres..." 
              className="searchbox" 
              autoFocus 
            />
          </div>
        </header>

        <main className="container">
          <aside className="filters-sidebar">
            <h3 className="filter-title">Filters</h3>
            <DynamicWidgets fallbackComponent={RefinementList} />
          </aside>

          <section className="results-area">
            <Hits hitComponent={Hit} />
            <div className="pagination-container">
              <Pagination />
            </div>
          </section>
        </main>
      </InstantSearch>
    </div>
  );
}

function Hit({ hit }) {
  // Use a high-quality placeholder if the image is missing
  const posterUrl = hit.poster_path || 'https://placehold.co';

  return (
    <article className="hit-card">
      <div className="hit-image">
        <img src={posterUrl} alt={hit.title} loading="lazy" />
      </div>
      <div className="hit-content">
        <h2 className="hit-title">
          <Highlight attribute="title" hit={hit} />
        </h2>
        <p className="hit-description">
          <Highlight attribute="overview" hit={hit} />
        </p>
      </div>
    </article>
  );
}

