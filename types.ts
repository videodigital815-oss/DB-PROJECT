export enum Tab {
  COMBINE_IMAGE = 'Gabungkan Gambar',
  PRODUCT_PHOTOSHOOT = 'Photoshoot Produk',
  PRODUCT_IMAGE = 'Gambar Produk UMKM',
  AI_MODEL = 'Foto Model AI',
  EDIT_PHOTO = 'Edit Foto',
  AD_BANNER = 'Bikin Banner Iklan',
  WEDDING = 'Wedding & Prewedding',
  PHOTOGRAPHER = 'Sewa Fotografer',
  CAROUSEL = 'Carousel',
  HOME_DESIGN = 'Desain Rumah',
}

export interface ImageData {
  id: string;
  base64: string;
}