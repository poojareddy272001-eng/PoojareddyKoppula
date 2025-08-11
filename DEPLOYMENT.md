# Deployment Instructions for Vercel

Your portfolio website is now ready for deployment to Vercel! Follow these simple steps:

## 🚀 Quick Deploy to Vercel

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Visit Vercel**: Go to [https://vercel.com](https://vercel.com) and sign up/login with your GitHub account

2. **Import Project**: 
   - Click "Add New..." → "Project"
   - Import your GitHub repository `poojareddykoppula.com`
   - The app is already in the root directory (no need to select a folder)

3. **Configure Project**:
   - Framework Preset: Next.js (should be auto-detected)
   - Root Directory: `.` (root - leave blank or use .)
   - Build Command: `npm run build` (default)
   - Output Directory: `.next` (default)
   - Install Command: `npm install` (default)

4. **Deploy**: Click "Deploy" and wait for the build to complete

5. **Custom Domain** (Optional):
   - Go to your project settings → Domains
   - Add your custom domain (e.g., poojareddy.dev)
   - Follow Vercel's DNS configuration instructions

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Navigate to project folder**:
   ```bash
   cd poojareddykoppula.com
   ```

3. **Deploy**:
   ```bash
   vercel
   ```
   - Follow the prompts
   - Select your account
   - Link to existing project or create new
   - Confirm settings

### Option 3: Deploy via Git Push

1. **Connect GitHub to Vercel**:
   - Push your code to GitHub
   - Connect repository in Vercel Dashboard
   - Enable automatic deployments

2. **Push to Deploy**:
   ```bash
   git add .
   git commit -m "Deploy portfolio website"
   git push origin main
   ```
   - Vercel will automatically deploy on push

## 🔧 Environment Variables (if needed)

Currently, no environment variables are required. If you add any in the future:

1. Go to Project Settings → Environment Variables
2. Add your variables
3. Redeploy

## 🌐 After Deployment

1. **Verify Deployment**: 
   - Visit your Vercel URL (e.g., `poojareddykoppula-com.vercel.app`)
   - Test all sections and navigation
   - Check mobile responsiveness

2. **Monitor Performance**:
   - Check Vercel Analytics
   - Monitor Web Vitals
   - Review build logs

3. **Custom Domain Setup**:
   - Add domain in Vercel Dashboard
   - Update DNS records:
     - A Record: 76.76.21.21
     - CNAME: cname.vercel-dns.com

## 📊 Performance Optimization

Your site is already optimized, but you can:
- Enable Vercel Analytics (free tier available)
- Set up Speed Insights
- Configure Edge Functions if needed

## 🛠️ Troubleshooting

If deployment fails:
1. Check build logs in Vercel Dashboard
2. Ensure all dependencies are in package.json
3. Verify Node.js version compatibility
4. Check for TypeScript errors: `npm run build` locally

## 📧 Support

- Vercel Docs: [https://vercel.com/docs](https://vercel.com/docs)
- Next.js Deployment: [https://nextjs.org/docs/deployment](https://nextjs.org/docs/deployment)

---

Your portfolio is production-ready! 🎉