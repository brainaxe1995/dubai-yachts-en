import yachtHero from "@/assets/yachts/majesty-88-ft-yacht-rental-dubai.webp";
import fleetImg from "@/assets/yachts/sunseeker-95-ft-super-yacht-rental-dubai.webp";
import houseboatImg from "@/assets/yachts/luxury-55-ft-houseboat-rental-dubai.webp";
import azimutImg from "@/assets/yachts/azimut-80-ft-yacht-with-jacuzzi-rental-dubai.webp";
import partyBirthday from "@/assets/parties/yacht-birthday-party-dubai.webp";
import partyWedding from "@/assets/parties/yacht-wedding-dubai.webp";
import partyProposal from "@/assets/parties/marriage-proposal-yacht-dubai.webp";
import fishingShared from "@/assets/fishing/shared-fishing-trip-dubai.webp";
import fishingPrivate from "@/assets/fishing/private-yacht-fishing-trip-dubai.webp";
import breakfastImg from "@/assets/packages/yacht-breakfast-package-dubai.webp";
import romanticImg from "@/assets/packages/romantic-yacht-dinner-package-dubai.webp";
import cakeImg from "@/assets/extras/cake.webp";
import refitImg from "@/assets/yachts/floating-100-ft-yacht-rental-dubai/floating-100-ft-yacht-rental-dubai-6.webp";
import newYearImg from "@/assets/yachts/majesty-70-ft-yacht-rental-dubai/majesty-70-ft-yacht-rental-dubai-13.webp";
import corporatePartyImg from "@/assets/parties/engagement-yacht-party-dubai/engagement-yacht-party-dubai-1.webp";
import familyHolidayImg from "@/assets/yachts/gulf-craft-90-ft-yacht-rental-dubai/gulf-craft-90-ft-yacht-rental-dubai-4.webp";
import anniversaryDinnerImg from "@/assets/packages/romantic-yacht-dinner-package-dubai/romantic-yacht-dinner-package-dubai-4.webp";
import photoshootDecemberImg from "@/assets/yachts/floating-100-ft-yacht-rental-dubai/floating-100-ft-yacht-rental-dubai-5.webp";
import newYear2Img from "@/assets/yachts/italian-95-ft-yacht-rental-dubai/italian-95-ft-yacht-rental-dubai-14.webp";
import houseboat2Img from "@/assets/yachts/luxury-55-ft-houseboat-rental-dubai/luxury-55-ft-houseboat-rental-dubai-5.webp";
import smallWeddingImg from "@/assets/parties/yacht-wedding-dubai/yacht-wedding-dubai-8.webp";
import jetSkiImg from "@/assets/packages/yacht-rental-with-jet-ski-package-dubai/yacht-rental-with-jet-ski-package-dubai-7.webp";
import houseboat3Img from "@/assets/yachts/luxury-55-ft-houseboat-rental-dubai/luxury-55-ft-houseboat-rental-dubai-3.webp";
import teamBuildingImg from "@/assets/yachts/floating-100-ft-yacht-rental-dubai/floating-100-ft-yacht-rental-dubai-2.webp";
import floatingImg from "@/assets/yachts/floating-100-ft-yacht-rental-dubai/floating-100-ft-yacht-rental-dubai-10.webp";
import bachelorPartyImg from "@/assets/yachts/floating-100-ft-yacht-rental-dubai/floating-100-ft-yacht-rental-dubai-7.webp";
import newYear3Img from "@/assets/yachts/sunseeker-95-ft-super-yacht-rental-dubai/sunseeker-95-ft-super-yacht-rental-dubai-3.webp";
import newYear4Img from "@/assets/parties/yacht-wedding-dubai/yacht-wedding-dubai-1.webp";
import shoppingFestivalImg from "@/assets/yachts/floating-100-ft-yacht-rental-dubai/floating-100-ft-yacht-rental-dubai-1.webp";
import babyShowerImg from "@/assets/yachts/italian-95-ft-yacht-rental-dubai/italian-95-ft-yacht-rental-dubai-14.webp";
import brunchImg from "@/assets/yachts/floating-100-ft-yacht-rental-dubai/floating-100-ft-yacht-rental-dubai-6.webp";
import operaNightImg from "@/assets/yachts/sunseeker-95-ft-super-yacht-rental-dubai/sunseeker-95-ft-super-yacht-rental-dubai-7.webp";
import landmarkImg from "@/assets/yachts/italian-95-ft-yacht-rental-dubai/italian-95-ft-yacht-rental-dubai-15.webp";
import digitalDetoxImg from "@/assets/yachts/luxury-40-ft-mini-yacht-rental-dubai/luxury-40-ft-mini-yacht-rental-dubai-5.webp";
import yogaImg from "@/assets/yachts/majesty-70-ft-yacht-rental-dubai/majesty-70-ft-yacht-rental-dubai-13.webp";

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  tag: string;
  date: string;
  image: string;
  keywords: string;
  intro: string;
  sections: { h: string; p: string[] }[];
  cta?: string;
};

export const posts: BlogPost[] = [
  {
    slug: "yacht-yoga-dubai",
    title: "Yacht Yoga Dubai: 5 Easy Steps to a Great Morning on Deck",
    description:
      "Plan yacht yoga Dubai with your own teacher and friends. Choose deck space, morning hours and simple stretches, with our captain choosing where to stop.",
    tag: "Guide",
    date: "1 January 2027",
    image: yogaImg,
    keywords: "Yacht yoga Dubai, yacht rental Dubai, yoga on a yacht, morning yoga, yoga mats",
    intro:
      "Your yacht yoga Dubai plan starts with friends, a teacher and enough space. Choose January or February 2027 for your private outing. You bring the stretches, we handle the boat. Nobody needs to impress the person on the next mat.",
    sections: [
      {
        h: "How Do You Plan Yacht Yoga Dubai?",
        p: [
          "Give your group time to sail, stretch and rest before heading back.",
        ],
      },
      {
        h: "Pick Your Day And Hours",
        p: [
          "Start yacht yoga Dubai within the breakfast cruise window, 7 to 11 AM. Choose your date, start and hours before the marina gets busy.",
          "Most yachts need 2 hours minimum; larger ones need 3 to 4. The 40 ft mini yacht allows 1 hour.",
          "Ask us what fits sailing out, your session, a rest and returning. book ahead for weekends; same-day trips need a free yacht",
        ],
      },
      {
        h: "Find Space For Yacht Yoga Dubai",
        p: [
          "Private hire keeps the whole yacht and crew for your group alone. Guest limits do not tell you how many mats fit.",
          "The 40 ft mini yacht takes up to 10 guests. Majesty 48 ft takes 12; Majesty 55 ft takes 18.",
          "For yacht yoga Dubai, share mat counts and sizes for our advice. Count your teacher as guest, even when a friend leads. Air-conditioned cabins give you a break from the sun.",
        ],
      },
      {
        h: "Board And Wait For The Captain",
        p: [
          "Our captain gives the go-ahead.",
          "Most trips depart from Dubai Marina; follow the meeting details sent after booking. Arrive 15 to 20 minutes early, bringing original ID for check-in. Everyone hears the crew's safety talk, including your teacher.",
          "Agree your route together; our captain chooses the stop and may reroute for safety. Unroll mats only after the captain confirms the stop; pack before moving. stopped boats still move with water, so pause or finish when told",
        ],
      },
      {
        h: "Keep Your Stretches Slow And Low",
        p: [
          "Bring your own non-slip mats, small towels and teacher. We supply none of these and have no yoga package.",
          "Leave gaps between mats and stay clear of deck edges. Use seated or lying poses, gentle stretches and slow breathing. Skip one-leg balances and upside-down poses; everyone follows their own pace.",
          "Pack sunscreen, light clothes and a light layer also. Keep free mineral water nearby; choose a quiet Bluetooth playlist before boarding. silence works just as well if your group prefers it.",
        ],
      },
      {
        h: "Rest And Reserve Your Outing",
        p: [
          "After yacht yoga Dubai, swimming needs captain approval and must finish before 6 PM. Weather, sea conditions and your route decide if it fits.",
          "Bring breakfast or add a fruit platter and professional photographer for a group photo. Gather every mat, towel and bag before leaving.",
          "For yacht rental Dubai, WhatsApp or call +971544420441 early, especially for weekends. Share yacht, date, start, hours, guests including teacher, mat count and extras. We confirm your plan in writing.",
        ],
      },
    ],
    cta: "Plan Your Deck Morning",
  },
  {
    slug: "digital-detox-dubai",
    title: "Digital Detox Dubai: 5 Easy Steps to a Calm Fresh Start",
    description:
      "Plan your digital detox Dubai trip with five easy steps. Pick a private yacht, set simple phone rules and enjoy quiet time with your favourite people.",
    tag: "Guide",
    date: "31 December 2026",
    image: digitalDetoxImg,
    keywords: "digital detox Dubai, yacht rental Dubai, screen time, phone-light day, fresh start",
    intro:
      "A digital detox Dubai trip gives your phone a smaller role. You keep it nearby for calls that matter. We handle the boat while you spend time with your favourite people.",
    sections: [
      {
        h: "Plan Your Digital Detox Dubai Escape",
        p: [
          "Five simple steps help you spend less time scrolling and more time together.",
        ],
      },
      {
        h: "Pick Your Day And Hours",
        p: [
          "Friday 1 January 2027 is the announced government and private sector holiday. With the usual weekend, many employees get three days off. Federal government staff return to their usual hours on Monday 4 January 2027.",
          "Any early January day works. Choose your start time and stay up to a full day. Most yachts need two hours, larger ones three to four, and the 40 ft mini one hour",
          "Our four-hour breakfast cruise uses a 48 ft yacht for up to 12 guests. Arabic breakfast is included, with 7 to 11 AM recommended. Ask for sunset within your trip instead; same-day bookings need a free yacht.",
        ],
      },
      {
        h: "Agree Your Phone Rules",
        p: [
          "Read the meeting point and boarding notes before leaving home. Arrive to the marina 15 to 20 minutes early with original ID. Listen to the crew's safety briefing.",
          "Agree simple screen time rules together, keeping phones available for necessary calls. Put them on silent in one bag inside the cooled cabin. tell family when you'll be away.",
          "Save one short moment for sunset pictures. Pick a playlist beforehand for one phone on our Bluetooth system. No music works also",
        ],
      },
      {
        h: "Which Yacht For Digital Detox Dubai?",
        p: [
          "Keep the boat to yourselves.",
          "Private hire gives your group the whole yacht and crew alone. A licensed captain and trained crew handle the trip. Nobody needs to follow a map.",
          "The 40 ft mini takes up to 10 guests, with one bedroom. Majesty 48 ft holds up to 12, with two bedrooms. Agree a slow route past Dubai Marina, JBR Beach or Palm Jumeirah.",
        ],
      },
      {
        h: "Make Space For Simple Things",
        p: [
          "Bring a book or cards, then settle in for a chat. Swimming is only before 6 PM, with captain approval. Conditions and the route decide if it can happen.",
          "Home food and soft drinks are welcome unless your package says otherwise. We offer fruit or Arabic sweets platters as extras. We serve soft drinks and water at no extra cost.",
          "Watch sunset from the deck with light jacket nearby. the cooled cabins offer a break from the sun",
        ],
      },
      {
        h: "Keep The Habit Going",
        p: [
          "Add a professional photographer for your agreed picture moment. Your phones can stay packed while someone else holds the camera.",
          "Collect every phone and bag before stepping off. We aren't responsible for belongings left aboard. Plan another phone-light day of 2027 before leaving the marina.",
          "For yacht rental Dubai bookings, WhatsApp or call +971544420441. Share your yacht, date, start time, hours, guest count and extras. Book ahead, especially for weekends; we send your written plan and boarding details after booking.",
        ],
      },
    ],
    cta: "Plan Your Quiet Escape",
  },
  {
    slug: "dubai-landmarks-by-yacht",
    title: "Dubai Landmarks by Yacht: 6 Best Sights for a Great Cruise",
    description:
      "See Dubai landmarks by yacht with your own group and crew. Plan six sights, sunset, the right boat size and separate land visits for your next Dubai trip.",
    tag: "Guide",
    date: "30 December 2026",
    image: landmarkImg,
    keywords: "Dubai landmarks by yacht, yacht rental Dubai, Burj Al Arab, Palm Jumeirah, Ain Dubai",
    intro:
      "Seeing Dubai landmarks by yacht gives your group a private deck for six sights. Our yacht rental Dubai trips include the whole boat and crew for you. Bring sunscreen and your camera, then let us help plan your hours.",
    sections: [
      {
        h: "Plan Your Dubai Landmarks by Yacht Trip",
        p: [
          "Give each sight enough time and keep land visits for another day.",
        ],
      },
      {
        h: "Where Do Dubai Landmarks by Yacht Trips Begin?",
        p: [
          "We send your marina meeting point once you book. Arrive 15 to 20 minutes early with everyone's original ID. Hear the crew's safety briefing before your booked time starts.",
          "Agree your route with the captain before leaving. Safety or official orders may change it also",
          "See Dubai Marina's towers from the channel. then watch JBR Beach's promenade from the sea.",
        ],
      },
      {
        h: "The Wheel And The Sunset",
        p: [
          "Ain Dubai stands on Bluewaters Island, the world's largest observation wheel. You see it from the water, with no ride or island stop.",
          "Sunset falls around 5:35 PM at December's end, a little later through January. Pick a start time that keeps sunset within your trip.",
          "Keep a light jacket beside you as the breeze picks up after sunset. the wheel might light up, but we cannot promise it.",
        ],
      },
      {
        h: "The Island And Its Famous Resort",
        p: [
          "Leave room for a cabin break.",
          "Palm Jumeirah is the world's largest man-made island. From deck, you see water-level views, not its palm outline. Atlantis The Palm overlooks the Gulf waters.",
          "You choose your start time and hours. Most yachts need 2 hours minimum; larger yachts need 3 to 4 hours. Ask us how long your sights need.",
          "The 40 ft mini yacht holds up to 10 guests. Majesty 48 ft holds up to 12; Majesty 55 ft holds up to 18.",
          "Step into the cooled cabins for a break from the sun",
        ],
      },
      {
        h: "The Sail-Shaped Hotel From Outside",
        p: [
          "Burj Al Arab stands 321 metres tall on its own artificial island. You see this sail-shaped hotel only from outside.",
          "Keep your phone on a strap and try the wide setting. use warm light before sunset and follow crew guidance for a better angle.",
          "Our photographer add-on lets everyone join the picture. Gulf News expects the hotel to welcome guests again in October 2027.",
        ],
      },
      {
        h: "A Land Day And Your Booking",
        p: [
          "Save the Museum of the Future on Sheikh Zayed Road for another day. You never see it from our yacht. Gulf News expects it to reopen in the first quarter of 2027.",
          "Plans include new displays, immersive visits and hands-on spaces; its outer shape stays unchanged. Check official hotel and museum news before setting land dates",
          "Bring food from home unless your package says otherwise. Fruit or Arabic sweets platters are add-ons also.",
          "Book early for weekends through WhatsApp or call +971544420441. Share your yacht, date, start time, hours, guest count and add-ons. Get your plan in writing.",
        ],
      },
    ],
    cta: "Plan Your Private Cruise",
  },
  {
    slug: "dubai-opera-night",
    title: "Dubai Opera Night: 5 Easy Steps to a Perfect Sunset Cruise",
    description:
      "Plan your Dubai Opera night with a sunset cruise, January shows and time ashore. Choose your yacht, pack smart shoes and leave room for the evening.",
    tag: "Guide",
    date: "29 December 2026",
    image: operaNightImg,
    keywords: "Dubai Opera night, yacht rental Dubai, sunset yacht trip, Dubai Opera show, night out in Dubai",
    intro:
      "Give your Dubai Opera night a calm start out on the water. Your ticket sets the pace, and we help with the boat. For private evening, leave enough room to enjoy both without rushing.",
    sections: [
      {
        h: "How Should You Plan Your Dubai Opera Night?",
        p: [
          "Start with your show ticket, then find room for sunset.",
        ],
      },
      {
        h: "Let Your Ticket Set The Plan",
        p: [
          "January 2027 brings three choices: Tony Ann plays Sunday 10 January, with Arkai opening. Yuja Wang plays Friday 29 January, keeping her programme secret until that night.",
          "The Australian Pink Floyd Show has two performances on Saturday 30 January. use the start time on your own ticket.",
          "Book show tickets separately from the yacht. We leave Dubai Marina, never sail to Dubai Opera or Downtown. Take the boat before your show, or another day that weekend",
        ],
      },
      {
        h: "Put Sunset Inside Your Booked Hours",
        p: [
          "You choose your start and hours for a Dubai Opera night. Most yachts need 2 hours minimum; the 40 ft mini yacht needs 1 hour.",
          "December ends with sunset near 5:35 PM, then January brings it a little later. choose hours that hold sunset, with a clear return time.",
          "Arrive 15 to 20 minutes early at the marina we send after booking. Bring original IDs for everyone and hear the safety briefing. Your clock starts as booked, without extra time for late arrivals.",
          "Leave a wide gap for shoes, traffic, parking and finding your seat.",
        ],
      },
      {
        h: "Who Is Joining Your Dubai Opera Night?",
        p: [
          "Count guests before choosing the boat.",
          "The 40 ft mini yacht holds up to 10 guests, with one bedroom. The Majesty 48 ft holds up to 12, with two bedrooms.",
          "Your group shares the boat only with our crew. cooled cabins give you a break from the sun.",
          "Ask us about steps, seating or any details missing from the site. We can send written trip details also",
        ],
      },
      {
        h: "Dress For The Deck And Your Seat",
        p: [
          "For your Dubai Opera night, pick smart clothes with room to bend and sit. Try sitting in them before leaving home.",
          "Choose soft-soled flats on deck and carry show shoes in a bag. pack a light jacket or wrap for sunset breezes.",
          "Use sunscreen; carry original ID, a charged phone, ticket and power bank. Bring snack from home, or order fruit or Arabic sweets platters. Water and soft drinks come included.",
        ],
      },
      {
        h: "Choose Your Route And Book Ahead",
        p: [
          "Plan yacht rental Dubai with our captain through Dubai Marina, past JBR and Ain Dubai. Extra sights depend on hours and conditions.",
          "Use Bluetooth speakers for piano pieces or Pink Floyd songs. let your friends chat without competing with the speakers",
          "Add flowers or a photographer, then book by WhatsApp or phone: +971544420441. Share your show date, ticket time, guest count and yacht hours. Weekends fill first, especially Sunday 10 and Saturday 30 January.",
        ],
      },
    ],
    cta: "Plan Your Sunset Cruise",
  },
  {
    slug: "yacht-brunch-dubai",
    title: "Yacht Brunch Dubai: 5 Easy Tips for a Beautiful Winter Day",
    description:
      "Plan your yacht brunch Dubai with easy winter tips on timing, boats, food and boarding. Enjoy a private morning with friends and keep your afternoon free.",
    tag: "Guide",
    date: "28 December 2026",
    image: brunchImg,
    keywords: "Yacht brunch Dubai, yacht rental Dubai, brunch on a yacht, late morning cruise, family brunch",
    intro:
      "Your yacht brunch Dubai starts with people you like and a gentle pace. We keep the yacht and crew just for your group. No strangers joining your table, and no early alarm needed. You choose the food, hours and little extras.",
    sections: [
      {
        h: "How To Plan Your Yacht Brunch Dubai",
        p: [
          "Start with your guests, then give the meal enough time.",
        ],
      },
      {
        h: "Yacht Brunch Dubai In The Cool Season",
        p: [
          "Late morning brings soft light and a sun that feels mild. Still, wear sunscreen, as the sun stays strong on water.",
          "Bring light jacket for the deck breeze. Think mild days and cool evenings, rather than a forecast",
          "A late start leaves your afternoon free over the long New Year weekend. the Dubai Shopping Festival runs until 17 January, giving visiting friends more time together.",
        ],
      },
      {
        h: "Give Your Meal Time",
        p: [
          "For yacht rental Dubai, you pick the start and hours. Most yachts need 2 hours minimum, larger ones 3 to 4. The 40 ft mini yacht needs 1 hour.",
          "Allow 3 hours for yacht brunch Dubai. Try boarding around 10:30 AM, leaving at 10:45 AM and eating around noon. Return around 1:45 PM, with the early afternoon still yours.",
          "Arrive 15 to 20 minutes early at the marina we send after booking. Each guest needs their own Emirates ID card or passport, not a copy, and then the crew gives a short safety talk. your booked clock starts on time, even if you arrive late.",
        ],
      },
      {
        h: "Leave Room At The Table",
        p: [
          "Give everyone a comfy seat.",
          "Count everyone for yacht brunch Dubai, including children. Majesty 48 ft takes up to 12 guests. Majesty 55 ft takes up to 18.",
          "Cooled cabins give you a break from sun. Ask our team which outdoor seats have cover before booking",
          "Children have life vests available, but parents must watch them throughout.",
        ],
      },
      {
        h: "Share The Food Jobs",
        p: [
          "Order a buffet, fruit platter or Arabic sweets platter ahead, or build your package. Our food is halal, from certified Dubai restaurants. Tell us about allergies early.",
          "Food from home and your own juice or soft drinks cost no extra, unless your package says otherwise. Water and soft drinks are already on board; fresh juices are an add-on.",
          "We provide plates, cups and cutlery in the hospitality kit. bring tea or coffee in a flask, and cold food in a cooler.",
          "Write who brings what: one household handles bread, another brings a family dish. Bring cake only when you have something to celebrate",
        ],
      },
      {
        h: "Cruise Slowly And Book Early",
        p: [
          "Plan yacht brunch Dubai sights with our captain, within your hours and conditions. Discuss Dubai Marina, JBR, Bluewaters, Ain Dubai, Palm Jumeirah, Atlantis The Palm and Burj Al Arab.",
          "Play your playlist through Bluetooth speakers. Swimming needs captain's approval, before 6 PM, with weather and route allowing.",
          "Weekends fill first, so book Saturday 2 or Sunday 3 January early. WhatsApp or call +971544420441 with your time, hours, guests and food choices.",
        ],
      },
    ],
    cta: "Plan Your Brunch",
  },
  {
    slug: "baby-shower-dubai",
    title: "Baby Shower Dubai: 5 Easy Steps to a Calm Yacht Celebration",
    description:
      "Plan your baby shower Dubai party with cabin breaks, room for guests, cake and gentle games. Find easy steps for a calm private yacht day with loved ones.",
    tag: "Guide",
    date: "27 December 2026",
    image: babyShowerImg,
    keywords: "Baby shower Dubai, yacht rental Dubai, baby shower on a yacht, mum-to-be, baby shower ideas",
    intro:
      "A baby shower Dubai party starts with what feels right for her. We can help with cake, flowers and a quiet place to rest. Keep the trip short, leave gaps between games, and let her set the pace.",
    sections: [
      {
        h: "Your Baby Shower Dubai Plan Starts Here",
        p: [
          "Five simple steps help you put her comfort first.",
        ],
      },
      {
        h: "Start With Her Comfort",
        p: [
          "Before booking your baby shower Dubai trip, she should ask her doctor. Follow that advice and tell us her health needs beforehand. Skip swimming and water sports for her.",
          "Most yachts have a minimum of two hours. Air-conditioned cabins offer space for a quiet rest",
          "Arrive 15 to 20 minutes early with original IDs. Residents need Emirates ID; visitors need passports, not phone images. Use flat shoes and the rail, hear the safety briefing, and report feeling unwell.",
        ],
      },
      {
        h: "Give Your Baby Shower Dubai Guests Room",
        p: [
          "For yacht rental Dubai, count guests first and leave space to spare. The 40 ft mini yacht has one bedroom and a one-hour minimum.",
          "Majesty 48 ft holds up to 12 guests and has two bedrooms. It suits close family and friends below that limit. keep a bedroom free for her, with bags elsewhere.",
          "Majesty 66 ft holds up to 22 guests and has three bedrooms. A wider circle still needs room around the table. Check the yacht card for bedroom details also",
        ],
      },
      {
        h: "Let Daylight Set The Mood",
        p: [
          "Let her choose the best time.",
          "An afternoon trip brings soft winter light and mild weather. Sunset falls around 5:35 PM in late December, varying by date. book hours that include it, with sunscreen and a light layer for cooler evenings.",
          "Plan a gentle route with the captain through Dubai Marina and nearby sights. JBR, Bluewaters and Palm Jumeirah depend on your hours and conditions.",
        ],
      },
      {
        h: "Set A Table She Will Love",
        p: [
          "Your baby shower Dubai table can include an optional occasion cake. Choose decorations, balloons and a bouquet of flowers too.",
          "We offer fruit platters, Arabic sweets platters and a food buffet. Food and soft drinks from home are welcome, subject to package terms. tell us which foods she avoids",
          "There is no fixed shower package; we combine your chosen hours and extras. We keep surprise plans private and sort decor before she arrives. You can share her favourite colours also.",
        ],
      },
      {
        h: "Keep Games Gentle And Book Early",
        p: [
          "Try seated birth-date guesses or written wishes, keeping her at the centre. Leave water and a light snack close by.",
          "Our photographer is an optional extra for golden light before sunset. take group pictures early, and ask before sharing them online.",
          "Book your baby shower Dubai trip early for weekends and peak seasons. Send your yacht, date, start time, hours, headcount and extras on WhatsApp. Or call +971544420441, then get the final plan in writing.",
        ],
      },
    ],
    cta: "Plan Her Yacht Party",
  },
  {
    slug: "dubai-shopping-festival",
    title: "Dubai Shopping Festival: 5 Easy Steps to a Calm Sunset Trip",
    description:
      "Plan your Dubai Shopping Festival outing with time for shops and a private yacht sunset. Get simple boarding tips, bag advice and dates for evening shows.",
    tag: "Guide",
    date: "26 December 2026",
    image: shoppingFestivalImg,
    keywords: "Dubai Shopping Festival, yacht rental Dubai, DSF, sunset trip, shopping day",
    intro:
      "Give your Dubai Shopping Festival plans a quiet finish on the water. Browse the shops, have lunch, then let our captain and crew take over. The boat is private for your group. Your bags can rest elsewhere also.",
    sections: [
      {
        h: "Plan Your Dubai Shopping Festival Escape",
        p: [
          "Set your boat hours first and leave space around the shops.",
        ],
      },
      {
        h: "Why Visit During Dubai Shopping Festival?",
        p: [
          "The 32nd edition runs from 4 December 2026 to 17 January 2027. More than 1,000 brands take part across over 4,000 outlets.",
          "Visitors can plan a break around the shops. Residents can enjoy a day out close to home",
          "School winter break ends Sunday 3 January 2027; classes return Monday 4 January. After the shops, a sunset sail gives everyone time together.",
        ],
      },
      {
        h: "Leave Time Between Shops And Sailing",
        p: [
          "Keep morning and early afternoon for shopping, then lunch. leave the mall early enough to drop your bags.",
          "Try two hours from about 4 PM, with late December sunset around 5:35 PM. Most trips depart from Dubai Marina; we share your meeting point after booking.",
          "Reach meeting point 15 to 20 minutes early. Late arrival does not extend your booked hours. Ask about our luxury chauffeur transfer add-on",
        ],
      },
      {
        h: "Pack Light For The Deck",
        p: [
          "Your bags can skip the boat.",
          "Leave large bags at home, your hotel or in the car. Bring sunscreen, a light layer, your phone and a charged power bank.",
          "Each guest needs original ID: Emirates ID for residents, passports for visitors. Phone copies cannot replace these. Zip away your receipts and valuables.",
          "Your own food and soft drinks are welcome unless your package says otherwise. Follow crew advice on bag storage.",
          "Check seats, cabin and deck before leaving. we are not responsible for lost or forgotten belongings.",
        ],
      },
      {
        h: "Pick One More Festival Outing",
        p: [
          "Dubai Shopping Festival can fill another evening too. Drone shows run at 8pm and 10pm at The Beach, JBR or Bluewaters.",
          "IMAGINE runs daily at 7.45pm and 9pm at Festival Bay, Dubai Festival City Mall. Ruby performs at Festival Bay on New Year's Eve.",
          "Beach Canteen runs until 27 December at Nessnass Beach, Jumeirah. Market Outside the Box runs from 8 to 24 January at The Square, Nad Al Sheba",
        ],
      },
      {
        h: "Choose Your Boat And Book Ahead",
        p: [
          "Book ahead during Dubai Shopping Festival, especially for weekends. For yacht rental Dubai, share your group size and ages.",
          "Most yachts need two hours; larger yachts need three to four hours. same-day bookings depend on which boats remain free.",
          "Send your yacht, date, start time, hours and extras. Confirm through WhatsApp or phone at +971544420441; we send written booking details. With boat booked, lunch feels calmer.",
        ],
      },
    ],
    cta: "Plan Your Private Sunset",
  },
  {
    slug: "new-year-fireworks-photos-dubai",
    title: "New Year Fireworks Photos Dubai: 5 Easy Tips for Great Shots",
    description:
      "Take better New Year fireworks photos on a Dubai yacht with easy phone tips, early group shots and safe filming. Keep some battery for your journey home.",
    tag: "Guide",
    date: "25 December 2026",
    image: newYear4Img,
    keywords: "New Year fireworks photos, yacht rental Dubai, night mode, fireworks video, private yacht",
    intro:
      "Your New Year fireworks photos start with a charged phone and steady hands. For Thursday 31 December 2026, we have a simple plan. Take a few good shots, then watch the sky yourself. Your screen can have a break also.",
    sections: [
      {
        h: "Ready For Your New Year Fireworks Photos?",
        p: [
          "A little phone prep leaves more time to enjoy the sky.",
        ],
      },
      {
        h: "Plan Your New Year Fireworks Photos",
        p: [
          "Dubai has announced 42 displays across 33 spots, including Atlantis The Palm. Bluewaters and Burj Al Arab feature too, but yacht views aren't promised.",
          "On a private yacht, have your camera ready before the midnight countdown. The city notice doesn't give every show's time",
          "Last year's sea plan ran from 10 PM to 2 AM on 31 December 2025. It set rules for anchoring and drifting. We follow this year's final rules, so spots, views and viewing times aren't promised.",
        ],
      },
      {
        h: "Get Your Phone Ready Before Boarding",
        p: [
          "Charge your phone and power bank, and pack a short cable. Wipe the lens with a soft cloth, clear storage and test recording.",
          "Keep cables off walkways, with your phone strapped or in a zipped pocket. For early group shot, gather around 5:35 PM if boarding before sunset.",
          "Otherwise, use deck lights soon after boarding and stay clear of edges. our yacht packages offer a photographer as an extra.",
        ],
      },
      {
        h: "Keep Midnight Shots Simple",
        p: [
          "Steady hands beat busy thumbs.",
          "Switch flash off, then try night mode only when phone and boat stay steady. Use burst for bright moments and tap the bright sky to focus.",
          "Rest hands against a rail top or table, keeping your phone inboard. For fireworks video, take clips of 10 to 20 seconds",
          "Hold level, filming wide first, then upright, with little movement. Our party options offer a photo and video crew as an extra. Put your phone away for one minute too.",
        ],
      },
      {
        h: "Let The Crew Guide Your Filming",
        p: [
          "Listen to our briefing and stay seated while the boat moves. Keep bright screens and phone torches away from the helm.",
          "If walking, follow crew guidance, pocket your phone and keep one hand free. Never lean out, climb rails or hold phones over water.",
          "Use the upper deck only when crew allows, and come down when asked. Keep children beside an adult who watches them directly. Our captain may stop filming or change course for safety.",
        ],
      },
      {
        h: "Share The Best And Save Your Battery",
        p: [
          "Choose your best ten shots, checking each for blur. Keep originals until friends save their picks, then share one group album",
          "Ask before posting other guests' faces, and let friends add favourites. check your seat and table for phones, cables and power banks. Save battery for calls and getting home.",
          "For yacht rental Dubai plans, send us a WhatsApp note at +971544420441. Share your group size and preferred hours. We'll put the agreed details in writing.",
        ],
      },
    ],
    cta: "Plan Your Yacht Night",
  },
  {
    slug: "new-year-day-yacht-dubai",
    title: "New Year Day Yacht Dubai: 5 Easy Ideas for a Calm Holiday",
    description:
      "Plan your New Year Day yacht trip in Dubai with easy start times, simple food and space for your group. Let us help you enjoy a calm start to the year.",
    tag: "Guide",
    date: "24 December 2026",
    image: newYear3Img,
    keywords: "New Year Day yacht, yacht rental Dubai, public holiday, long weekend, private yacht",
    intro:
      "A New Year Day yacht gives you space for a gentle start. Bring your favourite people and leave room for lunch and a chat. We can help with yacht rental Dubai plans while you enjoy a slower morning.",
    sections: [
      {
        h: "Plan Your New Year Day Yacht With Ease",
        p: [
          "Choose your hours, leave spare seats and keep the day simple.",
        ],
      },
      {
        h: "Let Friday Start Slowly",
        p: [
          "Friday 1 January 2027 is a paid UAE holiday for both work sectors. Your New Year Day yacht can wait until everyone feels awake.",
          "If weekends are your days off, rest through Sunday 3 January. work starts again on Monday 4 January",
          "Families can share lunch, while couples enjoy quiet with captain and crew aboard. The air-conditioned room offers shade; parents must still watch children. Friends can connect their playlist through Bluetooth also.",
        ],
      },
      {
        h: "Pick Hours That Feel Easy",
        p: [
          "Start your New Year Day yacht at 11 AM or noon for lunch. Or eat at home and join us for a lazy afternoon.",
          "A 2:30 PM start ends at 5:30 PM after three hours. sunset is closer to 5:40 PM, so ask us for extra time.",
          "Allow three or four hours for lunch and a pause. Most boats need two hours; larger ones may need three or four. Our breakfast package suggests 7 to 11 AM, perhaps for another morning",
        ],
      },
      {
        h: "Give Your New Year Day Yacht Some Room",
        p: [
          "Spare seats feel good after lunch.",
          "For 6 to 8 guests, try the 40 ft mini yacht, capacity 10. Majesty 48 ft holds 12, with room to spread out.",
          "For 10 to 14, Azimut 50 ft holds 15; Majesty 55 ft holds 18. Around 20 guests, Majesty 70 ft holds 28; Majesty 66 ft holds 22.",
          "Bring food and soft drinks at no extra charge, or book catering ahead. water, soft drinks, ice and tableware are included. Package food is halal, with vegetarian options available.",
        ],
      },
      {
        h: "Make Room For A Swim And A Wish",
        p: [
          "Plan swimming before 6 PM, only with the captain's permission. Weather, sea and route affect each stop. Jet ski, banana boat and donut rides cost extra.",
          "Share one wish for 2027, or save cards for New Year Day 2028. keep cards and decorations aboard",
          "Order custom cake three days ahead if you want one. Pack sunscreen, a jacket and comfortable clothes.",
        ],
      },
      {
        h: "Send One Clear Message Ahead",
        p: [
          "Book your New Year Day yacht ahead for better choice. ask us what remains free if booking on the day.",
          "WhatsApp +971544420441 with your date, guest count including children, hours and food choice. Add extras, allergies, young children, seasickness and anyone unable to swim.",
          "We send meeting point, boarding time and your plan in writing. Arrive 15 to 20 minutes early; late arrivals get no extra time.",
          "Remind every guest to carry the real ID card or passport, a photo on the phone is not accepted at the marina. Crew explain safety before departure.",
        ],
      },
    ],
    cta: "Plan Your January Escape",
  },
  {
    slug: "bachelor-party-dubai",
    title: "Bachelor Party Dubai: 5 Easy Steps to a Great Yacht Day",
    description:
      "Plan your bachelor party Dubai with friends, food and music. Compare yacht sizes, choose your hours and send six details for a private day on board.",
    tag: "Guide",
    date: "23 December 2026",
    image: bachelorPartyImg,
    keywords: "Bachelor party Dubai, yacht rental Dubai, best man, yacht party, swim stop",
    intro:
      "Your bachelor party Dubai starts with the groom's favourite people. Pick a day that leaves friends time after their flights. With our yacht rental Dubai options, you choose the pace. we help with the boat and agreed extras.",
    sections: [
      {
        h: "How Should Your Bachelor Party Dubai Day Flow?",
        p: [
          "Start with his friends, then choose space, timing and the small extras.",
        ],
      },
      {
        h: "Make Bachelor Party Dubai Plans About Him",
        p: [
          "Keep your bachelor party Dubai plans close to his taste. Invite friends he feels at ease with.",
          "Only your invited guests and our crew join this private trip. We can help plan surprise timing, decor and cake also",
          "Keep jokes kind and let friends rest after travel. One organiser keeps the group chat clear.",
        ],
      },
      {
        h: "Count Everyone And Leave Some Space",
        p: [
          "Count yourself and the groom before choosing your boat. spare seats leave room for meals and moving around.",
          "The 40 ft mini yacht holds 10; Majesty 48 ft holds 12. Azimut 50 ft takes 15, while Majesty 55 ft takes 18.",
          "Majesty 66 ft holds 22; Majesty 70 ft holds 28. For twenty friends, think about that extra space.",
          "Azimut 80 ft with jacuzzi holds 35 guests. Sunseeker 95 ft holds 20, so length alone cannot decide.",
        ],
      },
      {
        h: "Give Food And Music Their Time",
        p: [
          "Let him finish his lunch first.",
          "A bachelor party Dubai trip runs two to six hours. Three to four hours works well; each yacht has its own minimum.",
          "Bring meals and soft drinks free, or book catering ahead. Vegetarian choices are available; package food is 100% halal from certified Dubai restaurants.",
          "Every boat has Bluetooth sound; request a DJ as an extra. let groom choose songs before boarding",
          "For sunset, consider roughly three hours from 2:30 PM. Adjust to finish after sunset, around 5:35 PM in late December.",
        ],
      },
      {
        h: "Keep Games Simple And Follow The Crew",
        p: [
          "Hear the safety briefing before departure, then try a seated groom quiz. Lower music when crew speak; leave furniture and gear alone.",
          "Swimming needs suitable weather, sea, route and captain approval for every guest. It must happen before 6 PM.",
          "Request jet ski, banana boat or donut rides as extras. The captain may change course or stop unsafe fun.",
        ],
      },
      {
        h: "Send Six Details And Settle The Booking",
        p: [
          "Book your bachelor party Dubai through WhatsApp or call +971544420441. Send guest count, date and start time, hours, food and music, extras, and crew notes.",
          "Include allergies, non-swimmers, seasickness and any surprise in crew notes. We check space, agree details, then send written meeting and boarding details.",
          "Send names early and arrive 15 to 20 minutes before departure. Remind every friend to carry his real Emirates ID or passport, a photo of it on the phone is not enough at boarding. Late arrivals get no extra time",
        ],
      },
    ],
    cta: "Plan His Yacht Day",
  },
  {
    slug: "private-yacht-dubai",
    title: "Private Yacht Dubai: 5 Simple Steps to a Great Day Your Way",
    description:
      "Your private yacht Dubai trip keeps the boat for your group. Compare trips, choose space and meals, then send six details to plan your day with our team.",
    tag: "Guide",
    date: "22 December 2026",
    image: floatingImg,
    keywords: "Private yacht Dubai, yacht rental Dubai, shared cruise, private charter, yacht size",
    intro:
      "A private yacht Dubai trip keeps the boat for your invited guests. Our crew comes too, but other paying groups stay ashore. You book the whole space for your chosen hours. Empty seats can stay empty, even for two.",
    sections: [
      {
        h: "What Does Private Yacht Dubai Hire Give You?",
        p: [
          "Start with your people, then choose the space and plans that suit them.",
        ],
      },
      {
        h: "Who Joins Your Private Yacht Dubai Trip?",
        p: [
          "Our licensed captain and trained crew look after your group. Before leaving, they explain safety rules for everyone aboard.",
          "The captain may change your route or stop activities for safety. Your group gets the guest areas and an air-conditioned indoor space. Very welcome is that cooler seat after time outside",
        ],
      },
      {
        h: "Choose The Whole Boat Or A Seat",
        p: [
          "A shared cruise puts you beside other passengers on a set outing. A private charter gives your group the boat and more choice.",
          "You choose hours and start time within availability and operating limits. our fishing trips offer both formats, so check before booking.",
        ],
      },
      {
        h: "Set Your Hours, Route And Menu",
        p: [
          "Your songs get their turn at sea.",
          "Agree your hours and route with our captain on WhatsApp. Options include Dubai Marina, JBR, Palm Jumeirah and Bluewaters Island's big wheel, Ain Dubai.",
          "Every boat has Bluetooth, so bring your playlist. Pack food and soft drinks, or ask for catering ahead. Water, soft drinks and ice come included",
          "Pick one person to speak for everyone. lower music when our crew speaks, and name your favourite sight first.",
        ],
      },
      {
        h: "Match Yacht Size To Your Guest Count",
        p: [
          "For four guests, the 40 ft mini takes up to 10. Majesty 48 ft holds up to 12 guests.",
          "Around 10 guests, consider Azimut 50 ft, which holds 15. Majesty 55 ft holds 18; houseboat 55 ft is another option.",
          "For 20, Majesty 66 ft holds 22; Majesty 70 ft takes 28. Ferretti 78 ft and Sunseeker 95 ft each hold 20.",
          "Azimut 80 ft takes 35; Gulf Craft 90 ft holds 41. Majesty 88 ft and Italian 95 ft each take 45.",
          "Floating 100 ft holds 50; Corporate 105 ft takes 90. Tell us occasion too, since spare space matters.",
        ],
      },
      {
        h: "Send Six Details To Book",
        p: [
          "For yacht rental Dubai plans, message Toot Fun Yachts at +971544420441. Our WhatsApp team replies around the clock.",
          "Send six details: headcount, date and start time, hours, sights, food and music, guest needs. Count children too, and clearly mention allergies, seasickness or older guests. get the agreed details in writing",
          "Most trips depart Dubai Marina; confirmed bookings receive the exact meeting point. Each guest needs original Emirates ID or an original passport. Arrive 15 to 20 minutes early; late arrivals cannot extend booked time.",
        ],
      },
    ],
    cta: "Plan Your Private Trip",
  },
  {
    slug: "team-building-dubai",
    title: "Team Building Dubai: 5 Easy Steps for a Happy Yacht Day",
    description:
      "Plan team building Dubai with easy games, spare seats and time for food. Give colleagues a relaxed January yacht day, then close with a sunset pause.",
    tag: "Guide",
    date: "21 December 2026",
    image: teamBuildingImg,
    keywords: "team building Dubai, yacht rental Dubai, team outing, private yacht, small groups",
    intro:
      "Your team building Dubai plan needs room for people to just talk. Think four hours in January, with 10 to 40 colleagues aboard. Only your group, our captain and crew join the trip. Work can wait a little.",
    sections: [
      {
        h: "Make Team Building Dubai Feel Easy",
        p: [
          "Choose one goal, leave spare seats and give everyone time to talk.",
        ],
      },
      {
        h: "What Is Your Team Building Dubai Goal?",
        p: [
          "Choose one aim: welcome new faces, ease handovers or agree on a habit. Pair new staff with someone from another department.",
          "Ask what would help the next handover, keeping examples general. Or pick one habit to try next week. Job titles can rest also",
        ],
      },
      {
        h: "Pick Your Hours And Leave Spare Seats",
        p: [
          "For yacht rental Dubai, try a weekday within work hours. Plan team building Dubai for 2 PM to 6 PM in early January.",
          "Shift half an hour later in January's second half. Sunset moves from about 5:40 PM to about 6 PM across January.",
          "For ten colleagues, Azimut 50 ft and houseboat 55 ft each hold 15. Majesty 55 ft holds 18; Majesty 70 ft holds 28 for twenty colleagues.",
          "For thirty, Azimut 80 ft holds 35. For forty, Majesty 88 ft and Italian 95 ft each hold 45. Floating 100 ft holds 50.",
        ],
      },
      {
        h: "Mix People Across Two Decks",
        p: [
          "Give every voice some space.",
          "Mix departments in groups of four or five. Choose a reader to watch time. Ask about flybridge seating, with half upstairs and half below",
          "Without a flybridge, use the back deck and saloon. Swap only when our crew says it is safe. quiet listeners can choose when to speak.",
        ],
      },
      {
        h: "Keep Games Short And Food Next",
        p: [
          "Let team building Dubai start gently: depart at 2 PM, chat at 2:30 PM. At 3:15 PM, swap spaces and play.",
          "Try two truths and one wish, or ten company quiz questions. Stay seated or stand still; no running or balls. Hold rail during turns.",
          "At 4:15 PM, stop for food and free chat. Bring food or book catering; collect allergies and food needs first. Choose bites needing one hand.",
        ],
      },
      {
        h: "Close At Sunset And Send Five Lines",
        p: [
          "Close team building Dubai at 5:15 PM, then enjoy sunset before returning at 6 PM. Lower music, bring jackets and invite one sentence each. passing is fine",
          "Send five lines: people; January date and start; four hours; food needs; goal, spaces and equipment. WhatsApp us at +971544420441; agree details in writing before confirming.",
          "Bluetooth sound is included; ask about microphones, screens, trainers and game equipment. Book ahead, especially weekends. Our captain can change routes or stop games for safety.",
          "Arrive 15 to 20 minutes early with your Emirates ID or passport, in original form. Share our meeting point; late guests lose booked time. This is a dry trip, with no swimsuit needed.",
        ],
      },
    ],
    cta: "Plan Your Team Day",
  },
  {
    slug: "dubai-marina-cruise",
    title: "Dubai Marina Cruise: 5 Simple Tips for a Calm Winter Trip",
    description:
      "Plan your Dubai Marina cruise with simple winter tips for JBR, Bluewaters, sunset hours, yacht sizes and boarding details before your group steps aboard.",
    tag: "Guide",
    date: "20 December 2026",
    image: houseboat3Img,
    keywords: "Dubai Marina cruise, yacht rental Dubai, private yacht, yacht cruise, Marina channel",
    intro:
      "A Dubai Marina cruise starts best when you leave time to settle in. Your group has the boat, and our crew and captain join you. Pick your light, find your seat, and let the towers catch your eye first.",
    sections: [
      {
        h: "Plan Your Dubai Marina Cruise With Ease",
        p: [
          "Five small choices help you plan your winter time on board.",
        ],
      },
      {
        h: "Start Slowly And Look Up",
        p: [
          "Begin your Dubai Marina cruise slowly between the towers. After our crew's safety talk, choose an outside seat.",
          "Keep bags inside cabin so everyone has room to sit. the buildings look different from down here",
          "Every trip includes an air-conditioned interior for breaks from the breeze. Bluetooth lets you play your own music.",
        ],
      },
      {
        h: "Step Outside For JBR And Bluewaters",
        p: [
          "Your Dubai Marina cruise opens onto wider views near JBR. Look along the beach and promenade as you pass.",
          "Ain Dubai, the big wheel, stands on Bluewaters Island across from JBR. Follow crew guidance when moving on deck",
          "Put loose hats and napkins away as wind and waves increase. Hold the rail during turns; our captain adjusts the route for conditions.",
        ],
      },
      {
        h: "Which Dubai Marina Cruise Hour Fits?",
        p: [
          "Leave room for daylight.",
          "Around 4 PM suits a two-hour trip into golden light. Late-December sunset falls near 5:35 PM, with Marina lights towards your return.",
          "Start earlier for clear coastal views, or choose evening for lights and chats. bring a light jacket also.",
          "For swimming, choose late morning or midday, before 6 PM. Weather, route and captain's approval apply; parents must watch children",
        ],
      },
      {
        h: "Choose Space For Your Whole Group",
        p: [
          "For yacht rental Dubai, count adults and children before choosing seats. Allow room for everyone to eat together.",
          "The 40 ft mini yacht holds 10 guests; Majesty 48 ft holds 12. Majesty 66 ft holds 22.",
          "Ranges vary by boat: 40 to 55 ft holds 2 to 18. Boats of 66 to 80 ft hold 20 to 35. At 88 to 105 ft, capacity runs from 40 to 90.",
          "Most boats need two hours; the mini can take one. Larger boats need three to four hours; 95 ft Sunseeker needs four.",
        ],
      },
      {
        h: "Send Your Details Before The Day",
        p: [
          "Book your Dubai Marina cruise through WhatsApp at +971544420441. Send day, start time, duration, guest count, children's ages and mobility needs.",
          "Bring food and soft drinks, or request catering ahead. Water, soft drinks, ice and tableware are included; tell us about allergies.",
          "Most trips depart Dubai Marina; some larger boats leave elsewhere. we send exact meeting point after booking, with your agreed plan",
          "Each guest must pack their original passport or bring their original Emirates ID. Arrive 15 to 20 minutes early; lateness never extends booked time.",
        ],
      },
    ],
    cta: "Plan Your Winter Trip",
  },
  {
    slug: "yacht-with-jet-ski-dubai",
    title: "Yacht With Jet Ski in Dubai: Easy 4 Hour Plan",
    description:
      "Book a yacht with jet ski in Dubai with time for riding, resting and lunch. Plan fair turns, help new riders feel ready and keep your whole group happy.",
    tag: "Guide",
    date: "19 December 2026",
    image: jetSkiImg,
    keywords: "Yacht with jet ski, yacht rental Dubai, private yacht, jet ski ride",
    intro:
      "Your yacht with jet ski can please both riders and sun bed fans. Our 48 ft package holds up to 12 guests and has two bedrooms. Plan riding early, then eat together. Your yacht rental Dubai plan should leave room for both groups.",
    sections: [
      {
        h: "How Does Your Yacht With Jet Ski Day Work?",
        p: [
          "Give riders fair turns and leave everyone time to sit together.",
        ],
      },
      {
        h: "Where The Four Hours Go",
        p: [
          "Your yacht with jet ski lasts four hours, including one riding hour. Use the first 45 minutes to leave the marina and settle.",
          "Next comes riding while the boat waits. our captain may change this order to suit conditions",
          "The last two hours and 15 minutes cover lunch and the slow return. Enjoy the skyline, with swimming only if our captain allows it.",
        ],
      },
      {
        h: "Share Your Yacht With Jet Ski Time Fairly",
        p: [
          "List keen riders and those still deciding before you arrive. Nobody needs to ride just because friends do.",
          "Four riders sharing 60 minutes means about 15 minutes each. Six means about 10, before allowing for briefings and handovers.",
          "The crew sets the order and handles spare time. Give everyone a first turn before asking for another. Keep sunglasses ready also.",
        ],
      },
      {
        h: "Start Slowly And Listen",
        p: [
          "Your first turn can be gentle.",
          "A certified instructor rides with you and sets eligibility, speed and area. Tell them you're new, then follow their grip advice. Life jackets are supplied for all passengers.",
          "The instructor may stop riding because of wind or sea conditions. Tell us before booking if you cannot swim. a life jacket alone does not mean you can ride.",
          "Wear swimwear or a rash vest; water shoes work too. Leave phones and loose hats aboard, and strap your sunglasses. Keep fresh water for salty eyes, a towel and dry top ready",
          "December wind feels cooler when you're wet. Pregnant guests and those with back or neck pain should stay aboard. Ask your doctor about taking part.",
        ],
      },
      {
        h: "Let The Deck Guests Settle",
        p: [
          "Let non-riders choose seats while others get ready. Your package covers fuel, the captain and crew. We supply ice, plus water and soft drinks.",
          "Nobody needs another task during their rest time. bring favourite drinks if you wish.",
          "Meet for lunch once riders are dry. Leave time for chat also.",
        ],
      },
      {
        h: "Send Us Your Plans Before Boarding",
        p: [
          "For your yacht with jet ski, WhatsApp +971544420441. Send your date, morning or early afternoon start, guest count and riders' names.",
          "Mention beginners, children hoping to ride and guests staying aboard. The instructor decides who can join the riding.",
          "Bring food and non-alcoholic drinks, or request the optional mixed grill buffet. Tell us dietary needs before the day",
          "Every guest needs original ID or passport at marina check-in. Pets cannot come aboard. share arrival details with late joiners too.",
          "We can add riding to other packages and confirm plans in writing.",
        ],
      },
    ],
    cta: "Plan Your Day With Us",
  },
  {
    slug: "small-yacht-wedding-dubai",
    title: "Small Yacht Wedding in Dubai: Calm Plan for 45 Guests",
    description:
      "Plan your small yacht wedding in Dubai for up to 45 guests. Find simple advice on legal papers, three hours aboard, food, extras and guest comfort.",
    tag: "Guide",
    date: "18 December 2026",
    image: smallWeddingImg,
    keywords: "Small yacht wedding, yacht rental Dubai, yacht wedding, private yacht",
    intro:
      "Your small yacht wedding starts with the people you want beside you. We offer a 95 ft boat for up to 45 guests. It has two bedrooms and a three-hour minimum. Leave some space in your day for happy chats.",
    sections: [
      {
        h: "Your Small Yacht Wedding Starts Here",
        p: [
          "Count your guests, settle the papers and give each moment enough time.",
        ],
      },
      {
        h: "Count Every Person First",
        p: [
          "Count yourselves, children and helpers before you plan the seats. Tell us about your photographer and officiant so we can check everyone boarding.",
          "For yacht rental Dubai plans, leave room to sit and walk. Our 55 ft engagement boat holds up to 15 guests. A smaller wedding needs its own chat",
          "WhatsApp +971544420441 with your chosen day and number of guests. Ask us to put the agreed details in writing.",
        ],
      },
      {
        h: "Keep Legal Papers On Land",
        p: [
          "For a small yacht wedding, sort legal papers with the right office ashore. Keep that visit clear of boarding time.",
          "We can arrange an officiant through our team for words spoken aboard. Choose short vows or a reading, and give each speaker a turn.",
          "Each guest needs an original ID or passport, and pets cannot join. Send one clear reminder with arrival details. Keep papers out of bouquet.",
        ],
      },
      {
        h: "Give Three Hours Some Breathing Room",
        p: [
          "Leave time for a quiet smile.",
          "Your small yacht wedding needs at least three hours aboard. Parties usually last two to six hours, with three to four working best.",
          "Allow roughly 20 minutes for boarding, then vows in the opening hour. use the middle hour for food and short speeches.",
          "Save the last hour for cake if ordered, chats and the return. Leave ten quiet minutes between plans",
        ],
      },
      {
        h: "Which Small Yacht Wedding Extras Do You Want?",
        p: [
          "Flowers, decor, walkway rose petals, cake, a photographer and a DJ cost extra. Request them ahead, keeping paths clear and guests able to see.",
          "Captain, crew, fuel, water, soft drinks, ice, plates and cups are included. you may pack food and non-alcoholic drinks for the trip.",
          "A private chef is not included; ask us about your idea. Plan easy servings also. Near the marina, keep music lower after midnight.",
        ],
      },
      {
        h: "Plan For Wind, Shoes And Older Guests",
        p: [
          "A small yacht wedding needs a plan for wind too. Pin your veil, weight table cards and bring a shawl for after sunset.",
          "Discuss another ceremony spot and timing with us beforehand. the captain's safety choices come first, and weather or sea conditions cannot be promised.",
          "Wear flats or remove shoes on deck; save heels for ashore. One bedroom can serve as your dressing room.",
          "Seat grandparents near the saloon without repeated moves. share mobility needs early so we can discuss boarding, steps and transfers",
        ],
      },
    ],
    cta: "Plan Your Wedding With Us",
  },
  {
    slug: "houseboat-rental-dubai-versus-yacht",
    title: "Houseboat Rental Dubai or a Classic Yacht?",
    description:
      "Compare houseboat rental Dubai with a classic yacht for a calm day. Check guest limits, bedrooms, shade and lunch plans before choosing your private boat.",
    tag: "Guide",
    date: "16 December 2026",
    image: houseboat2Img,
    keywords: "houseboat rental Dubai, yacht rental Dubai, Luxury 55 Ft Houseboat, Floating 100 Ft Yacht, Dubai Marina",
    intro:
      "Your houseboat rental Dubai choice starts with how guests enjoy their day. Some want lunch and a long chat together. Others want fresh views before dessert reaches the table. For yacht rental Dubai, we ask about that first. the sofa can wait its turn.",
    sections: [
      {
        h: "Houseboat Rental Dubai for Your Kind of Day",
        p: [
          "Start with your guests, then compare the space and route.",
        ],
      },
      {
        h: "A Lounge or a Moving View",
        p: [
          "A houseboat feels like a lounge, with a wide, flat shape. A classic yacht brings changing views and a pointed bow. Cabins and several levels are common, but layouts differ.",
          "Our Luxury 55 Ft Houseboat holds up to 15 guests, with no bedrooms. Bookings start from 2 hours. It suits lunch or a quiet chat together",
          "Our Floating 100 Ft Yacht holds up to 50 guests and has 2 bedrooms. It offers space for parties and private events. Ask about bedroom access, use and any overnight plans.",
        ],
      },
      {
        h: "Calm Water Still Moves",
        p: [
          "Houseboats suit protected water, such as Dubai Marina. Passing boats and water movement can still rock them. even on calm water, our captain chooses where we can go.",
          "The NCM forecast for 18 to 20 December says the Arabian Gulf will be rough to very rough. It also says strong wind and cooler air.",
          "A cruising yacht offers more scope for sightseeing, subject to conditions. The final call on leaving the berth rests with our captain. Your trip may move to another day",
        ],
      },
      {
        h: "Check the Path to Your Seat",
        p: [
          "A wide boat can still have steps.",
          "Check the boarding point, handholds and path to your seats. A wide shape alone does not mean easy access.",
          "Think about grandparents, children and everyone sitting together. Shade depends on the layout and sun angle. choose seats where adults can watch children easily.",
          "Leave room to pass when lunch and bags arrive. Tell us about steps and shade needs before booking also.",
        ],
      },
      {
        h: "Lunch, Meetings and What Comes With It",
        p: [
          "For meetings, discuss tables, screens, background noise and privacy from nearby boats. Ask separately about a private chef and meals. Food does not come with the boat.",
          "Trips come with captain and crew, fuel, water, soft drinks and ice. Plates, a sound system, safety equipment and air conditioning are included.",
          "You leave the helm to our captain. Follow crew guidance on where to stand while moving",
        ],
      },
      {
        h: "Put Your Day in Writing",
        p: [
          "Send your guest count, children's ages and walking needs. We need your lunch plans and preferred balance of sitting and sightseeing.",
          "For private lunch, check how seats face nearby boats. Share any need for a separate rest space.",
          "Send your booking details to our team through WhatsApp at +971544420441. Confirm the boat, timing, food requests, route and weather backup in writing.",
        ],
      },
    ],
    cta: "Plan Your Calm Day",
  },
  {
    slug: "new-year-yacht-proposal-dubai",
    title: "New Year Yacht Proposal Dubai Before Midnight",
    description:
      "Plan your New Year yacht proposal Dubai evening with quiet timing, a safe ring pocket and room for a private answer before the midnight crowd cheers.",
    tag: "Guide",
    date: "15 December 2026",
    image: newYear2Img,
    keywords: "New Year yacht proposal Dubai, yacht proposal Dubai, Private yacht proposal, New Year proposal timing",
    intro:
      "Your New Year yacht proposal Dubai plan needs room for the answer. We suggest before 11pm or after the fireworks for a quieter moment. midnight can then be your first party as an engaged couple",
    sections: [
      {
        h: "New Year Yacht Proposal Dubai: When To Ask",
        p: [
          "Give your question space, with a safe ring pocket and time together.",
        ],
      },
      {
        h: "Choose Your Quiet Window",
        p: [
          "Before 11pm suits someone who prefers a private surprise. You can settle aboard without watching the clock.",
          "After the fireworks, wait until you both feel settled. Our captain's directions still come before your signal.",
          "Midnight suits a partner who likes noise and a crowd. But eyes turn skyward, and a stopped yacht can still move. Your partner deserve time to hear you clearly.",
        ],
      },
      {
        h: "Let The Captain Set The Pace",
        p: [
          "Gulf Business reported a midnight navigation pause for 31 December 2025. Routes and movement times depended on vessel size.",
          "A similar plan was expected, but remained unconfirmed on 15 December 2026. Last year's times cannot guide this year's trip. We follow the current rules, including any required stop.",
          "Use our team's boarding time and get ready before leaving. a late arrival cannot change marine traffic.",
          "The National reports midnight fireworks from Atlantis, The Palm towards Atlantis The Royal. That does not confirm your yacht's view",
        ],
      },
      {
        h: "Keep The Ring Journey Simple",
        p: [
          "Let the question have its own time.",
          "Keep the boxed ring zipped away, far from the rail. Practise reaching that pocket in your evening clothes.",
          "Choose a dry, flat spot approved by our crew. only kneel when your balance feels steady.",
          "No safe pocket? Agree a crew handover with one named person and a return signal. One person stays in charge, no passing round friends",
        ],
      },
      {
        h: "Keep Your Helpers Quiet",
        p: [
          "For yacht proposal Dubai plans, tell us your guest count early. Share your timing and a safe contact number. Tell us if your partner sees your alerts also.",
          "Request a private charter with crew; nearby water may still be busy. Agree who joins you and what stays private.",
          "Give one helper a ready signal and a wait signal. they should know your spot, then leave you space.",
          "Let friends join only when you are ready. You can skip the photographer if cameras feel awkward.",
        ],
      },
      {
        h: "Have A Warm Backup Plan",
        p: [
          "Bring warm layers, shoes with grip and clothes you can move in. Agree a shore backup; our captain decides sailing and waiting spots.",
          "Ask about flowers, cake, a sign, photographer or private chef. these are requests until agreed in writing.",
          "New Year's Eve gets busy, so ask early about spaces. For private evening, share your group size and wishes on WhatsApp +971544420441. Get the agreed details in writing before you pay.",
        ],
      },
    ],
    cta: "Plan Your Private Proposal",
  },
  {
    slug: "yacht-photoshoot-dubai-december",
    title: "Yacht Photoshoot Dubai For December",
    description:
      "Plan your yacht photoshoot Dubai outing with December sunset times, simple outfit ideas and family poses. Talk to us about your preferred day and group.",
    tag: "Guide",
    date: "14 December 2026",
    image: photoshootDecemberImg,
    keywords: "yacht photoshoot Dubai, rent a yacht Dubai, December family portraits, couple yacht portraits",
    intro:
      "Your yacht photoshoot Dubai plan starts with soft light and happy faces. December gives you warm light before sunset, around 5:30pm. A private yacht gives families and couples their own space. we can discuss your rent a yacht Dubai plans around that light",
    sections: [
      {
        h: "Plan Your Yacht Photoshoot Dubai Evening",
        p: [
          "Give everyone time to settle before the best light arrives.",
        ],
      },
      {
        h: "Pick A Background With Room For Faces",
        p: [
          "Choose the skyline for a clear Dubai feel. Keep faces large, especially for small holiday cards.",
          "The open sea suits quiet couple portraits with soft colours. Turn towards each other and keep the horizon away from faces.",
          "Seated portraits help mixed ages stay at similar heights. Small children can sit on a parent's lap. Leave space beside everyone for your card greeting.",
        ],
      },
      {
        h: "Keep Clothes And Hair Simple",
        p: [
          "Pick two colours, perhaps dusty blue and sand, or green and navy. White decks suit some contrast, without big logos or busy prints.",
          "Bring a light jacket for cooler air after dark. Flat shoes help with footing; ask our crew before going barefoot. Loose scarves need watching also",
          "A braid, low ponytail or clip keeps hair easier to manage. keep a spare tie close and wear your usual makeup. Try one test portrait before the group gathers.",
        ],
      },
      {
        h: "Let Everyone Join The Frame",
        p: [
          "Nobody needs to miss this one.",
          "Phones suit relaxed portraits, but clean the lens first. Use normal view and step back safely for groups. Take several frames in both directions.",
          "A photographer can help with full groups and larger prints. Ask us on WhatsApp before booking someone or bringing your own. Their place needs confirming; packages do not imply photography is included.",
        ],
      },
      {
        h: "Save The Soft Light For People",
        p: [
          "Aim for portraits around 4:30pm to 5:30pm in December. This is your portrait window, not your departure time. Confirm boarding, route and picture plans with us first.",
          "Arrive to the marina dressed, with your camera ready. Let children settle, then start with everyone together.",
          "Follow with couples, parent cuddles and close portraits, then natural moments. give children short breaks with their supervising adult and a familiar toy. Our captain decides safe positions",
          "The optional DSF drone and light show runs at 8pm and 10pm. Dates are 4 December 2026 to 17 January 2027, at The Beach JBR and Bluewaters. Our captain chooses where to wait, with no promised view.",
        ],
      },
      {
        h: "Sort The Last Details Before Boarding",
        p: [
          "Book early, especially Friday 25 December and Thursday 31 December. Tell us portraits come first when choosing your slot.",
          "Ask about changing space before bringing another outfit. a jacket swap saves time also.",
          "Drone shots need our team's agreement and the required permissions. Team approval alone does not replace permission to fly.",
          "Tell us when you want to sail and how many will join. Share your portrait idea on WhatsApp: +971544420441.",
        ],
      },
    ],
    cta: "Plan Your Portrait Evening",
  },
  {
    slug: "anniversary-yacht-dinner-dubai-december",
    title: "Anniversary Yacht Dinner Dubai In December",
    description:
      "Plan your anniversary yacht dinner Dubai evening with December lights or quieter waters. Talk to us about sunset, dinner seats and your personal requests.",
    tag: "Guide",
    date: "13 December 2026",
    image: anniversaryDinnerImg,
    keywords: "Anniversary yacht dinner Dubai, romantic yacht dinner Dubai, December yacht dinner, anniversary dinner on a yacht",
    intro:
      "Your anniversary yacht dinner Dubai plan starts with how you want to feel. Would you like festival lights, or more quiet time together? Tell us before we talk about flowers and dinner. we can start with just you two and discuss a suitable boat.",
    sections: [
      {
        h: "Plan Your Anniversary Yacht Dinner Dubai Evening",
        p: [
          "Choose your mood, dinner time and seats before adding the little extras.",
        ],
      },
      {
        h: "Choose Lights Or A Quiet Spot",
        p: [
          "Dubai Shopping Festival runs from 4 December 2026 to 17 January 2027. Nightly drones and building projections feature between The Beach JBR and Bluewaters.",
          "Sunset is around 5:30pm, while the festival window runs from 7:30pm to 10:30pm. There are two shows, so discuss the gap and your dinner hour.",
          "Both may fit if your agreed trip times allow. Our captain decides where we can wait, with no promised spot or clear view. A quieter spot is a preference too",
        ],
      },
      {
        h: "Find Seats For A Proper Chat",
        p: [
          "For your romantic yacht dinner Dubai evening, choose seats facing each other. A wide table gap feels wider in the wind.",
          "Ask our crew for a quiet corner away from the speaker. The boat layout matters, so discuss this before choosing.",
          "December air gets cooler after dark, especially when you sit still. Ask about indoor dining if either of you feels cold easily. warm shoulders make better dinner company.",
        ],
      },
      {
        h: "Keep The Evening Easy",
        p: [
          "Leave room for a slow dinner.",
          "Dessert outside may work if the boat and dinner plans allow. Bring a warm layer each, and keep yours close also.",
          "Wear clothes you can move in and shoes with steady grip. Ask us about onboard footwear rules before you arrive",
          "Board early enough to settle before sunset around 5:30pm. Put bags away, then choose lights, a card or more talk after dinner.",
        ],
      },
      {
        h: "Ask About Your Personal Extras",
        p: [
          "Cake, flowers, decorations and table styling are things to ask about, not things to assume. Music needs a chat too.",
          "Share your menu wishes, dietary needs and song title before booking. for private dinner, tell us which small detail matters most.",
          "Ask before buying an outside cake, including its size and storage needs. For a surprise, name your contact and what stays secret. Still share clothing advice with your partner.",
        ],
      },
      {
        h: "Save Your Date And Share The Plan",
        p: [
          "Christmas Day is Friday 25 December, and New Year's Eve is Thursday 31 December. Book early for these holiday weeks.",
          "Share nearby dates if those work for you too. One small gift fits beside you more easily than a large bag",
          "Send your date, preferred hours and mood through WhatsApp at +971544420441. Add your dinner hour and indoor seating wishes also.",
        ],
      },
    ],
    cta: "Plan Your Anniversary",
  },
  {
    slug: "family-yacht-charter-dubai-holiday-visitors",
    title: "Family Yacht Charter Dubai With Visiting Relatives",
    description:
      "Plan a family yacht charter Dubai trip with visiting relatives. Get simple tips on seats, children, food and boarding, with time for the host to relax.",
    tag: "Guide",
    date: "12 December 2026",
    image: familyHolidayImg,
    keywords: "Family yacht charter Dubai, Dubai yacht hire, Visiting relatives, Family yacht trip",
    intro:
      "Your family yacht charter Dubai plan starts with the people coming aboard. Parents may want a quiet chat while cousins want everyone together. We can discuss Dubai yacht hire around their pace and needs. You deserve a seat beside them, with no more airport runs for now.",
    sections: [
      {
        h: "Family Yacht Charter Dubai For All Ages",
        p: [
          "Start with your family's needs, then choose the boat and time.",
        ],
      },
      {
        h: "Pick A Time After Everyone Has Rested",
        p: [
          "Leave recovery time after flights, especially for guests travelling far. Morning suits early risers who feel tired after lunch. Keep breakfast slow and leave enough time for boarding.",
          "Early sunset suits relatives who need a slow start. December sunset falls around 5:30pm, so plan your sailing time around it. pack warm layers for older guests",
          "Choose a trip length your least energetic relative can enjoy. Allow time to board and chat, then leave a gap before dinner.",
        ],
      },
      {
        h: "Choose Seats Before Choosing The Boat",
        p: [
          "Send separate counts for adults and children, including anyone still deciding. We can discuss fleet options using that full guest list.",
          "Look for shaded, supportive seats where older guests can join the chat. Mention mobility needs and check paths between shared spaces. A lovely deck needs good seats also.",
          "For a baby, share your needs and the pushchair's folded size. Check boarding space, storage and room to move before choosing.",
        ],
      },
      {
        h: "Give Each Child A Clear Plan",
        p: [
          "Small guests need clear plans too.",
          "Share children's ages and sizes to discuss suitable life jackets before booking. Assign an adult to watch each younger child. Follow our crew's safety advice",
          "Discuss swimming first, including each child's age and ability. our captain decides what suits the conditions. Keep swimming off the promise list until then.",
        ],
      },
      {
        h: "Settle Food Before Shopping",
        p: [
          "Our yacht packages can help you think through meal plans. Keep food simple if your family mainly wants to chat.",
          "Ask on WhatsApp about drinks, cake, life jackets and diet needs. For lunch on board, ask us what food options suit your group before you plan. Extras you ask for are not included unless we confirm them.",
          "Ask before bringing your own food or drinks, including storage and prep needs. agree on those details before shopping",
        ],
      },
      {
        h: "Share One Plan Before Boarding",
        p: [
          "Every guest needs ID; check our boarding documents guide beforehand. Share boarding details with each household, then listen to the crew's briefing. Let older guests settle into their seats.",
          "Plan early for busy Christmas Day, Friday 25 December, and New Year's Eve, Thursday 31 December. School winter break runs from 14 December to 3 January.",
          "Choose one family contact to gather names, times and comfort needs. Send these with your dates to Toot Fun Yachts on WhatsApp at +971544420441.",
        ],
      },
    ],
    cta: "Plan Your Family Outing",
  },
  {
    slug: "corporate-yacht-party-dubai-year-end",
    title: "Corporate Yacht Party Dubai For Your Year End",
    description:
      "Plan your corporate yacht party Dubai with space for dinner, sunset boarding and clear food plans. Give your team an easy December evening on the water.",
    tag: "Guide",
    date: "11 December 2026",
    image: corporatePartyImg,
    keywords: "Corporate yacht party Dubai, yacht charter Dubai, December team party, Company yacht dinner",
    intro:
      "Your corporate yacht party Dubai plan starts with who can join. Choose a December date, a guest count and your party mood. We can discuss yacht charter Dubai options from there. The office spreadsheet can take the evening off.",
    sections: [
      {
        h: "How To Plan Your Corporate Yacht Party Dubai",
        p: [
          "Give your team time for dinner, a few thanks and easy chats.",
        ],
      },
      {
        h: "Choose Space Your Team Can Use",
        p: [
          "Pick your yacht around how the team will spend the evening. For dinner, check everyone can sit together with room for service.",
          "For a lively gathering, allow clear paths and space for the welcome. Food setups and screens take room also",
          "Check indoor seats for guests who want shelter. yacht length alone cannot tell you the agreed guest capacity. Share screen, sound and power needs early, and agree equipment separately.",
        ],
      },
      {
        h: "Put One Person In Charge",
        p: [
          "Check leave plans and shifts before asking colleagues to choose dates. Give replies a deadline, then name one organiser and a booking approver.",
          "Send us your first date, backup date, guest range, timing and budget. Say if you want a quiet dinner or a livelier party.",
          "Before paying, get the yacht, capacity, duration, plans and terms in writing. Share finance needs, correct billing details and your office deadline early. Allow time for arrival, welcome, dinner and chats",
        ],
      },
      {
        h: "Give Dinner Its Own Plan",
        p: [
          "Good food needs a little homework.",
          "Ask one colleague to gather food needs in private. Agree the menu, serving style and meal time to fit your space. Ask if a private chef is available.",
          "Give guests with different drink tastes a fair choice. check what is offered, what is included and rules for bringing drinks. Get the drinks plan in writing before guests arrive.",
        ],
      },
      {
        h: "Leave Room For December Light",
        p: [
          "Early December sunset in Dubai is around 5:30 pm. Plan afternoon boarding, with enough time for everyone to arrive.",
          "Send the boarding spot and arrival time ahead. Keep a named guest list and remind everyone to bring ID. One organiser should stay reachable when guests arrive to the marina.",
          "Keep sunset free for chats, then give a short thank-you. Lower music for speeches and keep dinner chat easy. Ask guests to bring light layer, and share onward travel plans before returning",
        ],
      },
      {
        h: "Settle The Last Details",
        p: [
          "Share branding artwork, sizes and placement before making anything. Keep slides short and let one person handle music requests. Agree later volume changes with our crew.",
          "Settle weather terms and who calls whom before booking. Indoor seats cannot replace safe sailing conditions. Our captain's safety calls come before the party plan.",
          "Send Toot Fun Yachts your guest count, date and party idea. Reach us on WhatsApp at +971544420441 before sending the invites.",
        ],
      },
    ],
    cta: "Plan Your Team Night",
  },
  {
    slug: "new-years-eve-yacht-dubai-fireworks",
    title: "Dubai New Year Yacht Charter: Pick Your View",
    description:
      "Plan your Dubai New Year yacht charter around JBR, Palm Jumeirah or Burj Al Arab. Pick your view, check deck space and settle boarding details with us.",
    tag: "Guide",
    date: "10 December 2026",
    image: newYearImg,
    keywords: "Dubai New Year yacht charter, yacht charter Dubai, Dubai yacht fireworks, Palm Jumeirah fireworks",
    intro:
      "Your Dubai New Year yacht charter starts with one favourite waterfront view. Choose JBR, Palm Jumeirah or Burj Al Arab before picking your yacht. Thursday 31 December 2026 brings the countdown into 2027. we can plan around your first choice, with other distant displays as extras.",
    sections: [
      {
        h: "Which Dubai New Year Yacht Charter View Suits You?",
        p: [
          "Choose your main display, then talk through the deck and boarding details with us.",
        ],
      },
      {
        h: "Choose Your Waterfront",
        p: [
          "The National's list, updated on 9 December, names The Beach at JBR. Dubai Marina helps place it on the map, but promises no viewing berth.",
          "Atlantis The Palm and Atlantis The Royal are listed for midnight fireworks. Seeing both equally well depends on your position at sea",
          "Burj Al Arab, Jumeirah Beach Hotel and Jumeirah Marsa Al Arab appear too. Pick one main direction before choosing your yacht. For private evening, a clear first choice helps us plan.",
        ],
      },
      {
        h: "Keep Distant Shows In Their Place",
        p: [
          "Burj Khalifa and Burj Park have listed midnight fireworks, drones and lights. The tower stands inland, away from your coastal yacht view. The J1 Beach listing describes its show as distant.",
          "Detailed lights and drone shapes may be hard to see from sea. Al Seef on Dubai Creek and Dubai Creek Harbour are separate choices. they are not extra stops on a Marina route.",
        ],
      },
      {
        h: "Let The Captain Pick The Position",
        p: [
          "The deck is yours, the sea is shared.",
          "RTA ferry, abra and water taxi cruises share the waterways. We cannot promise an exact spot at sea. Our captain follows official rules and conditions when choosing where to wait.",
          "As of 10 December, the 31 December 2026 marine plan is not out yet. Dubai Media Office reported last year's plan in mid December. last year's times cannot set this year's sailing plan",
        ],
      },
      {
        h: "Check Where Everyone Will Sit",
        p: [
          "For yacht charter Dubai plans, check usable outdoor space before cabin style. Rails, roof supports and other guests can block seated views.",
          "Tell us children's ages so we can discuss what suits them and boarding needs. For family evening, seats and the late finish matter too.",
          "Wear clothes you can move in and footwear suited to boarding rules. Bring a light layer and a small bag also",
        ],
      },
      {
        h: "Settle Boarding And Your Booking",
        p: [
          "Keep your meeting pin, crew number, arrival time and boarding deadline together. Arrive with everyone ready, and agree your return details.",
          "Follow crew guidance, keep access clear and ready your phone before midnight. your return follows agreed plans and official movement controls.",
          "Send group size and preferred view through WhatsApp on +971544420441. We'll discuss the yacht, free dates, price, boarding and intended viewing area.",
          "Normal cruising prices do not settle a New Year's Eve quote. Ask about a private chef if wanted; do not assume one is included.",
        ],
      },
    ],
    cta: "Plan Your Midnight View",
  },
  {
    slug: "luxury-yacht-refits-dubai",
    title: "Luxury Yacht Refits in Dubai: What to Check Before You Book",
    description:
      "Luxury yacht refits in Dubai are not all the same. Learn how to read the refit dates, work list and recent photos before you book your yacht.",
    tag: "Guide",
    date: "9 December 2026",
    image: refitImg,
    keywords: "luxury yacht refits in Dubai, yacht refit, refitted yacht, luxury yacht rental Dubai Marina, yacht interior",
    intro:
      "Luxury yacht refits in Dubai can mean new cushions or a full rebuild. The word refit does not tell you which one. Many people search luxury yacht rental Dubai Marina and see this word in the listing. Here we show you what to ask before you book.",
    sections: [
      {
        h: "What Do Luxury Yacht Refits in Dubai Really Change?",
        p: [
          "A refit can change seats, rooms or systems. Check these points first.",
        ],
      },
      {
        h: "Ask Which Kind of Work Was Done",
        p: [
          "A light refresh means new seat covers, paint or lights. the sofa under the cover may still be the old one.",
          "An interior rework means new furniture or a changed room layout. The work list should say it clearly.",
          "Technical work means cooling, equipment and hidden systems. Ask if each part was serviced, repaired or replaced. A new saloon does not mean new engines",
        ],
      },
      {
        h: "Know the Build Year and the Refit Dates",
        p: [
          "The build year is the year the yacht was made. A refit does not change it.",
          "Ask for the date when the refit was finished. Planned work and work in progress are not ready yet.",
          "If the work was done in stages, ask for a date for each stage. Seats, bathrooms and equipment can have different dates",
        ],
      },
      {
        h: "Check the Rooms You Will Use Most",
        p: [
          "You will sit on the sofa all evening.",
          "Look at how the saloon seats are placed and where table is. Check how much space you have to walk.",
          "The dining area needs the same check. ask if the table and chairs are new, or only the surface was changed.",
          "Imagine you pull out a chair while someone is sitting next to you. Then look at the photo again",
        ],
      },
      {
        h: "Find Out What Stayed the Same",
        p: [
          "If the listing says new saloon seats, ask about the deck furniture also. a part with no description is just unknown.",
          "Steps, doorways, fixed seats and room walls may stay as they were. Check them if someone in your group needs easy movement.",
          "When you arrive, walk through the spaces you chose. if something looks different from the description we agreed, tell our crew.",
        ],
      },
      {
        h: "Look at Recent Photos Before You Book",
        p: [
          "Photos should show the yacht after the work. Ask the date each photo was taken, not the date it was uploaded.",
          "Ask for one photo of the whole room, taken from the door. a wide lens can make a small room look big.",
          "Many guest forget the parts that were not refitted. Ask for recent photos of them too.",
          "A newer refit does not always mean a better trip. For luxury yacht rental Dubai Marina, the right spaces matter more than the refit year.",
          "Found a refit description you like? Send it to us on WhatsApp, +971 54 442 0441. Tell us the evening you want and the spaces that matter most. For the date you want, we confirm the yacht details and the recent photos we have.",
        ],
      },
    ],
    cta: "Ask us about a refitted yacht",
  },
  {
    slug: "complete-guide-choosing-right-yacht-dubai",
    title: "Complete Guide Choosing Right Yacht Dubai",
    description:
      "Complete Guide Choosing Right Yacht Dubai helps you compare yacht sizes, guest capacity, prices, facilities, and routes for the perfect private trip.",
    tag: "Guide",
    date: "15 August 2026",
    image: yachtHero,
    keywords: "choosing a yacht in Dubai, right yacht size, yacht rental guide, family yacht, party yacht",
    intro:
      "Choosing the right yacht is the first and most important decision when planning a sea trip in Dubai. The right choice means a fun, safe experience for every guest — the wrong one means overcrowding or unnecessary extra costs. In this guide we cover everything you need to make the best call.",
    sections: [
      {
        h: "How to Choose the Right Yacht Rental in Dubai",
        p: [
          "The right choice comes down to three factors: __guest count__, __occasion type__, and __trip duration__. The sections below break each one down with practical examples.",
        ],
      },
      {
        h: "1. Start with your guest count",
        p: [
          "Golden rule: a comfortable yacht uses about 70% of its maximum capacity. A 12-guest yacht is ideal for 8-9 people.",
          "Groups of 2-10: mini yacht 40ft or Majesty 48ft.",
          "Groups of 15-25: Majesty 66ft or Azimut 80ft.",
          "Groups of 30-50: 95ft Italian yacht or Majesty 88ft.",
          "Groups of 50+ for events: the 105ft corporate yacht seats up to 90 guests.",
        ],
      },
      {
        h: "2. Pin down the occasion",
        p: [
          "Family trips: bedrooms for downtime — yachts with at least two cabins.",
          "Birthday parties: open space for dancing — yachts with a wide upper deck.",
          "Weddings: room for decor and tables — yachts 90ft and above.",
          "Marriage proposals: privacy first — a mini yacht or 48ft yacht is plenty.",
          "Corporate events: a meeting area — the 100ft corporate yacht.",
        ],
      },
      {
        h: "3. Compare prices against time and value",
        p: [
          "Prices range from AED 450/hour (mini yacht) up to AED 5,000/hour (super yacht).",
          "The minimum booking is usually two hours — 3-4 hours gives you a better trip.",
          "Full-day trips offer the best value per hour.",
          "Prices include crew, fuel, insurance, and basic drinks.",
        ],
      },
      {
        h: "4. Ask what add-ons are included",
        p: [
          "Most yachts include drinks and basic hospitality.",
          "Cake, decor, and photographer are optional add-ons at special rates.",
          "Premium food (BBQ, buffet) needs to be ordered 24 hours in advance.",
          "Water sports (jet ski, banana boat) are charged separately by the hour.",
        ],
      },
      {
        h: "In short",
        p: [
          "Choosing the right yacht comes down to a simple formula: guests + occasion + budget + duration. Message us for a free consultation and a recommendation on the best yacht for your trip.",
        ],
      },
    ],
  },
  {
    slug: "yacht-birthday-party-ideas-dubai",
    title: "Best Yacht Birthday Party Ideas Dubai",
    description:
      "Best Yacht Birthday Party Ideas Dubai for decorations, themes, cakes, catering, entertainment, photography, and unforgettable celebrations on the water.",
    tag: "Parties",
    date: "12 August 2026",
    image: partyBirthday,
    keywords: "yacht birthday party Dubai, yacht party planning, yacht decor, birthday cake, party on the sea",
    intro:
      "Traditional birthday parties can feel forgettable. But a birthday party on a luxury yacht in Dubai Marina? That's the kind of experience guests talk about for years. Here are 10 standout ideas to make your party the talk of the town.",
    sections: [
      {
        h: "How to Plan an Unforgettable Birthday Celebration on a Yacht in Dubai",
        p: [
          "A __birthday party on a yacht in Dubai__ is an experience no venue can match. Here are 10 ideas to make the night unforgettable — from decor to menu to fireworks.",
        ],
      },
      {
        h: "1. Commit to a nautical theme",
        p: [
          "Pick a signature colour (gold, royal blue, turquoise) and carry it through balloons, tables, and decor.",
          "Suggested themes: Seven Seas, Pirates (for kids), Great Gatsby, Tropical Paradise.",
        ],
      },
      {
        h: "2. Time it for sunset for standout photos",
        p: [
          "Best party window: 4-8pm, so you catch the sunset.",
          "Save 30 minutes before sunset for photos with the Dubai skyline.",
        ],
      },
      {
        h: "3. Order a custom cake",
        p: [
          "We work with Dubai's top cake shops.",
          "Popular shapes: 3D yacht, Ain Dubai, mini Burj Khalifa.",
          "Flavours: Belgian chocolate, fresh strawberry, Madagascar vanilla.",
        ],
      },
      {
        h: "4. Book a professional DJ or live music",
        p: [
          "Every yacht in our fleet has a pro sound system.",
          "DJ option: Arabic or English DJ, whatever you prefer.",
          "Live oud or violin: perfect for romantic vibes.",
        ],
      },
      {
        h: "5. Interactive games and activities",
        p: [
          "Jet ski with an instructor — a thrill for the adults.",
          "Banana boat — group fun.",
          "Snorkelling — explore under the surface.",
          "Deck games: ping pong, cultural trivia.",
        ],
      },
      {
        h: "6. A full food menu",
        p: [
          "Middle Eastern buffet: mezze, grills, rice, salads.",
          "Vegetarian and halal options.",
          "Drinks: fresh juices, mocktails, Arabic tea.",
        ],
      },
      {
        h: "7. Photographer and videographer",
        p: [
          "A pro photographer catches the moments without intruding.",
          "4K video plus drone for aerial shots.",
          "Digital album ready inside 48 hours.",
        ],
      },
      {
        h: "8. Guest surprises",
        p: [
          "Custom favours (candle, keychain, luxury soap).",
          "Personalised thank-you cards.",
          "Small perfume bottles as keepsakes.",
        ],
      },
      {
        h: "9. Lights and lasers after dark",
        p: [
          "Coloured LED lighting turns the deck into a dance floor.",
          "A custom laser show timed to the birthday song.",
        ],
      },
      {
        h: "10. Close with a fireworks moment",
        p: [
          "Small fireworks on deck for a cinematic ending.",
          "They need a special permit — we handle it for you.",
        ],
      },
    ],
    cta: "Book your yacht birthday party",
  },
  {
    slug: "best-fishing-seasons-dubai",
    title: "Best Fishing Seasons Dubai — Types & Times Guide",
    description:
      "Best Fishing Seasons Dubai guide covering hammour, sheri, kingfish, tuna and barracuda peak times, ideal trip windows, and top fishing spots.",
    tag: "Fishing",
    date: "8 August 2026",
    image: fishingShared,
    keywords: "Dubai fishing trips, UAE fishing seasons, hamour sheri kingfish, Dubai deep-sea fishing, best time to fish",
    intro:
      "Fishing in Dubai's waters is unbeatable — but timing is the key. Every species has its season, and every season has its playbook. In this guide the Toot Fun team walks you through the best times to fish and which species you can expect in each one.",
    sections: [
      {
        h: "When Is the Best Time to Go Fishing in Dubai?",
        p: [
          "The __best fishing season in Dubai__ runs __November through February__ — mild weather, calm sea, and peak __hammour__ and __sheri__ catches. The full breakdown by season is below.",
        ],
      },
      {
        h: "Winter (November - February) — peak season",
        p: [
          "The best season, hands down. Mild weather (18-25°C), calm water, and abundant fish.",
          "Species: hamour, sheri, farsh, tarabidi.",
          "Best hours: dawn (6-9am) and late afternoon (3-6pm).",
          "Book early — winter trips fill up a month ahead.",
        ],
      },
      {
        h: "Spring (March - May) — kingfish season",
        p: [
          "Comfortable heat (25-32°C) and calm sea.",
          "Species: kingfish, barracuda, sheri.",
          "Kingfish are strong and fast — a great sport trip.",
          "Best time: early morning before the heat picks up.",
        ],
      },
      {
        h: "Summer (June - September) — specialised dawn trips",
        p: [
          "High temperatures (35-45°C) — we recommend pre-sunrise trips.",
          "Species: tuna, mackerel, sardine.",
          "Deep-sea tuna trips need bigger boats and longer runs.",
          "Bring strong sunscreen and a wide-brim hat.",
        ],
      },
      {
        h: "Autumn (October - November) — start of peak season",
        p: [
          "Temperatures drop gradually — ideal weather.",
          "Species: hamour, sheri, kingfish, tuna.",
          "Big variety — great for beginners and pros alike.",
          "Prices start climbing as peak season nears.",
        ],
      },
      {
        h: "What to bring",
        p: [
          "Gear: we provide everything (rods, line, bait).",
          "Clothing: comfortable, hat, sunglasses, non-slip shoes.",
          "Seasickness tablets for anyone who's sensitive to the swell.",
          "A camera for your first catch.",
        ],
      },
    ],
  },
  {
    slug: "romantic-marriage-proposal-yacht-dubai",
    title: "How to Plan a Romantic Marriage Proposal Yacht Dubai — Step by Step",
    description:
      "Romantic Marriage Proposal Yacht Dubai ideas featuring elegant decorations, flowers, photography, sunset views, and private yacht experiences.",
    tag: "Occasions",
    date: "3 August 2026",
    image: partyProposal,
    keywords: "yacht proposal, Dubai engagement, romantic yacht, proposal planning",
    intro:
      "A proposal is a single moment that becomes a lifelong story. Choosing a yacht in Dubai Marina, with sunset as your backdrop, turns that moment into cinema. Here's a full step-by-step guide to planning the perfect proposal.",
    sections: [
      {
        h: "How to Plan the Perfect Yacht Proposal in Dubai",
        p: [
          "A __marriage proposal on a yacht in Dubai__ combines total privacy, a cinematic sunset backdrop, and a moment neither of you will ever forget. Here's a step-by-step plan.",
        ],
      },
      {
        h: "1. Choose the right yacht",
        p: [
          "Mini yacht 40ft: complete privacy (2-4 people).",
          "Majesty 48ft: more space plus a surprise for 12 guests.",
          "Majesty 55ft: for the bigger celebration after the 'yes' — 15-18 guests.",
        ],
      },
      {
        h: "2. Nail the timing",
        p: [
          "Half an hour before sunset — the magic-hour light.",
          "Best months: October - March (mild weather).",
          "Skip peak summer unless it's after sunset.",
        ],
      },
      {
        h: "3. Decor and details",
        p: [
          "Rose petals across the deck.",
          "Safe, battery-operated candles.",
          "A 'Will You Marry Me?' light-up sign.",
          "A champagne bottle with two engraved flutes.",
          "The ring, hidden strategically.",
        ],
      },
      {
        h: "4. Music",
        p: [
          "Her favourite song, cued for the moment.",
          "Live oud option — an authentic Arabic feel.",
          "A romantic global playlist.",
        ],
      },
      {
        h: "5. The hidden photographer",
        p: [
          "A photographer catches the moment before she notices.",
          "Drone for aerial shots.",
          "Full 4K video to keep forever.",
        ],
      },
      {
        h: "6. Family and friends surprise",
        p: [
          "A second yacht arrives with family after the 'yes'.",
          "Drone carrying a congratulations banner.",
          "Small fireworks for a stunning finish.",
        ],
      },
      {
        h: "7. Romantic dinner to follow",
        p: [
          "A luxury buffet or five-course dinner.",
          "Her favourite dishes.",
          "A custom engagement cake.",
        ],
      },
      {
        h: "Final tips",
        p: [
          "Book at least three weeks in advance.",
          "Check the weather two days out.",
          "Keep the ring safe — use a small pouch.",
          "Leave the planning to us — this is what we do.",
        ],
      },
    ],
    cta: "Plan your proposal with our experts",
  },
  {
    slug: "breakfast-on-yacht-dubai",
    title: "Breakfast on Yacht Dubai — How to Build a Perfect Morning",
    description:
      "Breakfast on Yacht Dubai offers a private morning cruise with fresh food, peaceful views, comfortable yachts, and memorable moments on the water.",
    tag: "Packages",
    date: "28 July 2026",
    image: breakfastImg,
    keywords: "yacht breakfast package Dubai, sea breakfast, luxury breakfast Dubai, morning yacht",
    intro:
      "Hotel breakfast has become predictable. Breakfast on your own yacht while the sun rises over Dubai Marina? That's a different experience entirely. Here's what makes the yacht breakfast package special, who it suits, and how to book.",
    sections: [
      {
        h: "Breakfast on a Yacht Dubai | Luxury Morning Cruise",
        p: [
          "A __breakfast package on a yacht in Dubai__ turns a normal morning into an unforgettable one — calm waters, marina views, and a full Arabic breakfast on board.",
        ],
      },
      {
        h: "Why breakfast on a yacht",
        p: [
          "Total calm before the city gets loud.",
          "360° views of Dubai's landmarks.",
          "Full privacy — no crowds, no waiting.",
          "Perfect weather in the early morning, even in summer.",
        ],
      },
      {
        h: "What's in the package",
        p: [
          "A 4-hour trip (7am - 11am).",
          "Middle Eastern breakfast: foul, hummus, cheese, eggs, labneh, honey.",
          "Arabic coffee, green tea, fresh juices.",
          "Dates and local jam.",
          "Seats up to 12 guests on the 48ft yacht.",
          "Price: AED 3,000 / 4 hours.",
        ],
      },
      {
        h: "Who it suits",
        p: [
          "Couples on their honeymoon.",
          "Families over the weekend.",
          "Informal business meetings.",
          "Celebrating a special occasion (engagement, retirement, anniversary).",
          "Travellers looking for a standout experience.",
        ],
      },
      {
        h: "Tips for the best experience",
        p: [
          "Book at least two days ahead.",
          "Arrive at the marina by 6:45am.",
          "Bring a camera for sunrise shots.",
          "Wear light, comfortable clothes — mornings are cool.",
          "Let us know in advance about any food allergies.",
        ],
      },
    ],
    cta: "Book the yacht breakfast package",
  },
  {
    slug: "sport-yacht-vs-superyacht-dubai",
    title: "Sport Yacht vs Superyacht Dubai — A Simple Guide",
    description:
      "Sport Yacht vs Superyacht Dubai comparison covering size, speed, facilities, guest capacity, comfort, charter prices, and the best option for your trip.",
    tag: "Fleet",
    date: "22 July 2026",
    image: fleetImg,
    keywords: "yacht types, sport yacht, super yacht, luxury yacht, yacht size",
    intro:
      "'Yacht' is a word that covers a lot of different boats — from small speed boats to 100-foot floating palaces. This guide simplifies the differences so you can pick what fits.",
    sections: [
      {
        h: "What Is the Difference Between a Sport Yacht and a Superyacht?",
        p: [
          "__Sport__, __luxury__, and __super yachts__ each serve a different trip style. Here's a simple side-by-side so you can pick the right one for your Dubai cruise.",
        ],
      },
      {
        h: "1. Sport yacht",
        p: [
          "Size: 30-60ft.",
          "Speed: fast (35+ knots).",
          "Traits: light, quick, modern styling.",
          "Best for: short trips, quick tours, fishing.",
          "Our examples: mini yacht 40ft, Majesty 48.",
          "Price: AED 450-650/hour.",
        ],
      },
      {
        h: "2. Luxury yacht",
        p: [
          "Size: 60-100ft.",
          "Speed: mid-range (20-30 knots).",
          "Traits: spacious, cabins, jacuzzi.",
          "Best for: parties, longer trips, big families.",
          "Our examples: Azimut 80, Majesty 88.",
          "Price: AED 1,500-2,000/hour.",
        ],
      },
      {
        h: "3. Super yacht",
        p: [
          "Size: 100ft+.",
          "Speed: slower (15-25 knots).",
          "Traits: a full floating palace, cinema, games lounge.",
          "Best for: major events, corporate, premium parties.",
          "Our examples: 105ft corporate yacht, Sunseeker 95 super yacht.",
          "Price: AED 3,000-5,000/hour.",
        ],
      },
      {
        h: "Which one fits you",
        p: [
          "Small group (2-6) → sport yacht.",
          "Family or small party (10-20) → luxury yacht.",
          "Big party or corporate event (30+) → super yacht.",
        ],
      },
    ],
  },
  {
    slug: "best-yacht-party-add-ons-dubai",
    title: "Best Yacht Party Add-Ons Dubai — Full Guide",
    description:
      "Best Yacht Party Add-Ons Dubai includes catering, decorations, photography, live entertainment, water sports, cakes, flowers, and private transfers.",
    tag: "Add-ons",
    date: "18 July 2026",
    image: cakeImg,
    keywords: "yacht party add-ons, yacht cake, party decor, yacht DJ, yacht photographer",
    intro:
      "A luxury yacht without add-ons is like a great dish without seasoning. The add-ons are what turn a good trip into a great one. Here's the shortlist of what's worth adding and how to pick.",
    sections: [
      {
        h: "Top Extras to Make Your Dubai Yacht Party Unforgettable",
        p: [
          "The right add-ons take a __yacht party in Dubai__ from good to unforgettable. These are the ones we book most often — from __custom cakes__ to __water sports__.",
        ],
      },
      {
        h: "Custom cake",
        p: [
          "Custom shapes (yacht, Burj Khalifa, logo).",
          "Premium flavours (Belgian chocolate, strawberry, vanilla).",
          "Multiple tiers (2-5).",
          "Tip: book at least three days in advance.",
        ],
      },
      {
        h: "Decor and balloons",
        p: [
          "Balloons in your colours.",
          "Balloon arches at the entrance.",
          "Banners with the birthday name.",
          "Coloured LED lighting.",
          "Rose petals for a romantic mood.",
        ],
      },
      {
        h: "Fruit platter and Arabic sweets",
        p: [
          "Fresh tropical fruit (mango, pineapple, strawberry).",
          "Arabic sweet platters (baklava, kunafa, maamoul).",
          "Premium Swiss chocolate.",
        ],
      },
      {
        h: "Photographer and videographer",
        p: [
          "Pro photographer to capture the moments.",
          "4K video with drone for aerial angles.",
          "Digital album ready inside 48 hours.",
          "Instant photo printing as guest keepsakes.",
        ],
      },
      {
        h: "Catering",
        p: [
          "Middle Eastern buffet (mezze, grills, rice).",
          "Western buffet (pasta, steak, salads).",
          "Live BBQ on deck.",
          "Vegetarian and halal always available.",
        ],
      },
      {
        h: "Water sports",
        p: [
          "Jet ski: from AED 300 / half hour.",
          "Banana boat: group fun.",
          "Donut ride: a hit with kids.",
          "Snorkelling: explore under the surface.",
        ],
      },
    ],
  },
  {
    slug: "required-documents-yacht-boarding-dubai",
    title: "Required Documents Yacht Boarding Dubai Guide",
    description:
      "Required Documents Yacht Boarding Dubai guide covering original Emirates ID, passport requirements, guest identification, and essential boarding instructions.",
    tag: "Guide",
    date: "10 July 2026",
    image: houseboatImg,
    keywords: "Dubai yacht documents, ID passport yacht, yacht boarding rules, fishing permits",
    intro:
      "Trip prep starts with the paperwork. Avoid marina-day surprises by knowing what you need up front. Here's a quick checklist covering everything you should bring.",
    sections: [
      {
        h: "What Identification Do You Need to Board a Yacht in Dubai?",
        p: [
          "Before you board a yacht in Dubai, there are a few standard documents to prepare. This quick guide covers everything you need, plus the small extras that make check-in painless.",
        ],
      },
      {
        h: "1. Personal ID",
        p: [
          "Residents: original valid Emirates ID.",
          "Tourists: original valid passport.",
          "Kids: ID or passport — not required for infants.",
          "Heads-up: phone photos aren't accepted — bring originals.",
        ],
      },
      {
        h: "2. Age requirements",
        p: [
          "No minimum age — infants are welcome with a proper life vest.",
          "Under-5s: parental supervision throughout the trip.",
          "Youth groups (under 18): a responsible adult must be present.",
        ],
      },
      {
        h: "3. Special permits",
        p: [
          "Fishing: no personal licence needed — the boat's licence covers it.",
          "Diving: PADI certification or equivalent required.",
          "Water sports (jet ski): written consent plus age 18+.",
        ],
      },
      {
        h: "4. Booking documents",
        p: [
          "Deposit receipt (we send via WhatsApp).",
          "Confirmation message with marina location and boarding time.",
          "Balance payment receipt (optional).",
        ],
      },
      {
        h: "5. Extra tips",
        p: [
          "Arrive at the marina 15-20 minutes before your slot.",
          "No legally prohibited items on board.",
          "Check the weather with us on WhatsApp before the trip.",
          "Let us know in advance about any special health conditions.",
        ],
      },
    ],
  },
  {
    slug: "book-azimut-80-ft-yacht-with-jacuzzi-dubai",
    title: "Book Azimut 80 Ft Yacht with Jacuzzi Dubai — Beyond Ordinary",
    description:
      "Book Azimut 80 Ft Yacht with Jacuzzi Dubai for a private luxury cruise featuring spacious decks, premium facilities, professional crew, and skyline views.",
    tag: "Fleet",
    date: "5 July 2026",
    image: azimutImg,
    keywords: "Azimut 80ft yacht, yacht with jacuzzi Dubai, Azimut rental, Italian super yacht",
    intro:
      "One of the most iconic Italian names in marine luxury, the Azimut 80ft packs everything you expect from Italian design — elegance, power, and refinement. Plus one bonus feature: a deck jacuzzi for a unique way to unwind on Dubai's water.",
    sections: [
      {
        h: "What to Expect When Renting the Azimut 80 Ft Yacht in Dubai",
        p: [
          "The __80ft Azimut with jacuzzi__ is one of the most in-demand yachts in Dubai — full specs, standout features, and the trip types it suits are covered below.",
        ],
      },
      {
        h: "Technical specs",
        p: [
          "Length: 80ft (24.4m).",
          "Capacity: up to 35 guests.",
          "Cabins: 3 main cabins.",
          "Engine: twin — top speed 28 knots.",
          "Crew: 3 (captain, sailor, host).",
        ],
      },
      {
        h: "Standout features",
        p: [
          "Deck jacuzzi for 6.",
          "Open bar with a dance area.",
          "Interior lounge with a large screen.",
          "Fully equipped galley.",
          "High-end Bose sound system.",
          "Controllable LED lighting.",
        ],
      },
      {
        h: "Best uses",
        p: [
          "Half-day parties for larger groups (30-35 guests).",
          "Weekend trips with overnight stay.",
          "Premium proposals.",
          "Small corporate events (executive retreats).",
          "Anniversary celebrations.",
        ],
      },
      {
        h: "Price and booking",
        p: [
          "Price: AED 1,500/hour (includes crew and fuel).",
          "Minimum booking: two hours.",
          "Best duration: 4-6 hours to make the most of the features.",
          "Book 3-5 days ahead to lock in availability.",
        ],
      },
      {
        h: "Who this yacht suits",
        p: [
          "Mid-to-large groups (20-35).",
          "Anyone looking for luxury at a fair price.",
          "Italian design fans.",
          "Anyone who wants to try a jacuzzi at sea.",
        ],
      },
    ],
    cta: "Book the Azimut 80ft yacht",
  },
  {
    slug: "romantic-dinner-on-yacht-dubai",
    title: "Romantic Dinner on Yacht Dubai — The Perfect Night for Couples",
    description:
      "Romantic Dinner on Yacht Dubai with private cruising, elegant table decorations, delicious dining, skyline views, and unforgettable moments for two.",
    tag: "Packages",
    date: "1 July 2026",
    image: romanticImg,
    keywords: "romantic dinner yacht Dubai, anniversary yacht, couples Dubai, luxury sea dinner",
    intro:
      "The week is packed with pressure and commitments. Sometimes all a relationship needs is one different night, out of the routine, away from the city. The romantic dinner package on a yacht in Dubai is built for exactly that moment.",
    sections: [
      {
        h: "How to Plan a Private Romantic Yacht Dinner in Dubai",
        p: [
          "A __romantic dinner on a yacht in Dubai__ is the ultimate escape from routine — a private cruise, discreet crew, and a 5-course dinner with the Dubai skyline as your backdrop.",
        ],
      },
      {
        h: "What makes the package special",
        p: [
          "A private yacht — just the two of you, no sharing.",
          "A discreet crew — attentive but never intrusive.",
          "Views of the lit-up Dubai skyline.",
          "A two-hour window — enough for dinner and to enjoy the night.",
          "Price: AED 1,800 for two.",
        ],
      },
      {
        h: "Romantic decor",
        p: [
          "A table dressed with red roses.",
          "Safe, battery-operated candles.",
          "Rose petals scattered across the deck.",
          "Optional light-up sign with your names.",
          "Warm, dimmed lighting.",
        ],
      },
      {
        h: "The menu (5 courses)",
        p: [
          "Starters: bruschetta, caviar, premium cheese.",
          "Soup: cream of mushroom or French bouillabaisse.",
          "Salad: Caesar with grilled chicken.",
          "Main: your pick of steak, fish, or chicken.",
          "Dessert: cheesecake, soufflé, or chocolate-dipped strawberries.",
          "Drinks: fresh juices, tea, or coffee (no alcohol).",
        ],
      },
      {
        h: "Music",
        p: [
          "Romantic Arabic and international playlists.",
          "Live oud option (extra charge).",
          "Your song, cued for dessert.",
        ],
      },
      {
        h: "Suggested add-ons",
        p: [
          "Hidden photographer (AED 500).",
          "Custom anniversary cake (AED 300).",
          "Premium rose bouquet (AED 200).",
          "Drone for aerial photos (AED 400).",
        ],
      },
      {
        h: "Who it suits",
        p: [
          "Couples on an anniversary.",
          "Honeymoon in Dubai.",
          "As the setup for a proposal.",
          "Celebrating a promotion or win.",
          "Or simply a different night out with the person you love.",
        ],
      },
    ],
    cta: "Book your romantic dinner",
  },
];

export function findPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
