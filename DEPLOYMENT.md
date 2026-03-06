# Deployment Guide

Complete instructions for deploying your author book website to production.

## Pre-Deployment Checklist

- [ ] All pages tested locally
- [ ] Admin dashboard working
- [ ] Payment system configured
- [ ] Database migrations tested
- [ ] Environment variables documented
- [ ] SSL certificate ready (for HTTPS)
- [ ] Domain configured
- [ ] Email service set up (optional)
- [ ] Backups planned
- [ ] Analytics configured (optional)

## Deployment Options

### Option 1: Vercel (Easiest - Recommended for Next.js)

Vercel is optimized for Next.js and offers the easiest deployment experience.

#### Steps

1. **Create GitHub Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/author-book-website.git
   git branch -M main
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to https://vercel.com/import
   - Connect your GitHub account
   - Select your repository
   - Click Import

3. **Configure Environment Variables**
   - In Vercel dashboard, go to Settings → Environment Variables
   - Add all from `.env.local` (but not committing `.env.local`):
     ```
     DATABASE_URL=postgresql://...
     STRIPE_SECRET_KEY=sk_live_...
     ADMIN_SESSION_SECRET=your-secret
     NEXTAUTH_SECRET=your-secret
     NEXTAUTH_URL=https://yourdomain.com
     ```
   - Click Save

4. **Set Database**
   - If using PostgreSQL, create a managed database:
     - Use AWS RDS, Heroku Postgres, or Supabase
     - Copy connection string to Vercel `DATABASE_URL`
   - Or use Vercel's Postgres (coming soon)

5. **Deploy**
   - Click "Deploy" - Vercel will automatically:
     - Install dependencies
     - Build the project
     - Run migrations
     - Deploy to production

6. **Configure Domain**
   - Settings → Domains
   - Add your custom domain
   - Update DNS records (CNAME/A records)
   - Wait for DNS propagation (5-48 hours)

#### Post-Deployment

```bash
# Run migrations on production
vercel env pull .env.production.local
npm run prisma:migrate -- --skip-generate
```

**Cost**: Free tier covers most projects; $20/month for more resources

---

### Option 2: Digital Ocean (App Platform)

Good balance of ease and control.

#### Steps

1. **Create Digital Ocean Account**
   - https://www.digitalocean.com

2. **Set Up PostgreSQL Database**
   - Create a Managed Database cluster
   - Note the connection string
   - Allow GitHub IPs in firewall

3. **Push to GitHub**
   - Same as Vercel option above

4. **Create App on App Platform**
   - Click "Create" → "App"
   - Connect GitHub
   - Select your repository
   - Confirm build settings

5. **Configure Environment**
   - Add environment variables from `.env.local`
   - Set `DATABASE_URL` to your managed database

6. **Deploy**
   - Click "Deploy App"
   - Wait for build and deployment

**Cost**: $5-12/month for app + database

---

### Option 3: AWS (EC2 + RDS)

More control, steeper learning curve.

#### Steps

1. **Create EC2 Instance**
   - Ubuntu 22.04 LTS
   - t3.micro (free tier eligible)
   - Allow inbound: 80 (HTTP), 443 (HTTPS), 22 (SSH)

2. **SSH into Instance**
   ```bash
   ssh -i your-key.pem ubuntu@your-instance-ip
   ```

3. **Install Dependencies**
   ```bash
   sudo apt update
   sudo apt install -y nodejs npm postgresql-client

   # Install Node.js (latest LTS)
   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
   sudo apt install -y nodejs
   ```

4. **Set Up RDS PostgreSQL**
   - Create RDS instance
   - Copy endpoint and credentials
   - Allow EC2 security group in RDS firewall

5. **Clone Repository**
   ```bash
   git clone https://github.com/yourusername/author-book-website.git
   cd author-book-website
   ```

6. **Install App**
   ```bash
   npm install
   npm run build
   npm run prisma:migrate -- --skip-generate
   npm run seed
   ```

7. **Set Environment Variables**
   ```bash
   nano .env.production
   # Add all variables from .env.example
   ```

8. **Use PM2 for Process Management**
   ```bash
   sudo npm install -g pm2

   # Start app
   pm2 start "npm start" --name "author-book"

   # Auto-restart on reboot
   pm2 startup
   pm2 save
   ```

9. **Set Up Nginx Reverse Proxy**
   ```bash
   sudo apt install nginx

   sudo nano /etc/nginx/sites-available/default
   ```

   Add:
   ```nginx
   server {
     listen 80;
     server_name yourdomain.com;

     location / {
       proxy_pass http://localhost:3000;
       proxy_http_version 1.1;
       proxy_set_header Upgrade $http_upgrade;
       proxy_set_header Connection 'upgrade';
       proxy_set_header Host $host;
       proxy_cache_bypass $http_upgrade;
     }
   }
   ```

   Then:
   ```bash
   sudo systemctl restart nginx
   ```

10. **Enable HTTPS with Let's Encrypt**
    ```bash
    sudo apt install certbot python3-certbot-nginx
    sudo certbot --nginx -d yourdomain.com
    ```

**Cost**: ~$5-10/month for EC2 + RDS database

---

### Option 4: Heroku (Legacy - Not Recommended Anymore)

Heroku shut down free tier in November 2022. Only use if you have existing credits.

---

## Database Migration Guide

### For Vercel with Supabase (PostgreSQL)

1. **Create Supabase Project**
   - https://app.supabase.com
   - Copy connection string

2. **Set DATABASE_URL in Vercel**
   - `postgresql://user:password@host:5432/dbname`

3. **Run Migrations**
   ```bash
   prisma migrate deploy
   ```

---

### For Digital Ocean Managed Database

```bash
# Get connection string from DO dashboard
export DATABASE_URL="postgresql://user:pass@host:5432/dbname"

# Run migrations
prisma migrate deploy

# Run seed if first time
npx prisma db seed
```

---

### For AWS RDS

Same as Digital Ocean - use standard PostgreSQL connection string.

---

## Domain Setup

### For Vercel
1. Dashboard → Settings → Domains
2. Add domain
3. Add DNS records (CNAME or A record)
4. Done - auto SSL

### For Other Hosts
1. Point domain to host IP via DNS
2. Install SSL certificate (Let's Encrypt free)
3. Configure in reverse proxy/load balancer
4. Test with: https://www.sslshopper.com/ssl-checker.html

## Environment Variables for Production

Create `.env.production` - never commit this:

```env
# Database (Production PostgreSQL)
DATABASE_URL="postgresql://prod_user:prod_pass@prod-host:5432/author_book_prod"

# Next.js
NEXTAUTH_URL="https://yourdomain.com"
NEXTAUTH_SECRET="your-production-secret-min-32-chars-long-change-me"
ADMIN_SESSION_SECRET="another-production-secret"

# Payment (LIVE KEYS)
STRIPE_SECRET_KEY="sk_live_your_actual_live_key"
STRIPE_PUBLISHABLE_KEY="pk_live_your_actual_live_key"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_live_your_actual_live_key"

# Email (if using)
SMTP_HOST="smtp.sendgrid.net"
SMTP_USER="apikey"
SMTP_PASSWORD="your-sendgrid-api-key"

# Feature Flags
ENABLE_PAYMENT_PROCESSING="true"
ENABLE_CRM_EXPORT="true"
```

## Backup Strategy

### Database Backups

**Vercel/Supabase**: Automatic daily backups

**Digital Ocean**: 
```bash
# Enable automated backups in dashboard
# Or manual backup:
pg_dump $DATABASE_URL > backup-$(date +%Y%m%d).sql

# Restore:
psql $DATABASE_URL < backup-20240210.sql
```

**AWS RDS**: Enable automated backups in console

### File/Image Backups

Store in:
- **AWS S3** or **CloudFlare R2** or **Digital Ocean Spaces**
- Cloud storage provides geo-redundancy

---

## Monitoring & Logging

### Vercel
- Built-in: Dashboard shows errors, logs, deployment history

### Digital Ocean / AWS
Install monitoring:
```bash
# Option 1: PM2 Plus (Paid)
pm2 plus

# Option 2: Free alternatives
npm install -g strong-pm

# View logs
pm2 logs
```

### Access Application Logs
```bash
# SSH into server
pm2 logs author-book

# Or view nginx logs
tail -f /var/log/nginx/access.log
```

---

## Performance Optimization

### Caching

1. **Static Assets** (CSS, JS, images)
   - Cloudflare free tier
   - Configure cache rules in settings

2. **Database Query Caching**
   ```typescript
   // Implement Redis cache layer (optional)
   import Redis from 'ioredis'
   const redis = new Redis()
   
   const books = await redis.get('books')
     || fetch all from db and cache
   ```

### Image Optimization

1. Use Next.js `<Image>` component (already set up)
2. Enable image optimization in `next.config.js`:
   ```javascript
   images: {
     domains: ['example.com'],
     sizes: [640, 750, 828, 1080, 1200, 1920],
   }
   ```

### Database Optimization

```sql
-- Add indexes for frequently queried fields
CREATE INDEX idx_book_slug ON books(slug);
CREATE INDEX idx_order_email ON orders(email);
CREATE INDEX idx_lead_stage ON leads(stage);
```

---

## Troubleshooting Deployment

| Error | Solution |
|-------|----------|
| "Cannot find module" | Run `npm install` before build |
| "Database connection failed" | Check DATABASE_URL, firewall rules, IP whitelisting |
| "Prisma Client not generated" | Run `prisma generate` in build script |
| "Permission denied" | Check file permissions, run as correct user |
| "Port already in use" | Change port or kill existing process: `lsof -ti:3000 \| xargs kill` |
| "SSL certificate expired" | Certbot auto-renewal should handle; or manually: `certbot renew` |

---

## Rollback Procedure

### Vercel
- Go to Deployments
- Click previous deployment
- Click "Redeploy"

### Other Hosts
```bash
# Revert code
git reset --hard HEAD~1
git push --force origin main

# Or use PM2
pm2 restart author-book
```

---

## Monitoring Checklist

- [ ] Check application logs daily
- [ ] Monitor database performance
- [ ] Track error rates
- [ ] Monitor uptime (uptimerobot.com)
- [ ] Check SSL certificate expiration
- [ ] Review server resources (CPU, memory, disk)

---

## Security Checklist

- [ ] Use HTTPS everywhere
- [ ] All secrets in environment variables
- [ ] Database accessible only from app
- [ ] Backups encrypted and stored separately
- [ ] Admin password strong (min 16 chars, special chars)
- [ ] Rate limiting on public API endpoints
- [ ] CORS configured properly
- [ ] SQL injection prevention (Prisma does this)
- [ ] CSRF protection enabled
- [ ] Regular security updates to dependencies

```bash
# Check for vulnerabilities
npm audit

# Update packages
npm update
npm audit fix
```

---

## Support

- **Vercel**: https://vercel.com/support
- **Digital Ocean**: https://www.digitalocean.com/support
- **AWS**: https://aws.amazon.com/support
- **Next.js**: https://nextjs.org/docs
- **Prisma**: https://prisma.io/docs

---

**You're ready to go live!** Start with Vercel for simplicity, scale to AWS/Digital Ocean as you grow.
