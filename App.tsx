import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import {
  Heart,
  Users,
  Shield,
  Star,
  CheckCircle,
  Phone,
  Mail,
  MapPin,
  Sparkles,
  User,
  Award,
  Clock,
  Target,
  Menu,
  X,
  Home,
  UserCheck,
  Globe,
} from "lucide-react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import logoImage from "figma:asset/59833488fb553da31fc2354feb9bbc157471d65d.png";
import handsImage from "figma:asset/ccb3e0c8852547bf1b12406ff97ff2dc54fcbeb9.png";
import hopeImage from "figma:asset/d44d077b485dbafbe874bfc3785cd0ff59aef9a7.png";
import protectionImage from "figma:asset/e485946f7aa6312ced9a4049db59f85bba22d801.png";
import saharImage from "figma:asset/6ccca2d6c4ce96afbba40c6f470115ac0e1b27e5.png";
import tsilkaImage from "figma:asset/e65d68920e29afc840736c855cdf564d29f17337.png";
import haniImage from "figma:asset/6aed7ab52f019904360c7ee8fca52cd02a767cdf.png";
import instructorsImage from "figma:asset/80e7db206af60a1071e266a9104ddb0d97e610a3.png";
import centerImage1 from "figma:asset/46e89188c540bda4800d2817d98d59768f50f77d.png";
import centerImage2 from "figma:asset/51727cdc215cc719839db4331d5ac16f2e30792a.png";
import centerImage3 from "figma:asset/230e84f92398bbd7c52c6afaf289b42cd787dd17.png";
import therapyRoomImage from "figma:asset/51727cdc215cc719839db4331d5ac16f2e30792a.png";
import residenceRoomImage from "figma:asset/6eb9eeb6aaa2fe1f7e66adbcbb4d26ef4a9663ff.png";
import waitingAreaImage from "figma:asset/6303906557e5efdff6f80393db9917860248e999.png";

// Translation System
const translations = {
  he: {
    dir: "rtl",
    // Navigation
    backButton: "← חזרה",
    // Hero Section
    hero: {
      tagline1: "כשדלת אחת נסגרת",
      tagline2: "בית נפתח",
      ctaButton: "צרי איתנו קשר",
    },
    // Key Benefits
    benefits: {
      title: "היתרונות המרכזיים שלנו",
      benefit1:
        "סביבה תומכת המשלבת ערכים יהודיים להגשמה עצמית ולחיים מלאים ויציבים",
      benefit2: "תמיכה מקצועית וקהילתית לנשים במצבי סיכון",
      benefit3:
        "מסגרת בטוחה להעצמה וצמיחה אישית, המאפשרת בנייה של רשת חברתית משמעותית, מחזקת ועוטפת",
    },
    // Mission and Vision
    missionVision: {
      title: "החזון שמוביל והשליחות שמגשימה",
      missionTitle: "השליחות שלנו",
      missionText:
        "אנו מחוייבים לתת מקום בטוח לנשים ונערות במצבי מצוקה, תוך שמירה על ערכי התורה, האמונה והחסידות. מטרתינו הינה להעצים נשים לעתיד טוב יותר, עבורן ועבור משפחותיהן במתן כלים מעשיים ומשמעותיים לחיים עצמאיים.",
      visionTitle: "החזון שלנו",
      visionText:
        "לראות בכל אישה יכולת לממש את עולמה מתוך התחלה חדשה, תמיכה רגשית, כלים וטיפול מעשי בעולם התורני-יהודי.",
    },
    // Our Approach
    approach: {
      title: "דרכי הפעולה שלנו",
      method1:
        "תכנית 12 הצעדים לחיזוק והתמודדות עם אתגרי החיים",
      method2: "מגורים תומכים בסביבה קהילתית חרדית",
      method3:
        'סדנאות העצמה וטיפול קבוצתי לפיתוח כישורי חיים וחיזוק ה"אני" העצמי',
      method4: "שילוב בקהילה בקשרים חברתיים מתמשכים ובריאים",
    },
    // Unique Features
    uniqueFeatures: {
      title: "מה מייחד אותנו",
      feature1: "שילוב בקהילה כחלק מהתוכנית הטיפולית",
      feature2: "טיפול הולם את ערכי האמונה היהודית חרדית",
      feature3:
        "אנשי מקצוע מהשורה הראשונה מבלי לוותר על חיבור לקהילה",
      feature4: "תהליך הוליסטי, יעיל וקצר מועד",
      facilityTitle1: "חדרי טיפול מקצועיים",
      facilityDesc1: "סביבה רגועה ומקצועית לטיפולים",
      facilityTitle2: "חדרי מגורים נוחים",
      facilityDesc2: "מקום מגורים בטוח ונעים",
      facilityTitle3: "אזורי ישיבה משותפים",
      facilityDesc3: "מרחבים לפגישות ואירועים קהילתיים",
    },
    // Team Section
    team: {
      title: "הצוות שלנו",
      subtitle: "הצוות שמלווה אותך לאורך הדרך",
      description:
        "כל חברות הצוות שלנו עברו הכשרה מיוחדת להבנת הצרכים הייחודיים של הקהילה החרדית. אנחנו מאמינים שטיפול מקצועי ותמיכה רגשית חייבים להיות משולבים עם כבוד עמוק לערכי התורה והמסורת. הצוות שלנו כאן כדי ללוות אותך בכל שלב בדרך לחיים חדשים ומלאי משמעות.",
      ctaButton: "הכירו את הצוות המקצועי שלנו",
      // Team Page
      pageTitle: "הצוות המקצועי שלנו",
      sahar: {
        name: "סהר כהן",
        role: 'מנכ"לית העמותה',
        credentials: "M.S.W בעבודה סוציאלית",
      },
      tsilka: {
        name: "צילקה קרויזר",
        role: "רכזת הטיפול",
        credentials: "M.A בייעוץ חינוכי, זוגי ומשפחתי",
      },
      hani: {
        name: "הני קורניצר",
        role: "אחראית קשרי לקוחות",
        credentials: "תפעול ותחזוקה שוטפת",
      },
      instructors: {
        name: "המדריכות",
        role: "צוות המדריכות",
        credentials: "הכשרה בטיפול רגשי והוראה",
      },
    },
    // Patient Journey
    journey: {
      title: "תהליך קבלה וטיפול",
      step1Title: "קבלה והיכרות",
      step1Desc: "פגישת הכרות ראשונית והערכת המצב האישי",
      step2Title: "בניית תכנית טיפולית",
      step2Desc:
        "בניית תכנית טיפולית אישית וייחודית המותאמת לכל אחת ואחת",
      step3Title: "טיפול וסדנאות",
      step3Desc: "טיפול וסדנאות כטיפול קבוצתי",
    },
    // Target Audience
    targetAudience: {
      title: "קהל היעד המרכזי",
      audience1: "נשים ונערות במצבי מצוקה והתמודדות",
      audience2: "נשים ונערות המחפשות עתיד טוב יותר",
      audience3:
        "נשים ונערות הזקוקות לפיתוח כישורי חיים ואמון בעצמן וביכולתן",
      audience4:
        "נשים ונערות המחפשות התחלה חדשה עם תמיכה מקצועית וקהילתית",
    },
    // Inspirational Quote
    quote: {
      text: "כל אישה ראויה לבית שמאמין בה עוד לפני שהיא מאמינה בעצמה",
    },
    // Contact Section
    contact: {
      title: "דלת פתוחה ללב פתוח",
      subtitle:
        "אנחנו כאן בשבילך. פני אלינו בכל שאלה או בקשה לעזרה",
      phoneLabel: "טלפון",
      phoneNumber: "02-6402727",
      whatsappButton: "💬 וואטסאפ",
      addressLabel: "כתובת",
      addressText: "נריה הנביא 30/1 בית שמש",
      emailLabel: "מייל",
      emailText: "Beithachofesh@gmail.com",
      formTitle: "שלחי לנו הודעה",
      formNamePlaceholder: "שם מלא",
      formEmailPlaceholder: "מייל",
      formPhonePlaceholder: "טלפון",
      formMessagePlaceholder: "הודעה",
      formSubmitButton: "שלח/י פנייה",
    },
    // Success Popup
    successPopup: {
      title: "ההודעה נשלחה בהצלחה!",
      message:
        "תודה על פנייתך אלינו. אנחנו נחזור אליך בהקדם האפשרי עם כל המידע הנדרש.",
      buttonText: "מעולה!",
    },
    // Footer
    footer: {
      text: "פותח באהבה על ידי",
      linkText: "הדר דיגיטל",
    },
  },
  en: {
    dir: "ltr",
    // Navigation
    backButton: "← Back",
    // Hero Section
    hero: {
      tagline1: "When one door closes",
      tagline2: "A home opens",
      ctaButton: "Contact Us",
    },
    // Key Benefits
    benefits: {
      title: "Our Core Benefits",
      benefit1:
        "A supportive environment that integrates Jewish values for self-fulfillment and a full, stable life",
      benefit2:
        "Professional and community support for women at risk",
      benefit3:
        "A safe framework for empowerment and personal growth, enabling the building of a meaningful, strengthening, and supportive social network",
    },
    // Mission and Vision
    missionVision: {
      title:
        "The Vision That Leads and the Mission That Fulfills",
      missionTitle: "Our Mission",
      missionText:
        "We are committed to providing a safe place for women and girls in distress, while preserving the values of Torah, faith, and Hasidism. Our goal is to empower women toward a better future, for themselves and their families, by providing practical and meaningful tools for independent living.",
      visionTitle: "Our Vision",
      visionText:
        "To see every woman capable of fulfilling her world through a fresh start, emotional support, tools, and practical treatment in the Torah-observant Jewish world.",
    },
    // Our Approach
    approach: {
      title: "Our Methods of Action",
      method1:
        "The 12-step program for strengthening and coping with life's challenges",
      method2:
        "Supportive housing in an ultra-Orthodox community environment",
      method3:
        "Empowerment workshops and group therapy for developing life skills and strengthening the self",
      method4:
        "Community integration with ongoing and healthy social relationships",
    },
    // Unique Features
    uniqueFeatures: {
      title: "What Makes Us Unique",
      feature1:
        "Community integration as part of the therapeutic program",
      feature2:
        "Treatment aligned with ultra-Orthodox Jewish faith values",
      feature3:
        "Top-tier professionals without compromising community connection",
      feature4: "Holistic, effective, and short-term process",
      facilityTitle1: "Professional Treatment Rooms",
      facilityDesc1:
        "A calm and professional environment for treatments",
      facilityTitle2: "Comfortable Residential Rooms",
      facilityDesc2: "A safe and pleasant living space",
      facilityTitle3: "Shared Seating Areas",
      facilityDesc3: "Spaces for meetings and community events",
    },
    // Team Section
    team: {
      title: "Our Team",
      subtitle: "The team that accompanies you along the way",
      description:
        "All of our team members have undergone special training to understand the unique needs of the ultra-Orthodox community. We believe that professional treatment and emotional support must be combined with deep respect for Torah values and tradition. Our team is here to accompany you at every step toward a new and meaningful life.",
      ctaButton: "Meet Our Professional Team",
      // Team Page
      pageTitle: "Our Professional Team",
      sahar: {
        name: "Sahar Cohen",
        role: "CEO of the Organization",
        credentials: "M.S.W in Social Work",
      },
      tsilka: {
        name: "Tsilka Kreuzer",
        role: "Treatment Coordinator",
        credentials:
          "M.A in Educational, Couple, and Family Counseling",
      },
      hani: {
        name: "Hani Kornitzer",
        role: "Client Relations Manager",
        credentials: "Operations and ongoing maintenance",
      },
      instructors: {
        name: "The Instructors",
        role: "Instructor Team",
        credentials:
          "Training in emotional treatment and teaching",
      },
    },
    // Patient Journey
    journey: {
      title: "Admission and Treatment Process",
      step1Title: "Admission and Introduction",
      step1Desc:
        "Initial meeting and personal situation assessment",
      step2Title: "Building a Treatment Plan",
      step2Desc:
        "Building a personalized and unique treatment plan tailored to each individual",
      step3Title: "Treatment and Workshops",
      step3Desc: "Treatment and workshops as group therapy",
    },
    // Target Audience
    targetAudience: {
      title: "Our Main Target Audience",
      audience1:
        "Women and girls in distress and coping situations",
      audience2: "Women and girls seeking a better future",
      audience3:
        "Women and girls in need of developing life skills and self-confidence in their abilities",
      audience4:
        "Women and girls seeking a fresh start with professional and community support",
    },
    // Inspirational Quote
    quote: {
      text: "Every woman deserves a home that believes in her even before she believes in herself",
    },
    // Contact Section
    contact: {
      title: "An Open Door to an Open Heart",
      subtitle:
        "We are here for you. Reach out to us with any question or request for help",
      phoneLabel: "Phone",
      phoneNumber: "02-6402727",
      whatsappButton: "💬 WhatsApp",
      addressLabel: "Address",
      addressText: "Neriya HaNavi 30/1, Beit Shemesh",
      emailLabel: "Email",
      emailText: "Beithachofesh@gmail.com",
      formTitle: "Send Us a Message",
      formNamePlaceholder: "Full Name",
      formEmailPlaceholder: "Email",
      formPhonePlaceholder: "Phone",
      formMessagePlaceholder: "Message",
      formSubmitButton: "Submit Request",
    },
    // Success Popup
    successPopup: {
      title: "Message Sent Successfully!",
      message:
        "Thank you for reaching out to us. We will get back to you as soon as possible with all the required information.",
      buttonText: "Great!",
    },
    // Footer
    footer: {
      text: "Developed with love by",
      linkText: "Hadar Digital",
    },
  },
};

// רכיב אנימצית טקסט מתמלא
function TypewriterText({
  text,
  delay = 0,
  className = "",
  showCursor = true,
}: {
  text: string;
  delay?: number;
  className?: string;
  showCursor?: boolean;
}) {
  const [displayText, setDisplayText] = useState("");
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    if (!isInView) return;

    let currentIndex = 0;
    const timer = setInterval(() => {
      if (currentIndex <= text.length) {
        setDisplayText(text.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(timer);
      }
    }, 50);

    return () => clearInterval(timer);
  }, [text, isInView]);

  return (
    <motion.span
      className={className}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      onViewportEnter={() => setIsInView(true)}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
    >
      {displayText}
      {showCursor && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.8, repeat: Infinity }}
          className="inline-block w-0.5 h-6 bg-current ml-1"
        />
      )}
    </motion.span>
  );
}

// רכיב אנימצית טקסט מתמלא בצבע
function FillText({
  children,
  delay = 0,
}: {
  children: string;
  delay?: number;
}) {
  return (
    <motion.span
      className="relative inline-block"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8, delay }}
      viewport={{ once: true }}
    >
      <motion.span
        className="absolute inset-0 bg-gradient-to-r from-teal-300 to-cyan-300 bg-clip-text text-transparent"
        initial={{ width: "0%" }}
        whileInView={{ width: "100%" }}
        transition={{ duration: 2, delay: delay + 0.5 }}
        viewport={{ once: true }}
        style={{ overflow: "hidden", whiteSpace: "nowrap" }}
      >
        {children}
      </motion.span>
      <span className="opacity-30">{children}</span>
    </motion.span>
  );
}

// רכיב אנימצית מילים זוהרות
function GlowingWords({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const words = text.split(" ");

  return (
    <span className={className}>
      {words.map((word, index) => (
        <motion.span
          key={index}
          className="inline-block mr-2 relative"
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 0.6,
            delay: index * 0.1,
            ease: "easeOut",
          }}
          viewport={{ once: true }}
          whileHover={{
            scale: 1.05,
            textShadow: "0 0 20px rgba(255,255,255,0.8)",
          }}
        >
          <motion.span
            animate={{
              textShadow: [
                "0 0 5px rgba(255,255,255,0.5)",
                "0 0 15px rgba(255,255,255,0.8)",
                "0 0 5px rgba(255,255,255,0.5)",
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: index * 0.2,
            }}
          >
            {word}
          </motion.span>
        </motion.span>
      ))}
    </span>
  );
}

// רכיב אנימציית scroll reveal למילים
function ScrollRevealText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const words = text.split(" ");

  return (
    <div className={className}>
      {words.map((word, index) => (
        <motion.div
          key={index}
          className="inline-block mr-2 overflow-hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.1, delay: index * 0.05 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-block"
            initial={{ y: "100%" }}
            whileInView={{ y: "0%" }}
            transition={{
              duration: 0.8,
              delay: index * 0.05,
              ease: [0.23, 1, 0.32, 1],
            }}
            viewport={{ once: true }}
          >
            {word}
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}

// רכיב איקון מתקדם עם אנימציות מגניבות
function DrawingIcon({
  IconComponent,
  className = "",
  delay = 0,
}: {
  IconComponent: any;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={`${className} relative group cursor-pointer`}
      initial={{ scale: 0, opacity: 0, rotateY: -180 }}
      whileInView={{ scale: 1, opacity: 1, rotateY: 0 }}
      transition={{
        duration: 1.2,
        delay,
        type: "spring",
        stiffness: 200,
      }}
      viewport={{ once: true }}
      whileHover={{
        scale: 1.2,
        rotateY: 360,
        rotateZ: 15,
        filter: "drop-shadow(0 0 20px rgba(20, 184, 166, 0.6))",
      }}
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* שכבת רקע מרחפת */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-teal-400 via-cyan-400 to-teal-500 rounded-full opacity-20 blur-md"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{
          scale: [0, 1.5, 1],
          opacity: [0, 0.4, 0.2],
        }}
        transition={{ duration: 2, delay: delay + 0.3 }}
        viewport={{ once: true }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.2, 0.4, 0.2],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* שכבת אור פנימית */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-white/30 via-teal-200/50 to-cyan-200/50 rounded-full"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, delay: delay + 0.6 }}
        viewport={{ once: true }}
        animate={{
          background: [
            "radial-gradient(circle, rgba(255,255,255,0.3) 0%, rgba(20,184,166,0.5) 50%, rgba(6,182,212,0.5) 100%)",
            "radial-gradient(circle, rgba(6,182,212,0.3) 0%, rgba(255,255,255,0.5) 50%, rgba(20,184,166,0.5) 100%)",
            "radial-gradient(circle, rgba(20,184,166,0.3) 0%, rgba(6,182,212,0.5) 50%, rgba(255,255,255,0.5) 100%)",
          ],
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      {/* האייקון עצמו */}
      <motion.div
        className="relative z-10"
        initial={{
          scale: 0,
          filter: "hue-rotate(0deg) brightness(1)",
        }}
        whileInView={{
          scale: 1,
          filter: "hue-rotate(0deg) brightness(1)",
        }}
        transition={{ duration: 1.5, delay: delay + 0.8 }}
        viewport={{ once: true }}
        animate={{
          filter: [
            "hue-rotate(0deg) brightness(1) saturate(1)",
            "hue-rotate(20deg) brightness(1.2) saturate(1.3)",
            "hue-rotate(-10deg) brightness(1.1) saturate(1.1)",
            "hue-rotate(0deg) brightness(1) saturate(1)",
          ],
        }}
        transition={{ duration: 5, repeat: Infinity }}
        whileHover={{
          scale: 1.1,
          filter:
            "hue-rotate(45deg) brightness(1.5) saturate(1.5) drop-shadow(0 0 15px rgba(255,255,255,0.8))",
        }}
      >
        <IconComponent className="w-full h-full relative z-10" />

        {/* אפקט קווי אנרגיה */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
        >
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-0.5 h-6 bg-gradient-to-t from-transparent via-white to-transparent"
              style={{
                left: "50%",
                top: "50%",
                transformOrigin: "center bottom",
                transform: `rotate(${i * 60}deg) translateY(-20px)`,
              }}
              animate={{
                scaleY: [0, 1, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.1,
              }}
            />
          ))}
        </motion.div>
      </motion.div>

      {/* פרטיקלים מרחפים */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-white/70 rounded-full"
          style={{
            left: `${30 + i * 20}%`,
            top: `${20 + i * 15}%`,
          }}
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
            opacity: [0, 1, 0],
            scale: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: delay + i * 0.5,
          }}
        />
      ))}
    </motion.div>
  );
}

// רכיב פופ אפ הצלחה
function SuccessPopup({
  isVisible,
  onClose,
  t,
}: {
  isVisible: boolean;
  onClose: () => void;
  t: typeof translations.he | typeof translations.en;
}) {
  if (!isVisible) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-white rounded-3xl p-8 max-w-md mx-4 shadow-2xl relative overflow-hidden"
        initial={{ scale: 0, rotate: -10, y: 100 }}
        animate={{ scale: 1, rotate: 0, y: 0 }}
        exit={{ scale: 0, rotate: 10, y: -100 }}
        transition={{
          type: "spring",
          damping: 20,
          stiffness: 300,
          duration: 0.6,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* אנימציית רקע מתחלפת */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-teal-100 via-cyan-50 to-teal-100 opacity-50"
          animate={{
            background: [
              "linear-gradient(135deg, #ccfbf1 0%, #f0fdfa 50%, #ccfbf1 100%)",
              "linear-gradient(135deg, #e6fffa 0%, #ccfbf1 50%, #e6fffa 100%)",
              "linear-gradient(135deg, #ccfbf1 0%, #f0fdfa 50%, #ccfbf1 100%)",
            ],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        {/* אלמנטים צפים ברקע */}
        <motion.div
          className="absolute top-4 right-4 w-8 h-8 bg-teal-300 rounded-full opacity-30"
          animate={{
            scale: [1, 1.5, 1],
            x: [0, 10, 0],
            y: [0, -10, 0],
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-4 left-4 w-6 h-6 bg-cyan-300 rounded-full opacity-40"
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, -8, 0],
            y: [0, 8, 0],
          }}
          transition={{ duration: 5, repeat: Infinity }}
        />

        <div className="relative z-10 text-center">
          <motion.div
            className="w-20 h-20 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
              delay: 0.3,
              duration: 0.8,
              type: "spring",
              stiffness: 200,
            }}
          >
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                filter: [
                  "drop-shadow(0 0 5px rgba(255,255,255,0.3))",
                  "drop-shadow(0 0 15px rgba(255,255,255,0.6))",
                  "drop-shadow(0 0 5px rgba(255,255,255,0.3))",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <CheckCircle className="w-10 h-10 text-white" />
            </motion.div>
          </motion.div>

          <motion.h3
            className="text-2xl mb-4 text-gray-800"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            {t.successPopup.title}
          </motion.h3>

          <motion.p
            className="text-gray-600 mb-6 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            {t.successPopup.message}
          </motion.p>

          <motion.button
            onClick={onClose}
            className="bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white px-8 py-3 rounded-full shadow-lg relative overflow-hidden group transition-all duration-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            whileHover={{
              scale: 1.05,
              boxShadow:
                "0 10px 25px -5px rgba(20, 184, 166, 0.4)",
            }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.span
              className="relative z-10"
              animate={{
                textShadow: [
                  "0 0 0px rgba(255,255,255,0)",
                  "0 0 10px rgba(255,255,255,0.5)",
                  "0 0 0px rgba(255,255,255,0)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {t.successPopup.buttonText}
            </motion.span>
            <motion.div
              className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20"
              transition={{ duration: 0.3 }}
            />
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// רכיב טקסט ריק שמתמלא בגלילה
function OutlineFillingText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const { scrollYProgress } = useScroll();
  const fillProgress = useTransform(
    scrollYProgress,
    [0.6, 0.9],
    [0, 1],
  );

  return (
    <motion.span
      className={`relative inline-block ${className}`}
      style={{
        WebkitTextStroke: "2px currentColor",
        WebkitTextFillColor: "transparent",
      }}
    >
      <motion.span
        className="absolute inset-0"
        style={{
          WebkitTextFillColor: "currentColor",
          clipPath: useTransform(
            fillProgress,
            (progress) =>
              `inset(0 ${100 - progress * 100}% 0 0)`,
          ),
        }}
      >
        {text}
      </motion.span>
      {text}
    </motion.span>
  );
}

// רכיב אלמנט צף ברקע
function FloatingElement({
  delay = 0,
  duration = 20,
  size = 20,
  position = { left: "10%", top: "20%" },
}: {
  delay?: number;
  duration?: number;
  size?: number;
  position?: { left: string; top: string };
}) {
  return (
    <motion.div
      className="absolute rounded-full opacity-20"
      style={{
        width: size,
        height: size,
        background: `linear-gradient(45deg, #14b8a6, #06b6d4)`,
        left: position.left,
        top: position.top,
      }}
      animate={{
        y: [0, -30, 0],
        x: [0, 15, 0],
        opacity: [0.2, 0.5, 0.2],
        scale: [1, 1.2, 1],
      }}
      transition={{
        duration,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      }}
    />
  );
}

export default function App() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentPage, setCurrentPage] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] =
    useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [language, setLanguage] = useState<"he" | "en">("he");
  const { scrollY } = useScroll();
  const navbarOpacity = useTransform(
    scrollY,
    [0, 100],
    [0.7, 0.95],
  );

  const t = translations[language];
  const centerImages = [
    centerImage1,
    centerImage2,
    centerImage3,
  ];

  useEffect(() => {
    setIsVisible(true);

    // Handle browser navigation
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path === "/team") {
        setCurrentPage("team");
      } else {
        setCurrentPage("home");
      }
    };

    // בדוק מצב ראשוני
    if (window.location.pathname === "/team") {
      setCurrentPage("team");
    }

    window.addEventListener("popstate", handlePopState);
    return () =>
      window.removeEventListener("popstate", handlePopState);
  }, []);

  // הוק להחלפת תמונות בהדר
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(
        (prevIndex) => (prevIndex + 1) % centerImages.length,
      );
    }, 6000); // החלפה כל 6 שניות

    return () => clearInterval(interval);
  }, [centerImages.length]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccessPopup(true);
    setTimeout(() => {
      setShowSuccessPopup(false);
    }, 4000);
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navigateToTeam = () => {
    window.history.pushState({}, "", "/team");
    setCurrentPage("team");
    window.scrollTo(0, 0);
  };

  const navigateToHome = () => {
    window.history.pushState({}, "", "/");
    setCurrentPage("home");
    // גלול לסקשן הצוות במקום לתחילת העמוד
    setTimeout(() => {
      const teamSection =
        document.getElementById("team-section");
      if (teamSection) {
        teamSection.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "he" ? "en" : "he"));
  };

  // רכיב עמוד הצוות
  const TeamPage = () => (
    <div
      className="min-h-screen bg-gradient-to-b from-teal-50 to-cyan-100"
      dir={t.dir}
    >
      {/* כפתור חזרה */}
      <motion.button
        onClick={navigateToHome}
        className={`fixed top-6 z-50 bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 ${language === "he" ? "right-6" : "left-6"}`}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <span className="text-teal-600 text-lg">
          {t.backButton}
        </span>
      </motion.button>

      {/* Language switcher */}
      <motion.button
        onClick={toggleLanguage}
        className={`fixed top-6 z-50 bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 ${language === "he" ? "left-6" : "right-6"}`}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <Globe className="w-5 h-5 text-teal-600" />
        <span className="text-teal-600">
          {language === "he" ? "EN" : "עב"}
        </span>
      </motion.button>

      {/* כותרת העמוד */}
      <section className="pt-32 pb-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.h1
            className={`text-4xl md:text-5xl mb-6 text-gray-800 ${language === "he" ? "text-right" : "text-left"}`}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
              {t.team.pageTitle}
            </span>
          </motion.h1>
        </div>

        {/* קוביות הצוות */}
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* סהר כהן */}
            <div
              className={`bg-white p-6 rounded-2xl shadow-lg border-4 border-teal-400 relative overflow-hidden group ${language === "he" ? "border-r-4" : "border-l-4"}`}
            >
              <div
                className={`absolute top-0 w-2 h-full bg-gradient-to-b from-teal-400 to-teal-600 ${language === "he" ? "right-0" : "left-0"}`}
              />

              <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden shadow-lg">
                <img
                  src={saharImage}
                  alt={t.team.sahar.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <h3
                className={`text-xl mb-2 text-teal-700 ${language === "he" ? "text-right" : "text-left"}`}
              >
                {t.team.sahar.name}
              </h3>

              <p
                className={`text-teal-600 mb-2 font-medium ${language === "he" ? "text-right" : "text-left"}`}
              >
                {t.team.sahar.role}
              </p>

              <p
                className={`text-teal-500 text-sm ${language === "he" ? "text-right" : "text-left"}`}
              >
                {t.team.sahar.credentials}
              </p>
            </div>

            {/* צילקה קרויזר */}
            <div
              className={`bg-white p-6 rounded-2xl shadow-lg border-4 border-cyan-400 relative overflow-hidden group ${language === "he" ? "border-r-4" : "border-l-4"}`}
            >
              <div
                className={`absolute top-0 w-2 h-full bg-gradient-to-b from-cyan-400 to-cyan-600 ${language === "he" ? "right-0" : "left-0"}`}
              />

              <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden shadow-lg">
                <img
                  src={tsilkaImage}
                  alt={t.team.tsilka.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <h3
                className={`text-xl mb-2 text-cyan-700 ${language === "he" ? "text-right" : "text-left"}`}
              >
                {t.team.tsilka.name}
              </h3>

              <p
                className={`text-cyan-600 mb-2 font-medium ${language === "he" ? "text-right" : "text-left"}`}
              >
                {t.team.tsilka.role}
              </p>

              <p
                className={`text-cyan-500 text-sm ${language === "he" ? "text-right" : "text-left"}`}
              >
                {t.team.tsilka.credentials}
              </p>
            </div>

            {/* הני קורניצר */}
            <div
              className={`bg-white p-6 rounded-2xl shadow-lg border-4 border-teal-400 relative overflow-hidden group ${language === "he" ? "border-r-4" : "border-l-4"}`}
            >
              <div
                className={`absolute top-0 w-2 h-full bg-gradient-to-b from-teal-400 to-teal-600 ${language === "he" ? "right-0" : "left-0"}`}
              />

              <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden shadow-lg">
                <img
                  src={haniImage}
                  alt={t.team.hani.name}
                  className="w-full h-full object-cover object-top"
                  style={{ objectPosition: "center 20%" }}
                />
              </div>

              <h3
                className={`text-xl mb-2 text-teal-700 ${language === "he" ? "text-right" : "text-left"}`}
              >
                {t.team.hani.name}
              </h3>

              <p
                className={`text-teal-600 mb-2 font-medium ${language === "he" ? "text-right" : "text-left"}`}
              >
                {t.team.hani.role}
              </p>

              <p
                className={`text-teal-500 text-sm ${language === "he" ? "text-right" : "text-left"}`}
              >
                {t.team.hani.credentials}
              </p>
            </div>

            {/* המדריכות */}
            <div
              className={`bg-white p-6 rounded-2xl shadow-lg border-4 border-cyan-400 relative overflow-hidden group ${language === "he" ? "border-r-4" : "border-l-4"}`}
            >
              <div
                className={`absolute top-0 w-2 h-full bg-gradient-to-b from-cyan-400 to-cyan-600 ${language === "he" ? "right-0" : "left-0"}`}
              />

              <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden shadow-lg">
                <img
                  src={instructorsImage}
                  alt={t.team.instructors.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <h3
                className={`text-xl mb-2 text-cyan-700 ${language === "he" ? "text-right" : "text-left"}`}
              >
                {t.team.instructors.name}
              </h3>

              <p
                className={`text-cyan-600 mb-2 font-medium ${language === "he" ? "text-right" : "text-left"}`}
              >
                {t.team.instructors.role}
              </p>

              <p
                className={`text-cyan-500 text-sm ${language === "he" ? "text-right" : "text-left"}`}
              >
                {t.team.instructors.credentials}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  // אם אנחנו בעמוד הצוות, נציג אותו
  if (currentPage === "team") {
    return <TeamPage />;
  }

  return (
    <div
      className="min-h-screen bg-gradient-to-b from-teal-50 to-cyan-100 relative overflow-hidden"
      dir={t.dir}
    >
      {/* Language switcher - fixed button */}
      <motion.button
        onClick={toggleLanguage}
        className={`fixed top-6 z-50 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 ${language === "he" ? "left-6" : "right-6"}`}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <Globe className="w-5 h-5 text-teal-600" />
        <span className="text-teal-600">
          {language === "he" ? "EN" : "עב"}
        </span>
      </motion.button>

      {/* כפתור וואטסאפ קבוע */}
      <motion.a
        href="https://wa.me/97226402727"
        target="_blank"
        rel="noopener noreferrer"
        className={`fixed bottom-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full shadow-lg flex items-center justify-center text-white ${language === "he" ? "right-6" : "left-6"}`}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: 2 }}
        whileHover={{
          scale: 1.15,
          boxShadow:
            "0 15px 35px -8px rgba(34, 197, 94, 0.8), 0 0 25px rgba(255, 255, 255, 0.5)",
        }}
        whileTap={{ scale: 0.95 }}
        style={{
          background:
            "linear-gradient(135deg, #25D366 0%, #128C7E 100%)",
        }}
      >
        <svg
          className="w-8 h-8 fill-current"
          viewBox="0 0 24 24"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </motion.a>

      {/* Floating Background Elements */}
      <FloatingElement
        delay={0}
        duration={20}
        size={20}
        position={{ left: "5%", top: "10%" }}
      />
      <FloatingElement
        delay={2}
        duration={25}
        size={15}
        position={{ left: "90%", top: "20%" }}
      />
      <FloatingElement
        delay={4}
        duration={18}
        size={30}
        position={{ left: "20%", top: "80%" }}
      />
      <FloatingElement
        delay={6}
        duration={22}
        size={25}
        position={{ left: "80%", top: "70%" }}
      />
      <FloatingElement
        delay={8}
        duration={15}
        size={18}
        position={{ left: "60%", top: "30%" }}
      />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {centerImages.map((image, index) => (
            <motion.div
              key={index}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{
                opacity: index === currentImageIndex ? 1 : 0,
              }}
              transition={{
                duration: 2.0,
                ease: [0.25, 0.1, 0.25, 1],
              }}
            >
              <motion.img
                src={image}
                alt={`Center space ${index + 1} - Supporting and welcoming environment`}
                className="w-full h-full object-cover"
                initial={{ scale: 1.01 }}
                animate={
                  index === currentImageIndex
                    ? {
                        scale: 1,
                      }
                    : {
                        scale: 1.01,
                      }
                }
                transition={{
                  duration: 2.2,
                  ease: [0.23, 1, 0.32, 1],
                }}
              />
            </motion.div>
          ))}

          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60"></div>

          {/* אינדיקטורים לתמונות */}
          <motion.div
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2 }}
          >
            {centerImages.map((_, index) => (
              <motion.button
                key={index}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentImageIndex
                    ? "bg-white shadow-lg"
                    : "bg-white/50 hover:bg-white/70"
                }`}
                onClick={() => setCurrentImageIndex(index)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                animate={{
                  scale: index === currentImageIndex ? 1.2 : 1,
                  boxShadow:
                    index === currentImageIndex
                      ? "0 0 20px rgba(255,255,255,0.8)"
                      : "0 0 5px rgba(255,255,255,0.3)",
                }}
                transition={{ duration: 0.3 }}
              />
            ))}
          </motion.div>
        </div>

        <motion.div
          className="relative z-10 text-center px-6 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.div
            className="mb-8 relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            {/* רקע קטן מאחורי הלוגו בלבד */}
            <motion.div
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/25 backdrop-blur-md rounded-3xl shadow-2xl"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.4 }}
              style={{
                width: "300px",
                height: "180px",
                zIndex: 5,
              }}
            />

            {/* אפקט אור מסביב ללוגו */}
            <motion.div
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                width: "320px",
                height: "200px",
                background:
                  "radial-gradient(ellipse, rgba(255,255,255,0.3) 0%, transparent 70%)",
                zIndex: 6,
              }}
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />

            {/* אפקט אור עובר על הלוגו */}
            <motion.div
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-3xl"
              style={{
                width: "320px",
                height: "200px",
                zIndex: 7,
              }}
            >
              <motion.div
                className="absolute top-0 h-full"
                style={{
                  width: "120px",
                  background:
                    "linear-gradient(90deg, transparent 0%, rgba(133,192,186,0.5) 20%, rgba(255,255,255,0.8) 50%, rgba(133,192,186,0.5) 80%, transparent 100%)",
                  boxShadow:
                    "0 0 40px rgba(133,192,186,0.8), 0 0 20px rgba(255,255,255,0.6)",
                  filter: "blur(3px)",
                }}
                animate={{
                  x: ["-150px", "350px"],
                }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "linear",
                  repeatDelay: 1.5,
                }}
              />
            </motion.div>

            <motion.img
              src={logoImage}
              alt="Beit HaChofesh - Logo"
              className="w-64 h-40 mx-auto object-contain relative"
              style={{
                filter:
                  "drop-shadow(0 8px 25px rgba(0,0,0,0.4))",
                zIndex: 10,
              }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              animate={{
                filter: [
                  "drop-shadow(0 8px 25px rgba(0,0,0,0.4)) brightness(1)",
                  "drop-shadow(0 12px 35px rgba(20,184,166,0.3)) brightness(1.1)",
                  "drop-shadow(0 8px 25px rgba(0,0,0,0.4)) brightness(1)",
                ],
              }}
              transition={{
                filter: { duration: 4, repeat: Infinity },
              }}
            />

            {/* פרטיקלים זוהרים מסביב ללוגו */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-white/70 rounded-full"
                style={{
                  left: `${45 + Math.cos((i * 45 * Math.PI) / 180) * 140}px`,
                  top: `${50 + Math.sin((i * 45 * Math.PI) / 180) * 80}px`,
                  zIndex: 8,
                }}
                animate={{
                  scale: [0.5, 1.2, 0.5],
                  opacity: [0.3, 1, 0.3],
                  y: [0, -20, 0],
                  x: [
                    0,
                    Math.cos((i * 45 * Math.PI) / 180) * 10,
                    0,
                  ],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.3,
                  ease: "easeInOut",
                }}
              />
            ))}
          </motion.div>

          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl mb-6 text-white drop-shadow-lg"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{ textShadow: "0 4px 8px rgba(0,0,0,0.7)" }}
          >
            <motion.span
              className="block leading-tight"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
            >
              <TypewriterText
                text={t.hero.tagline1}
                delay={0.8}
                className="text-white"
                showCursor={false}
              />
            </motion.span>
            <motion.span
              className="bg-gradient-to-r from-teal-300 to-cyan-300 bg-clip-text text-transparent block"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 1.5 }}
            >
              <FillText delay={2}>{t.hero.tagline2}</FillText>
            </motion.span>
          </motion.h1>

          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <motion.button
              onClick={scrollToContact}
              className="bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white px-12 py-5 rounded-full shadow-2xl transition-all duration-300 text-xl"
              whileHover={{
                scale: 1.05,
                boxShadow:
                  "0 25px 50px -12px rgba(20, 184, 166, 0.4)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="flex items-center gap-3">
                <Sparkles className="w-6 h-6" />
                {t.hero.ctaButton}
              </span>
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div
          className="absolute top-20 right-20 w-20 h-20 bg-teal-300/20 rounded-full backdrop-blur-sm"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 left-20 w-16 h-16 bg-cyan-300/20 rounded-full backdrop-blur-sm"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{ duration: 5, repeat: Infinity }}
        />
      </section>

      {/* Key Benefits */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src={handsImage}
            alt="Helping hands - Symbol of support and hope"
            className="w-full h-full object-cover"
          />
        </div>
        <motion.div
          className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-teal-500 via-cyan-500 to-teal-400"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1.5 }}
          viewport={{ once: true }}
        />

        <div className="max-w-6xl mx-auto px-6">
          <motion.h2
            className="text-3xl md:text-4xl text-center mb-16 text-gray-800"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.span
              animate={{
                backgroundPosition: [
                  "0% 50%",
                  "100% 50%",
                  "0% 50%",
                ],
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="bg-gradient-to-r from-teal-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent bg-[length:200%_100%]"
            >
              {t.benefits.title}
            </motion.span>
          </motion.h2>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <motion.div
              initial={{ opacity: 0, y: 80, rotateX: 45 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.05,
                rotateY: 5,
                boxShadow:
                  "0 25px 50px -12px rgba(20, 184, 166, 0.25)",
              }}
              className="perspective-1000"
            >
              <div className="bg-gradient-to-br from-teal-50 to-teal-100 border-none shadow-lg hover:shadow-xl transition-all duration-500 rounded-2xl relative overflow-hidden group">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-teal-200/50 to-transparent opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.3 }}
                />
                <div className="p-8 text-center relative z-10">
                  <div className="mb-4">
                    <DrawingIcon
                      IconComponent={Heart}
                      className="w-12 h-12 text-teal-500 mx-auto"
                      delay={0.2}
                    />
                  </div>
                  <p
                    className={`text-gray-700 leading-relaxed ${language === "he" ? "text-right" : "text-left"}`}
                  >
                    {t.benefits.benefit1}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 80, rotateX: 45 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.05,
                rotateY: -5,
                boxShadow:
                  "0 25px 50px -12px rgba(6, 182, 212, 0.25)",
              }}
            >
              <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 border-none shadow-lg hover:shadow-xl transition-all duration-500 rounded-2xl relative overflow-hidden group">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-cyan-200/50 to-transparent opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.3 }}
                />
                <div className="p-8 text-center relative z-10">
                  <div className="mb-4">
                    <DrawingIcon
                      IconComponent={Users}
                      className="w-12 h-12 text-cyan-500 mx-auto"
                      delay={0.4}
                    />
                  </div>
                  <p
                    className={`text-gray-700 leading-relaxed ${language === "he" ? "text-right" : "text-left"}`}
                  >
                    {t.benefits.benefit2}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 80, rotateX: 45 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.05,
                rotateY: 5,
                boxShadow:
                  "0 25px 50px -12px rgba(15, 118, 110, 0.25)",
              }}
            >
              <div className="bg-gradient-to-br from-teal-100 to-teal-200 border-none shadow-lg hover:shadow-xl transition-all duration-500 rounded-2xl relative overflow-hidden group">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-teal-300/50 to-transparent opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.3 }}
                />
                <div className="p-8 text-center relative z-10">
                  <div className="mb-4">
                    <DrawingIcon
                      IconComponent={Shield}
                      className="w-12 h-12 text-teal-600 mx-auto"
                      delay={0.6}
                    />
                  </div>
                  <p
                    className={`text-gray-700 leading-relaxed ${language === "he" ? "text-right" : "text-left"}`}
                  >
                    {t.benefits.benefit3}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className="absolute top-20 right-10 w-20 h-20 bg-teal-200 rounded-full opacity-50"
          animate={{
            scale: [1, 1.5, 1],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 left-10 w-16 h-16 bg-cyan-200 rounded-full opacity-50"
          animate={{
            scale: [1.5, 1, 1.5],
          }}
          transition={{ duration: 6, repeat: Infinity }}
        />
      </section>

      {/* Mission and Vision */}
      <section className="py-20 bg-gradient-to-r from-teal-100 to-cyan-100 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <motion.h2
            className="text-3xl md:text-4xl text-center mb-16 text-gray-800"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {t.missionVision.title}
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              className="bg-white/70 backdrop-blur-sm p-8 rounded-2xl shadow-lg"
              initial={{ opacity: 0, x: -100, rotateY: -45 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.02,
                boxShadow:
                  "0 20px 40px -12px rgba(20, 184, 166, 0.25)",
              }}
            >
              <motion.h3
                className={`text-2xl mb-6 text-teal-700 border-b-2 border-teal-300 pb-3 ${language === "he" ? "text-right" : "text-left"}`}
                animate={{
                  borderColor: [
                    "#14b8a6",
                    "#06b6d4",
                    "#14b8a6",
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                {t.missionVision.missionTitle}
              </motion.h3>
              <p
                className={`text-gray-700 leading-relaxed ${language === "he" ? "text-right" : "text-left"}`}
              >
                {t.missionVision.missionText}
              </p>
            </motion.div>

            <motion.div
              className="bg-white/70 backdrop-blur-sm p-8 rounded-2xl shadow-lg"
              initial={{ opacity: 0, x: 100, rotateY: 45 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.02,
                boxShadow:
                  "0 20px 40px -12px rgba(6, 182, 212, 0.25)",
              }}
            >
              <motion.h3
                className={`text-2xl mb-6 text-cyan-700 border-b-2 border-cyan-300 pb-3 relative z-10 ${language === "he" ? "text-right" : "text-left"}`}
                animate={{
                  borderColor: [
                    "#06b6d4",
                    "#14b8a6",
                    "#06b6d4",
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                {t.missionVision.visionTitle}
              </motion.h3>
              <div
                className={`relative z-10 ${language === "he" ? "text-right" : "text-left"}`}
              >
                <p className="text-gray-700 leading-relaxed">
                  {t.missionVision.visionText}
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-teal-300 to-cyan-300 rounded-full opacity-20"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-white relative overflow-hidden">
        {/* תמונת רקע עדינה */}
        <div className="absolute inset-0 opacity-8">
          <img
            src={therapyRoomImage}
            alt="Professional and pleasant therapy room"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <motion.h2
            className="text-3xl md:text-4xl text-center mb-16 text-gray-800"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {t.approach.title}
          </motion.h2>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, staggerChildren: 0.2 }}
            viewport={{ once: true }}
          >
            {[
              t.approach.method1,
              t.approach.method2,
              t.approach.method3,
              t.approach.method4,
            ].map((method, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60, rotateX: 30 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.1 * (index + 1),
                }}
                viewport={{ once: true }}
                whileHover={{
                  scale: 1.03,
                  rotateY: 5,
                  boxShadow:
                    "0 20px 40px -12px rgba(20, 184, 166, 0.25)",
                }}
              >
                <div
                  className={`bg-gradient-to-br ${index % 2 === 0 ? "from-teal-50 to-teal-100" : "from-cyan-50 to-cyan-100"} border-none shadow-lg hover:shadow-xl transition-all duration-500 rounded-2xl relative overflow-hidden group`}
                >
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${index % 2 === 0 ? "from-teal-200/50" : "from-cyan-200/50"} to-transparent opacity-0 group-hover:opacity-100`}
                    transition={{ duration: 0.3 }}
                  />
                  <div className="p-8 relative z-10">
                    <div className="flex items-center mb-4">
                      <motion.div
                        className={`w-4 h-4 ${index % 2 === 0 ? "bg-teal-500" : "bg-cyan-500"} rounded-full ${language === "he" ? "ml-3" : "mr-3"}`}
                        animate={{
                          scale: [1, 1.5, 1],
                          opacity: [1, 0.7, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: index * 0.5,
                        }}
                      />
                      <h3
                        className={`text-xl ${index % 2 === 0 ? "text-teal-700" : "text-cyan-700"} ${language === "he" ? "text-right" : "text-left"}`}
                      >
                        {method}
                      </h3>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Unique Approach */}
      <section className="py-20 bg-gradient-to-r from-teal-100 to-cyan-100 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <motion.h2
            className="text-3xl md:text-4xl text-center mb-16 text-gray-800"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {t.uniqueFeatures.title}
          </motion.h2>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, staggerChildren: 0.1 }}
            viewport={{ once: true }}
          >
            {[
              t.uniqueFeatures.feature1,
              t.uniqueFeatures.feature2,
              t.uniqueFeatures.feature3,
              t.uniqueFeatures.feature4,
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.6,
                  delay: 0.1 * (index + 1),
                }}
                viewport={{ once: true }}
                whileHover={{
                  scale: 1.05,
                  y: -5,
                  boxShadow:
                    "0 15px 30px -10px rgba(20, 184, 166, 0.2)",
                }}
                className={`bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border-4 ${index % 2 === 0 ? "border-teal-400" : "border-cyan-400"} relative overflow-hidden group cursor-default ${language === "he" ? "border-r-4" : "border-l-4"}`}
              >
                <motion.div
                  className={`absolute top-0 w-2 h-full bg-gradient-to-b ${index % 2 === 0 ? "from-teal-400 to-teal-600" : "from-cyan-400 to-cyan-600"} transform origin-top ${language === "he" ? "right-0" : "left-0"}`}
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.3 + index * 0.1,
                  }}
                  viewport={{ once: true }}
                />
                <motion.h4
                  className={`text-lg mb-3 ${index % 2 === 0 ? "text-teal-700" : "text-cyan-700"} ${language === "he" ? "text-right" : "text-left"}`}
                  whileHover={{ x: language === "he" ? 5 : -5 }}
                  transition={{ duration: 0.2 }}
                >
                  {feature}
                </motion.h4>
              </motion.div>
            ))}
          </motion.div>

          {/* גלריה של המתקנים עם אנימציות מתקדמות */}
          <motion.div
            className="mt-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  image: therapyRoomImage,
                  title: t.uniqueFeatures.facilityTitle1,
                  desc: t.uniqueFeatures.facilityDesc1,
                },
                {
                  image: residenceRoomImage,
                  title: t.uniqueFeatures.facilityTitle2,
                  desc: t.uniqueFeatures.facilityDesc2,
                },
                {
                  image: waitingAreaImage,
                  title: t.uniqueFeatures.facilityTitle3,
                  desc: t.uniqueFeatures.facilityDesc3,
                },
              ].map((facility, index) => (
                <motion.div
                  key={index}
                  className="group relative overflow-hidden rounded-3xl shadow-2xl cursor-pointer"
                  initial={{
                    opacity: 0,
                    y: 100,
                    scale: 0.8,
                    rotateX: 45,
                    filter: "blur(10px)",
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    rotateX: 0,
                    filter: "blur(0px)",
                  }}
                  transition={{
                    duration: 1.2,
                    delay: 0.8 + index * 0.3,
                    type: "spring",
                    stiffness: 100,
                  }}
                  viewport={{ once: true }}
                  whileHover={{
                    scale: 1.08,
                    rotateY: index % 2 === 0 ? 8 : -8,
                    rotateX: -5,
                    boxShadow: [
                      "0 20px 40px -12px rgba(20, 184, 166, 0.3)",
                      "0 30px 60px -12px rgba(20, 184, 166, 0.5), 0 0 40px rgba(255, 255, 255, 0.3)",
                      "0 40px 80px -12px rgba(20, 184, 166, 0.7)",
                    ],
                    z: 50,
                  }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* אנימצית גליטר ברקע */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-30"
                    style={{
                      background: `radial-gradient(circle at ${50 + index * 20}% ${30 + index * 15}%, 
                        rgba(20, 184, 166, 0.8) 0%, 
                        transparent 70%)`,
                    }}
                    animate={{
                      background: [
                        `radial-gradient(circle at ${50 + index * 20}% ${30 + index * 15}%, rgba(20, 184, 166, 0.8) 0%, transparent 70%)`,
                        `radial-gradient(circle at ${30 + index * 20}% ${70 + index * 15}%, rgba(6, 182, 212, 0.8) 0%, transparent 70%)`,
                        `radial-gradient(circle at ${70 + index * 20}% ${50 + index * 15}%, rgba(20, 184, 166, 0.8) 0%, transparent 70%)`,
                      ],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                    }}
                  />

                  <motion.div
                    className="aspect-[4/3] overflow-hidden"
                    whileHover={{ scale: 1.2 }}
                    transition={{
                      duration: 0.8,
                      type: "spring",
                      stiffness: 300,
                    }}
                  >
                    <motion.img
                      src={facility.image}
                      alt={facility.title}
                      className="w-full h-full object-cover"
                      whileHover={{
                        filter: [
                          "brightness(1) contrast(1) saturate(1)",
                          "brightness(1.2) contrast(1.1) saturate(1.3)",
                          "brightness(1.1) contrast(1.05) saturate(1.2)",
                        ],
                      }}
                      transition={{ duration: 0.6 }}
                    />
                  </motion.div>

                  {/* מסכת גרדיינט דינמית */}
                  <motion.div
                    className="absolute inset-0"
                    initial={{
                      background:
                        "linear-gradient(135deg, transparent 0%, rgba(0,0,0,0.3) 100%)",
                    }}
                    whileHover={{
                      background: [
                        "linear-gradient(135deg, rgba(20,184,166,0.1) 0%, rgba(0,0,0,0.7) 100%)",
                        "linear-gradient(225deg, rgba(6,182,212,0.1) 0%, rgba(0,0,0,0.8) 100%)",
                        "linear-gradient(315deg, rgba(20,184,166,0.1) 0%, rgba(0,0,0,0.7) 100%)",
                      ],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                  />

                  {/* טקסט עם אנימציות מתקדמות */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 p-6 text-white"
                    initial={{ y: 40, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.8,
                      delay: 1 + index * 0.2,
                    }}
                    whileHover={{
                      y: -5,
                      opacity: 1,
                      scale: 1.05,
                    }}
                    viewport={{ once: true }}
                  >
                    <motion.h4
                      className={`text-lg mb-2 relative ${language === "he" ? "text-right" : "text-left"}`}
                      animate={{
                        textShadow: [
                          "0 2px 4px rgba(0,0,0,0.5), 0 0 10px rgba(20,184,166,0.3)",
                          "0 4px 8px rgba(0,0,0,0.7), 0 0 20px rgba(6,182,212,0.5)",
                          "0 2px 4px rgba(0,0,0,0.5), 0 0 10px rgba(20,184,166,0.3)",
                        ],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                      }}
                      whileHover={{
                        scale: 1.1,
                        x: language === "he" ? 10 : -10,
                        color: "#ffffff",
                      }}
                    >
                      {facility.title}

                      {/* אפקט זוהר ברקע הטקסט */}
                      <motion.span
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        initial={{ x: "-100%" }}
                        whileHover={{
                          x: "100%",
                          transition: { duration: 0.6 },
                        }}
                        style={{
                          clipPath:
                            "polygon(0 0, 100% 0, 95% 100%, -5% 100%)",
                        }}
                      />
                    </motion.h4>

                    <motion.p
                      className={`text-sm text-white/90 ${language === "he" ? "text-right" : "text-left"}`}
                      initial={{ opacity: 0, x: -20 }}
                      whileHover={{
                        opacity: 1,
                        x: 0,
                        color: "#e6fffa",
                        textShadow:
                          "0 0 15px rgba(255,255,255,0.6)",
                      }}
                      transition={{ duration: 0.4 }}
                    >
                      {facility.desc}
                    </motion.p>
                  </motion.div>

                  {/* אלמנטים דקורטיביים מרחפים */}
                  <motion.div
                    className="absolute top-4 right-4 w-3 h-3 bg-white/30 rounded-full"
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.3, 0.8, 0.3],
                      x: [0, 10, 0],
                      y: [0, -10, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: index * 0.5,
                    }}
                  />

                  <motion.div
                    className="absolute bottom-20 left-4 w-2 h-2 bg-teal-300/50 rounded-full"
                    animate={{
                      scale: [1.2, 1, 1.2],
                      opacity: [0.5, 1, 0.5],
                      x: [0, -8, 0],
                      y: [0, 8, 0],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      delay: (index + 1) * 0.7,
                    }}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Team Section */}
      <section
        id="team-section"
        className="py-20 bg-white relative overflow-hidden"
      >
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <motion.h2
            className="text-3xl md:text-4xl text-center mb-16 text-gray-800"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {t.team.title}
          </motion.h2>

          <div className="max-w-4xl mx-auto">
            <motion.div
              className="bg-gradient-to-br from-teal-50 to-cyan-100 p-8 rounded-2xl shadow-lg relative overflow-hidden"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.02,
                boxShadow:
                  "0 20px 40px -12px rgba(20, 184, 166, 0.25)",
              }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-teal-200/50 to-transparent opacity-0 hover:opacity-100"
                transition={{ duration: 0.3 }}
              />
              <motion.h3
                className="text-2xl mb-6 text-teal-700 border-b-2 border-teal-300 pb-3 relative z-10 text-center"
                animate={{
                  borderColor: [
                    "#14b8a6",
                    "#06b6d4",
                    "#14b8a6",
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                {t.team.subtitle}
              </motion.h3>
              <div className="relative z-10 text-center">
                <p
                  className="text-gray-700 leading-relaxed"
                  style={{ textAlign: "center" }}
                >
                  {t.team.description}
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.button
              onClick={navigateToTeam}
              className="bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white px-8 py-4 rounded-full shadow-lg relative overflow-hidden group transition-all duration-300"
              whileHover={{
                scale: 1.05,
                boxShadow:
                  "0 15px 30px -10px rgba(20, 184, 166, 0.3)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.span
                className="relative z-10 flex items-center gap-2"
                animate={{
                  x: [0, 3, 0],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {t.team.ctaButton}
                <motion.span
                  animate={{ x: [0, 3, 0] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                  }}
                >
                  {language === "he" ? "←" : "→"}
                </motion.span>
              </motion.span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-teal-400 to-cyan-400 opacity-0 group-hover:opacity-100"
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          </motion.div>
        </div>

        <motion.div
          className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-teal-300 to-cyan-300 rounded-full opacity-20"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </section>

      {/* Patient Journey */}
      <section className="py-20 bg-gradient-to-r from-cyan-100 to-teal-100 relative overflow-hidden">
        {/* תמונת רקע של חדר מגורים */}
        <div className="absolute inset-0 opacity-12">
          <img
            src={residenceRoomImage}
            alt="Comfortable and safe residential room"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <motion.h2
            className="text-3xl md:text-4xl text-center mb-16 text-gray-800"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {t.journey.title}
          </motion.h2>

          <div className="relative">
            <motion.div
              className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-1 bg-gradient-to-${language === "he" ? "l" : "r"} from-teal-300 to-cyan-300 hidden lg:block`}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 2, delay: 0.5 }}
              viewport={{ once: true }}
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
              {[
                {
                  title: t.journey.step1Title,
                  desc: t.journey.step1Desc,
                  color: "teal",
                },
                {
                  title: t.journey.step2Title,
                  desc: t.journey.step2Desc,
                  color: "cyan",
                },
                {
                  title: t.journey.step3Title,
                  desc: t.journey.step3Desc,
                  color: "teal",
                },
              ].map((step, index) => (
                <motion.div
                  key={index}
                  className="text-center"
                  initial={{ opacity: 0, y: 50, scale: 0.8 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.2 * (index + 1),
                  }}
                  viewport={{ once: true }}
                >
                  <motion.div
                    className={`w-16 h-16 bg-gradient-to-br from-${step.color}-400 to-${step.color}-600 rounded-full flex items-center justify-center text-white mx-auto mb-4 shadow-lg`}
                    whileHover={{
                      scale: 1.2,
                      boxShadow:
                        "0 10px 25px -5px rgba(20, 184, 166, 0.3)",
                    }}
                    transition={{ duration: 0.6 }}
                    animate={{
                      y: [0, -5, 0],
                    }}
                  >
                    <span>{index + 1}</span>
                  </motion.div>
                  <motion.h4
                    className={`text-xl mb-2 text-${step.color}-700`}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.4 + index * 0.2,
                    }}
                    viewport={{ once: true }}
                  >
                    {step.title}
                  </motion.h4>
                  <motion.p
                    className="text-gray-600 text-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.6 + index * 0.2,
                    }}
                    viewport={{ once: true }}
                  >
                    {step.desc}
                  </motion.p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src={waitingAreaImage}
            alt="Pleasant and accessible seating area for meetings and conversations"
            className="w-full h-full object-cover"
          />
        </div>

        {/* שכבת רקע נוספת עם תמונה קיימת */}
        <div className="absolute inset-0 opacity-8">
          <img
            src={hopeImage}
            alt="Woman looking to the future - Symbol of hope and new life"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <motion.h2
            className="text-3xl md:text-4xl text-center mb-16 text-gray-800"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {t.targetAudience.title}
          </motion.h2>

          <motion.div
            className="bg-white/70 backdrop-blur-sm p-8 rounded-2xl shadow-lg"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            whileHover={{
              scale: 1.02,
              boxShadow:
                "0 25px 50px -12px rgba(20, 184, 166, 0.2)",
            }}
          >
            <ul className="space-y-4 text-gray-700">
              {[
                t.targetAudience.audience1,
                t.targetAudience.audience2,
                t.targetAudience.audience3,
                t.targetAudience.audience4,
              ].map((item: string, index: number) => (
                <motion.li
                  key={index}
                  className={`flex items-start ${language === "he" ? "text-right" : "text-left"}`}
                  initial={{
                    opacity: 0,
                    x: language === "he" ? -30 : 30,
                  }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.3 + index * 0.1,
                  }}
                  viewport={{ once: true }}
                  whileHover={{
                    x: language === "he" ? 10 : -10,
                  }}
                >
                  <motion.div
                    className={`flex-shrink-0 w-8 h-8 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-full flex items-center justify-center ${language === "he" ? "ml-4" : "mr-4"} shadow-md`}
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    transition={{
                      duration: 0.8,
                      delay: 0.4 + index * 0.1,
                      type: "spring",
                      stiffness: 200,
                    }}
                    viewport={{ once: true }}
                    whileHover={{
                      scale: 1.2,
                      boxShadow:
                        "0 8px 16px -4px rgba(20, 184, 166, 0.4)",
                    }}
                  >
                    <CheckCircle className="w-5 h-5 text-white" />
                  </motion.div>
                  <span className="flex-1">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Inspirational Quote */}
      <section className="py-20 bg-gradient-to-r from-teal-100 to-cyan-100 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.blockquote
            className="relative"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="text-teal-600 mb-6"
              initial={{ y: -20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{
                scale: { duration: 3, repeat: Infinity },
                y: { duration: 0.8, delay: 0.2 },
                opacity: { duration: 0.8, delay: 0.2 },
              }}
            >
              "
              <GlowingWords
                text={t.quote.text}
                className="text-lg md:text-xl lg:text-2xl leading-relaxed italic"
              />
              "
            </motion.div>
          </motion.blockquote>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 bg-gradient-to-b from-teal-50 to-cyan-100 relative overflow-hidden"
      >
        <div className="max-w-6xl mx-auto px-6">
          <motion.h2
            className="text-3xl md:text-4xl text-center mb-4 text-gray-800"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {t.contact.title}
          </motion.h2>
          <motion.p
            className="text-center text-gray-600 mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            {t.contact.subtitle}
          </motion.p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              className="space-y-8"
              initial={{
                opacity: 0,
                x: language === "he" ? -50 : 50,
              }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <motion.div
                className={`bg-white p-6 rounded-2xl shadow-lg border-4 border-teal-400 ${language === "he" ? "border-r-4" : "border-l-4"}`}
                whileHover={{
                  scale: 1.03,
                  boxShadow:
                    "0 20px 40px -12px rgba(133, 192, 186, 0.25)",
                }}
                transition={{ duration: 0.3 }}
              >
                <div
                  className={`flex items-center mb-4 ${language === "he" ? "justify-end" : "justify-start"}`}
                >
                  <h3
                    className={`text-xl text-teal-700 ${language === "he" ? "text-right" : "text-left"}`}
                  >
                    {t.contact.phoneLabel}
                  </h3>
                  <motion.div
                    whileHover={{
                      rotate: 360,
                      scale: 1.2,
                    }}
                    transition={{ duration: 0.6 }}
                    className={
                      language === "he" ? "mr-3" : "ml-3"
                    }
                  >
                    <DrawingIcon
                      IconComponent={Phone}
                      className="w-6 h-6 text-[#85C0BA]"
                      delay={0.1}
                    />
                  </motion.div>
                </div>
                <p
                  className={`text-gray-700 ${language === "he" ? "mr-9 text-right" : "ml-9 text-left"}`}
                >
                  {t.contact.phoneNumber}
                </p>
                <motion.a
                  href="https://wa.me/97226402727"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center mt-3 px-4 py-2 bg-gradient-to-r from-[#85C0BA] to-[#6CB4B8] hover:from-[#7BB5AF] hover:to-[#5FA8AC] text-white rounded-full text-sm transition-all duration-300 shadow-lg ${language === "he" ? "mr-9" : "ml-9"}`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {t.contact.whatsappButton}
                </motion.a>
              </motion.div>

              <motion.div
                className={`bg-white p-6 rounded-2xl shadow-lg border-4 border-cyan-400 ${language === "he" ? "border-r-4" : "border-l-4"}`}
                whileHover={{
                  scale: 1.03,
                  boxShadow:
                    "0 20px 40px -12px rgba(133, 192, 186, 0.25)",
                }}
                transition={{ duration: 0.3 }}
              >
                <div
                  className={`flex items-center mb-4 ${language === "he" ? "justify-end" : "justify-start"}`}
                >
                  <h3
                    className={`text-xl text-cyan-700 ${language === "he" ? "text-right" : "text-left"}`}
                  >
                    {t.contact.addressLabel}
                  </h3>
                  <motion.div
                    whileHover={{
                      rotate: 360,
                      scale: 1.2,
                    }}
                    transition={{ duration: 0.6 }}
                    className={
                      language === "he" ? "mr-3" : "ml-3"
                    }
                  >
                    <DrawingIcon
                      IconComponent={MapPin}
                      className="w-6 h-6 text-[#85C0BA]"
                      delay={0.3}
                    />
                  </motion.div>
                </div>
                <p
                  className={`text-gray-700 ${language === "he" ? "mr-9 text-right" : "ml-9 text-left"}`}
                >
                  {t.contact.addressText}
                </p>
              </motion.div>

              <motion.div
                className={`bg-white p-6 rounded-2xl shadow-lg border-4 border-teal-400 ${language === "he" ? "border-r-4" : "border-l-4"}`}
                whileHover={{
                  scale: 1.03,
                  boxShadow:
                    "0 20px 40px -12px rgba(133, 192, 186, 0.25)",
                }}
                transition={{ duration: 0.3 }}
              >
                <div
                  className={`flex items-center mb-4 ${language === "he" ? "justify-end" : "justify-start"}`}
                >
                  <h3
                    className={`text-xl text-teal-700 ${language === "he" ? "text-right" : "text-left"}`}
                  >
                    {t.contact.emailLabel}
                  </h3>
                  <motion.div
                    whileHover={{
                      rotate: 360,
                      scale: 1.2,
                    }}
                    transition={{ duration: 0.6 }}
                    className={
                      language === "he" ? "mr-3" : "ml-3"
                    }
                  >
                    <DrawingIcon
                      IconComponent={Mail}
                      className="w-6 h-6 text-[#85C0BA]"
                      delay={0.5}
                    />
                  </motion.div>
                </div>
                <p
                  className={`text-gray-700 ${language === "he" ? "mr-9 text-right" : "ml-9 text-left"}`}
                >
                  {t.contact.emailText}
                </p>
              </motion.div>
            </motion.div>

            <motion.div
              className="bg-white p-8 rounded-2xl shadow-lg"
              initial={{
                opacity: 0,
                x: language === "he" ? 50 : -50,
              }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.02,
                boxShadow:
                  "0 25px 50px -12px rgba(133, 192, 186, 0.2)",
              }}
            >
              <motion.h3
                className={`text-2xl mb-6 text-gray-800 ${language === "he" ? "text-right" : "text-left"}`}
                animate={{
                  color: ["#374151", "#85C0BA", "#374151"],
                }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                {t.contact.formTitle}
              </motion.h3>
              <form
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                {[
                  {
                    placeholder: t.contact.formNamePlaceholder,
                    type: "text",
                  },
                  {
                    placeholder: t.contact.formEmailPlaceholder,
                    type: "email",
                  },
                  {
                    placeholder: t.contact.formPhonePlaceholder,
                    type: "tel",
                  },
                ].map((field, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.6 + index * 0.1,
                    }}
                    viewport={{ once: true }}
                  >
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      className={`w-full rounded-xl border border-[#85C0BA]/30 focus:border-[#85C0BA] transition-all duration-300 px-4 py-3 outline-none ${language === "he" ? "text-right placeholder:text-right" : "text-left placeholder:text-left"}`}
                      required
                    />
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.9 }}
                  viewport={{ once: true }}
                >
                  <textarea
                    placeholder={
                      t.contact.formMessagePlaceholder
                    }
                    rows={4}
                    className={`w-full rounded-xl border border-[#85C0BA]/30 focus:border-[#85C0BA] transition-all duration-300 px-4 py-3 outline-none resize-none ${language === "he" ? "text-right placeholder:text-right" : "text-left placeholder:text-left"}`}
                    required
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#85C0BA] to-[#6CB4B8] hover:from-[#7BB5AF] hover:to-[#5FA8AC] text-white rounded-xl py-3 relative overflow-hidden group transition-all duration-300 text-center shadow-lg"
                  >
                    <motion.span
                      className="relative z-10 text-center"
                      animate={{
                        x: [0, 5, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                    >
                      {t.contact.formSubmitButton}
                    </motion.span>
                    <motion.div
                      className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100"
                      transition={{ duration: 0.3 }}
                    />
                  </button>
                </motion.div>
              </form>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="absolute bottom-10 right-10 w-24 h-24 bg-gradient-to-r from-[#85C0BA] to-[#6CB4B8] rounded-full opacity-20"
          animate={{
            scale: [1, 1.3, 1],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </section>

      {/* Footer */}
      <motion.footer
        className="bg-gradient-to-r from-[#85C0BA] to-[#6CB4B8] text-white py-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.p
            className="text-white/90 text-sm"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {t.footer.text}{" "}
            <motion.a
              href="https://hadar-digital.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-teal-100 transition-colors duration-300 underline underline-offset-2"
              whileHover={{ scale: 1.05 }}
            >
              {t.footer.linkText}
            </motion.a>
          </motion.p>
        </div>
      </motion.footer>

      {/* Success Popup */}
      <SuccessPopup
        isVisible={showSuccessPopup}
        onClose={() => setShowSuccessPopup(false)}
        t={t}
      />
    </div>
  );
}