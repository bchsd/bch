
import React from 'react';
import Layout from '@theme/Layout';
import HomepageCarousel from '../components/HomepageCarousel';
import Testimonials from '../components/Testimonials';
import Introduction from '../components/Introduction';

import Link from '@docusaurus/Link';

export default function Home() {
  return (
    <Layout
      title="Home"
      description="Welcome to Bridges Community House"
    >
      <HomepageCarousel />

      <main className="home-content">
        <div className="container">
          <div className="welcome-section">
            <h1>Welcome to Bridges Community House</h1>

            <p>
              Together, we can make a difference.
              Learn more about our organization, our
              mission, and the services we provide.
            </p>

            <div className="home-links">
                <Link to="/about-us" className="button button--primary">
                About Us
                </Link>

                <Link to="/services" className="button button--info">
                Our Services
                </Link>

                <Link to="/donation" className="button button--warning">
                Support Our Cause
                </Link>

                <Link to="/schedule" className="button button--success">
                Schedule
                </Link>
            </div>

            {/* Introduction */}
            <Introduction/>
            
            {/* Stories of Impact */}
            <Testimonials/>
          </div>
        </div>
      </main>
    </Layout>
  );
}
