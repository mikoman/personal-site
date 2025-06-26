# mikomanko.io - Personal Developer Website

A clean, modern, dark-mode-enabled personal website built with Hugo. This site showcases professional experience, skills, and provides a platform for publishing technical and philosophical blog content.

## Features

- **Dark Mode Design**: Sleek, minimalist dark theme with excellent readability
- **Responsive Layout**: Optimized for desktop and mobile devices
- **Blog System**: Markdown-based blog posts with tagging support
- **RSS Feed**: Automatic RSS feed generation for blog content
- **Fast Performance**: Static site generation with Hugo for optimal speed
- **SEO Optimized**: Built-in sitemap and meta tags

## Technology Stack

- **Static Site Generator**: Hugo (Go-based)
- **Styling**: Custom CSS with Inter font
- **Content**: Markdown with front matter
- **Deployment**: Ready for Hostinger hosting

## Project Structure

```
mikomanko_site/
├── content/           # Site content in Markdown
│   ├── _index.md     # Homepage content
│   ├── about/        # About page
│   ├── blog/         # Blog posts
│   ├── contact/      # Contact page
│   ├── projects/     # Projects showcase
│   └── skills/       # Skills and expertise
├── layouts/          # Hugo templates
│   ├── _default/     # Default templates
│   └── index.html    # Homepage template
├── static/           # Static assets
│   ├── css/          # Stylesheets
│   └── favicon.ico   # Site favicon
├── config.toml       # Hugo configuration
└── public/           # Generated site (after build)
```

## Getting Started

### Prerequisites

- [Hugo Extended](https://gohugo.io/installation/) (version 0.80.0 or later)

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mikomanko_site
   ```

2. **Start the development server**
   ```bash
   hugo server
   ```
   The site will be available at `http://localhost:1313`

3. **Build for production**
   ```bash
   hugo --minify
   ```
   The generated site will be in the `public/` directory

## Content Management

### Adding Blog Posts

1. Create a new Markdown file in `content/blog/`
2. Use the following front matter structure:
   ```yaml
   ---
   title: "Your Post Title"
   date: 2025-01-15
   description: "Brief description of the post"
   tags: ["tag1", "tag2"]
   ---
   ```
3. Write your content in Markdown below the front matter

### Updating Site Information

- **Contact Information**: Edit `content/contact/_index.md` and `config.toml`
- **Projects**: Update `content/projects/_index.md`
- **Skills**: Modify `content/skills/_index.md`
- **About**: Edit `content/about/_index.md`

## Customization

### Styling

The site uses custom CSS located in `static/css/style.css`. Key design elements:

- **Color Scheme**: Dark theme with `#121212` background and `#80cbc4` accents
- **Typography**: Inter font family for modern, clean appearance
- **Layout**: Responsive grid system with max-width container

### Configuration

Edit `config.toml` to modify:
- Site title and description
- Base URL for deployment
- RSS feed settings
- Menu structure

## Deployment

### Hostinger Deployment

1. **Build the site**
   ```bash
   hugo --minify
   ```

2. **Upload to Hostinger**
   - Use Hostinger's File Manager or FTP
   - Upload contents of the `public/` directory to your domain's root
   - Ensure `index.html` is in the root directory

3. **Domain Configuration**
   - Point your domain (mikomanko.io) to the uploaded files
   - Configure any necessary redirects

### Alternative Deployment Options

- **Netlify**: Connect your repository for automatic deployments
- **Vercel**: Deploy with Git integration
- **GitHub Pages**: Use GitHub Actions for automated builds

## Content Guidelines

### Blog Posts

- Write in clear, accessible language
- Include code examples where relevant
- Use proper Markdown formatting
- Tag posts appropriately for categorization

### Projects

- Focus on technical achievements and impact
- Include relevant technologies and frameworks
- Highlight problem-solving approaches

## Maintenance

### Regular Tasks

- Update contact information as needed
- Add new blog posts regularly
- Review and update project descriptions
- Monitor site performance and analytics

### Security

- Keep Hugo updated to the latest version
- Regularly review and update dependencies
- Monitor for any security advisories

## License

This project is for personal use. Feel free to use the structure and styling as inspiration for your own site.

## Contact

For questions about this site or collaboration opportunities, see the [Contact](/contact/) page.

---

*Built with Hugo • Styled with custom CSS • Deployed on Hostinger* 