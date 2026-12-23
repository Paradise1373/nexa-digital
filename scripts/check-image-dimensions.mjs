import sharp from 'sharp'
import path from 'node:path'

const images = [
  'NEXA Digital Neon Headquarters at Night.webp',
  'services-web-design.webp',
  'services-web-development.webp',
  'services-brand-identity.webp',
  'ecommerce.jpg',
  'fintech.jpg',
  'branding.jpg',
]

for (const filename of images) {
  const imagePath = path.resolve('public/images', filename)
  const { width, height } = await sharp(imagePath).metadata()

  console.log(`${filename}: ${width} × ${height}`)
}
