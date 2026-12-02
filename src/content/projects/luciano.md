---
featuredImage: "/images/luciano-wordpress.png"
---

Built with [Tristan Hogan](https://web-development-front-end-foundatio.vercel.app/) and [Pearl yang](https://bihanny.com/)

# Project Overview

<!-- Introduce the project, its purpose and what you set out to achieve. -->

The Luciano Mesiti website is a custom WordPress website developed for a professional musician to establish and showcase his online presence. The website brings together his musical releases, professional services, news and portfolio in one central location, providing visitors with an accessible way to explore his work and connect with him.

The project involved translating the client requirements into a cohesive digital experience, with an emphasis on clear navigation, content organisation and a visual identity that complements his professional music career.

## The Problem

The problem we were trying to solve was centralising Luciano Mesiti's brand into one place. At the time, Luciano's brand was scattered between different social media platforms, his previous domain had expired and his existing hosting was managed between multiple providers. What we aimed to do was to integrate his social media platforms into a new domain hosted on one sole platform for simplicity.

## Technologies Used

- WordPress — This was used because our client was familiar with WordPress and it suited his use case of being able to post new content for his users
- Bootstrap — This was used as it was familiar to our team and was convenient for the layout we had envisioned in our mockup.
- JavaScript — We used JavaScript for some custom functionality we couldn't get from plugins such as the toggleable mini player and our modals for videos.

## Development Approach

We approached this project with an agile methodology. We built the website progressively through multiple stages of implementation, review and refinement, allowing earlier components and design decisions to be revisited as the website evolved.

This approach provided flexibility throughout development, making it easier to address issues, incorporate feedback and refine the website to better meet the client's requirements.

### Technical Decisions

We addressed two major technical decisions early on in our project; the web technology and the hosting.

WordPress was our choice of technology as our client Luciano had prior experience with WordPress and a CMS would suit the website requirements. We created a parent theme with Bootstrap and our own custom CSS. We used plugins such as Smart Slider, Advanced Custom Fields, Forminator, Portfolio Filter Gallery and a few others but for majority of pages we tried to limit content creation to only 1-2 dashboards for ease of use.

Hostinger was our choice of hosting after doing research and comparison with alternatives such as GoDaddy, Crazy Domains and VentralIP. Hostinger provided Luciano with multiple aliases under a single emali which Luciano found significantly helpful and straight forward to set up given he uses multiple emails. The hosting plan also provided a free domain, email and a substantial amount of storage for Luciano to use on any future projects.

### Challenges

We faced many challenges throughout the development of Luciano's website. Mainly when it came to WordPress' way of adding in content while also adhering with the layouts we made in the HTML & CSS.

The main area where we encountered this problem was the home page early on in deveopment when we were deciding on how best to organise information and data. The home page had multiple different areas unlike pages such as the about page where we simply translated our original Bootstrap layout into the block editor.

How we solved this problem was by using ACF and Smart Slider with our layout to make all the content dynamic and changeable while also following the layout we had set up. The only other page with a similar issue was the media page which we also solved by using ACF and the Portfolio Filter Gallery for the images.

Every other page used the block editor which we didn't need to worry about conflicting with our layout.

The final biggest challenge we faced was transferring Luciano's old domain and email over to Hostinger. We were cautious about doing trying this at first given the old hosting was managed through multiple providers, but eventually we managed to get the EPP auth code and begin the transfer to Hostinger.

The problem came when the transfer was finished and Luciano's email began to not work consistently which was brought up with us. We investigated Hostinger and found that the issue was simply time. The transfer and email had only finished being set up that day. We informed our client in our online meeting that his MX records and DNS were configured correctly, and that other providers may still be using his old email and it needed time to update to work consistently. After 24 hours, Luciano's email was working fine again.

## Results and Reflection

The website was successfully deployed to Hostinger and is currently undergoing final testing and refinement ahead of completion. We delivered a custom WordPress website tailored to the client's requirements, providing a centralised platform to showcase his music, services and professional work.

Throughout the project, I gained more than just technical skills. I gained teamwork skills, practical experience working with a client, domain management and DNS configuration. Working through issues with the domain transfer and email migration also provided valuable insight into the infrastructure supporting a live website.

The experience reinforced the importance of iterative development, ongoing testing and adapting to changing requirements when delivering a project for a real client

## Project Links

[View Live Project](https://lucianomesiti.com.au)
