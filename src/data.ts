import { SignupForm } from './models/SignupForm';
import { Section } from './models/Section';
import { Heading } from './models/contentModels/Heading';
import { Paragraph } from './models/contentModels/Paragraph';
import { Image } from './models/contentModels/Image';
import { Button } from './models/contentModels/Button';
import { Link } from './models/contentModels/Link';
import { Divider } from './models/contentModels/Divider';
import { Form } from './models/contentModels/Form';

export const signupForm: SignupForm = {
  pages: [
    {
      id: 'page-1',
      type: 'page',
      name: 'Signup Landing Page',
      children: [
        // Hero Section
        {
          id: 'hero-section',
          type: 'section',
          className: 'min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 py-20 px-6',
          columns: [
            [
              {
                id: 'hero-heading',
                type: 'heading',
                level: 1,
                text: 'Welcome to Our Platform',
                className: 'text-5xl md:text-6xl font-bold text-white mb-6 leading-tight',
              } as Heading,
              {
                id: 'hero-subheading',
                type: 'heading',
                level: 2,
                text: 'Transform Your Business Today',
                className: 'text-2xl md:text-3xl font-semibold text-blue-100 mb-4',
              } as Heading,
              {
                id: 'hero-description',
                type: 'paragraph',
                text: 'Join thousands of satisfied customers who have revolutionized their workflow with our cutting-edge platform. Get started in minutes and experience the difference.',
                className: 'text-lg text-white/90 mb-8 leading-relaxed',
              } as Paragraph,
              {
                id: 'hero-cta-primary',
                type: 'button',
                text: 'Get Started Free',
                variant: 'primary',
                className: 'bg-white text-purple-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition-colors mr-4 mb-4',
              } as Button,
              {
                id: 'hero-cta-secondary',
                type: 'button',
                text: 'Learn More',
                variant: 'outline',
                className: 'border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/10 transition-colors',
              } as Button,
            ],
            [
              {
                id: 'hero-image',
                type: 'image',
                src: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop',
                alt: 'Modern workspace with technology',
                className: 'rounded-2xl shadow-2xl w-full h-auto',
                width: 800,
                height: 600,
              } as Image,
            ]]

        } as Section,

        // Features Section
        {
          id: 'features-section',
          type: 'section',
          className: 'py-20 px-6 bg-white',
          columns: [
            [
              {
                id: 'features-heading',
                type: 'heading',
                level: 2,
                text: 'Why Choose Us?',
                className: 'text-4xl font-bold text-gray-900 text-center mb-4',
              } as Heading,
              {
                id: 'features-subheading',
                type: 'paragraph',
                text: 'Discover the features that make us stand out from the crowd',
                className: 'text-xl text-gray-600 text-center mb-16 max-w-2xl mx-auto',
              } as Paragraph,
              {
                id: 'features-divider',
                type: 'divider',
                orientation: 'horizontal',
                className: 'my-8 border-gray-200',
              } as Divider,
              {
                id: 'features-grid',
                type: 'section',
                className: 'gap-8',
                columns: [
                  [
                    {
                      id: 'feature-1-icon',
                      type: 'image',
                      src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&h=200&fit=crop',
                      alt: 'Fast Performance',
                      className: 'w-20 h-20 rounded-full mb-4 mx-auto',
                      width: 200,
                      height: 200,
                    } as Image,
                    {
                      id: 'feature-1-heading',
                      type: 'heading',
                      level: 3,
                      text: 'Lightning Fast',
                      className: 'text-2xl font-bold text-gray-900 mb-3 text-center',
                    } as Heading,
                    {
                      id: 'feature-1-text',
                      type: 'paragraph',
                      text: 'Experience blazing-fast performance with our optimized infrastructure. Load times that will impress your users.',
                      className: 'text-gray-600 text-center',
                    } as Paragraph,
                  ],
                  [
                    {
                      id: 'feature-2-icon',
                      type: 'image',
                      src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=200&h=200&fit=crop',
                      alt: 'Secure Platform',
                      className: 'w-20 h-20 rounded-full mb-4 mx-auto',
                      width: 200,
                      height: 200,
                    } as Image,
                    {
                      id: 'feature-2-heading',
                      type: 'heading',
                      level: 3,
                      text: 'Secure & Reliable',
                      className: 'text-2xl font-bold text-gray-900 mb-3 text-center',
                    } as Heading,
                    {
                      id: 'feature-2-text',
                      type: 'paragraph',
                      text: 'Your data is protected with enterprise-grade security. We take privacy and security seriously.',
                      className: 'text-gray-600 text-center',
                    } as Paragraph,
                  ],
                  [
                    {
                      id: 'feature-3-icon',
                      type: 'image',
                      src: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=200&h=200&fit=crop',
                      alt: 'Easy to Use',
                      className: 'w-20 h-20 rounded-full mb-4 mx-auto',
                      width: 200,
                      height: 200,
                    } as Image,
                    {
                      id: 'feature-3-heading',
                      type: 'heading',
                      level: 3,
                      text: 'Easy to Use',
                      className: 'text-2xl font-bold text-gray-900 mb-3 text-center',
                    } as Heading,
                    {
                      id: 'feature-3-text',
                      type: 'paragraph',
                      text: 'Intuitive interface designed for everyone. No technical skills required to get started.',
                      className: 'text-gray-600 text-center',
                    } as Paragraph,
                  ],
                ],
              } as Section,
            ],
          ],
        } as Section,

        // Signup Form Section
        {
          id: 'signup-section',
          type: 'section',
          className: 'py-20 px-6 bg-gray-50',
          columns: [
            [
              {
                id: 'signup-heading',
                type: 'heading',
                level: 2,
                text: 'Start Your Journey',
                className: 'text-4xl font-bold text-gray-900 mb-4',
              } as Heading,
              {
                id: 'signup-description',
                type: 'paragraph',
                text: 'Create your account today and unlock the full potential of our platform. No credit card required.',
                className: 'text-lg text-gray-600 mb-6',
              } as Paragraph,
              {
                id: 'signup-benefits',
                type: 'paragraph',
                text: '✓ Free 14-day trial\n✓ Cancel anytime\n✓ 24/7 customer support\n✓ Access to all features',
                className: 'text-gray-700 mb-8 whitespace-pre-line',
              } as Paragraph,
              {
                id: 'signup-image',
                type: 'image',
                src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop',
                alt: 'Team collaboration',
                className: 'rounded-lg shadow-lg w-full',
                width: 600,
                height: 400,
              } as Image,
            ],
            [
              {
                id: 'signup-form',
                type: 'form',
                className: 'bg-white p-8 rounded-xl shadow-lg',
              } as Form,
              {
                id: 'form-heading',
                type: 'heading',
                level: 3,
                text: 'Create Your Account',
                className: 'text-2xl font-bold text-gray-900 mb-6',
              } as Heading,
              {
                id: 'form-divider',
                type: 'divider',
                orientation: 'horizontal',
                className: 'my-6 border-gray-200',
              } as Divider,
              {
                id: 'form-submit-button',
                type: 'button',
                text: 'Sign Up Now',
                variant: 'primary',
                className: 'w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-4 rounded-lg font-bold text-lg hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg mb-4',
              } as Button,
              {
                id: 'form-alternative',
                type: 'paragraph',
                text: 'Already have an account?',
                className: 'text-center text-gray-600 mb-2',
              } as Paragraph,
              {
                id: 'form-login-link',
                type: 'link',
                text: 'Sign in here',
                href: '/login',
                className: 'text-center text-blue-600 hover:text-blue-700 font-semibold block',
              } as Link,
            ],
          ],
        } as Section,

        // Testimonials Section
        {
          id: 'testimonials-section',
          type: 'section',
          className: 'py-20 px-6 bg-white',
          columns: [
            [
              {
                id: 'testimonials-heading',
                type: 'heading',
                level: 2,
                text: 'What Our Customers Say',
                className: 'text-4xl font-bold text-gray-900 text-center mb-16',
              } as Heading,
              {
                id: 'testimonials-grid',
                type: 'section',
                className: 'gap-6',
                columns: [
                  [
                    {
                      id: 'testimonial-1',
                      type: 'paragraph',
                      text: '"This platform has completely transformed how we work. Highly recommended!"',
                      className: 'text-gray-700 italic mb-4',
                    } as Paragraph,
                    {
                      id: 'testimonial-1-author',
                      type: 'heading',
                      level: 4,
                      text: '- Sarah Johnson',
                      className: 'text-sm font-semibold text-gray-500',
                    } as Heading,
                  ],
                  [
                    {
                      id: 'testimonial-2',
                      type: 'paragraph',
                      text: '"The best investment we\'ve made this year. ROI was immediate."',
                      className: 'text-gray-700 italic mb-4',
                    } as Paragraph,
                    {
                      id: 'testimonial-2-author',
                      type: 'heading',
                      level: 4,
                      text: '- Michael Chen',
                      className: 'text-sm font-semibold text-gray-500',
                    } as Heading,
                  ],
                  [
                    {
                      id: 'testimonial-3',
                      type: 'paragraph',
                      text: '"Easy to use, powerful features, and excellent support. Five stars!"',
                      className: 'text-gray-700 italic mb-4',
                    } as Paragraph,
                    {
                      id: 'testimonial-3-author',
                      type: 'heading',
                      level: 4,
                      text: '- Emily Rodriguez',
                      className: 'text-sm font-semibold text-gray-500',
                    } as Heading,
                  ],
                  [
                    {
                      id: 'testimonial-4',
                      type: 'paragraph',
                      text: '"Switching to this platform was the best decision we could have made."',
                      className: 'text-gray-700 italic mb-4',
                    } as Paragraph,
                    {
                      id: 'testimonial-4-author',
                      type: 'heading',
                      level: 4,
                      text: '- David Kim',
                      className: 'text-sm font-semibold text-gray-500',
                    } as Heading,
                  ],
                ],
              } as Section,
            ],
          ],
        } as Section,

        // Footer Section
        {
          id: 'footer-section',
          type: 'section',
          className: 'py-12 px-6 bg-gray-900 text-white',
          columns: [
            [
              {
                id: 'footer-divider',
                type: 'divider',
                orientation: 'horizontal',
                className: 'my-8 border-gray-700',
              } as Divider,
              {
                id: 'footer-content',
                type: 'section',
                className: 'gap-8',
                columns: [
                  [
                    {
                      id: 'footer-company-heading',
                      type: 'heading',
                      level: 4,
                      text: 'Company',
                      className: 'text-lg font-bold mb-4',
                    } as Heading,
                    {
                      id: 'footer-about-link',
                      type: 'link',
                      text: 'About Us',
                      href: '/about',
                      className: 'text-gray-400 hover:text-white block mb-2',
                    } as Link,
                    {
                      id: 'footer-careers-link',
                      type: 'link',
                      text: 'Careers',
                      href: '/careers',
                      className: 'text-gray-400 hover:text-white block mb-2',
                    } as Link,
                    {
                      id: 'footer-contact-link',
                      type: 'link',
                      text: 'Contact',
                      href: '/contact',
                      className: 'text-gray-400 hover:text-white block',
                    } as Link,
                  ],
                  [
                    {
                      id: 'footer-product-heading',
                      type: 'heading',
                      level: 4,
                      text: 'Product',
                      className: 'text-lg font-bold mb-4',
                    } as Heading,
                    {
                      id: 'footer-features-link',
                      type: 'link',
                      text: 'Features',
                      href: '/features',
                      className: 'text-gray-400 hover:text-white block mb-2',
                    } as Link,
                    {
                      id: 'footer-pricing-link',
                      type: 'link',
                      text: 'Pricing',
                      href: '/pricing',
                      className: 'text-gray-400 hover:text-white block mb-2',
                    } as Link,
                    {
                      id: 'footer-docs-link',
                      type: 'link',
                      text: 'Documentation',
                      href: '/docs',
                      className: 'text-gray-400 hover:text-white block',
                    } as Link,
                  ],
                  [
                    {
                      id: 'footer-support-heading',
                      type: 'heading',
                      level: 4,
                      text: 'Support',
                      className: 'text-lg font-bold mb-4',
                    } as Heading,
                    {
                      id: 'footer-help-link',
                      type: 'link',
                      text: 'Help Center',
                      href: '/help',
                      className: 'text-gray-400 hover:text-white block mb-2',
                    } as Link,
                    {
                      id: 'footer-community-link',
                      type: 'link',
                      text: 'Community',
                      href: '/community',
                      className: 'text-gray-400 hover:text-white block mb-2',
                    } as Link,
                    {
                      id: 'footer-status-link',
                      type: 'link',
                      text: 'Status',
                      href: '/status',
                      className: 'text-gray-400 hover:text-white block',
                    } as Link,
                  ],
                  [
                    {
                      id: 'footer-legal-heading',
                      type: 'heading',
                      level: 4,
                      text: 'Legal',
                      className: 'text-lg font-bold mb-4',
                    } as Heading,
                    {
                      id: 'footer-privacy-link',
                      type: 'link',
                      text: 'Privacy Policy',
                      href: '/privacy',
                      className: 'text-gray-400 hover:text-white block mb-2',
                    } as Link,
                    {
                      id: 'footer-terms-link',
                      type: 'link',
                      text: 'Terms of Service',
                      href: '/terms',
                      className: 'text-gray-400 hover:text-white block mb-2',
                    } as Link,
                    {
                      id: 'footer-cookie-link',
                      type: 'link',
                      text: 'Cookie Policy',
                      href: '/cookies',
                      className: 'text-gray-400 hover:text-white block',
                    } as Link,
                  ],
                ],
              } as Section,
              {
                id: 'footer-copyright',
                type: 'paragraph',
                text: '© 2024 Our Platform. All rights reserved.',
                className: 'text-center text-gray-500 mt-8',
              } as Paragraph,
            ],
          ],
        } as Section,
      ],
    },
  ],
};
