/**
 * Nepal Context Database Seeder
 * Compatible with your current MySQL schema
 * Uses CommonJS to avoid MODULE_TYPELESS_PACKAGE_JSON warning
 */

const mysql = require("mysql2/promise");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");
const crypto = require("crypto");

dotenv.config();

function objectId() {
  return crypto.randomBytes(12).toString("hex"); // 24-char Mongo-like id
}

async function main() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "hikehub_db",
  });

  try {
    console.log("Starting Nepal database seed...");

    const hashedPassword = await bcrypt.hash("Password@123", 10);

    /**
     * Clean tables in FK-safe order
     */
    await connection.execute("DELETE FROM reviews");
    await connection.execute("DELETE FROM bookings");
    await connection.execute("DELETE FROM tokens");
    await connection.execute("DELETE FROM faqs");
    await connection.execute("DELETE FROM destinations");
    await connection.execute("DELETE FROM users");

    /**
     * USERS
     * schema:
     * _id, username, email, password, role, image, experience, age, dailyRate, bio, specialization, isVerified
     */
    const users = [
      {
        _id: objectId(),
        username: "kishoradmin",
        email: "admin@hikehubnepal.com",
        password: hashedPassword,
        role: 1,
        image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5",
        experience: 8,
        age: 30,
        dailyRate: 0,
        bio: "Platform administrator for HikeHub Nepal.",
        specialization: "Operations",
        isVerified: 1,
      },
      {
        _id: objectId(),
        username: "lakpasherpa",
        email: "guide.everest@hikehubnepal.com",
        password: hashedPassword,
        role: 2,
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
        experience: 12,
        age: 35,
        dailyRate: 120,
        bio: "Experienced high-altitude trekking guide from Solukhumbu.",
        specialization: "Everest Region",
        isVerified: 1,
      },
      {
        _id: objectId(),
        username: "pembatamang",
        email: "guide.annapurna@hikehubnepal.com",
        password: hashedPassword,
        role: 2,
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
        experience: 10,
        age: 33,
        dailyRate: 95,
        bio: "Friendly and reliable trekking guide for Annapurna routes.",
        specialization: "Annapurna Region",
        isVerified: 1,
      },
      {
        _id: objectId(),
        username: "sitasharma",
        email: "sita.traveler@hikehubnepal.com",
        password: hashedPassword,
        role: 0,
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
        experience: 0,
        age: 27,
        dailyRate: 0,
        bio: "Adventure traveler from Kathmandu.",
        specialization: "",
        isVerified: 1,
      },
      {
        _id: objectId(),
        username: "rambahadur",
        email: "ram.trekker@hikehubnepal.com",
        password: hashedPassword,
        role: 0,
        image: "https://images.unsplash.com/photo-1504593811423-6dd665756598",
        experience: 0,
        age: 29,
        dailyRate: 0,
        bio: "Passionate trekker exploring Nepal's mountain trails.",
        specialization: "",
        isVerified: 1,
      },
      {
        _id: objectId(),
        username: "haribahadur",
        email: "hari.porter@hikehubnepal.com",
        password: hashedPassword,
        role: 3,
        image: "https://images.unsplash.com/photo-1504593811423-6dd665756598",
        experience: 5,
        age: 44,
        dailyRate: 1000,
        bio: "Helpful and friendly porter, a friend who is known to help you while travelling Nepal's mountain trails.",
        specialization: "",
        isVerified: 1,
      },
    ];

    for (const user of users) {
      await connection.execute(
        `
        INSERT INTO users
        (_id, username, email, password, role, image, experience, age, dailyRate, bio, specialization, isVerified, createdAt, updatedAt)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, UTC_TIMESTAMP(), UTC_TIMESTAMP())
        `,
        [
          user._id,
          user.username,
          user.email,
          user.password,
          user.role,
          user.image,
          user.experience,
          user.age,
          user.dailyRate,
          user.bio,
          user.specialization || null,
          user.isVerified,
        ]
      );
    }

    console.log("Users seeded");

    const adminUser = users[0];
    const guide1 = users[1];
    const guide2 = users[2];
    const traveler1 = users[3];
    const traveler2 = users[4];

    /**
     * DESTINATIONS
     * schema:
     * _id, title, images, descriptions, location, price, duration, discount, groupSize,
     * status, availability, isBestSeller, isNewTrip, isPromo, itinerary, inclusions
     */
    const destinations = [
      {
        _id: objectId(),
        title: "Everest Base Camp Trek",
        images: [
          "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
          "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
        ],
        descriptions:
          "A world-famous Himalayan trek through Namche, Tengboche, and Gorakshep to Everest Base Camp.",
        location: "Solukhumbu, Nepal",
        price: 1450,
        duration: "14 Days",
        discount: 10,
        groupSize: 12,
        status: "active",
        availability: ["2026-03-20", "2026-04-10", "2026-04-25"],
        isBestSeller: 1,
        isNewTrip: 0,
        isPromo: 1,
        itinerary: [
          "Arrival in Kathmandu",
          "Flight to Lukla and trek to Phakding",
          "Trek to Namche Bazaar",
          "Trek to Tengboche",
          "Trek to Dingboche",
          "Trek to Lobuche",
          "Everest Base Camp visit",
          "Return to Lukla",
        ],
        inclusions: {
          included: [
            "Airport pickup",
            "Tea house accommodation",
            "Guide",
            "Permits",
          ],
          notIncluded: [
            "International flight",
            "Travel insurance",
            "Personal expenses",
          ],
        },
      },
      {
        _id: objectId(),
        title: "Annapurna Base Camp Trek",
        images: [
          "https://images.unsplash.com/photo-1519904981063-b0cf448d479e",
        ],
        descriptions:
          "A scenic trek into the Annapurna Sanctuary with forests, villages, and mountain panoramas.",
        location: "Kaski, Nepal",
        price: 980,
        duration: "11 Days",
        discount: 5,
        groupSize: 10,
        status: "active",
        availability: ["2026-03-18", "2026-04-08", "2026-05-01"],
        isBestSeller: 1,
        isNewTrip: 0,
        isPromo: 0,
        itinerary: [
          "Drive to Pokhara",
          "Trek to Chhomrong",
          "Trek to Deurali",
          "Trek to Annapurna Base Camp",
          "Return via Bamboo",
        ],
        inclusions: {
          included: ["Hotel in Pokhara", "Guide", "Permits"],
          notIncluded: ["Lunch and dinner in Kathmandu", "Insurance"],
        },
      },
      {
        _id: objectId(),
        title: "Langtang Valley Trek",
        images: [
          "https://images.unsplash.com/photo-1464820453369-31d2c0b651af",
        ],
        descriptions:
          "A beautiful short Himalayan trek close to Kathmandu with Tamang culture and glacier views.",
        location: "Rasuwa, Nepal",
        price: 790,
        duration: "8 Days",
        discount: 0,
        groupSize: 10,
        status: "active",
        availability: ["2026-03-22", "2026-04-15", "2026-05-06"],
        isBestSeller: 0,
        isNewTrip: 1,
        isPromo: 0,
        itinerary: [
          "Drive to Syabrubesi",
          "Trek to Lama Hotel",
          "Trek to Langtang Village",
          "Trek to Kyanjin Gompa",
          "Return to Syabrubesi",
        ],
        inclusions: {
          included: ["Guide", "Permits", "Accommodation"],
          notIncluded: ["Snacks", "Insurance"],
        },
      },
      {
        _id: objectId(),
        title: "Manaslu Circuit Trek",
        images: [
          "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
        ],
        descriptions:
          "A remote and culturally rich circuit trek around Mount Manaslu with dramatic high-pass scenery.",
        location: "Gorkha, Nepal",
        price: 1650,
        duration: "15 Days",
        discount: 8,
        groupSize: 8,
        status: "active",
        availability: ["2026-04-05", "2026-04-28", "2026-05-12"],
        isBestSeller: 0,
        isNewTrip: 0,
        isPromo: 1,
        itinerary: [
          "Drive to Machha Khola",
          "Trek through Jagat and Deng",
          "Reach Samagaun",
          "Cross Larkya La Pass",
          "Descend to Dharapani",
        ],
        inclusions: {
          included: ["Special permits", "Guide", "Accommodation"],
          notIncluded: ["Porter", "Travel insurance"],
        },
      },
      {
        _id: objectId(),
        title: "Upper Mustang Trek",
        images: [
          "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
        ],
        descriptions:
          "A unique trans-Himalayan trek into the ancient kingdom of Mustang with desert-like landscapes.",
        location: "Mustang, Nepal",
        price: 2100,
        duration: "14 Days",
        discount: 12,
        groupSize: 8,
        status: "active",
        availability: ["2026-04-12", "2026-05-03", "2026-05-20"],
        isBestSeller: 0,
        isNewTrip: 1,
        isPromo: 1,
        itinerary: [
          "Fly to Jomsom",
          "Trek to Kagbeni",
          "Enter Upper Mustang",
          "Explore Lo Manthang",
          "Return to Jomsom",
        ],
        inclusions: {
          included: ["Restricted area permit", "Guide", "Accommodation"],
          notIncluded: ["Lunch and drinks", "Insurance"],
        },
      },
    ];

    for (const destination of destinations) {
      await connection.execute(
        `
        INSERT INTO destinations
        (_id, title, images, descriptions, location, price, duration, discount, groupSize, status, availability, isBestSeller, isNewTrip, isPromo, itinerary, inclusions, createdAt, updatedAt)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, UTC_TIMESTAMP(), UTC_TIMESTAMP())
        `,
        [
          destination._id,
          destination.title,
          JSON.stringify(destination.images),
          destination.descriptions,
          destination.location,
          destination.price,
          destination.duration,
          destination.discount,
          destination.groupSize,
          destination.status,
          JSON.stringify(destination.availability),
          destination.isBestSeller,
          destination.isNewTrip,
          destination.isPromo,
          JSON.stringify(destination.itinerary),
          JSON.stringify(destination.inclusions),
        ]
      );
    }

    console.log("Destinations seeded");

    /**
     * BOOKINGS
     * schema:
     * _id, userId, destinationId, travelerCount, bookingDate, hasGuide, hasPorter,
     * guideId, guideCost, porterCost, totalPrice, status, paymentMethod, transactionId, bookedAt
     */
    const bookings = [
      {
        _id: objectId(),
        userId: traveler1._id,
        destinationId: destinations[0]._id,
        travelerCount: 2,
        bookingDate: "2026-04-10 00:00:00",
        hasGuide: 1,
        hasPorter: 1,
        guideId: guide1._id,
        guideCost: 240,
        porterCost: 160,
        totalPrice: 3140,
        status: "confirmed",
        paymentMethod: "esewa",
        transactionId: "ESEWA-EBC-1001",
      },
      {
        _id: objectId(),
        userId: traveler2._id,
        destinationId: destinations[1]._id,
        travelerCount: 1,
        bookingDate: "2026-04-18 00:00:00",
        hasGuide: 1,
        hasPorter: 0,
        guideId: guide2._id,
        guideCost: 95,
        porterCost: 0,
        totalPrice: 1075,
        status: "pending",
        paymentMethod: "esewa",
        transactionId: "ESEWA-ABC-1002",
      },
      {
        _id: objectId(),
        userId: traveler1._id,
        destinationId: destinations[2]._id,
        travelerCount: 3,
        bookingDate: "2026-05-02 00:00:00",
        hasGuide: 1,
        hasPorter: 1,
        guideId: guide2._id,
        guideCost: 285,
        porterCost: 180,
        totalPrice: 2835,
        status: "confirmed",
        paymentMethod: "stripe",
        transactionId: "STRIPE-LTG-1003",
      },
      {
        _id: objectId(),
        userId: traveler2._id,
        destinationId: destinations[3]._id,
        travelerCount: 2,
        bookingDate: "2026-05-14 00:00:00",
        hasGuide: 1,
        hasPorter: 1,
        guideId: guide1._id,
        guideCost: 240,
        porterCost: 160,
        totalPrice: 3700,
        status: "completed",
        paymentMethod: "esewa",
        transactionId: "ESEWA-MNS-1004",
      },
      {
        _id: objectId(),
        userId: traveler1._id,
        destinationId: destinations[4]._id,
        travelerCount: 1,
        bookingDate: "2026-05-28 00:00:00",
        hasGuide: 0,
        hasPorter: 0,
        guideId: null,
        guideCost: 0,
        porterCost: 0,
        totalPrice: 2100,
        status: "pending",
        paymentMethod: "none",
        transactionId: null,
      },
    ];

    for (const booking of bookings) {
      await connection.execute(
        `
        INSERT INTO bookings
        (_id, userId, destinationId, travelerCount, bookingDate, hasGuide, hasPorter, guideId, guideCost, porterCost, totalPrice, status, paymentMethod, transactionId, bookedAt, createdAt, updatedAt)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, UTC_TIMESTAMP(), UTC_TIMESTAMP(), UTC_TIMESTAMP())
        `,
        [
          booking._id,
          booking.userId,
          booking.destinationId,
          booking.travelerCount,
          booking.bookingDate,
          booking.hasGuide,
          booking.hasPorter,
          booking.guideId,
          booking.guideCost,
          booking.porterCost,
          booking.totalPrice,
          booking.status,
          booking.paymentMethod,
          booking.transactionId,
        ]
      );
    }

    console.log("Bookings seeded");

    /**
     * REVIEWS
     * schema:
     * _id, user, destination, rating, comment, images, guide
     */
    const reviews = [
      {
        _id: objectId(),
        user: traveler1._id,
        destination: destinations[0]._id,
        rating: 5,
        comment:
          "Everest Base Camp was a dream come true. The route, tea houses, and mountain views were outstanding.",
        images: [],
        guide: guide1._id,
      },
      {
        _id: objectId(),
        user: traveler2._id,
        destination: destinations[1]._id,
        rating: 4,
        comment:
          "Beautiful trek with rhododendron forests and snow peaks. Very enjoyable and well managed.",
        images: [],
        guide: guide2._id,
      },
      {
        _id: objectId(),
        user: traveler1._id,
        destination: destinations[2]._id,
        rating: 5,
        comment:
          "Langtang was peaceful and scenic. Great option for trekkers wanting fewer crowds.",
        images: [],
        guide: guide2._id,
      },
      {
        _id: objectId(),
        user: traveler2._id,
        destination: destinations[3]._id,
        rating: 4,
        comment:
          "Manaslu Circuit was challenging but worth every step. Incredible landscapes and culture.",
        images: [],
        guide: guide1._id,
      },
      {
        _id: objectId(),
        user: traveler1._id,
        destination: destinations[4]._id,
        rating: 5,
        comment:
          "Upper Mustang felt like another world. Dry landscapes, caves, and monasteries were unforgettable.",
        images: [],
        guide: null,
      },
    ];

    for (const review of reviews) {
      await connection.execute(
        `
        INSERT INTO reviews
        (_id, user, destination, rating, comment, images, guide, createdAt, updatedAt)
        VALUES (?, ?, ?, ?, ?, ?, ?, UTC_TIMESTAMP(), UTC_TIMESTAMP())
        `,
        [
          review._id,
          review.user,
          review.destination,
          review.rating,
          review.comment,
          JSON.stringify(review.images),
          review.guide,
        ]
      );
    }

    console.log("Reviews seeded");

    /**
     * FAQS
     * schema:
     * _id, question, answer, category, section, order
     */
    const faqs = [
      {
        _id: objectId(),
        question: "Do I need permits for trekking in Nepal?",
        answer:
          "Yes. Most trekking regions in Nepal require permits such as TIMS, national park permits, or restricted area permits depending on the route.",
        category: "Permits",
        section: "Before you book",
        order: 1,
      },
      {
        _id: objectId(),
        question: "What is the best season for trekking in Nepal?",
        answer:
          "Spring (March to May) and autumn (September to November) are the best seasons for stable weather and mountain views.",
        category: "Season",
        section: "Before you book",
        order: 2,
      },
      {
        _id: objectId(),
        question: "Do I need travel insurance for high altitude trekking?",
        answer:
          "Yes. Travel insurance with helicopter evacuation and high altitude coverage is strongly recommended.",
        category: "Insurance",
        section: "Before your trip",
        order: 3,
      },
      {
        _id: objectId(),
        question: "Can beginners trek in Nepal?",
        answer:
          "Yes. Routes like Ghorepani Poon Hill and Langtang Valley are suitable for beginners with proper preparation.",
        category: "Difficulty",
        section: "Before your trip",
        order: 4,
      },
      {
        _id: objectId(),
        question: "Is Wi-Fi available during trekking?",
        answer:
          "Wi-Fi is available in many tea houses on popular routes, but connection quality varies by altitude and region.",
        category: "Connectivity",
        section: "During your trip",
        order: 5,
      },
    ];

    for (const faq of faqs) {
      await connection.execute(
        `
        INSERT INTO faqs
        (_id, question, answer, category, section, \`order\`, createdAt, updatedAt)
        VALUES (?, ?, ?, ?, ?, ?, UTC_TIMESTAMP(), UTC_TIMESTAMP())
        `,
        [
          faq._id,
          faq.question,
          faq.answer,
          faq.category,
          faq.section,
          faq.order,
        ]
      );
    }

    console.log("FAQs seeded");

    /**
     * TOKENS
     * schema:
     * _id, token, user
     */
    const tokens = [
      { _id: objectId(), token: "token-nepal-001", user: adminUser._id },
      { _id: objectId(), token: "token-nepal-002", user: traveler1._id },
      { _id: objectId(), token: "token-nepal-003", user: traveler2._id },
      { _id: objectId(), token: "token-nepal-004", user: guide1._id },
      { _id: objectId(), token: "token-nepal-005", user: guide2._id },
    ];

    for (const token of tokens) {
      await connection.execute(
        `
        INSERT INTO tokens
        (_id, token, user, createdAt)
        VALUES (?, ?, ?, UTC_TIMESTAMP())
        `,
        [token._id, token.token, token.user]
      );
    }

    console.log("Tokens seeded");
    console.log("Nepal database seeded successfully ✅");
    console.log("Password for all seeded users: Password@123");
  } catch (error) {
    console.error("Seed failed ❌");
    console.error(error);
    process.exitCode = 1;
  } finally {
    await connection.end();
  }
}

main();