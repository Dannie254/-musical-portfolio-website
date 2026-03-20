# Daniel Kyama Portfolio

A dark, professional portfolio website for Nairobi-based musician Daniel Kyama.

## Features

- **Home** - Bio, instruments, and musical leadership highlights
- **Blog** - Stories and teaching philosophy
- **Gallery** - Past works showcase for mentors and hiring managers

## Adding Photos

To display your actual photos in the gallery:

1. Download your photos from Google Drive
2. Place them in the `public/gallery/` folder with these names:
   - `alabaster-preparations.jpg`
   - `alabaster-season-2-band.jpg`
   - `first-wedding-2022.jpg`
   - `gim-concert-erick-wainaina.jpg`
   - `jamming-bass.jpg`
   - `limitless-worship.jpg`
   - `limitless-worship-s3-md.jpg`
   - `levi-wataka-gim-concert.jpg`

3. Update `app/gallery/page.js` to use Image component:
   ```javascript
   import Image from 'next/image'
   
   // Replace the placeholder div with:
   <Image 
     src={`/gallery/your-photo-filename.jpg`}
     alt={item.title}
     fill
     style={{ objectFit: 'cover' }}
   />
   ```

## Deploy to Vercel

1. Push this code to GitHub
2. Go to [Vercel.com](https://vercel.com)
3. Import the repository
4. Vercel will automatically detect Next.js and deploy

## Run Locally

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`
