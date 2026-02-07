export async function GET() {
    const robotsTxt = `# https://www.robotstxt.org/robotstxt.html
User-agent: *
Allow: /

# Sitemaps
Sitemap: https://shlok-mehndiratta.com/sitemap.xml

# Crawl delay
Crawl-delay: 10
`

    return new Response(robotsTxt, {
        headers: {
            'Content-Type': 'text/plain',
        },
    })
}
