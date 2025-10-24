# CI/CD Deployment Test Project

This project demonstrates conditional CI/CD deployment patterns using React and Netlify, simulating the same concepts you would use with Fargate services and ECR.

## Project Structure

```
src/
├── components/
│   ├── admin/           # Admin-specific components (triggers admin deployment only)
│   ├── user/            # User-specific components (triggers user deployment only)  
│   └── shared/          # Shared components (triggers both deployments)
├── utils/               # Shared utilities (triggers both deployments)
├── App.tsx              # Main app (triggers both deployments)
└── index.tsx            # Entry point (triggers both deployments)
```

## How It Relates to Your Fargate/ECR Scenario

| React/Netlify Setup | Fargate/ECR Equivalent |
|---------------------|------------------------|
| Admin Netlify Site | Server-side Fargate service |
| User Netlify Site | Client-side Fargate service |
| `npm run build:admin` | Docker build with admin config |
| `npm run build:user` | Docker build with user config |
| Netlify deployment | ECR push + Fargate update |
| Path-based file detection | Same concept for triggering builds |

## Deployment Logic

### File Change Detection

- **Admin-only changes:** `src/components/admin/` → Deploy admin only
- **User-only changes:** `src/components/user/` → Deploy user only  
- **Shared changes:** `src/utils/`, `src/components/shared/`, `package.json` → Deploy both
- **Manual trigger:** Choose which version(s) to deploy

### Key Differences from ECR/Fargate

1. **Faster feedback:** Netlify deployments complete in ~1-2 minutes vs 5-10 minutes for ECR/Fargate
2. **No Docker:** Uses npm build instead of Docker image creation
3. **Free hosting:** No AWS costs for testing the CI/CD patterns
4. **Same core concepts:** Conditional deployment, build matrices, environment variables

## Environment Variables

The workflow sets different environment variables for each build:

- `REACT_APP_BUILD_TYPE`: 'admin' or 'user'
- `REACT_APP_VERSION`: Git branch/tag name
- `REACT_APP_GIT_SHA`: Commit hash
- `REACT_APP_API_URL`: Different API endpoints for each build

## Testing the Workflow

1. **Test admin-only deployment:**
   - Modify `src/components/admin/AdminDashboard.tsx`
   - Push changes → Only admin site deploys

2. **Test user-only deployment:**
   - Modify `src/components/user/UserDashboard.tsx`  
   - Push changes → Only user site deploys

3. **Test shared deployment:**
   - Modify `src/utils/config.ts` or `src/components/shared/SharedComponent.tsx`
   - Push changes → Both sites deploy

4. **Test manual deployment:**
   - Go to Actions tab → Run workflow → Choose deployment target

## Setup Instructions

1. Create two Netlify sites (admin and user)
2. Add these secrets to your GitHub repo:
   - `NETLIFY_AUTH_TOKEN_ADMIN`
   - `NETLIFY_SITE_ID_ADMIN` 
   - `NETLIFY_AUTH_TOKEN_USER`
   - `NETLIFY_SITE_ID_USER`
3. Push to main branch or create a release-* branch

## Monitoring Deployments

- Check the Actions tab for workflow runs
- Each deployment shows which files changed and why it was triggered
- Deployment summary shows exactly what was deployed

This pattern scales directly to your ECR/Fargate scenario with minimal changes to the workflow logic.