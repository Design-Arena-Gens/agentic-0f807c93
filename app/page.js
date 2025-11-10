"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import stories from "@/data/stories";
import products from "@/data/products";

const filters = [
  { id: "all", label: "All" },
  { id: "devices", label: "Devices" },
  { id: "wellness", label: "Wellness" },
  { id: "software", label: "Software" },
  { id: "services", label: "Services" }
];

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleProducts = useMemo(() => {
    if (activeFilter === "all") {
      return products;
    }
    return products.filter((product) => product.category === activeFilter);
  }, [activeFilter]);

  return (
    <main className="page">
      <section className="feed-shell">
        <header className="app-bar">
          <div className="branding">
            <span className="brand-mark">MedVista</span>
            <span className="brand-sub">Healthcare Innovators Network</span>
          </div>
          <div className="cta-group">
            <button className="primary-cta">Book Strategy Session</button>
            <button className="secondary-cta">Get Catalog</button>
          </div>
        </header>

        <section className="story-reel">
          <h2 className="section-title">Featured Stories</h2>
          <div className="story-grid">
            {stories.map((story) => (
              <article key={story.id} className="story-card">
                <div className="story-thumb">
                  <Image
                    src={story.image}
                    alt={story.title}
                    fill
                    className="story-image"
                    sizes="(max-width: 768px) 100vw, (max-width: 1100px) 33vw, 200px"
                    priority={story.id === "precision-therapy"}
                  />
                </div>
                <div className="story-meta">
                  <span className="story-title">{story.title}</span>
                  <span className="story-sub">{story.subtitle}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="filter-bar" role="toolbar" aria-label="Product filters">
          {filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id)}
              className={["filter-chip", activeFilter === filter.id ? "chip-active" : ""].join(" ").trim()}
              aria-pressed={activeFilter === filter.id}
            >
              {filter.label}
            </button>
          ))}
        </section>

        <section className="product-feed" aria-live="polite">
          {visibleProducts.map((product) => (
            <article key={product.id} className="product-card">
              <header className="product-header">
                <div className={`badge badge-${product.category}`}>{product.badge}</div>
                <div className="vendor">
                  <Image
                    className="vendor-avatar"
                    src={product.avatar}
                    alt={`${product.vendor} logo`}
                    width={42}
                    height={42}
                  />
                  <div>
                    <span className="vendor-name">{product.vendor}</span>
                    <span className="vendor-tagline">{product.tagline}</span>
                  </div>
                </div>
                <time className="product-time" dateTime={product.publishedAt}>
                  {product.publishedLabel}
                </time>
              </header>

              <figure className="product-media">
                <div className="product-image-wrapper">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="product-image"
                    sizes="(max-width: 768px) 100vw, (max-width: 1100px) 70vw, 760px"
                    priority={product.id === "aurora-clinic"}
                  />
                </div>
                <figcaption>
                  <h3>{product.title}</h3>
                  <p>{product.description}</p>
                </figcaption>
              </figure>

              <ul className="product-metrics">
                <li>
                  <span className="metric-label">ROI</span>
                  <span className="metric-value accent">{product.metrics.roi}</span>
                </li>
                <li>
                  <span className="metric-label">Adoption</span>
                  <span className="metric-value">{product.metrics.adoption}</span>
                </li>
                <li>
                  <span className="metric-label">Markets</span>
                  <span className="metric-value">{product.metrics.markets}</span>
                </li>
              </ul>

              <footer className="product-footer">
                <div className="action-group">
                  <button className="ghost-button">View Demo</button>
                  <button className="ghost-button">Download Deck</button>
                  <button className="ghost-button">Partner Inquiry</button>
                </div>
                <div className="hashtags">
                  {product.hashtags.map((tag) => (
                    <span key={tag} className="hashtag">
                      #{tag}
                    </span>
                  ))}
                </div>
              </footer>
            </article>
          ))}
        </section>
      </section>

      <aside className="insights-panel">
        <div className="insight-card">
          <h3>Growth Playbooks</h3>
          <ul>
            <li>Automate patient onboarding with AI support flows.</li>
            <li>Bundle remote monitoring devices with telehealth subscriptions.</li>
            <li>Deliver KPI dashboards to hospital procurement teams weekly.</li>
          </ul>
        </div>
        <div className="insight-card">
          <h3>Upcoming Launches</h3>
          <ul>
            <li>Virtual pharmacy concierge (June 12)</li>
            <li>Chronic care analytics suite (July 4)</li>
            <li>Health equity outreach toolkit (July 28)</li>
          </ul>
        </div>
        <div className="insight-card">
          <h3>Partner Spotlight</h3>
          <p>
            Meet <strong>Nova Clinical Systems</strong>, reducing operating costs by 27% for rural care networks via our
            shared distribution ecosystem.
          </p>
          <button className="primary-cta secondary">Schedule Intro Call</button>
        </div>
      </aside>
    </main>
  );
}
