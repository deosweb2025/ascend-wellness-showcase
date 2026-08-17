import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PageLayout } from "@/components/layout";
import { X, ChevronLeft, ChevronRight, Maximize2, Download, Heart } from "lucide-react";
import heroImage from "@/assets/hero-gallery.jpg";

// Interior Gallery Images
import singleBed from "@/assets/gallery/single-bed.png";
import doubleBed from "@/assets/gallery/double-bed2.png";
import doubleBed2 from "@/assets/gallery/double-bed.png";
import fiveSharing from "@/assets/gallery/fivesharing.jpg";
import fiveSharing2 from "@/assets/gallery/fivesharing2.png";
import dormitory from "@/assets/gallery/dormitory.png";
import dormitory2 from "@/assets/gallery/dormitory2.png";
import dining from "@/assets/gallery/dining.jpg";
import classroom from "@/assets/gallery/classroom.jpg";
import kitchen from "@/assets/gallery/kitchen.jpg";

// Food Gallery Images
import breakfast from "@/assets/gallery/breakfast.jpeg";
import breakfast2 from "@/assets/gallery/breakfast2.jpg";
import lunch from "@/assets/gallery/lunch.jpeg";
import salad from "@/assets/gallery/salad.jpeg";
import dinner1 from "@/assets/gallery/dinner1.jpg";
import dinner2 from "@/assets/gallery/dinner2.jpg";
import dinner3 from "@/assets/gallery/dinner3.jpg";

// Doctor Consultation Images
import doc1 from "@/assets/AddPhotos/Doctor Consultation1.jpg";
import doc2 from "@/assets/AddPhotos/Doctor Consultation2.jpg";
import doc3 from "@/assets/AddPhotos/Doctor Consultation3.jpg";
import doc4 from "@/assets/AddPhotos/Doctor Consultation4.jpg";
import doc5 from "@/assets/AddPhotos/Doctor Consultation5.jpg";
import doc6 from "@/assets/AddPhotos/Doctor Consultation6.jpg";
import doc7 from "@/assets/AddPhotos/Doctor Consultation7.jpg";
import doc8 from "@/assets/AddPhotos/Doctor Consultation8.jpg";
import doc9 from "@/assets/AddPhotos/Doctor Consultation9.jpg";
import doc10 from "@/assets/AddPhotos/Doctor Consultation10.jpg";

// New Categorized Images
import acc1 from "@/assets/AddPhotos/Accommodation1.jpg";
import acc2 from "@/assets/AddPhotos/Accommodation2.jpg";
import acc3 from "@/assets/AddPhotos/Accommodation3.jpg";
import ca1 from "@/assets/AddPhotos/CommonArea1.jpg";
import ca2 from "@/assets/AddPhotos/CommonArea2.jpg";
import ca3 from "@/assets/AddPhotos/CommonArea3.jpg";
import ca4 from "@/assets/AddPhotos/CommonArea4.jpg";
import ca5 from "@/assets/AddPhotos/CommonArea5.jpeg";
import ca6 from "@/assets/AddPhotos/CommonArea6.jpeg";
import lunchNew from "@/assets/AddPhotos/Lunch.jpg";

type GalleryImage = {
  src: string;
  title: string;
  category: string;
  description?: string;
  featured?: boolean;
};

type Tab = "doctor" | "interior" | "accommodation" | "common" | "food";

const interiorImages: GalleryImage[] = [
  { 
    src: singleBed, 
    title: "Single Bed Room", 
    category: "Accommodation",
    description: "Private single rooms designed for personal healing journey",
    featured: true
  },
  { 
    src: doubleBed, 
    title: "Double Bed Room", 
    category: "Accommodation",
    description: "Comfortable double occupancy rooms with premium amenities"
  },
  { 
    src: doubleBed2, 
    title: "Double Bed Room (Alternative)", 
    category: "Accommodation"
  },
  { 
    src: fiveSharing, 
    title: "Five Sharing Room", 
    category: "Accommodation",
    description: "Group accommodation fostering community healing"
  },
  { 
    src: fiveSharing2, 
    title: "Five Sharing Room", 
    category: "Accommodation",
    featured: true
  },
  { 
    src: dormitory, 
    title: "Dormitory", 
    category: "Accommodation",
    description: "Shared living spaces promoting peer support"
  },
  { 
    src: dormitory2, 
    title: "Dormitory", 
    category: "Accommodation"
  },
  { 
    src: dining, 
    title: "Dining Area", 
    category: "Common Areas",
    description: "Spacious dining hall serving nutritious meals",
    featured: true
  },
  { 
    src: classroom, 
    title: "Therapy Room", 
    category: "Common Areas",
    description: "Dedicated spaces for individual and group therapy sessions"
  },
  { 
    src: kitchen, 
    title: "Kitchen Facilities", 
    category: "Common Areas",
    description: "Professional kitchen preparing healthy, balanced meals"
  },
  { src: acc1, title: "Premium Room", category: "Accommodation", description: "Modern and comfortable living spaces" },
  { src: acc2, title: "Comfortable Living", category: "Accommodation" },
  { src: acc3, title: "Restful Space", category: "Accommodation" },
  { src: ca1, title: "Lounge Area", category: "Common Areas", description: "Relaxing areas for informal gatherings" },
  { src: ca2, title: "Recreation Area", category: "Common Areas" },
  { src: ca3, title: "Support Area", category: "Common Areas" },
  { src: ca4, title: "Community Space", category: "Common Areas" },
  { src: ca5, title: "Exercise Equipment", category: "Common Areas" },
  { src: ca6, title: "Exercise Area", category: "Common Areas" },
];

const foodImages: GalleryImage[] = [
  { 
    src: breakfast, 
    title: "Nutritious Breakfast", 
    category: "Food",
    description: "Balanced morning meals to start the day right",
    featured: true
  },
  { 
    src: breakfast2, 
    title: "Alternative Breakfast", 
    category: "Food"
  },
  { 
    src: lunch, 
    title: "Balanced Lunch", 
    category: "Food",
    description: "Wholesome midday meals designed by nutritionists",
    featured: true
  },
  { 
    src: salad, 
    title: "Fresh Salad Bar", 
    category: "Food",
    description: "Daily fresh salads with organic ingredients"
  },
  { 
    src: dinner1, 
    title: "Traditional Dinner", 
    category: "Food"
  },
  { 
    src: dinner2, 
    title: "Evening Meal", 
    category: "Food"
  },
  { 
    src: dinner3, 
    title: "Evening Meal", 
    category: "Food"
  },
  { src: lunchNew, title: "Nutritious Lunch", category: "Food", description: "Healthy and balanced midday meals" },
];

const doctorImages: GalleryImage[] = [
  { src: doc1, title: "Psychiatric Evaluation", category: "Doctor Consultation", description: "Comprehensive psychological and psychiatric evaluations by our expert team.", featured: true },
  { src: doc2, title: "One-on-One Therapy", category: "Doctor Consultation" },
  { src: doc3, title: "Counselling Session", category: "Doctor Consultation", description: "Personalised therapeutic interventions." },
  { src: doc4, title: "Medical Assessment", category: "Doctor Consultation" },
  { src: doc5, title: "Therapeutic Guidance", category: "Doctor Consultation" },
  { src: doc6, title: "Doctor Follow-up", category: "Doctor Consultation" },
  { src: doc7, title: "Specialist Consultation", category: "Doctor Consultation", featured: true },
  { src: doc8, title: "Mental Health Check-in", category: "Doctor Consultation" },
  { src: doc9, title: "Care Strategy Meeting", category: "Doctor Consultation" },
  { src: doc10, title: "Patient Assessment", category: "Doctor Consultation" },
];

const allImages = [...doctorImages, ...interiorImages, ...foodImages];

const Gallery = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [activeTab, setActiveTab] = useState<Tab>("doctor");
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  const categories: { id: Tab; label: string }[] = [
    { id: "doctor", label: "Doctor Consultation" },
    { id: "interior", label: "Interior" },
    { id: "accommodation", label: "Accommodation" },
    { id: "common", label: "Common Areas" },
    { id: "food", label: "Food" },
  ];

  const categorySections: { id: Tab; title: string; subtitle: string; images: GalleryImage[] }[] = [
    {
      id: "doctor",
      title: "Doctor Consultation",
      subtitle: "Comprehensive evaluations and personalised therapeutic sessions",
      images: doctorImages,
    },
    {
      id: "interior",
      title: "Interior",
      subtitle: "Comfortable, serene, and modern healing spaces",
      images: interiorImages,
    },
    {
      id: "accommodation",
      title: "Accommodation",
      subtitle: "Private single rooms, double occupancy, and shared living spaces",
      images: interiorImages.filter((img) => img.category === "Accommodation"),
    },
    {
      id: "common",
      title: "Common Areas",
      subtitle: "Spacious lounges, recreation areas, dining halls, and therapy rooms",
      images: interiorImages.filter((img) => img.category === "Common Areas"),
    },
    {
      id: "food",
      title: "Food",
      subtitle: "Fresh, healthy, and balanced meal preparations",
      images: foodImages,
    },
  ];

  const featuredImages = allImages.filter((img) => img.featured);

  const scrollToCategory = (categoryId: Tab) => {
    setActiveTab(categoryId);
    const element = document.getElementById(`category-${categoryId}`);
    if (element) {
      const yOffset = -120;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const section of categorySections) {
        const element = document.getElementById(`category-${section.id}`);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveTab(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleImageClick = (image: GalleryImage) => {
    setSelectedImage(image);
    const index = allImages.findIndex((img) => img.src === image.src);
    setLightboxIndex(index >= 0 ? index : 0);
    setIsFullscreen(true);
    setIsZoomed(false);
  };

  const navigateLightbox = (direction: "prev" | "next") => {
    if (!selectedImage) return;

    const currentIndex = allImages.findIndex((img) => img.src === selectedImage.src);
    let newIndex: number;

    if (direction === "next") {
      newIndex = (currentIndex + 1) % allImages.length;
    } else {
      newIndex = (currentIndex - 1 + allImages.length) % allImages.length;
    }

    setSelectedImage(allImages[newIndex]);
    setLightboxIndex(newIndex);
  };

  const toggleFavorite = (imageSrc: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) =>
      prev.includes(imageSrc) ? prev.filter((src) => src !== imageSrc) : [...prev, imageSrc]
    );
  };

  const downloadImage = (imageSrc: string, title: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const link = document.createElement("a");
    link.href = imageSrc;
    link.download = `ascend-${title.toLowerCase().replace(/\s+/g, "-")}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedImage) return;

      switch (e.key) {
        case "Escape":
          setSelectedImage(null);
          setIsFullscreen(false);
          setIsZoomed(false);
          break;
        case "ArrowLeft":
          navigateLightbox("prev");
          break;
        case "ArrowRight":
          navigateLightbox("next");
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage]);

  return (
    <PageLayout>
      {/* Enhanced Hero Section with Parallax */}
      <section className="relative min-h-[50vh] sm:min-h-[60vh] lg:min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 parallax-bg">
          <motion.img
            src={heroImage}
            alt="ASCEND Gallery"
            className="w-full h-full object-cover"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            // @ts-expect-error: fetchpriority is not in React 18 types yet
            fetchpriority="high"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/40 via-foreground/50 to-foreground/70" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center pt-32 sm:pt-40"
        >
          <div className="text-reveal">
            <h1 className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-primary-foreground mb-4 sm:mb-6 tracking-tight">
              Our Gallery
            </h1>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-primary-foreground/90 text-base sm:text-xl md:text-2xl max-w-3xl mx-auto mb-6 sm:mb-8 leading-relaxed px-2"
          >
            Experience our world-class facilities and healing environment through our visual journey
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="inline-flex gap-2 sm:gap-3 bg-foreground/10 backdrop-blur-sm rounded-full px-4 sm:px-6 py-2 sm:py-3"
          >
            <span className="text-primary-foreground font-medium text-sm sm:text-base">
              {allImages.length} Photos
            </span>
            <span className="text-primary-foreground/70">•</span>
            <span className="text-primary-foreground/80 text-sm sm:text-base">
              Updated regularly
            </span>
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Images Carousel */}
      <section className="py-8 sm:py-12 bg-gradient-to-b from-secondary/30 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-foreground mb-3 sm:mb-4">
              Featured Highlights
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base px-2">
              Discover our most cherished spaces and experiences
            </p>
          </div>
          <div className="flex overflow-x-auto gap-4 sm:gap-6 pb-4 sm:pb-6 scrollbar-hide scroll-smooth -mx-4 px-4 sm:mx-0 sm:px-0">
            {featuredImages.map((image, index) => (
              <motion.div
                key={`${image.src}-featured-${index}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex-shrink-0 w-64 sm:w-80 rounded-xl sm:rounded-2xl overflow-hidden group cursor-pointer"
                onClick={() => handleImageClick(image)}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <motion.img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    whileHover={{ scale: 1.05 }}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 sm:p-6">
                    <div>
                      <p className="text-primary-foreground font-display text-base sm:text-lg font-medium">
                        {image.title}
                      </p>
                      <p className="text-primary-foreground/80 text-xs sm:text-sm">
                        {image.category}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sticky Category Nav Buttons Bar */}
      <div className="sticky top-16 sm:top-20 z-30 bg-background/90 backdrop-blur-md py-4 border-y border-border/40 shadow-sm transition-all">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => scrollToCategory(category.id as Tab)}
                className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full font-medium text-xs sm:text-sm transition-all duration-300 ${
                  activeTab === category.id
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/20 scale-105"
                    : "bg-secondary/70 text-foreground hover:bg-secondary hover:shadow"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Gallery Sections - All Images Displayed */}
      <section className="section-padding bg-background pt-8 sm:pt-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">
          {categorySections.map((section) => (
            <div
              key={section.id}
              id={`category-${section.id}`}
              className="scroll-mt-32"
            >
              <div className="mb-6 sm:mb-8 pb-3 border-b border-border/40 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl text-foreground font-semibold tracking-tight">
                    {section.title}
                  </h2>
                  <p className="text-muted-foreground text-xs sm:text-sm mt-1">
                    {section.subtitle}
                  </p>
                </div>
              </div>

              {/* Masonry Grid Layout for Section */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-6 space-y-4 sm:space-y-6"
              >
                {section.images.map((image, index) => (
                  <motion.div
                    key={`${image.src}-${section.id}-${index}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.3) }}
                    viewport={{ once: true }}
                    className="break-inside-avoid mb-6"
                  >
                    <div
                      className="gallery-item group rounded-2xl overflow-hidden bg-card shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
                      onClick={() => handleImageClick(image)}
                    >
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <motion.img
                          src={image.src}
                          alt={image.title}
                          className="w-full h-full object-cover"
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 0.3 }}
                          loading="lazy"
                          decoding="async"
                        />

                        {/* Favorite Button */}
                        <button
                          onClick={(e) => toggleFavorite(image.src, e)}
                          className="absolute top-4 right-4 w-10 h-10 bg-foreground/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-foreground/30 z-10"
                          aria-label="Add to favorites"
                        >
                          <Heart
                            className={`w-5 h-5 ${
                              favorites.includes(image.src)
                                ? "fill-red-500 text-red-500"
                                : "text-primary-foreground"
                            }`}
                          />
                        </button>

                        {/* Image Info Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                          <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                            <h3 className="font-display text-xl text-primary-foreground font-medium mb-2">
                              {image.title}
                            </h3>
                            <p className="text-primary-foreground/80 text-sm mb-3">
                              {image.category}
                            </p>
                            {image.description && (
                              <p className="text-primary-foreground/90 text-sm leading-relaxed">
                                {image.description}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      {/* Enhanced Lightbox */}
      <AnimatePresence mode="wait">
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end justify-center px-4 pt-4 bg-foreground/95 backdrop-blur-sm"
            onClick={() => {
              setSelectedImage(null);
              setIsFullscreen(false);
              setIsZoomed(false);
            }}
          >
            {/* Lightbox Controls */}
            <div className="absolute top-6 left-6 right-6 flex justify-between items-center z-10">
              <div className="flex items-center gap-4">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedImage(null);
                    setIsFullscreen(false);
                    setIsZoomed(false);
                  }}
                  className="w-12 h-12 bg-background/20 hover:bg-background/30 backdrop-blur-sm rounded-full flex items-center justify-center text-background transition-all hover:scale-110"
                  aria-label="Close lightbox"
                >
                  <X className="w-6 h-6" />
                </button>
                <div className="bg-background/20 backdrop-blur-sm rounded-full px-4 py-2 text-background text-sm">
                  {lightboxIndex + 1} / {allImages.length}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={(e) => toggleFavorite(selectedImage.src, e)}
                  className="w-12 h-12 bg-background/20 hover:bg-background/30 backdrop-blur-sm rounded-full flex items-center justify-center text-background transition-all hover:scale-110"
                  aria-label="Toggle favorite"
                >
                  <Heart
                    className={`w-6 h-6 ${
                      favorites.includes(selectedImage.src) ? "fill-red-500 text-red-500" : ""
                    }`}
                  />
                </button>
                <button
                  onClick={(e) => downloadImage(selectedImage.src, selectedImage.title, e)}
                  className="w-12 h-12 bg-background/20 hover:bg-background/30 backdrop-blur-sm rounded-full flex items-center justify-center text-background transition-all hover:scale-110"
                  aria-label="Download image"
                >
                  <Download className="w-6 h-6" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsFullscreen(true);
                    setIsZoomed((prev) => !prev);
                  }}
                  className="w-12 h-12 bg-background/20 hover:bg-background/30 backdrop-blur-sm rounded-full flex items-center justify-center text-background transition-all hover:scale-110"
                  aria-label="Toggle fullscreen"
                >
                  <Maximize2 className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigateLightbox("prev");
              }}
              className="absolute left-6 top-1/2 -translate-y-1/2 w-14 h-14 bg-background/20 hover:bg-background/30 backdrop-blur-sm rounded-full flex items-center justify-center text-background transition-all hover:scale-110 z-10"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                navigateLightbox("next");
              }}
              className="absolute right-6 top-1/2 -translate-y-1/2 w-14 h-14 bg-background/20 hover:bg-background/30 backdrop-blur-sm rounded-full flex items-center justify-center text-background transition-all hover:scale-110 z-10"
              aria-label="Next image"
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            {/* Main Image */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className={`relative flex items-center justify-center ${
                isFullscreen ? "w-screen h-screen" : "max-w-[90vw] max-h-[90vh]"
              } transition-all duration-300`}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className={`${
                  isFullscreen ? "w-full h-full rounded-none" : "w-auto h-auto rounded-2xl"
                } object-contain shadow-2xl`}
              />

              {/* Image Info */}
              {isFullscreen && !isZoomed && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/90 to-transparent p-4 sm:p-6"
                >
                  <div className="max-w-4xl mx-auto">
                    <h3 className="font-display text-xl sm:text-2xl text-background mb-2">
                      {selectedImage.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-3">
                      <span className="px-3 py-1 bg-background/20 backdrop-blur-sm rounded-full text-background text-sm">
                        {selectedImage.category}
                      </span>
                      <span className="text-background/70 text-sm">
                        {allImages.length} photos in collection
                      </span>
                    </div>
                    {selectedImage.description && (
                      <p className="text-background/90 leading-relaxed text-sm sm:text-base">
                        {selectedImage.description}
                      </p>
                    )}
                  </div>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Helper Text */}
      <div className="fixed bottom-6 right-6 bg-background/80 backdrop-blur-sm rounded-full px-4 py-2 text-sm text-foreground/70 shadow-lg z-40">
        Use ← → arrows to navigate • Click image to close
      </div>
    </PageLayout>
  );
};

export default Gallery;Gallery;