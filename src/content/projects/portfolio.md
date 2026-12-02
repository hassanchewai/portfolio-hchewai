---
featuredImage: "/images/research-paper.png"
---

# Project Overview

As part of my TAFE studies, I was required to investigate a research topic, produce a research paper and presentation, and develop a practical proof of concept demonstrating my findings.

I chose to explore Island Architecture and selective hydration, investigating how far these architectural concepts could be applied while maintaining scalability in modern web development.

To put the research into practice, I developed this portfolio website using Astro, implementing Island Architecture to explore how independently loaded and hydrated interactive components could contribute to a more lightweight and maintainable web experience.

The website serves as both my personal development portfolio and a practical demonstration of the concepts investigated throughout the research.

## The Problem

The first challenge I faced was that I hadn't used Astro before but thankfully this was mostly mitigated by Astro's easier learning curve given it was a HTML-first framework and used familiar syntax. I also hadn't needed to manage much complex state in my portfolio.

Another challenge was transitioning from React to vanilla JavaScript. Having spent several months working with React, I had beomce accustomed to its abstractions and component-driven approach. Implementing interactive functionality without those abstractions required a better understanding of JavaScript fundamentals and DOM manipulation. I addressed this by revisiting core JavaScript concepts and using AI-assisted learning to help understand unfamiliar implementations and work through problems.

The final problem I faced was scalability when it came to the styling. I initially chose to use vanilla CSS to maintain control over the design and avoid introducing unnecessary dependencies. However, this also meant managing the entire styling system myself, including responsive layouts, reusable patterns and design consistency. As the portfolio grows alongside my future studies and projects, I anticipate that maintaining this approach may become increasingly difficult. Future versions of the portfolio will use a CSS framework.

## Technologies Used.

- Astro — Used as the primary framework, providing component reusability, file-based routing, frontmatter and an HTML-first approach. Astro also ships zero JavaScript by default.
- CSS — Used to create a fully customised design system, including responsive layouts, reusable styling patterns and visual components.
- JavaScript — Used to implement interactive functionality without relying on a client-side framework, keeping the implementation lightweight while providing greater exposure to JavaScript fundamentals.

## Development Approach

The development process began with identifying the features and interactive components that would be implemented throughout the portfolio. I established three primary features: a category filter for the projects page, a copy-to-clipboard button for the contact page and a contact form for handling enquiries.

An important part of this planning stage was determining how each feature would be loaded and hydrated. Rather than treating the entire website as an interactive application, I considered the individual requirements of each component and how JavaScript could be introduced only where necessary.

### Interface Design

Once the features had been established, I created visual mockups to translate the planned functionality into a consistent interface. This involved designing the page layouts, determining how interactive components would appear and considering how visitors would navigate between different sections of the portfolio.

The mockups provided a visual reference for implementation and helped establish the overall design direction before development began.

### Implementation

With the planning and design stages completed, I began developing the portfolio using Astro, vanilla CSS and JavaScript. I translated the mockups into reusable Astro components and progressively implemented the planned functionality.

During implementation, I focused on keeping the majority of the website static while introducing JavaScript selectively for interactive features. This allowed the portfolio to demonstrate the principles of Island Architecture while maintaining a straightforward and lightweight implementation.

### Technical Decisions

**Framework Selection**

Astro was selected over alternative Island Architecture implementations for three primary reasons.

Firstly, Astro ships zero client-side JavaScript by default, aligning with the research objective of minimising unnecessary JavaScript and framework reliance. Secondly, its client directives provide explicit control over when and how individual components are hydrated. Finally, its file-based routing and component system provide a structured foundation that can accommodate the portfolio as it grows.

I also considered Fresh as an alternative. However, its Preact-based approach introduced additional framework dependencies and less flexibility for the implementation I had envisioned. Vanilla JavaScript was also considered, but building and maintaining a manual component and routing system would introduce additional complexity as the portfolio expanded.

**Styling Approach**

I chose vanilla CSS over a styling framework to maintain complete control over the visual design while avoiding additional dependencies. This allowed me to develop a custom styling system using CSS variables, reusable patterns and responsive layouts.

However, this decision introduced additional responsibility for maintaining consistency and scalability across the website. As the portfolio grows, adopting a CSS framework or more structured design system may become beneficial.

**Interactive Functionality**

For interactive components, I chose vanilla JavaScript rather than introducing a client-side framework such as React. Since the portfolio only required relatively small interactive features, using a separate framework would have introduced additional overhead.

Instead, JavaScript was implemented selectively for individual features, including the project category filter, copy-to-clipboard functionality and contact form. This allowed the majority of the website to remain static while introducing client-side functionality only where required.

### Challenges

The challenges I faced was mainly time management related. I had unfortunately compressed my timeline for this portfolio as I had attention on other assessments which left this website quite late and still needing revisions.

Technical challenges I faced were mainly related to styling and implementing the category filter. For styling, I mitigated this by creating global variables to create reusability and using AI to assist me in speeding up development of the layout.

The category filter was the component that took the longest to create as I wanted to understand what was happening. I managed to finish it off with research on other category filters for inspiration and using AI to optimise what I had done.

## Results and Reflection

The portfolio has been successfully deployed to Vercel and serves as a practical demonstration of the research conducted throughout this project. Although the website is still a work in progress, with the homepage and further styling refinements yet to be completed, the current implementation demonstrates the core principles of Island Architecture and selective hydration.

One of the most successful aspects of the implementation is its ability to accommodate additional content without requiring significant changes to the underlying structure. Project information is separated into JSON data files, allowing new projects and categories to be introduced with minimal changes to the existing code. This provides a straightforward way to expand the portfolio as I progress through my future studies and development projects.

The implementation also demonstrated that a reusable component-based architecture can be maintained without relying on a client-side framework for rendering. By using Astro for the overall architecture and vanilla JavaScript for individual interactive components, I was able to keep the majority of the website static while introducing client-side functionality only where necessary.

However, the project also highlighted some of the trade-offs associated with this approach. Although vanilla JavaScript reduced reliance on additional frameworks, it required more manual implementation and offered fewer abstractions than React. This made certain interactive features more challenging to develop. The use of vanilla CSS also provided complete design control but introduced additional considerations around maintaining consistency and scalability as the website grows.

Overall, I found Astro to be a suitable choice for content-focused websites where interactivity is limited to isolated components. The project reinforced the findings of my research, demonstrating that Island Architecture can provide a balance between developer convenience, maintainability and control over client-side JavaScript.

## Project Links

[View Research Paper](https://github.com/example)
