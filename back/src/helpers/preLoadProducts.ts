import { AppDataSource } from "../config/dataSource";
import { Product } from "../entities/Product";
import { ProductRepository } from "../repositories/product.repository";

interface IProduct {
  name: string;
  price: number;
  description: string;
  image: string;
  categoryId: number;
  stock: number;
}

const productsToPreLoad: IProduct[] = [
  {
    name: "iPhone 11",
    price: 699,
    description:
      "Experience power and elegance with the iPhone 11: capture stunning moments with its dual-camera system, enjoy exceptional performance, and immerse yourself in a brilliant Liquid Retina display. Discover a world of possibilities in the palm of your hand!",
    image:
      "https://www.clevercel.co/cdn/shop/files/iPhone-11_Green_Front_4795c672-c737-4b84-9598-3bcb4dcda746.jpg?v=1752247969", 
    categoryId: 1,
    stock: 10,
  },
  {
    name: "MacBook Air",
    price: 999,
    description:
      "Embrace efficiency and sophistication with the MacBook Air: lightweight design meets powerful performance, stunning Retina display brings your work to life, and all-day battery life keeps you productive wherever you go. Elevate your computing experience with the MacBook Air.",
    image:
      "https://co.tiendasishop.com/cdn/shop/files/IMG-5577489_b5ae0f67-351a-41e3-a03b-d2dfdc1cda8b.jpg?v=1740446521&width=823",
    categoryId: 2,
    stock: 10,
  },
  {
    name: "iPad Pro",
    price: 799,
    description:
      "Unleash your creativity and productivity with the iPad Pro: powerful performance, stunning Liquid Retina display, and all-day battery life make the iPad Pro the perfect tool for work and play. Transform your ideas into reality with the iPad Pro.",
    image:
      "https://i5.walmartimages.com/asr/4ee8b8cd-e09b-4f3d-bf45-c00e115ffb89.4c201869887928d1753bb41ee2f8a8ba.jpeg?odnHeight=612&odnWidth=612&odnBg=FFFFFF",
    categoryId: 3,
    stock: 10,
  },
  {
    name: "Apple Watch Series 6",
    price: 399,
    description:
      "Stay connected and healthy with the Apple Watch Series 6: track your workouts, monitor your health, and stay in touch with the people and information you care about most. Experience the future of health and wellness with the Apple Watch Series 6.",
    image:
      "https://www.apple.com/newsroom/images/product/watch/standard/Apple_watch-series-6-aluminum-silver-case-nike-watch-purple-coral-band_09152020_carousel.jpg.large.jpg",
    categoryId: 4,
    stock: 10,
  },
  {
    name: "AirPods Pro",
    price: 249,
    description:
      "Immerse yourself in sound with the AirPods Pro: active noise cancellation, transparency mode, and customizable fit make the AirPods Pro the perfect companion for music, calls, and everything in between. Elevate your audio experience with the AirPods Pro.",
    image:
      "https://tienda.movistar.com.co/media/catalog/product/a/i/airpodspro01.jpg",
    categoryId: 5,
    stock: 10,
  },
  {
    name: "HomePod mini",
    price: 99,
    description:
      "Elevate your home audio experience with the HomePod mini: immersive sound, intelligent assistant, and smart home hub make the HomePod mini the perfect addition to your home. Enjoy a world of music, news, and more with the HomePod mini.",
    image:
      "https://api-prd.ynk.cl/medias/REIFSTORE-MJ2C3CI-A-VIEW1.jpg?context=bWFzdGVyfGltYWdlc3w0NTQ3MzJ8aW1hZ2UvanBlZ3xhRGxoTDJnellpODVNell4TkRZMU1EUTVNVEU0TDFKRlNVWlRWRTlTUlY5TlNqSkRNME5KSTBGZlZrbEZWekV1YW5Cbnw3ZTVkMTJhNmMxMzUwY2NmYjk1MmJjNTg4MjY0ZWVhODVmMzljNWIzYmQ2YjQyMDUyNjU0YzAwMWJhYzQ4YTli",
    categoryId: 6,
    stock: 10,
  },
  /////
  {
  name: "iPhone 13 Pro Max",
  price: 1099,
  description:
    "Discover cutting-edge performance with the iPhone 13 Pro Max: featuring the A15 Bionic chip, ProMotion technology for ultra-smooth visuals, and a triple-camera system that captures every detail with cinematic precision.",
  image:
    "https://mac-center.com/cdn/shop/files/iPhone_13_Pro_Sierra_Blue_PDP_Image_position-1A__CLCO_v1_0be180ca-e4c0-4416-9ef7-64245ff7e2e5.jpg?v=1700292348",
  categoryId: 1,
  stock: 10,
},
{
  name: "MacBook Pro 14” M2",
  price: 1999,
  description:
    "Take your creativity to the next level with the MacBook Pro M2: blazing-fast processing, Liquid Retina XDR display, and powerful battery life packed in a compact yet robust design. Built for professionals, ready for anything.",
  image:
    "https://mac-center.com/cdn/shop/files/MacBook_Pro_14-in_Space_Gray_PDP_Image_Position-1__ESES_4a41e175-aa95-4b09-b3f3-4c14b59814e6.jpg?v=1700304313",
  categoryId: 2,
  stock: 10,
},
{
  name: "iPad Air (5th Gen)",
  price: 599,
  description:
    "Power and portability meet in the iPad Air 5th Gen: powered by the Apple M1 chip, with vibrant display, fast wireless connectivity, and Apple Pencil support to unlock your full potential wherever you are.",
  image:
    "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/ipad-air-select-wifi-blue-202203?wid=940&hei=1112&fmt=png-alpha&.v=1645066721828",
  categoryId: 3,
  stock: 10,
},
{
  name: "Apple Watch Ultra",
  price: 799,
  description:
    "Push boundaries with the Apple Watch Ultra: engineered for endurance and exploration, featuring a rugged titanium case, dual-frequency GPS, and up to 36 hours of battery life. Your adventure starts now.",
  image:
    "https://mac-center.com/cdn/shop/files/Apple_Watch_Ultra_LTE_49mm_Titanium_Starlight_Alpine_Loop_PDP_Image_Position-1_COES_ea06d452-941f-4184-bc27-a29a1a2cf901.jpg?v=1700347780",
  categoryId: 4,
  stock: 10,
},
{
  name: "AirPods Max",
  price: 549,
  description:
    "Experience high-fidelity audio like never before with AirPods Max: spatial audio, active noise cancellation, and a bold design combine to create an immersive listening experience that’s pure Apple.",
  image:
    "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/airpods-max-select-skyblue-202011?wid=940&hei=1112&fmt=png-alpha&.v=1604022365000",
  categoryId: 5,
  stock: 10,
},
{
  name: "Apple TV 4K (3rd Gen)",
  price: 129,
  description:
    "Bring cinematic quality home with the Apple TV 4K: featuring HDR, Dolby Vision, and the A15 Bionic chip for seamless streaming and gaming. All your content, all in one place, controlled with ease.",
  image:
    "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/apple-tv-4k-hero-select-202210?wid=940&hei=1112&fmt=png-alpha&.v=1664477846348",
  categoryId: 6,
  stock: 10,
},
{
  name: "Magic Keyboard for iPad Pro",
  price: 299,
  description:
    "Enhance your iPad Pro with the Magic Keyboard: featuring a floating design, backlit keys, and precision trackpad for an exceptional typing and multitasking experience that feels like magic.",
  image:
    "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MXQU2?wid=2000&hei=2000&fmt=jpeg&qlt=90&.v=1587460552756",
  categoryId: 3,
  stock: 10,
}
];

export const preLoadProducts = async () => {
  const products = await ProductRepository.find();
  if (!products.length)
    await AppDataSource.createQueryBuilder()
      .insert()
      .into(Product)
      .values(productsToPreLoad)
      .execute();
  console.log("Products preloaded");
};
