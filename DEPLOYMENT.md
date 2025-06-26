# Deployment Checklist

## Pre-Deployment Tasks

### 1. Update Contact Information
- [ ] Replace `you@example.com` with actual email in `content/contact/_index.md`
- [ ] Replace `https://github.com/your-username` with actual GitHub profile
- [ ] Replace `https://linkedin.com/in/your-profile` with actual LinkedIn profile
- [ ] Update contact information in `config.toml` params section

### 2. Content Review
- [ ] Review and update About page content
- [ ] Verify all project descriptions are accurate and current
- [ ] Check skills list is up-to-date
- [ ] Review blog posts for accuracy and completeness
- [ ] Remove placeholder note from contact page

### 3. Assets
- [ ] Replace placeholder favicon.ico with actual favicon
- [ ] Add any additional images or assets needed
- [ ] Optimize any images for web use

### 4. Configuration
- [ ] Verify `baseURL` in `config.toml` matches your domain
- [ ] Update site description if needed
- [ ] Check all menu links work correctly

## Build and Test

### 5. Local Testing
- [ ] Run `hugo server` and test all pages locally
- [ ] Verify responsive design on mobile devices
- [ ] Check all links work correctly
- [ ] Test RSS feed functionality
- [ ] Verify blog posts display correctly

### 6. Build for Production
- [ ] Run `hugo --minify` to generate optimized site
- [ ] Check `public/` directory contains all necessary files
- [ ] Verify `index.html` is in the root of `public/`

## Hostinger Deployment

### 7. File Upload
- [ ] Access Hostinger File Manager or use FTP
- [ ] Navigate to your domain's root directory
- [ ] Upload all contents of the `public/` directory
- [ ] Ensure `index.html` is in the root directory

### 8. Domain Configuration
- [ ] Verify domain points to correct directory
- [ ] Test site accessibility via domain name
- [ ] Check all pages load correctly
- [ ] Verify HTTPS is working (if applicable)

## Post-Deployment

### 9. Final Testing
- [ ] Test site on different browsers
- [ ] Verify mobile responsiveness
- [ ] Check all forms and links work
- [ ] Test RSS feed at `yourdomain.com/blog/index.xml`
- [ ] Verify sitemap at `yourdomain.com/sitemap.xml`

### 10. SEO and Analytics
- [ ] Submit sitemap to search engines
- [ ] Set up Google Analytics (if desired)
- [ ] Test meta tags and descriptions
- [ ] Verify robots.txt is accessible

### 11. Monitoring
- [ ] Set up uptime monitoring
- [ ] Configure error logging
- [ ] Set up backup strategy for content

## Maintenance Schedule

### Weekly
- [ ] Check site performance
- [ ] Review analytics (if applicable)
- [ ] Monitor for any issues

### Monthly
- [ ] Update blog content
- [ ] Review and update project information
- [ ] Check for Hugo updates

### Quarterly
- [ ] Review and update skills
- [ ] Update contact information if needed
- [ ] Review site analytics and performance

## Troubleshooting

### Common Issues
- **Site not loading**: Check file permissions and directory structure
- **CSS not loading**: Verify CSS file path and permissions
- **Links broken**: Check internal link structure and external URLs
- **RSS not working**: Verify RSS template and configuration

### Support Resources
- [Hugo Documentation](https://gohugo.io/documentation/)
- [Hostinger Support](https://www.hostinger.com/help)
- [MDN Web Docs](https://developer.mozilla.org/) for HTML/CSS issues

---

**Remember**: Always keep a backup of your content and configuration files before making changes! 