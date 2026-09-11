import React from 'react';

export const metadata = {
  title: 'Privacy Policy | Storyland',
  description: 'Storyland is a 100% kid-safe, private children’s storybook app. We collect zero personal data.',
};

export default function PrivacyPolicyPage() {
  return (
    <main style={{ maxWidth: '780px', margin: '0 auto', padding: '3rem 1.5rem', fontFamily: 'system-ui, -apple-system, sans-serif', color: '#2B231D', lineHeight: 1.6 }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: '#FF7A59' }}>Storyland</h1>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '2rem', color: '#6C5CE7' }}>Privacy Policy for Children & Families</h2>
      
      <p style={{ fontSize: '1rem', color: '#666', marginBottom: '2rem' }}>
        <strong>Effective Date:</strong> September 9, 2026
      </p>

      <section style={{ marginBottom: '2rem', padding: '1.25rem', backgroundColor: '#FFF9F0', borderRadius: '12px', border: '1px solid #EFE3D4' }}>
        <h3 style={{ marginTop: 0, color: '#3A2E2A' }}>🌟 Our Simple Kids' Privacy Promise</h3>
        <p style={{ margin: 0, fontWeight: 500 }}>
          Storyland is designed specifically for young children (ages 4–10) and their families. We believe children’s storytelling should be completely free of surveillance, data collection, and commercial distractions.
        </p>
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h3 style={{ fontSize: '1.25rem', color: '#3A2E2A', marginBottom: '0.5rem' }}>1. Zero Personal Data Collection</h3>
        <p>
          Storyland does <strong>NOT</strong> collect, transmit, sell, or share any personal information whatsoever from children or adults.
        </p>
        <ul>
          <li>No names, usernames, or email addresses are requested.</li>
          <li>No accounts or passwords are required.</li>
          <li>No phone numbers, physical addresses, or location data are ever accessed.</li>
          <li>No photos, camera, microphone, or device contacts are used.</li>
        </ul>
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h3 style={{ fontSize: '1.25rem', color: '#3A2E2A', marginBottom: '0.5rem' }}>2. No Advertisements & No Tracking</h3>
        <p>
          Storyland is 100% ad-free. We do not integrate any advertising networks, third-party analytics trackers, or commercial telemetry SDKs. We do not track children across third-party websites or apps.
        </p>
        <p>
          The Google Advertising ID (AAID) is explicitly disabled and blocked from our application code.
        </p>
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h3 style={{ fontSize: '1.25rem', color: '#3A2E2A', marginBottom: '0.5rem' }}>3. Local On-Device Storage</h3>
        <p>
          Any reading settings (such as the selected age category and which stories have been finished) are saved solely on your local device memory using device storage. This data never leaves your phone or tablet, cannot be viewed by us, and is immediately erased if you uninstall the application.
        </p>
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h3 style={{ fontSize: '1.25rem', color: '#3A2E2A', marginBottom: '0.5rem' }}>4. Audio Narration & Speech Synthesis</h3>
        <p>
          Voice narration is performed on-device using your operating system’s built-in text-to-speech engine. No audio data or voice inputs are recorded or transmitted over the internet.
        </p>
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h3 style={{ fontSize: '1.25rem', color: '#3A2E2A', marginBottom: '0.5rem' }}>5. No External Links, Chat, or Social Features</h3>
        <p>
          Storyland contains no chat, no social networking, and no user-to-user contact. The child-facing app does not lead children to external websites, email, or advertising. This policy is published on the web so that parents and app stores can review it.
        </p>
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h3 style={{ fontSize: '1.25rem', color: '#3A2E2A', marginBottom: '0.5rem' }}>6. COPPA & GDPR-K Compliance</h3>
        <p>
          Storyland is designed to comply with the Children’s Online Privacy Protection Act (COPPA) in the United States and the child provisions of the General Data Protection Regulation (GDPR-K) in the European Union and United Kingdom. Because the app collects no personal data, it does not rely on collecting parental consent to operate.
        </p>
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h3 style={{ fontSize: '1.25rem', color: '#3A2E2A', marginBottom: '0.5rem' }}>7. Changes to This Policy</h3>
        <p>
          We may update this policy if the app changes, for example if a future version adds optional features such as accounts or a subscription. If we make a material change we will update the effective date above, and any feature that collects or transmits information will be described here before it is released.
        </p>
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h3 style={{ fontSize: '1.25rem', color: '#3A2E2A', marginBottom: '0.5rem' }}>8. Contact Information</h3>
        <p>
          If you have questions or feedback regarding this Privacy Policy, you may contact the developer directly:
        </p>
        <p>
          <strong>Developer:</strong> Storyland<br />
          <strong>Website:</strong> <a href="https://shahid.co.in" style={{ color: '#FF7A59', textDecoration: 'underline' }}>https://shahid.co.in</a><br />
          <strong>Email:</strong> <a href="mailto:support@shahid.co.in" style={{ color: '#FF7A59', textDecoration: 'underline' }}>support@shahid.co.in</a>
        </p>
      </section>
    </main>
  );
}
