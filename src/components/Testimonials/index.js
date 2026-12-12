
import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';


const testimonials = [
  {
    name: "Hung Tran",
    role: "Coordinator",
    story: "At Bridges Community House, I've seen how meaningful connections can make a difference in people's lives. Creating a welcoming space where adults feel supported, build relationships, and grow together is what makes this community so special.",
    image: "user1.png",
  },
  {
    name: "May Vang",
    role: "Community Member",
    story: "Being part of Bridges Community House has given me a place where I feel welcomed, accepted, and connected. I've had the opportunity to meet people, share experiences, and build friendships. It's comforting to know there's a community where I belong.",
    image: "user2.png",
  },
  {
    name: "Vivian Nguyen",
    role: "Contributor",
    story: "What makes Bridges Community House special is its commitment to creating an inclusive environment where everyone has a voice. Being part of this community has shown me the importance of kindness, understanding, and supporting one another as we continue to learn and grow.",
    image: "user3.png",
  },
];

export default function Testimonials() {
  const imageBaseUrl = useBaseUrl('/img/testimonials');

  return (
    <section className={styles.testimonials}>
      <div className="container">

        <div className={styles.testimonialsHeader}>
          <h2>Stories of Impact</h2>
          <p>
            Every journey is different. Hear from members of our community
            about their experiences, connections, and moments of growth.
          </p>
        </div>

        <div className={styles.storiesList}>
          {testimonials.map((testimonial, index) => (
            <div className={styles.storyRow} key={testimonial.name}>

              <div className={styles.storyImage}>
                <img
                  src={`${imageBaseUrl}/${testimonial.image}`}
                  alt={testimonial.name}
                />
              </div>

              <div className={styles.storyContent}>
                <div className={styles.testimonialQuote}>“</div>

                <p>{testimonial.story}</p>

                <div className={styles.testimonialAuthor}>
                  <strong>{testimonial.name}</strong>
                  <small>{testimonial.role}</small>
                </div>
              </div>

            </div>
          ))}
        </div>

        <div className={styles.testimonialsCta}>
          <h3>Your Story Matters</h3>
          <p>
            Every voice deserves to be heard. We'd love to hear about
            your experiences at Bridges Community House.
          </p>

          <a
            className="button button--primary button--lg"
            href="mailto:bridgescommunityhouse@gmail.com"
          >
            Share Your Story
          </a>
        </div>
      </div>
    </section>
  );
}
