
import { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

const translations = {
  en: {
    home: 'Home',
    about: 'About',
    services: 'Our Services',
    gallery: 'Gallery',
    contact: 'Contact',
    bookNow: 'Book Now',
    brandTagline: 'BEAUTY & WELLNESS',
    menuToggle: 'Toggle navigation',
    chooseLanguage: 'Choose language',

    // Hero
    heroWelcome: 'WELCOME TO AURELLE',
    heroHeadingStart: 'DISCOVER YOUR',
    heroHeadingNatural: 'Natural',
    heroHeadingBeauty: 'Beauty',
    heroDescription:
      'A moment of relaxation, a touch of elegance. Experience exceptional beauty treatments designed to make you feel your best.',
    appointment: 'Book an Appointment',
    discoverServices: 'Discover Our Services',

    // About
    aboutImageAlt: 'Luxury AURELLE beauty and wellness spa interior',
    aboutImageCaption: 'A BEAUTIFUL MOMENT FOR YOU',
    aboutSubtitle: 'THE WORLD OF AURELLE',
    aboutHeadingStart: 'Beauty is an art.',
    aboutHeadingEnd: 'Let us make it yours.',
    aboutParagraphOne:
      'Welcome to AURELLE, where beauty meets relaxation. We believe that every woman deserves a moment to feel confident, refreshed and beautiful.',
    aboutParagraphTwo:
      'Discover a welcoming space dedicated to beauty, wellness and self-care, with experiences designed to make you feel your very best.',

    // Accessibility
    servicesAriaLabel: 'Beauty services',
    galleryAriaLabel: 'Beauty gallery',
    testimonialsAriaLabel: 'Client testimonials',
    testimonials: 'Testimonials',
    bookingAriaLabel: 'Book an appointment',

    // Services
    footerBrand: 'Maison Élégance',
    servicesSubtitle: 'THE AURELLE EXPERIENCE',
    servicesTitle: 'Our Beauty',
    servicesTitleAccent: 'Services',
    servicesDescription:
      'Thoughtfully designed treatments to celebrate your natural beauty and well-being.',
    facialTitle: 'Facial Treatments',
    facialDescription:
      'Nourish your skin with personalized facials for a fresh, radiant glow.',
    hairTitle: 'Hair Styling',
    hairDescription:
      'Discover beautiful hairstyles and professional care for your hair.',
    nailsTitle: 'Manicure & Nails',
    nailsDescription:
      'Give your hands a refined touch with our elegant nail treatments.',
    bodyTitle: 'Body Treatments',
    bodyDescription:
      'Relax, unwind and enjoy treatments designed for your well-being.',
    from: 'From',
    servicesFooter: 'YOUR BEAUTY, OUR PASSION.',
    allTreatments: 'DISCOVER ALL TREATMENTS',
    servicesLoading: 'Loading services...',
    servicesEmpty: 'No services available at the moment.',
    serviceBookNow: 'Book now',

    // Gallery
    gallerySubtitle: 'A GLIMPSE INTO AURELLE',
    galleryTitle: 'Beauty in',
    galleryTitleAccent: 'Every Detail',
    galleryDescription:
      'Explore our beauty space, treatments and little moments of elegance.',
    galleryLabel1: 'THE BEAUTY EXPERIENCE',
    galleryLabel2: 'SKINCARE & GLOW',
    galleryLabel3: 'HAIR & STYLE',
    galleryLabel4: 'NAIL ARTISTRY',
    galleryLabel5: 'RELAX & RECHARGE',
    galleryButton: 'BOOK YOUR EXPERIENCE',

    // Testimonials
    testimonialsSubtitle: 'KIND WORDS',
    testimonialsTitle: 'Love From',
    testimonialsTitleAccent: 'Our Clients',
    testimonialsDescription:
      'A few words from those who have experienced the AURELLE touch.',
    review1:
      'An absolutely beautiful experience. The atmosphere is so relaxing, and the team made me feel special from the moment I arrived.',
    review2:
      'I loved every detail! The service was professional, the salon is gorgeous, and I left feeling refreshed and confident.',
    review3:
      'My favorite place for a little self-care. The attention to detail and warm welcome make every visit special.',
    reviewName1: 'Sophie M.',
    reviewName2: 'Emma R.',
    reviewName3: 'Olivia K.',
    reviewService1: 'Facial Treatment',
    reviewService2: 'Hair Styling',
    reviewService3: 'Beauty & Wellness',

    // Booking
    bookingSubtitle: 'YOUR MOMENT OF BEAUTY',
    bookingTitle: 'Book Your',
    bookingTitleAccent: 'Appointment',
    bookingDescription:
      'Take a moment for yourself. We look forward to welcoming you to AURELLE.',
    bookingName: 'Full Name',
    bookingEmail: 'Email Address',
    bookingPhone: 'Phone Number',
    bookingService: 'Choose a Service',
    bookingSelectService: 'Select your treatment',
    bookingFacial: 'Facial Treatments',
    bookingHair: 'Hair Styling',
    bookingNails: 'Manicure & Nails',
    bookingBody: 'Body Treatments',
    bookingDate: 'Preferred Date',
    bookingTime: 'Preferred Time',
    bookingMorning: 'Morning (09:00 - 12:00)',
    bookingAfternoon: 'Afternoon (12:00 - 16:00)',
    bookingEvening: 'Evening (16:00 - 19:00)',
    bookingMessage: 'Additional Message',
    bookingMessagePlaceholder:
      'Tell us anything we should know...',
    bookingSubmit: 'REQUEST AN APPOINTMENT',
    bookingNote:
      'Your appointment request will be reviewed by our team.',
    bookingSuccess:
      'Thank you! Your appointment request has been received.',
    bookingRequired: 'Please complete all required fields.',
    bookingError: 'Something went wrong. Please try again.',
    bookingSending: 'Sending...',
    bookingSlotUnavailable:
      'This time slot is already reserved. Please choose another time.',
    bookingUnexpectedError:
      'Something went wrong. Please try again.',
    bookingLoadingServices: 'Loading services...',
    bookingNoServices: 'No services available.',

    // Footer
    footerDescription:
      'A place where beauty meets relaxation. Discover your beauty, embrace your elegance.',
    footerExplore: 'EXPLORE',
    footerHome: 'Home',
    footerAbout: 'About Us',
    footerServices: 'Our Services',
    footerGallery: 'Gallery',
    footerContact: 'CONTACT',
    footerAddress: 'Our Location',
    footerAddressValue: 'Tunis, Tunisia',
    footerPhone: 'Phone',
    footerEmail: 'Email',
    footerHours: 'OPENING HOURS',
    footerWeekdays: 'Monday – Saturday',
    footerWeekdayHours: '09:00 AM – 07:00 PM',
    footerSunday: 'Sunday',
    footerClosed: 'Closed',
    footerFollow: 'FOLLOW OUR JOURNEY',
    footerRights: 'All rights reserved.',
    footerPrivacy: 'Privacy Policy',
    footerTerms: 'Terms & Conditions',
    footerMade: 'Designed with elegance.',

bookingSelectDateService: 'Select a date and service first',
bookingLoadingTimes: 'Checking available times...',
bookingNoAvailableTimes: 'No available times for this date',
bookingSelectTime: 'Choose an available time',
bookingAvailabilityError: 'Unable to load available times. Please try again.',
bookingSelectAvailableTime: 'Please select an available appointment time.',

  },

  fr: {
    home: 'Accueil',
    about: 'À propos',
    services: 'Nos services',
    gallery: 'Galerie',
    contact: 'Contact',
    bookNow: 'Réserver',
    brandTagline: 'BEAUTÉ & BIEN-ÊTRE',
    menuToggle: 'Ouvrir le menu de navigation',
    chooseLanguage: 'Choisir la langue',

    // Hero
    heroWelcome: 'BIENVENUE CHEZ AURELLE',
    heroHeadingStart: 'RÉVÉLEZ VOTRE',
    heroHeadingNatural: 'beauté',
    heroHeadingBeauty: 'naturelle',
    heroDescription:
      'Un moment de détente, une touche d’élégance. Découvrez des soins de beauté exceptionnels conçus pour vous faire sentir au mieux.',
    appointment: 'Prendre rendez-vous',
    discoverServices: 'Découvrir nos services',

    // About
    aboutImageAlt: 'Intérieur luxueux du spa beauté et bien-être AURELLE',
    aboutImageCaption: 'UN INSTANT DE BEAUTÉ POUR VOUS',
    aboutSubtitle: 'L’UNIVERS AURELLE',
    aboutHeadingStart: 'La beauté est un art.',
    aboutHeadingEnd: 'Faisons-la vôtre.',
    aboutParagraphOne:
      'Bienvenue chez AURELLE, où la beauté rencontre la détente. Nous croyons que chaque femme mérite un moment pour se sentir confiante, ressourcée et belle.',
    aboutParagraphTwo:
      'Découvrez un espace accueillant dédié à la beauté, au bien-être et aux soins de soi, avec des expériences conçues pour vous faire sentir au mieux.',

    // Accessibility
    servicesAriaLabel: 'Soins de beauté',
    galleryAriaLabel: 'Galerie beauté',
    testimonialsAriaLabel: 'Témoignages des clientes',
    testimonials: 'Témoignages',
    bookingAriaLabel: 'Prendre rendez-vous',

    // Services
    footerBrand: 'Maison Élégance',
    servicesSubtitle: 'L’EXPÉRIENCE AURELLE',
    servicesTitle: 'Nos soins de',
    servicesTitleAccent: 'beauté',
    servicesDescription:
      'Des soins soigneusement conçus pour révéler votre beauté naturelle et votre bien-être.',
    facialTitle: 'Soins du visage',
    facialDescription:
      'Prenez soin de votre peau avec des soins personnalisés pour un teint frais et lumineux.',
    hairTitle: 'Coiffure',
    hairDescription:
      'Découvrez de magnifiques coiffures et des soins professionnels pour vos cheveux.',
    nailsTitle: 'Manucure & Ongles',
    nailsDescription:
      'Sublimez vos mains avec nos soins des ongles élégants et raffinés.',
    bodyTitle: 'Soins du corps',
    bodyDescription:
      'Détendez-vous et profitez de soins dédiés à votre bien-être.',
    from: 'À partir de',
    servicesFooter: 'VOTRE BEAUTÉ, NOTRE PASSION.',
    allTreatments: 'DÉCOUVRIR TOUS NOS SOINS',
    servicesLoading: 'Chargement des services...',
    servicesEmpty: 'Aucun service disponible pour le moment.',
    serviceBookNow: 'Réserver',

    // Gallery
    gallerySubtitle: 'UN APERÇU DE L’UNIVERS AURELLE',
    galleryTitle: 'La beauté dans',
    galleryTitleAccent: 'chaque détail',
    galleryDescription:
      'Découvrez notre espace beauté, nos soins et nos petits moments d’élégance.',
    galleryLabel1: 'L’EXPÉRIENCE BEAUTÉ',
    galleryLabel2: 'SOIN DE LA PEAU & ÉCLAT',
    galleryLabel3: 'COIFFURE & STYLE',
    galleryLabel4: 'ART DE L’ONGLE',
    galleryLabel5: 'DÉTENTE & BIEN-ÊTRE',
    galleryButton: 'RÉSERVER VOTRE MOMENT',

    // Testimonials
    testimonialsSubtitle: 'VOS MOTS DOUX',
    testimonialsTitle: 'Elles parlent de',
    testimonialsTitleAccent: 'leur expérience',
    testimonialsDescription:
      'Quelques mots de celles qui ont découvert l’expérience AURELLE.',
    review1:
      'Une expérience absolument magnifique. L’ambiance est très relaxante et toute l’équipe m’a fait sentir spéciale dès mon arrivée.',
    review2:
      'J’ai adoré chaque détail ! Le service était professionnel, le salon est magnifique et je suis repartie détendue et pleine de confiance.',
    review3:
      'Mon endroit préféré pour prendre soin de moi. L’attention aux détails et l’accueil chaleureux rendent chaque visite spéciale.',
    reviewName1: 'Sophie M.',
    reviewName2: 'Emma R.',
    reviewName3: 'Olivia K.',
    reviewService1: 'Soin du visage',
    reviewService2: 'Coiffure',
    reviewService3: 'Beauté & Bien-être',

    // Booking
    bookingSubtitle: 'VOTRE MOMENT DE BEAUTÉ',
    bookingTitle: 'Réservez votre',
    bookingTitleAccent: 'rendez-vous',
    bookingDescription:
      'Accordez-vous un moment pour vous. Nous serons ravis de vous accueillir chez AURELLE.',
    bookingName: 'Nom complet',
    bookingEmail: 'Adresse e-mail',
    bookingPhone: 'Numéro de téléphone',
    bookingService: 'Choisissez un soin',
    bookingSelectService: 'Sélectionnez votre soin',
    bookingFacial: 'Soins du visage',
    bookingHair: 'Coiffure',
    bookingNails: 'Manucure & Ongles',
    bookingBody: 'Soins du corps',
    bookingDate: 'Date souhaitée',
    bookingTime: 'Horaire souhaité',
    bookingMorning: 'Matin (09h00 - 12h00)',
    bookingAfternoon: 'Après-midi (12h00 - 16h00)',
    bookingEvening: 'Soir (16h00 - 19h00)',
    bookingMessage: 'Message complémentaire',
    bookingMessagePlaceholder:
      'Dites-nous si vous avez une demande particulière...',
    bookingSubmit: 'DEMANDER UN RENDEZ-VOUS',
    bookingNote:
      'Votre demande de rendez-vous sera examinée par notre équipe.',
    bookingSuccess:
      'Merci ! Votre demande de rendez-vous a bien été reçue.',
    bookingRequired: 'Veuillez remplir tous les champs obligatoires.',
    bookingError: "Une erreur s'est produite. Veuillez réessayer.",
    bookingSending: 'Envoi en cours...',
    bookingSlotUnavailable:
      'Ce créneau est déjà réservé. Veuillez choisir un autre horaire.',
    bookingUnexpectedError:
      "Une erreur s'est produite. Veuillez réessayer.",
    bookingLoadingServices: 'Chargement des services...',
    bookingNoServices: 'Aucun service disponible.',

    // Footer
    footerDescription:
      'Un lieu où la beauté rencontre la détente. Révélez votre beauté et affirmez votre élégance.',
    footerExplore: 'EXPLORER',
    footerHome: 'Accueil',
    footerAbout: 'À propos',
    footerServices: 'Nos soins',
    footerGallery: 'Galerie',
    footerContact: 'CONTACT',
    footerAddress: 'Notre adresse',
    footerAddressValue: 'Tunis, Tunisie',
    footerPhone: 'Téléphone',
    footerEmail: 'E-mail',
    footerHours: 'HORAIRES D’OUVERTURE',
    footerWeekdays: 'Lundi – Samedi',
    footerWeekdayHours: '09h00 – 19h00',
    footerSunday: 'Dimanche',
    footerClosed: 'Fermé',
    footerFollow: 'SUIVEZ NOTRE UNIVERS',
    footerRights: 'Tous droits réservés.',
    footerPrivacy: 'Politique de confidentialité',
    footerTerms: 'Conditions générales',
    footerMade: 'Créé avec élégance.',

bookingSelectDateService: 'Sélectionnez d’abord une date et un service',
bookingLoadingTimes: 'Vérification des horaires disponibles...',
bookingNoAvailableTimes: 'Aucun horaire disponible pour cette date',
bookingSelectTime: 'Choisissez un horaire disponible',
bookingAvailabilityError: 'Impossible de charger les horaires. Veuillez réessayer.',
bookingSelectAvailableTime: 'Veuillez choisir un horaire disponible.',

  },
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en');

  const t = (key) => translations[language][key] || key;

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
