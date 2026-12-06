/* ==========================================================================
   Restora — Full-Stack Guest Frontend (static/script.js) — Full Localization
   ========================================================================== */

(function () {
  "use strict";

  const CURRENCY_RATES = {
    INR: { symbol: "₹", rate: 1, locale: "en-IN" },
    USD: { symbol: "$", rate: 0.012, locale: "en-US" },
    EUR: { symbol: "€", rate: 0.011, locale: "de-DE" },
    GBP: { symbol: "£", rate: 0.0095, locale: "en-GB" }
  };

  const I18N = {
    English: {
      brandTagline: "Direct Room Stays", navHome: "Home", navMyBookings: "My Bookings",
      loginBtn: "Log In / Sign Up", logoutBtn: "Log Out", eyebrow: "Direct Stays · Transparent Rates",
      heroLine1: "Welcome to", heroSubtitle: "Boutique stays across India with live atomic room locking, instant GST receipts, and zero hidden checkout fees.",
      where: "Where", wherePlaceholder: "City, area, or hotel...", checkIn: "Check-in", checkOut: "Check-out",
      who: "Who", adultsLabel: "Adults", adultsSub: "Ages 13 or above", childrenLabel: "Children", childrenSub: "Ages 0 – 12",
      adultWord: "Adult", adultsWord: "Adults", childWord: "Child", childrenWord: "Children",
      guestWord: "guest", guestsWord: "guests", totalCapacityLabel: "Total capacity", doneBtn: "Done",
      searchBtn: "Search Rooms", exploreLabel: "Explore:", allCities: "All Cities",
      cityBengaluru: "Bengaluru", cityMumbai: "Mumbai", cityGoa: "Goa", cityJaipur: "Jaipur", cityNewDelhi: "New Delhi",
      savedBtn: "Saved", filtersSortBtn: "Filters & Sort", compareWord: "Compare",
      compareRoomsBtn: "Compare Rooms", clearWord: "Clear", selectedWord: "selected",
      detailsBtn: "Details", bookBtn: "Book", soldOutBtn: "Sold Out", perNight: "/ night",
      totalLabel: "total", leftWord: "left", ofWord: "of", roomAvailable: "Room Available", onlyWord: "Only", maxWord: "Max", sqftWord: "sq.ft",
      nightWord: "Night", nightsWord: "Nights",
      backToHome: "← Back to Home & Rooms", memberProfileTag: "Restora Member Profile",
      signInProfileTitle: "Sign In to View Your Profile", signInProfileSub: "Log in or create an account to view your profile details and reservation history.",
      resHistoryTag: "Reservation History", findBookingTitle: "Find Any Booking by Reference",
      findBookingSub: "Booked without signing in? Enter your booking reference and email below.",
      bookingRefLabel: "Booking Reference", guestEmailLabel: "Guest Email", findBookingBtn: "Find Booking",
      refineStayTag: "Refine Your Stay", sortFilterHeading: "Sort & Filter Rooms", sortByLabel: "Sort By",
      sortRecommended: "Recommended", sortPriceAsc: "Price: Low to High", sortPriceDesc: "Price: High to Low",
      sortRatingDesc: "Guest Rating: Highest First", sortAvailDesc: "Availability: Most Rooms Left",
      placeAreaLabel: "Place / Area", allPlaces: "All Places", bedTypeLabel: "Bed Type", anyBed: "Any Bed Type",
      kingBed: "King Bed", queenBed: "Queen Bed", twinBed: "Twin Beds", hostLangLabel: "Host Language", anyLanguage: "Any Language",
      occasionLabel: "Occasion Offer", occAuto: "Auto Occasion Deal", occFestive: "Festive Season (15% Off)",
      occRomance: "Anniversary / Honeymoon (12% Off)", occWork: "Business / Workcation (10% Off)", occStandard: "Standard Rate",
      maxNightlyRate: "Max Nightly Rate", anyWord: "Any", amenitiesLabel: "Amenities",
      amWifi: "Free Wi-Fi", amBreakfast: "Breakfast", amAc: "Air Conditioning", amDesk: "Work Desk", amPool: "Pool Access",
      clearAllFilters: "Clear All Filters", showMatchingRooms: "Show Matching Rooms",
      photoRoom: "Room", photoBathroom: "Bathroom", photoDining: "Dining", photoOutside: "Outside View", photoLounge: "Lounge & Balcony",
      showAllPhotos: "Show all photos", priceCartTitle: "Room Price Cart", baseRateLabel: "Base Room Rate",
      discountLabel: "Direct Offer Discount", gstLabel: "Taxes & GST (12%)", platformFeeLabel: "Platform / Hidden Fees",
      totalPayableLabel: "Total Payable (All-Inclusive)", transparentTitle: "Transparent Direct Rate Guarantee",
      transparentDesc: "No hidden service charges or surprise checkout fees. Exact 12% GST is calculated upfront, your room is atomically locked in SQLite on confirmation, and free cancellation applies up to",
      hoursBeforeCheckin: "hours before 2:00 PM IST check-in.", reserveRoomBtn: "Proceed to Book Room",
      downloadReceipt: "Download GST Receipt", cancelReservation: "Cancel Reservation",
      footerAbout: "Direct hotel room booking platform with persistent member accounts, atomic inventory locking, and transparent pricing.",
      footerGuestServices: "Guest Services", footerSearchCompare: "Search & Compare Rooms", footerMyRes: "My Reservations & Invoices",
      footerMemberAcc: "Member Account", footerMemberDesc: "Register your personal account to save stays, download GST invoices, and manage reservations seamlessly.",
      footerCreateAcc: "Create Free Account", footerStaffSys: "Hotel Staff & System",
      footerStaffPortal: "Receptionist Staff Portal →", footerDataModel: "Data Model & Booking Rules", footerQaTests: "Run Edge-Case QA Tests",
      noRoomsTitle: "No rooms match your current search & filters.",
      noRoomsSub: "Try selecting fewer guests, another city, or clearing active filters.",
      authLoginTitle: "Log In to Restora", authSignupTitle: "Create Restora Account",
      authTabLogin: "Log In", authTabSignup: "Sign Up",
      fullNameLabel: "Full Name", phoneLabel: "Phone Number", emailLabel: "Email Address", passwordLabel: "Password",
      passwordPlaceholder: "Minimum 6 characters", createAccBtn: "Create Account", loggingInBtn: "Logging in...", creatingAccBtn: "Creating account...",
      compareModalTitle: "Compare Selected Rooms", featureCol: "Feature", rateNightCol: "Rate / Night",
      allIncTotalCol: "All-Inclusive Total", bedTypeCol: "Bed Type", sizeGuestsCol: "Size / Guests", actionCol: "Action",
      completeBookingTitle: "Complete Booking", stayLabel: "Stay", guestsLabel: "Guests", baseLabel: "Base",
      gstShortLabel: "GST (12%)", totalPayableShort: "Total Payable", paymentMethodLabel: "Payment Method (Restora Pay)",
      payUpi: "UPI / QR Instant Pay (3D-Secure OTP)", payCard: "Credit / Debit Card (3D-Secure OTP)",
      payNetbanking: "NetBanking (3D-Secure OTP)", payHotel: "Pay at Hotel Front Desk",
      specialReqLabel: "Special Requests", specialReqPlaceholder: "e.g., Early check-in, high floor",
      simDeclineLabel: "Test Mode: Simulate Bank Decline", confirmPayBtn: "Confirm & Pay",
      otpModalTitle: "3D-Secure Bank OTP Verification", otpGatewayTag: "Restora Pay Gateway",
      otpVerifyBtn: "Verify & Lock Room", bookingConfirmedTitle: "Booking Confirmed!",
      atomicLockConfirmed: "Atomic Room Lock Confirmed", stayDatesLabel: "Stay Dates", paymentLabel: "Payment",
      txnIdLabel: "Transaction ID", totalPaidLabel: "Total Paid", viewMyBookingsBtn: "View in My Bookings",
      roomWord: "Room", cancelledRefundPrefix: "Cancelled · Refund:", activeCompletedStay: "Active / Completed Stay",
      keepItBtn: "Keep It", yesCancelBtn: "Yes, Cancel Booking", cancelConfirmPrompt: "Are you sure you want to cancel your stay at",
      cancelReleaseNote: "Your room will be released immediately back to live inventory.",
      reservationsSuffix: "'s Reservations", bookingWord: "Booking", bookingsWord: "Bookings",
      noBookingsYet: "No reservations found for this account yet.", backToDetailsBtn: "← Back to Room Details",
      photoTourWord: "Photo Tour", availableRoomsHeading: "Available Hotel Rooms"
    },
    Hindi: {
      brandTagline: "सीधे होटल बुकिंग", navHome: "होम", navMyBookings: "मेरी बुकिंग",
      loginBtn: "लॉग इन / साइन अप", logoutBtn: "लॉग आउट", eyebrow: "सीधी बुकिंग · पारदर्शी किराया",
      heroLine1: "आपका स्वागत है", heroSubtitle: "भारत भर में बुटीक स्टेज़ — लाइव रूम लॉकिंग, तुरंत GST रसीद और बिना किसी छिपे शुल्क के।",
      where: "कहाँ जाना है", wherePlaceholder: "शहर, इलाका या होटल...", checkIn: "चेक-इन", checkOut: "चेक-आउट",
      who: "मेहमान", adultsLabel: "वयस्क", adultsSub: "13 वर्ष या अधिक", childrenLabel: "बच्चे", childrenSub: "0 – 12 वर्ष",
      adultWord: "वयस्क", adultsWord: "वयस्क", childWord: "बच्चा", childrenWord: "बच्चे",
      guestWord: "मेहमान", guestsWord: "मेहमान", totalCapacityLabel: "कुल क्षमता", doneBtn: "हो गया",
      searchBtn: "कमरे खोजें", exploreLabel: "शहर चुनें:", allCities: "सभी शहर",
      cityBengaluru: "बेंगलुरु", cityMumbai: "मुंबई", cityGoa: "गोवा", cityJaipur: "जयपुर", cityNewDelhi: "नई दिल्ली",
      savedBtn: "पसंदीदा", filtersSortBtn: "फ़िल्टर और क्रम", compareWord: "तुलना",
      compareRoomsBtn: "कमरे तुलना करें", clearWord: "साफ़ करें", selectedWord: "चयनित",
      detailsBtn: "विवरण", bookBtn: "बुक करें", soldOutBtn: "उपलब्ध नहीं", perNight: "/ रात",
      totalLabel: "कुल", leftWord: "बचे हैं", ofWord: "में से", roomAvailable: "कमरा उपलब्ध", onlyWord: "केवल", maxWord: "अधिकतम", sqftWord: "वर्ग फुट",
      nightWord: "रात", nightsWord: "रातें",
      backToHome: "← होम और कमरों पर वापस जाएँ", memberProfileTag: "रेस्टोरा मेंबर प्रोफ़ाइल",
      signInProfileTitle: "अपनी प्रोफ़ाइल देखने के लिए साइन इन करें", signInProfileSub: "अपना विवरण और बुकिंग इतिहास देखने के लिए लॉग इन या अकाउंट बनाएँ।",
      resHistoryTag: "बुकिंग इतिहास", findBookingTitle: "रेफरेंस नंबर से बुकिंग खोजें",
      findBookingSub: "बिना साइन इन किए बुक किया है? नीचे बुकिंग रेफरेंस और ईमेल दर्ज करें।",
      bookingRefLabel: "बुकिंग रेफरेंस", guestEmailLabel: "मेहमान का ईमेल", findBookingBtn: "बुकिंग खोजें",
      refineStayTag: "अपना स्टे चुनें", sortFilterHeading: "फ़िल्टर और क्रमबद्ध करें", sortByLabel: "क्रमबद्ध करें",
      sortRecommended: "अनुशंसित", sortPriceAsc: "कीमत: कम से अधिक", sortPriceDesc: "कीमत: अधिक से कम",
      sortRatingDesc: "रेटिंग: सबसे बेहतर", sortAvailDesc: "उपलब्धता: सबसे अधिक कमरे",
      placeAreaLabel: "इलाका / स्थान", allPlaces: "सभी स्थान", bedTypeLabel: "बेड का प्रकार", anyBed: "कोई भी बेड",
      kingBed: "किंग बेड", queenBed: "क्वीन बेड", twinBed: "ट्विन बेड", hostLangLabel: "होस्ट भाषा", anyLanguage: "कोई भी भाषा",
      occasionLabel: "विशेष ऑफ़र", occAuto: "ऑटो ऑफ़र डील", occFestive: "त्योहार ऑफ़र (15% छूट)",
      occRomance: "एनिवर्सरी / हनीमून (12% छूट)", occWork: "बिज़नेस स्टे (10% छूट)", occStandard: "सामान्य दर",
      maxNightlyRate: "अधिकतम प्रति रात किराया", anyWord: "कोई भी", amenitiesLabel: "सुविधाएँ",
      amWifi: "मुफ़्त वाई-फ़ाई", amBreakfast: "नाश्ता", amAc: "एयर कंडीशनिंग", amDesk: "वर्क डेस्क", amPool: "पूल एक्सेस",
      clearAllFilters: "सभी फ़िल्टर हटाएँ", showMatchingRooms: "कमरे दिखाएँ",
      photoRoom: "कमरा", photoBathroom: "बाथरूम", photoDining: "डाइनिंग", photoOutside: "बाहर का नज़ारा", photoLounge: "लाउंज और बालकनी",
      showAllPhotos: "सभी फ़ोटो देखें", priceCartTitle: "रूम प्राइस कार्ट", baseRateLabel: "मूल कमरा किराया",
      discountLabel: "सीधा ऑफ़र छूट", gstLabel: "टैक्स और GST (12%)", platformFeeLabel: "प्लेटफ़ॉर्म / छिपा शुल्क",
      totalPayableLabel: "कुल देय राशि (सब शामिल)", transparentTitle: "पारदर्शी सीधी दर की गारंटी",
      transparentDesc: "कोई छिपा सर्विस चार्ज या अतिरिक्त चेकआउट शुल्क नहीं। 12% GST पहले ही दिखाया जाता है, बुकिंग कन्फर्म होते ही कमरा लॉक हो जाता है, और मुफ़्त कैंसिलेशन उपलब्ध है चेक-इन से",
      hoursBeforeCheckin: "घंटे पहले तक।", reserveRoomBtn: "बुकिंग के लिए आगे बढ़ें",
      downloadReceipt: "GST रसीद डाउनलोड करें", cancelReservation: "बुकिंग रद्द करें",
      footerAbout: "लाइव इन्वेंटरी लॉकिंग, मेंबर अकाउंट और पारदर्शी किराए के साथ सीधा होटल बुकिंग प्लेटफ़ॉर्म।",
      footerGuestServices: "मेहमान सेवाएँ", footerSearchCompare: "कमरे खोजें और तुलना करें", footerMyRes: "मेरी बुकिंग और रसीदें",
      footerMemberAcc: "मेंबर अकाउंट", footerMemberDesc: "अपनी बुकिंग सहेजने और GST इनवॉइस डाउनलोड करने के लिए मुफ़्त अकाउंट बनाएँ।",
      footerCreateAcc: "मुफ़्त अकाउंट बनाएँ", footerStaffSys: "हॉटेल स्टाफ और सिस्टम",
      footerStaffPortal: "रिसेप्शनिस्ट स्टाफ पोर्टल →", footerDataModel: "डेटा मॉडल और बुकिंग नियम", footerQaTests: "QA टेस्ट चलाएँ",
      noRoomsTitle: "आपकी खोज और फ़िल्टर से कोई कमरा मेल नहीं खाता।",
      noRoomsSub: "कम मेहमान, दूसरा शहर चुनें या फ़िल्टर हटाएँ।",
      authLoginTitle: "रेस्टोरा में लॉग इन करें", authSignupTitle: "रेस्टोरा अकाउंट बनाएँ",
      authTabLogin: "लॉग इन", authTabSignup: "साइन अप",
      fullNameLabel: "पूरा नाम", phoneLabel: "फ़ोन नंबर", emailLabel: "ईमेल पता", passwordLabel: "पासवर्ड",
      passwordPlaceholder: "कम से कम 6 अक्षर", createAccBtn: "अकाउंट बनाएँ", loggingInBtn: "लॉग इन हो रहा है...", creatingAccBtn: "अकाउंट बन रहा है...",
      compareModalTitle: "चयनित कमरों की तुलना करें", featureCol: "विशेषता", rateNightCol: "किराया / रात",
      allIncTotalCol: "कुल राशि (सब शामिल)", bedTypeCol: "बेड प्रकार", sizeGuestsCol: "आकार / मेहमान", actionCol: "विकल्प",
      completeBookingTitle: "बुकिंग पूरी करें", stayLabel: "अवधि", guestsLabel: "मेहमान", baseLabel: "मूल किराया",
      gstShortLabel: "GST (12%)", totalPayableShort: "कुल देय राशि", paymentMethodLabel: "भुगतान का तरीका (रेस्टोरा पे)",
      payUpi: "UPI / QR तुरंत भुगतान (3D-सिक्योर OTP)", payCard: "क्रेडिट / डेबिट कार्ड (3D-सिक्योर OTP)",
      payNetbanking: "नेटबैंकिंग (3D-सिक्योर OTP)", payHotel: "होटल फ्रंट डेस्क पर भुगतान करें",
      specialReqLabel: "विशेष अनुरोध", specialReqPlaceholder: "जैसे: जल्दी चेक-इन, ऊपरी मंज़िल",
      simDeclineLabel: "टेस्ट मोड: बैंक अस्वीकृति का परीक्षण करें", confirmPayBtn: "पुष्टि करें और भुगतान करें",
      otpModalTitle: "3D-सिक्योर बैंक OTP सत्यापन", otpGatewayTag: "रेस्टोरा पे गेटवे",
      otpVerifyBtn: "सत्यापित करें और कमरा लॉक करें", bookingConfirmedTitle: "बुकिंग की पुष्टि हो गई!",
      atomicLockConfirmed: "कमरा सफलतापूर्वक लॉक हो गया", stayDatesLabel: "रुकने की तिथियाँ", paymentLabel: "भुगतान",
      txnIdLabel: "ट्रांज़ैक्शन आईडी", totalPaidLabel: "कुल भुगतान", viewMyBookingsBtn: "मेरी बुकिंग देखें",
      roomWord: "कमरा", cancelledRefundPrefix: "रद्द · रिफंड:", activeCompletedStay: "सक्रिय / पूर्ण बुकिंग",
      keepItBtn: "बुकिंग रखें", yesCancelBtn: "हाँ, बुकिंग रद्द करें", cancelConfirmPrompt: "क्या आप वाकई अपनी बुकिंग रद्द करना चाहते हैं:",
      cancelReleaseNote: "आपका कमरा तुरंत लाइव इन्वेंटरी में वापस उपलब्ध हो जाएगा।",
      reservationsSuffix: " की बुकिंग", bookingWord: "बुकिंग", bookingsWord: "बुकिंग",
      noBookingsYet: "इस अकाउंट के लिए अभी तक कोई बुकिंग नहीं मिली।", backToDetailsBtn: "← कमरे के विवरण पर वापस जाएँ",
      photoTourWord: "फोटो टूर", availableRoomsHeading: "उपलब्ध होटल कमरे"
    },
    Kannada: {
      brandTagline: "ನೇರ ಹೋಟೆಲ್ ಬುಕಿಂಗ್", navHome: "ಮುಖಪುಟ", navMyBookings: "ನನ್ನ ಬುಕಿಂಗ್‌ಗಳು",
      loginBtn: "ಲಾಗಿನ್ / ಸೈನ್ ಅಪ್", logoutBtn: "ಲಾಗ್ ಔಟ್", eyebrow: "ನೇರ ವಾಸ್ತವ್ಯ · ಪಾರದರ್ಶಕ ದರಗಳು",
      heroLine1: "ಸ್ವಾಗತ", heroSubtitle: "ಭಾರತದಾದ್ಯಂತ ಬುಟಿಕ್ ಹೋಟೆಲ್‌ಗಳು — ಲೈವ್ ರೂಮ್ ಲಾಕಿಂಗ್, ತಕ್ಷಣದ GST ರಸೀದಿ ಮತ್ತು ಯಾವುದೇ ಗುಪ್ತ ಶುಲ್ಕವಿಲ್ಲ.",
      where: "ಎಲ್ಲಿಗೆ", wherePlaceholder: "ನಗರ, ಪ್ರದೇಶ ಅಥವಾ ಹೋಟೆಲ್...", checkIn: "ಚೆಕ್-ಇನ್", checkOut: "ಚೆಕ್-ಔಟ್",
      who: "ಅತಿಥಿಗಳು", adultsLabel: "ವಯಸ್ಕರು", adultsSub: "13 ವರ್ಷ ಮತ್ತು ಮೇಲ್ಪಟ್ಟವರು", childrenLabel: "ಮಕ್ಕಳು", childrenSub: "0 – 12 ವರ್ಷ",
      adultWord: "ವಯಸ್ಕ", adultsWord: "ವಯಸ್ಕರು", childWord: "ಮಗು", childrenWord: "ಮಕ್ಕಳು",
      guestWord: "ಅತಿಥಿ", guestsWord: "ಅತಿಥಿಗಳು", totalCapacityLabel: "ಒಟ್ಟು ಸಾಮರ್ಥ್ಯ", doneBtn: "ಮುಗಿದಿದೆ",
      searchBtn: "ಕೊಠಡಿಗಳನ್ನು ಹುಡುಕಿ", exploreLabel: "ನಗರಗಳು:", allCities: "ಎಲ್ಲಾ ನಗರಗಳು",
      cityBengaluru: "ಬೆಂಗಳೂರು", cityMumbai: "ಮುಂಬೈ", cityGoa: "ಗೋವಾ", cityJaipur: "ಜೈಪುರ", cityNewDelhi: "ನವದೆಹಲಿ",
      savedBtn: "ಉಳಿಸಿದವು", filtersSortBtn: "ಫಿಲ್ಟರ್ ಮತ್ತು ವಿಂಗಡಣೆ", compareWord: "ಹೋಲಿಕೆ",
      compareRoomsBtn: "ಕೊಠಡಿಗಳನ್ನು ಹೋಲಿಸಿ", clearWord: "ತೆರವುಗೊಳಿಸಿ", selectedWord: "ಆಯ್ಕೆಯಾಗಿದೆ",
      detailsBtn: "ವಿವರಗಳು", bookBtn: "ಬುಕ್ ಮಾಡಿ", soldOutBtn: "ಲಭ್ಯವಿಲ್ಲ", perNight: "/ ರಾತ್ರಿ",
      totalLabel: "ಒಟ್ಟು", leftWord: "ಉಳಿದಿವೆ", ofWord: "ರಲ್ಲಿ", roomAvailable: "ಕೊಠಡಿ ಲಭ್ಯವಿದೆ", onlyWord: "ಕೇವಲ", maxWord: "ಗರಿಷ್ಠ", sqftWord: "ಚ.ಅಡಿ",
      nightWord: "ರಾತ್ರಿ", nightsWord: "ರಾತ್ರಿಗಳು",
      backToHome: "← ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ", memberProfileTag: "ರೆಸ್ಟೋರಾ ಸದಸ್ಯರ ಪ್ರೊಫೈಲ್",
      signInProfileTitle: "ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ನೋಡಲು ಸೈನ್ ಇನ್ ಮಾಡಿ", signInProfileSub: "ನಿಮ್ಮ ಬುಕಿಂಗ್ ಇತಿಹಾಸ ನೋಡಲು ಲಾಗಿನ್ ಆಗಿ.",
      resHistoryTag: "ಬುಕಿಂಗ್ ಇತಿಹಾಸ", findBookingTitle: "ರೆಫರೆನ್ಸ್ ಸಂಖ್ಯೆಯಿಂದ ಬುಕಿಂಗ್ ಹುಡುಕಿ",
      findBookingSub: "ಸೈನ್ ಇನ್ ಇಲ್ಲದೆ ಬುಕ್ ಮಾಡಿದ್ದೀರಾ? ಕೆಳಗೆ ವಿವರ ನಮೂದಿಸಿ.",
      bookingRefLabel: "ಬುಕಿಂಗ್ ರೆಫರೆನ್ಸ್", guestEmailLabel: "ಅತಿಥಿ ಇಮೇಲ್", findBookingBtn: "ಬುಕಿಂಗ್ ಹುಡುಕಿ",
      refineStayTag: "ನಿಮ್ಮ ವಾಸ್ತವ್ಯ", sortFilterHeading: "ಫಿಲ್ಟರ್ ಮತ್ತು ವಿಂಗಡಣೆ", sortByLabel: "ವಿಂಗಡಿಸಿ",
      sortRecommended: "ಶಿಫಾರಸು ಮಾಡಿದವು", sortPriceAsc: "ಬೆಲೆ: ಕಡಿಮೆಯಿಂದ ಹೆಚ್ಚು", sortPriceDesc: "ಬೆಲೆ: ಹೆಚ್ಚಿನಿಂದ ಕಡಿಮೆ",
      sortRatingDesc: "ರೇಟಿಂಗ್: ಅತ್ಯಧಿಕ", sortAvailDesc: "ಲಭ್ಯತೆ: ಹೆಚ್ಚು ಕೊಠಡಿಗಳು",
      placeAreaLabel: "ಪ್ರದೇಶ", allPlaces: "ಎಲ್ಲಾ ಪ್ರದೇಶಗಳು", bedTypeLabel: "ಹಾಸಿಗೆ ವಿಧ", anyBed: "ಯಾವುದೇ ಹಾಸಿಗೆ",
      kingBed: "ಕಿಂಗ್ ಬೆಡ್", queenBed: "ಕ್ವೀನ್ ಬೆಡ್", twinBed: "ಟ್ವಿನ್ ಬೆಡ್", hostLangLabel: "ಭಾಷೆ", anyLanguage: "ಯಾವುದೇ ಭಾಷೆ",
      occasionLabel: "ವಿಶೇಷ ಆಫರ್", occAuto: "ಆಟೋ ಆಫರ್", occFestive: "ಹಬ್ಬದ ಆಫರ್ (15% ರಿಯಾಯಿತಿ)",
      occRomance: "ವಾರ್ಷಿಕೋತ್ಸವ (12% ರಿಯಾಯಿತಿ)", occWork: "ವ್ಯಾಪಾರ ಪ್ರವಾಸ (10% ರಿಯಾಯಿತಿ)", occStandard: "ಸಾಮಾನ್ಯ ದರ",
      maxNightlyRate: "ಗರಿಷ್ಠ ರಾತ್ರಿ ದರ", anyWord: "ಯಾವುದೇ", amenitiesLabel: "ಸೌಲಭ್ಯಗಳು",
      amWifi: "ಉಚಿತ ವೈ-ಫೈ", amBreakfast: "ಉಪಹಾರ", amAc: "ಎಸಿ", amDesk: "ವರ್ಕ್ ಡೆಸ್ಕ್", amPool: "ಪೂಲ್",
      clearAllFilters: "ಎಲ್ಲಾ ಫಿಲ್ಟರ್ ತೆರವುಗೊಳಿಸಿ", showMatchingRooms: "ಕೊಠಡಿಗಳನ್ನು ತೋರಿಸಿ",
      photoRoom: "ಕೊಠಡಿ", photoBathroom: "ಬಾತ್‌ರೂಮ್", photoDining: "ಡೈನಿಂಗ್", photoOutside: "ಹೊರಗಿನ ನೋಟ", photoLounge: "ಲೌಂಜ್ ಮತ್ತು ಬಾಲ್ಕನಿ",
      showAllPhotos: "ಎಲ್ಲಾ ಫೋಟೋಗಳನ್ನು ನೋಡಿ", priceCartTitle: "ಕೊಠಡಿ ದರ ವಿವರ", baseRateLabel: "ಮೂಲ ಕೊಠಡಿ ದರ",
      discountLabel: "ನೇರ ಆಫರ್ ರಿಯಾಯಿತಿ", gstLabel: "ತೆರಿಗೆ ಮತ್ತು GST (12%)", platformFeeLabel: "ಗುಪ್ತ ಶುಲ್ಕ",
      totalPayableLabel: "ಒಟ್ಟು ಪಾವತಿ", transparentTitle: "ಪಾರದರ್ಶಕ ನೇರ ದರದ ಖಾತರಿ",
      transparentDesc: "ಯಾವುದೇ ಗುಪ್ತ ಶುಲ್ಕವಿಲ್ಲ. 12% GST ಮೊದಲೇ ತೋರಿಸಲಾಗುತ್ತದೆ, ಬುಕಿಂಗ್ ದೃಢವಾದ ತಕ್ಷಣ ಕೊಠಡಿ ಲಾಕ್ ಆಗುತ್ತದೆ ಮತ್ತು ಉಚಿತ ರದ್ದತಿ ಲಭ್ಯವಿದೆ ಚೆಕ್-ಇನ್‌ಗಿಂತ",
      hoursBeforeCheckin: "ಗಂಟೆಗಳ ಮೊದಲು.", reserveRoomBtn: "ಬುಕಿಂಗ್ ಮುಂದುವರಿಸಿ",
      downloadReceipt: "GST ರಸೀದಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ", cancelReservation: "ಬುಕಿಂಗ್ ರದ್ದುಮಾಡಿ",
      footerAbout: "ಲೈವ್ ರೂಮ್ ಲಾಕಿಂಗ್ ಮತ್ತು ಪಾರದರ್ಶಕ ದರಗಳೊಂದಿಗೆ ನೇರ ಹೋಟೆಲ್ ಬುಕಿಂಗ್ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್.",
      footerGuestServices: "ಅತಿಥಿ ಸೇವೆಗಳು", footerSearchCompare: "ಕೊಠಡಿ ಹುಡುಕಿ ಮತ್ತು ಹೋಲಿಸಿ", footerMyRes: "ನನ್ನ ಬುಕಿಂಗ್‌ಗಳು",
      footerMemberAcc: "ಸದಸ್ಯರ ಖಾತೆ", footerMemberDesc: "ನಿಮ್ಮ ಬುಕಿಂಗ್ ಉಳಿಸಲು ಮತ್ತು GST ರಸೀದಿ ಪಡೆಯಲು ಖಾತೆ ತೆರೆಯಿರಿ.",
      footerCreateAcc: "ಉಚಿತ ಖಾತೆ ತೆರೆಯಿರಿ", footerStaffSys: "ಹೋಟೆಲ್ ಸಿಬ್ಬಂದಿ",
      footerStaffPortal: "ರಿಸೆಪ್ಷನಿಸ್ಟ್ ಪೋರ್ಟಲ್ →", footerDataModel: "ಡೇಟಾ ಮಾಡೆಲ್", footerQaTests: "QA ಪರೀಕ್ಷೆ ನಡೆಸಿ",
      noRoomsTitle: "ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ಯಾವುದೇ ಕೊಠಡಿಗಳು ಕಂಡುಬಂದಿಲ್ಲ.",
      noRoomsSub: "ಕಡಿಮೆ ಅತಿಥಿಗಳನ್ನು ಅಥವಾ ಬೇರೆ ನಗರವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
      authLoginTitle: "ರೆಸ್ಟೋರಾಗೆ ಲಾಗಿನ್ ಆಗಿ", authSignupTitle: "ರೆಸ್ಟೋರಾ ಖಾತೆ ತೆರೆಯಿರಿ",
      authTabLogin: "ಲಾಗಿನ್", authTabSignup: "ಸೈನ್ ಅಪ್",
      fullNameLabel: "ಪೂರ್ಣ ಹೆಸರು", phoneLabel: "ಫೋನ್ ಸಂಖ್ಯೆ", emailLabel: "ಇಮೇಲ್ ವಿಳಾಸ", passwordLabel: "ಪಾಸ್‌ವರ್ಡ್",
      passwordPlaceholder: "ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳು", createAccBtn: "ಖಾತೆ ತೆರೆಯಿರಿ", loggingInBtn: "ಲಾಗಿನ್ ಆಗುತ್ತಿದೆ...", creatingAccBtn: "ಖಾತೆ ರಚಿಸಲಾಗುತ್ತಿದೆ...",
      compareModalTitle: "ಆಯ್ಕೆಮಾಡಿದ ಕೊಠಡಿಗಳನ್ನು ಹೋಲಿಸಿ", featureCol: "ವೈಶಿಷ್ಟ್ಯ", rateNightCol: "ದರ / ರಾತ್ರಿ",
      allIncTotalCol: "ಒಟ್ಟು ಮೊತ್ತ", bedTypeCol: "ಹಾಸಿಗೆ ವಿಧ", sizeGuestsCol: "ವಿಸ್ತೀರ್ಣ / ಅತಿಥಿಗಳು", actionCol: "ಕ್ರಿಯೆ",
      completeBookingTitle: "ಬುಕಿಂಗ್ ಪೂರ್ಣಗೊಳಿಸಿ", stayLabel: "ವಾಸ್ತವ್ಯ", guestsLabel: "ಅತಿಥಿಗಳು", baseLabel: "ಮೂಲ ದರ",
      gstShortLabel: "GST (12%)", totalPayableShort: "ಒಟ್ಟು ಪಾವತಿ", paymentMethodLabel: "ಪಾವತಿ ವಿಧಾನ (ರೆಸ್ಟೋರಾ ಪೇ)",
      payUpi: "UPI / QR ತಕ್ಷಣದ ಪಾವತಿ (3D-ಸೆಕ್ಯೂರ್ OTP)", payCard: "ಕ್ರೆಡಿಟ್ / ಡೆಬಿಟ್ ಕಾರ್ಡ್ (3D-ಸೆಕ್ಯೂರ್ OTP)",
      payNetbanking: "ನೆಟ್‌ಬ್ಯಾಂಕಿಂಗ್ (3D-ಸೆಕ್ಯೂರ್ OTP)", payHotel: "ಹೋಟೆಲ್ ಫ್ರಂಟ್ ಡೆಸ್ಕ್‌ನಲ್ಲಿ ಪಾವತಿಸಿ",
      specialReqLabel: "ವಿಶೇಷ ವಿನಂತಿಗಳು", specialReqPlaceholder: "ಉದಾ: ಬೇಗ ಚೆಕ್-ಇನ್, ಮೇಲಿನ ಮಹಡಿ",
      simDeclineLabel: "ಪರೀಕ್ಷಾ ಮೋಡ್: ಬ್ಯಾಂಕ್ ನಿರಾಕರಣೆ ಪರೀಕ್ಷಿಸಿ", confirmPayBtn: "ದೃಢೀಕರಿಸಿ ಮತ್ತು ಪಾವತಿಸಿ",
      otpModalTitle: "3D-ಸೆಕ್ಯೂರ್ ಬ್ಯಾಂಕ್ OTP ಪರಿಶೀಲನೆ", otpGatewayTag: "ರೆಸ್ಟೋರಾ ಪೇ ಗೇಟ್‌ವೇ",
      otpVerifyBtn: "ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಕೊಠಡಿ ಲಾಕ್ ಮಾಡಿ", bookingConfirmedTitle: "ಬುಕಿಂಗ್ ದೃಢಪಟ್ಟಿದೆ!",
      atomicLockConfirmed: "ಕೊಠಡಿ ಯಶಸ್ವಿಯಾಗಿ ಲಾಕ್ ಆಗಿದೆ", stayDatesLabel: "ವಾಸ್ತವ್ಯದ ದಿನಾಂಕಗಳು", paymentLabel: "ಪಾವತಿ",
      txnIdLabel: "ವಹಿವಾಟು ಐಡಿ", totalPaidLabel: "ಒಟ್ಟು ಪಾವತಿಸಿದ ಮೊತ್ತ", viewMyBookingsBtn: "ನನ್ನ ಬುಕಿಂಗ್‌ಗಳಲ್ಲಿ ನೋಡಿ",
      roomWord: "ಕೊಠಡಿ", cancelledRefundPrefix: "ರದ್ದಾಗಿದೆ · ಮರುಪಾವತಿ:", activeCompletedStay: "ಸಕ್ರಿಯ / ಪೂರ್ಣಗೊಂಡ ವಾಸ್ತವ್ಯ",
      keepItBtn: "ಇರಿಸಿಕೊಳ್ಳಿ", yesCancelBtn: "ಹೌದು, ಬುಕಿಂಗ್ ರದ್ದುಮಾಡಿ", cancelConfirmPrompt: "ನಿಮ್ಮ ವಾಸ್ತವ್ಯವನ್ನು ರದ್ದುಮಾಡಲು ಖಚಿತವೇ:",
      cancelReleaseNote: "ನಿಮ್ಮ ಕೊಠಡಿಯು ತಕ್ಷಣವೇ ಲೈವ್ ಇನ್ವೆಂಟರಿಗೆ ಹಿಂತಿರುಗುತ್ತದೆ.",
      reservationsSuffix: " ಅವರ ಬುಕಿಂಗ್‌ಗಳು", bookingWord: "ಬುಕಿಂಗ್", bookingsWord: "ಬುಕಿಂಗ್‌ಗಳು",
      noBookingsYet: "ಈ ಖಾತೆಗೆ ಇನ್ನೂ ಯಾವುದೇ ಬುಕಿಂಗ್‌ಗಳು ಕಂಡುಬಂದಿಲ್ಲ.", backToDetailsBtn: "← ಕೊಠಡಿ ವಿವರಗಳಿಗೆ ಹಿಂತಿರುಗಿ",
      photoTourWord: "ಫೋಟೋ ಪ್ರವಾಸ", availableRoomsHeading: "ಲಭ್ಯವಿರುವ ಹೋಟೆಲ್ ಕೊಠಡಿಗಳು"
    },
    Marathi: {
      brandTagline: "थेट हॉटेल बुकिंग", navHome: "मुख्यपृष्ठ", navMyBookings: "माझी बुकिंग",
      loginBtn: "लॉग इन / साइन अप", logoutBtn: "लॉग आउट", eyebrow: "थेट बुकिंग · पारदर्शक दर",
      heroLine1: "स्वागत आहे", heroSubtitle: "भारतभरातील बुटीक हॉटेल्स — लाइव्ह रूम लॉकिंग, त्वरित GST पावती आणि कोणतेही छुपे शुल्क नाही.",
      where: "कुठे जायचे", wherePlaceholder: "शहर, परिसर किंवा हॉटेल...", checkIn: "चेक-इन", checkOut: "चेक-आउट",
      who: "पाहुणे", adultsLabel: "प्रौढ", adultsSub: "13 वर्षे किंवा त्याहून अधिक", childrenLabel: "मुले", childrenSub: "0 – 12 वर्षे",
      adultWord: "प्रौढ", adultsWord: "प्रौढ", childWord: "मूल", childrenWord: "मुले",
      guestWord: "पाहुणा", guestsWord: "पाहुणे", totalCapacityLabel: "एकूण क्षमता", doneBtn: "पूर्ण झाले",
      searchBtn: "खोल्या शोधा", exploreLabel: "शहरे:", allCities: "सर्व शहरे",
      cityBengaluru: "बेंगळुरू", cityMumbai: "मुंबई", cityGoa: "गोवा", cityJaipur: "जयपूर", cityNewDelhi: "नवी दिल्ली",
      savedBtn: "जतन केलेले", filtersSortBtn: "फिल्टर आणि क्रम", compareWord: "तुलना",
      compareRoomsBtn: "खोल्यांची तुलना करा", clearWord: "साफ करा", selectedWord: "निवडलेले",
      detailsBtn: "तपशील", bookBtn: "बुक करा", soldOutBtn: "उपलब्ध नाही", perNight: "/ रात्र",
      totalLabel: "एकूण", leftWord: "शिल्लक", ofWord: "पैकी", roomAvailable: "खोली उपलब्ध", onlyWord: "फक्त", maxWord: "कमाल", sqftWord: "चौ.फूट",
      nightWord: "रात्र", nightsWord: "रात्री",
      backToHome: "← मुख्यपृष्ठावर परत जा", memberProfileTag: "रेस्टोरा मेंबर प्रोफाइल",
      signInProfileTitle: "तुमचे प्रोफाइल पाहण्यासाठी साइन इन करा", signInProfileSub: "तुमचा बुकिंग इतिहास पाहण्यासाठी लॉग इन करा.",
      resHistoryTag: "बुकिंग इतिहास", findBookingTitle: "रेफरन्स क्रमांकाने बुकिंग शोधा",
      findBookingSub: "साइन इन न करता बुक केले आहे? खाली तपशील भरा.",
      bookingRefLabel: "बुकिंग रेफरन्स", guestEmailLabel: "ईमेल", findBookingBtn: "बुकिंग शोधा",
      refineStayTag: "तुमचा मुक्काम", sortFilterHeading: "फिल्टर आणि क्रमवारी", sortByLabel: "क्रमवारी",
      sortRecommended: "शिफारस केलेले", sortPriceAsc: "किंमत: कमी ते जास्त", sortPriceDesc: "किंमत: जास्त ते कमी",
      sortRatingDesc: "रेटिंग: सर्वोच्च", sortAvailDesc: "उपलब्धता: सर्वाधिक खोल्या",
      placeAreaLabel: "परिसर", allPlaces: "सर्व ठिकाणे", bedTypeLabel: "बेडचा प्रकार", anyBed: "कोणताही बेड",
      kingBed: "किंग बेड", queenBed: "क्वीन बेड", twinBed: "ट्विन बेड", hostLangLabel: "भाषा", anyLanguage: "कोणतीही भाषा",
      occasionLabel: "विशेष ऑफर", occAuto: "ऑटो ऑफर", occFestive: "सण ऑफर (15% सूट)",
      occRomance: "अ‍ॅनिव्हर्सरी (12% सूट)", occWork: "बिझनेस स्टे (10% सूट)", occStandard: "सामान्य दर",
      maxNightlyRate: "कमाल प्रति रात्र दर", anyWord: "कोणतेही", amenitiesLabel: "सुविधा",
      amWifi: "मोफत वाय-फाय", amBreakfast: "नाश्ता", amAc: "एसी", amDesk: "वर्क डेस्क", amPool: "पूल प्रवेश",
      clearAllFilters: "सर्व फिल्टर काढा", showMatchingRooms: "खोल्या दाखवा",
      photoRoom: "खोली", photoBathroom: "बाथरूम", photoDining: "डायनिंग", photoOutside: "बाहेरील दृश्य", photoLounge: "लाउंज आणि बाल्कनी",
      showAllPhotos: "सर्व फोटो पहा", priceCartTitle: "रूम प्राइस कार्ट", baseRateLabel: "मूळ खोली दर",
      discountLabel: "थेट ऑफर सूट", gstLabel: "कर आणि GST (12%)", platformFeeLabel: "छुपे शुल्क",
      totalPayableLabel: "एकूण देय रक्कम", transparentTitle: "पारदर्शक थेट दराची हमी",
      transparentDesc: "कोणतेही छुपे शुल्क नाही. 12% GST आधीच दाखवला जातो, बुकिंग कन्फर्म होताच खोली लॉक होते आणि मोफत रद्दीकरण उपलब्ध आहे चेक-इनच्या",
      hoursBeforeCheckin: "तास आधीपर्यंत.", reserveRoomBtn: "बुकिंगसाठी पुढे जा",
      downloadReceipt: "GST पावती डाउनलोड करा", cancelReservation: "बुकिंग रद्द करा",
      footerAbout: "लाइव्ह रूम लॉकिंग आणि पारदर्शक दरांसह थेट हॉटेल बुकिंग प्लॅटफॉर्म.",
      footerGuestServices: "पाहुणे सेवा", footerSearchCompare: "खोल्या शोधा आणि तुलना करा", footerMyRes: "माझी बुकिंग आणि पावत्या",
      footerMemberAcc: "मेंबर खाते", footerMemberDesc: "तुमची बुकिंग जतन करण्यासाठी आणि GST पावतीसाठी मोफत खाते उघडा.",
      footerCreateAcc: "मोफत खाते उघडा", footerStaffSys: "हॉटेल स्टाफ आणि सिस्टम",
      footerStaffPortal: "रिसेप्शनिस्ट पोर्टल →", footerDataModel: "डेटा मॉडेल आणि नियम", footerQaTests: "QA चाचण्या चालवा",
      noRoomsTitle: "तुमच्या शोधाशी जुळणाऱ्या खोल्या आढळल्या नाहीत.",
      noRoomsSub: "कमी पाहुणे किंवा दुसरे शहर निवडा.",
      authLoginTitle: "रेस्टोरामध्ये लॉग इन करा", authSignupTitle: "रेस्टोरा खाते तयार करा",
      authTabLogin: "लॉग इन", authTabSignup: "साइन अप",
      fullNameLabel: "पूर्ण नाव", phoneLabel: "फोन नंबर", emailLabel: "ईमेल पत्ता", passwordLabel: "पासवर्ड",
      passwordPlaceholder: "किमान 6 अक्षरे", createAccBtn: "खाते तयार करा", loggingInBtn: "लॉग इन होत आहे...", creatingAccBtn: "खाते तयार होत आहे...",
      compareModalTitle: "निवडलेल्या खोल्यांची तुलना करा", featureCol: "वैशिष्ट्य", rateNightCol: "दर / रात्र",
      allIncTotalCol: "एकूण रक्कम", bedTypeCol: "बेड प्रकार", sizeGuestsCol: "आकार / पाहुणे", actionCol: "कृती",
      completeBookingTitle: "बुकिंग पूर्ण करा", stayLabel: "मुक्काम", guestsLabel: "पाहुणे", baseLabel: "मूळ दर",
      gstShortLabel: "GST (12%)", totalPayableShort: "एकूण देय रक्कम", paymentMethodLabel: "पेमेंट पद्धत (रेस्टोरा पे)",
      payUpi: "UPI / QR त्वरित पेमेंट (3D-सिक्योर OTP)", payCard: "क्रेडिट / डेबिट कार्ड (3D-सिक्योर OTP)",
      payNetbanking: "नेटबँकिंग (3D-सिक्योर OTP)", payHotel: "हॉटेल फ्रंट डेस्कवर पैसे द्या",
      specialReqLabel: "विशेष विनंत्या", specialReqPlaceholder: "उदा. लवकर चेक-इन, वरचा मजला",
      simDeclineLabel: "टेस्ट मोड: बँक नकार तपासा", confirmPayBtn: "पुष्टी करा आणि पैसे द्या",
      otpModalTitle: "3D-सिक्योर बँक OTP पडताळणी", otpGatewayTag: "रेस्टोरा पे गेटवे",
      otpVerifyBtn: "पडताळा आणि खोली लॉक करा", bookingConfirmedTitle: "बुकिंग निश्चित झाले!",
      atomicLockConfirmed: "खोली यशस्वीरित्या लॉक झाली", stayDatesLabel: "मुक्कामाच्या तारखा", paymentLabel: "पेमेंट",
      txnIdLabel: "व्यवहार आयडी", totalPaidLabel: "एकूण भरलेली रक्कम", viewMyBookingsBtn: "माझ्या बुकिंगमध्ये पहा",
      roomWord: "खोली", cancelledRefundPrefix: "रद्द · परतावा:", activeCompletedStay: "सक्रिय / पूर्ण मुक्काम",
      keepItBtn: "बुकिंग ठेवा", yesCancelBtn: "होय, बुकिंग रद्द करा", cancelConfirmPrompt: "तुम्हाला तुमचा मुक्काम नक्की रद्द करायचा आहे का:",
      cancelReleaseNote: "तुमची खोली लगेच लाइव्ह इन्व्हेंटरीमध्ये परत उपलब्ध होईल.",
      reservationsSuffix: " यांची बुकिंग", bookingWord: "बुकिंग", bookingsWord: "बुकिंग",
      noBookingsYet: "या खात्यासाठी अद्याप कोणतीही बुकिंग आढळली नाही.", backToDetailsBtn: "← खोलीच्या तपशीलावर परत जा",
      photoTourWord: "फोटो टूर", availableRoomsHeading: "उपलब्ध हॉटेल खोल्या"
    },
    French: {
      brandTagline: "Séjours Directs", navHome: "Accueil", navMyBookings: "Mes Réservations",
      loginBtn: "Connexion / Inscription", logoutBtn: "Déconnexion", eyebrow: "Séjours Directs · Tarifs Transparents",
      heroLine1: "Bienvenue chez", heroSubtitle: "Séjours de charme en Inde avec verrouillage instantané des chambres, factures GST et zéro frais cachés.",
      where: "Destination", wherePlaceholder: "Ville, quartier ou hôtel...", checkIn: "Arrivée", checkOut: "Départ",
      who: "Voyageurs", adultsLabel: "Adultes", adultsSub: "13 ans et plus", childrenLabel: "Enfants", childrenSub: "0 – 12 ans",
      adultWord: "Adulte", adultsWord: "Adultes", childWord: "Enfant", childrenWord: "Enfants",
      guestWord: "voyageur", guestsWord: "voyageurs", totalCapacityLabel: "Capacité totale", doneBtn: "Terminer",
      searchBtn: "Rechercher", exploreLabel: "Explorer :", allCities: "Toutes les villes",
      cityBengaluru: "Bengaluru", cityMumbai: "Mumbai", cityGoa: "Goa", cityJaipur: "Jaipur", cityNewDelhi: "New Delhi",
      savedBtn: "Favoris", filtersSortBtn: "Filtres & Tri", compareWord: "Comparer",
      compareRoomsBtn: "Comparer", clearWord: "Effacer", selectedWord: "sélectionné(s)",
      detailsBtn: "Détails", bookBtn: "Réserver", soldOutBtn: "Complet", perNight: "/ nuit",
      totalLabel: "total", leftWord: "restante(s)", ofWord: "sur", roomAvailable: "Chambre Disponible", onlyWord: "Plus que", maxWord: "Max", sqftWord: "pi²",
      nightWord: "Nuit", nightsWord: "Nuits",
      backToHome: "← Retour à l'accueil", memberProfileTag: "Profil Membre Restora",
      signInProfileTitle: "Connectez-vous pour voir votre profil", signInProfileSub: "Connectez-vous ou créez un compte pour consulter vos réservations.",
      resHistoryTag: "Historique des Réservations", findBookingTitle: "Retrouver une réservation",
      findBookingSub: "Réservé sans compte ? Saisissez votre référence et votre e-mail.",
      bookingRefLabel: "Référence", guestEmailLabel: "E-mail", findBookingBtn: "Rechercher",
      refineStayTag: "Affiner votre séjour", sortFilterHeading: "Trier & Filtrer", sortByLabel: "Trier par",
      sortRecommended: "Recommandés", sortPriceAsc: "Prix : croissant", sortPriceDesc: "Prix : décroissant",
      sortRatingDesc: "Note : la plus élevée", sortAvailDesc: "Disponibilité : la plus grande",
      placeAreaLabel: "Quartier", allPlaces: "Tous les quartiers", bedTypeLabel: "Type de lit", anyBed: "Tout type de lit",
      kingBed: "Lit King", queenBed: "Lit Queen", twinBed: "Lits Jumeaux", hostLangLabel: "Langue", anyLanguage: "Toutes les langues",
      occasionLabel: "Offre Spéciale", occAuto: "Offre Automatique", occFestive: "Saison Festive (-15%)",
      occRomance: "Lune de Miel (-12%)", occWork: "Séjour Affaires (-10%)", occStandard: "Tarif Standard",
      maxNightlyRate: "Tarif Max par Nuit", anyWord: "Tous", amenitiesLabel: "Équipements",
      amWifi: "Wi-Fi Gratuit", amBreakfast: "Petit-déjeuner", amAc: "Climatisation", amDesk: "Bureau", amPool: "Accès Piscine",
      clearAllFilters: "Effacer tous les filtres", showMatchingRooms: "Afficher les chambres",
      photoRoom: "Chambre", photoBathroom: "Salle de bain", photoDining: "Restauration", photoOutside: "Vue extérieure", photoLounge: "Salon & Balcon",
      showAllPhotos: "Afficher toutes les photos", priceCartTitle: "Panier Tarifaire", baseRateLabel: "Tarif de base",
      discountLabel: "Remise directe", gstLabel: "Taxes & GST (12%)", platformFeeLabel: "Frais cachés",
      totalPayableLabel: "Total à payer", transparentTitle: "Garantie Tarif Direct Transparent",
      transparentDesc: "Aucun frais caché au paiement. La taxe GST de 12% est affichée d'avance, votre chambre est verrouillée immédiatement, avec annulation gratuite jusqu'à",
      hoursBeforeCheckin: "heures avant 14h00 IST.", reserveRoomBtn: "Procéder à la réservation",
      downloadReceipt: "Télécharger la facture GST", cancelReservation: "Annuler la réservation",
      footerAbout: "Plateforme de réservation directe d'hôtels avec inventaire atomique et tarifs transparents.",
      footerGuestServices: "Services Clients", footerSearchCompare: "Rechercher & Comparer", footerMyRes: "Mes Réservations & Factures",
      footerMemberAcc: "Compte Membre", footerMemberDesc: "Créez votre compte pour gérer vos séjours et télécharger vos factures GST.",
      footerCreateAcc: "Créer un compte gratuit", footerStaffSys: "Personnel & Système",
      footerStaffPortal: "Portail Réceptionniste →", footerDataModel: "Modèle de Données", footerQaTests: "Lancer les tests QA",
      noRoomsTitle: "Aucune chambre ne correspond à vos critères.",
      noRoomsSub: "Essayez avec moins de voyageurs ou effacez les filtres.",
      authLoginTitle: "Connexion à Restora", authSignupTitle: "Créer un compte Restora",
      authTabLogin: "Connexion", authTabSignup: "Inscription",
      fullNameLabel: "Nom complet", phoneLabel: "Téléphone", emailLabel: "Adresse e-mail", passwordLabel: "Mot de passe",
      passwordPlaceholder: "6 caractères minimum", createAccBtn: "Créer un compte", loggingInBtn: "Connexion...", creatingAccBtn: "Création...",
      compareModalTitle: "Comparer les chambres", featureCol: "Caractéristique", rateNightCol: "Tarif / Nuit",
      allIncTotalCol: "Total TTC", bedTypeCol: "Type de lit", sizeGuestsCol: "Surface / Capacité", actionCol: "Action",
      completeBookingTitle: "Finaliser la réservation", stayLabel: "Séjour", guestsLabel: "Voyageurs", baseLabel: "Base",
      gstShortLabel: "GST (12%)", totalPayableShort: "Total à payer", paymentMethodLabel: "Mode de paiement (Restora Pay)",
      payUpi: "Paiement instantané UPI / QR (OTP 3D-Secure)", payCard: "Carte bancaire (OTP 3D-Secure)",
      payNetbanking: "Virement bancaire (OTP 3D-Secure)", payHotel: "Payer sur place à l'hôtel",
      specialReqLabel: "Demandes spéciales", specialReqPlaceholder: "ex. Arrivée anticipée, étage élevé",
      simDeclineLabel: "Mode test : Simuler un refus bancaire", confirmPayBtn: "Confirmer et payer",
      otpModalTitle: "Vérification OTP 3D-Secure", otpGatewayTag: "Passerelle Restora Pay",
      otpVerifyBtn: "Vérifier et réserver", bookingConfirmedTitle: "Réservation confirmée !",
      atomicLockConfirmed: "Chambre verrouillée avec succès", stayDatesLabel: "Dates du séjour", paymentLabel: "Paiement",
      txnIdLabel: "ID de transaction", totalPaidLabel: "Total payé", viewMyBookingsBtn: "Voir mes réservations",
      roomWord: "Chambre", cancelledRefundPrefix: "Annulée · Remboursement :", activeCompletedStay: "Séjour actif / terminé",
      keepItBtn: "Conserver", yesCancelBtn: "Oui, annuler", cancelConfirmPrompt: "Voulez-vous vraiment annuler votre séjour à",
      cancelReleaseNote: "Votre chambre sera immédiatement remise en disponibilité.",
      reservationsSuffix: " — Réservations", bookingWord: "Réservation", bookingsWord: "Réservations",
      noBookingsYet: "Aucune réservation trouvée pour ce compte.", backToDetailsBtn: "← Retour aux détails",
      photoTourWord: "Visite photo", availableRoomsHeading: "Chambres d'hôtel disponibles"
    }
  };

  // Dynamic database content dictionary (Room titles, descriptions, hotels, cities, beds, amenities, offers)
  const CONTENT_I18N = {
    Hindi: {
      "Standard Double Room": "स्टैंडर्ड डबल रूम",
      "Executive King Suite": "एग्ज़ीक्यूटिव किंग सुइट",
      "Transit Twin Room": "ट्रांज़िट ट्विन रूम",
      "Deluxe Sea-View Room": "डीलक्स सी-व्यू रूम",
      "Family Poolside Room": "फ़ैमिली पूलसाइड रूम",
      "Superior City Room": "सुपीरियर सिटी रूम",
      "Premier Business King": "प्रीमियर बिज़नेस किंग",
      "Oceanfront Sunset Suite": "ओशनफ्रंट सनसेट सुइट",
      "Heritage Courtyard Suite": "हेरिटेज कोर्टयार्ड सुइट",
      "Comfortable queen room with ergonomic work desk, smart TV, and high-speed Wi-Fi.": "आरामदायक क्वीन बेड रूम, वर्क डेस्क, स्मार्ट टीवी और हाई-स्पीड वाई-फ़ाई के साथ।",
      "Spacious king room with skyline view, lounge seating, and complimentary breakfast.": "शहर के खूबसूरत नज़ारे, लाउंज सीटिंग और मुफ़्त नाश्ते के साथ विशाल किंग रूम।",
      "Soundproofed twin-bed room ideal for business travelers and early flights.": "बिज़नेस यात्रियों और सुबह की फ़्लाइट्स के लिए साउंडप्रूफ़ ट्विन-बेड रूम।",
      "Bright room overlooking the bay with private balcony and dedicated workspace.": "निजी बालकनी और वर्कस्पेस के साथ खाड़ी के नज़ारे वाला शानदार कमरा।",
      "Large ground-floor room with two queen beds and direct pool courtyard access.": "दो क्वीन बेड और सीधे पूल कोर्टयार्ड एक्सेस के साथ बड़ा ग्राउंड-फ़्लोर रूम।",
      "Modern room with king bed, rain shower, and central access to city landmarks.": "किंग बेड, रेन शॉवर और शहर के प्रमुख स्थलों के नज़दीक आधुनिक कमरा।",
      "Quiet corner room with ergonomic workstation, espresso bar, and metro connectivity.": "शांत कॉर्नर रूम, वर्कस्टेशन, एस्प्रेसो बार और मेट्रो कनेक्टिविटी के साथ।",
      "Panoramically framed coastal suite with private plunge deck, rain shower, and artisan breakfast.": "निजी प्लंज डेक, रेन शॉवर और नाश्ते के साथ समुद्र तटीय लक्ज़री सुइट।",
      "Rajasthani sandstone accents with carved jharokha seating, soaking tub, and courtyard views.": "राजस्थानी झरोखा सीटिंग, सोकिंग टब और आँगन के नज़ारे वाला शाही सुइट।",
      "Restora Central Hotel": "रेस्टोरा सेंट्रल होटल",
      "Restora Airport Suites": "रेस्टोरा एयरपोर्ट सुइट्स",
      "Restora Marine Drive": "रेस्टोरा मरीन ड्राइव",
      "Restora Beachfront Stay": "रेस्टोरा बीचफ्रंट स्टे",
      "Restora Pink City Hotel": "रेस्टोरा पिंक सिटी होटल",
      "Restora Connaught Suites": "रेस्टोरा कनॉट सुइट्स",
      "Bengaluru": "बेंगलुरु", "Mumbai": "मुंबई", "Goa": "गोवा", "Jaipur": "जयपुर", "New Delhi": "नई दिल्ली",
      "MG Road": "एमजी रोड", "Devanahalli": "देवनहल्ली", "Churchgate": "चर्चगेट",
      "Calangute": "कलंगुट", "MI Road": "एमआई रोड", "Connaught Place": "कनॉट प्लेस",
      "1 Queen Bed": "1 क्वीन बेड", "1 King Bed": "1 किंग बेड", "2 Twin Beds": "2 ट्विन बेड", "2 Queen Beds": "2 क्वीन बेड",
      "Free Wi-Fi": "मुफ़्त वाई-फ़ाई", "Air Conditioning": "एयर कंडीशनिंग", "Work Desk": "वर्क डेस्क",
      "Smart TV": "स्मार्ट टीवी", "Breakfast Included": "नाश्ता शामिल", "City View": "सिटी व्यू",
      "Mini Fridge": "मिनी फ़्रिज", "24h Check-in": "24 घंटे चेक-इन", "Coffee Maker": "कॉफ़ी मेकर",
      "Balcony": "बालकनी", "Room Service": "रूम सर्विस", "Pool Access": "पूल एक्सेस",
      "Free Parking": "मुफ़्त पार्किंग", "Parking": "पार्किंग", "Airport Shuttle": "एयरपोर्ट शटल",
      "Standard Rate": "सामान्य दर", "Weekend Escape (5% Off)": "वीकेंड ऑफ़र (5% छूट)",
      "Extended Stay (10% Off)": "लंबा स्टे ऑफ़र (10% छूट)", "Festive Offer (15% Off)": "त्योहार ऑफ़र (15% छूट)",
      "Anniversary Offer (12% Off)": "एनिवर्सरी ऑफ़र (12% छूट)", "Business Stay (10% Off)": "बिज़नेस स्टे ऑफ़र (10% छूट)"
    },
    Kannada: {
      "Standard Double Room": "ಸ್ಟ್ಯಾಂಡರ್ಡ್ ಡಬಲ್ ರೂಮ್",
      "Executive King Suite": "ಎಕ್ಸಿಕ್ಯೂಟಿವ್ ಕಿಂಗ್ ಸೂಟ್",
      "Transit Twin Room": "ಟ್ರಾನ್ಸಿಟ್ ಟ್ವಿನ್ ರೂಮ್",
      "Deluxe Sea-View Room": "ಡೀಲಕ್ಸ್ ಸೀ-ವ್ಯೂ ರೂಮ್",
      "Family Poolside Room": "ಫ್ಯಾಮಿಲಿ ಪೂಲ್‌ಸೈಡ್ ರೂಮ್",
      "Superior City Room": "ಸುಪೀರಿಯರ್ ಸಿಟಿ ರೂಮ್",
      "Premier Business King": "ಪ್ರೀಮಿಯರ್ ಬಿಸಿನೆಸ್ ಕಿಂಗ್",
      "Oceanfront Sunset Suite": "ಓಷನ್‌ಫ್ರಂಟ್ ಸನ್‌ಸೆಟ್ ಸೂಟ್",
      "Heritage Courtyard Suite": "ಹೆರಿಟೇಜ್ ಕೋರ್ಟ್‌ಯಾರ್ಡ್ ಸೂಟ್",
      "Comfortable queen room with ergonomic work desk, smart TV, and high-speed Wi-Fi.": "ವರ್ಕ್ ಡೆಸ್ಕ್, ಸ್ಮಾರ್ಟ್ ಟಿವಿ ಮತ್ತು ಹೈ-ಸ್ಪೀಡ್ ವೈ-ಫೈ ಹೊಂದಿರುವ ಆರಾಮದಾಯಕ ಕ್ವೀನ್ ರೂಮ್.",
      "Spacious king room with skyline view, lounge seating, and complimentary breakfast.": "ನಗರದ ನೋಟ, ಲೌಂಜ್ ಆಸನ ಮತ್ತು ಉಚಿತ ಉಪಹಾರದೊಂದಿಗೆ ವಿಶಾಲವಾದ ಕಿಂಗ್ ರೂಮ್.",
      "Soundproofed twin-bed room ideal for business travelers and early flights.": "ವ್ಯಾಪಾರ ಪ್ರಯಾಣಿಕರು ಮತ್ತು ಮುಂಜಾನೆಯ ವಿಮಾನಗಳಿಗೆ ಸೂಕ್ತವಾದ ಶಬ್ದರಹಿತ ಟ್ವಿನ್-ಬೆಡ್ ರೂಮ್.",
      "Bright room overlooking the bay with private balcony and dedicated workspace.": "ಖಾಸಗಿ ಬಾಲ್ಕನಿ ಮತ್ತು ವರ್ಕ್‌ಸ್ಪೇಸ್ ಹೊಂದಿರುವ ಸಮುದ್ರ ನೋಟದ ಕೊಠಡಿ.",
      "Large ground-floor room with two queen beds and direct pool courtyard access.": "ಎರಡು ಕ್ವೀನ್ ಹಾಸಿಗೆಗಳು ಮತ್ತು ನೇರ ಪೂಲ್ ಪ್ರವೇಶವಿರುವ ವಿಶಾಲ ಕೊಠಡಿ.",
      "Modern room with king bed, rain shower, and central access to city landmarks.": "ಕಿಂಗ್ ಬೆಡ್, ರೈನ್ ಶವರ್ ಮತ್ತು ನಗರದ ಪ್ರಮುಖ ಸ್ಥಳಗಳಿಗೆ ಹತ್ತಿರವಿರುವ ಆಧುನಿಕ ಕೊಠಡಿ.",
      "Quiet corner room with ergonomic workstation, espresso bar, and metro connectivity.": "ವರ್ಕ್‌ಸ್ಟೇಷನ್, ಎಸ್ಪ್ರೆಸೊ ಬಾರ್ ಮತ್ತು ಮೆಟ್ರೋ ಸಂಪರ್ಕವಿರುವ ಶಾಂತ ಕಾರ್ನರ್ ರೂಮ್.",
      "Panoramically framed coastal suite with private plunge deck, rain shower, and artisan breakfast.": "ಖಾಸಗಿ ಪ್ಲಂಜ್ ಡೆಕ್, ರೈನ್ ಶವರ್ ಮತ್ತು ಉಪಹಾರದೊಂದಿಗೆ ಕಡಲತೀರದ ಐಷಾರಾಮಿ ಸೂಟ್.",
      "Rajasthani sandstone accents with carved jharokha seating, soaking tub, and courtyard views.": "ರಾಜಸ್ಥಾನಿ ಶೈಲಿಯ ಆಸನ, ಸೋಕಿಂಗ್ ಟಬ್ ಮತ್ತು ಅಂಗಳದ ನೋಟವಿರುವ ಪಾರಂಪರಿಕ ಸೂಟ್.",
      "Restora Central Hotel": "ರೆಸ್ಟೋರಾ ಸೆಂಟ್ರಲ್ ಹೋಟೆಲ್",
      "Restora Airport Suites": "ರೆಸ್ಟೋರಾ ಏರ್‌ಪೋರ್ಟ್ ಸೂಟ್ಸ್",
      "Restora Marine Drive": "ರೆಸ್ಟೋರಾ ಮರೀನ್ ಡ್ರೈವ್",
      "Restora Beachfront Stay": "ರೆಸ್ಟೋರಾ ಬೀಚ್‌ಫ್ರಂಟ್ ಸ್ಟೇ",
      "Restora Pink City Hotel": "ರೆಸ್ಟೋರಾ ಪಿಂಕ್ ಸಿಟಿ ಹೋಟೆಲ್",
      "Restora Connaught Suites": "ರೆಸ್ಟೋರಾ ಕನ್ನಾಟ್ ಸೂಟ್ಸ್",
      "Bengaluru": "ಬೆಂಗಳೂರು", "Mumbai": "ಮುಂಬೈ", "Goa": "ಗೋವಾ", "Jaipur": "ಜೈಪುರ", "New Delhi": "ನವದೆಹಲಿ",
      "MG Road": "ಎಂಜಿ ರಸ್ತೆ", "Devanahalli": "ದೇವನಹಳ್ಳಿ", "Churchgate": "ಚರ್ಚ್‌ಗೇಟ್",
      "Calangute": "ಕಲಂಗುಟ್", "MI Road": "ಎಂಐ ರಸ್ತೆ", "Connaught Place": "ಕನ್ನಾಟ್ ಪ್ಲೇಸ್",
      "1 Queen Bed": "1 ಕ್ವೀನ್ ಬೆಡ್", "1 King Bed": "1 ಕಿಂಗ್ ಬೆಡ್", "2 Twin Beds": "2 ಟ್ವಿನ್ ಬೆಡ್", "2 Queen Beds": "2 ಕ್ವೀನ್ ಬೆಡ್",
      "Free Wi-Fi": "ಉಚಿತ ವೈ-ಫೈ", "Air Conditioning": "ಎಸಿ", "Work Desk": "ವರ್ಕ್ ಡೆಸ್ಕ್",
      "Smart TV": "ಸ್ಮಾರ್ಟ್ ಟಿವಿ", "Breakfast Included": "ಉಪಹಾರ ಸೇರಿದೆ", "City View": "ನಗರದ ನೋಟ",
      "Mini Fridge": "ಮಿನಿ ಫ್ರಿಡ್ಜ್", "24h Check-in": "24 ಗಂಟೆ ಚೆಕ್-ಇನ್", "Coffee Maker": "ಕಾಫಿ ಮೇಕರ್",
      "Balcony": "ಬಾಲ್ಕನಿ", "Room Service": "ರೂಮ್ ಸರ್ವಿಸ್", "Pool Access": "ಪೂಲ್ ಪ್ರವೇಶ",
      "Free Parking": "ಉಚಿತ ಪಾರ್ಕಿಂಗ್", "Parking": "ಪಾರ್ಕಿಂಗ್", "Airport Shuttle": "ಏರ್‌ಪೋರ್ಟ್ ಶಟಲ್",
      "Standard Rate": "ಸಾಮಾನ್ಯ ದರ", "Weekend Escape (5% Off)": "ವೀಕೆಂಡ್ ಆಫರ್ (5% ರಿಯಾಯಿತಿ)",
      "Extended Stay (10% Off)": "ದೀರ್ಘ ವಾಸ್ತವ್ಯ (10% ರಿಯಾಯಿತಿ)", "Festive Offer (15% Off)": "ಹಬ್ಬದ ಆಫರ್ (15% ರಿಯಾಯಿತಿ)",
      "Anniversary Offer (12% Off)": "ವಾರ್ಷಿಕೋತ್ಸವ ಆಫರ್ (12% ರಿಯಾಯಿತಿ)", "Business Stay (10% Off)": "ವ್ಯಾಪಾರ ವಾಸ್ತವ್ಯ (10% ರಿಯಾಯಿತಿ)"
    },
    Marathi: {
      "Standard Double Room": "स्टँडर्ड डबल रूम",
      "Executive King Suite": "एक्झिक्युटिव्ह किंग सुइट",
      "Transit Twin Room": "ट्रान्झिट ट्विन रूम",
      "Deluxe Sea-View Room": "डीलक्स सी-व्ह्यू रूम",
      "Family Poolside Room": "फॅमिली पूलसाइड रूम",
      "Superior City Room": "सुपीरियर सिटी रूम",
      "Premier Business King": "प्रीमियर बिझनेस किंग",
      "Oceanfront Sunset Suite": "ओशनफ्रंट सनसेट सुइट",
      "Heritage Courtyard Suite": "हेरिटेज कोर्टयार्ड सुइट",
      "Comfortable queen room with ergonomic work desk, smart TV, and high-speed Wi-Fi.": "वर्क डेस्क, स्मार्ट टीव्ही आणि हाय-स्पीड वाय-फायसह आरामदायक क्वीन रूम.",
      "Spacious king room with skyline view, lounge seating, and complimentary breakfast.": "शहराचे दृश्य, लाउंज सीटिंग आणि मोफत नाश्त्यासह प्रशस्त किंग रूम.",
      "Soundproofed twin-bed room ideal for business travelers and early flights.": "व्यावसायिक प्रवासी आणि सकाळच्या फ्लाइटसाठी साउंडप्रूफ ट्विन-बेड रूम.",
      "Bright room overlooking the bay with private balcony and dedicated workspace.": "खाजगी बाल्कनी आणि वर्कस्पेससह समुद्राचे दृश्य असलेली खोली.",
      "Large ground-floor room with two queen beds and direct pool courtyard access.": "दोन क्वीन बेड आणि थेट पूल प्रवेशासह मोठी तळमजल्यावरील खोली.",
      "Modern room with king bed, rain shower, and central access to city landmarks.": "किंग बेड, रेन शॉवर आणि शहरातील प्रमुख ठिकाणांजवळील आधुनिक खोली.",
      "Quiet corner room with ergonomic workstation, espresso bar, and metro connectivity.": "वर्कस्टेशन, एस्प्रेसो बार आणि मेट्रो कनेक्टिव्हिटीसह शांत कॉर्नर रूम.",
      "Panoramically framed coastal suite with private plunge deck, rain shower, and artisan breakfast.": "खाजगी प्लंज डेक, रेन शॉवर आणि नाश्त्यासह समुद्रकिनाऱ्यावरील लक्झरी सुइट.",
      "Rajasthani sandstone accents with carved jharokha seating, soaking tub, and courtyard views.": "राजस्थानी झरोखा बैठक, सोकिंग टब आणि अंगणाचे दृश्य असलेला शाही सुइट.",
      "Restora Central Hotel": "रेस्टोरा सेंट्रल हॉटेल",
      "Restora Airport Suites": "रेस्टोरा एअरपोर्ट सुइट्स",
      "Restora Marine Drive": "रेस्टोरा मरीन ड्राइव्ह",
      "Restora Beachfront Stay": "रेस्टोरा बीचफ्रंट स्टे",
      "Restora Pink City Hotel": "रेस्टोरा पिंक सिटी हॉटेल",
      "Restora Connaught Suites": "रेस्टोरा कॅनॉट सुइट्स",
      "Bengaluru": "बेंगळुरू", "Mumbai": "मुंबई", "Goa": "गोवा", "Jaipur": "जयपूर", "New Delhi": "नवी दिल्ली",
      "MG Road": "एमजी रोड", "Devanahalli": "देवनहळ्ळी", "Churchgate": "चर्चगेट",
      "Calangute": "कळंगुट", "MI Road": "एमआय रोड", "Connaught Place": "कॅनॉट प्लेस",
      "1 Queen Bed": "1 क्वीन बेड", "1 King Bed": "1 किंग बेड", "2 Twin Beds": "2 ट्विन बेड", "2 Queen Beds": "2 क्वीन बेड",
      "Free Wi-Fi": "मोफत वाय-फाय", "Air Conditioning": "एसी", "Work Desk": "वर्क डेस्क",
      "Smart TV": "स्मार्ट टीव्ही", "Breakfast Included": "नाश्ता समाविष्ट", "City View": "सिटी व्ह्यू",
      "Mini Fridge": "मिनी फ्रीज", "24h Check-in": "24 तास चेक-इन", "Coffee Maker": "कॉफी मेकर",
      "Balcony": "बाल्कनी", "Room Service": "रूम सर्व्हिस", "Pool Access": "पूल प्रवेश",
      "Free Parking": "मोफत पार्किंग", "Parking": "पार्किंग", "Airport Shuttle": "एअरपोर्ट शटल",
      "Standard Rate": "सामान्य दर", "Weekend Escape (5% Off)": "वीकेंड ऑफर (5% सूट)",
      "Extended Stay (10% Off)": "दीर्घ मुक्काम (10% सूट)", "Festive Offer (15% Off)": "सण ऑफर (15% सूट)",
      "Anniversary Offer (12% Off)": "अ‍ॅनिव्हर्सरी ऑफर (12% सूट)", "Business Stay (10% Off)": "बिझनेस स्टे (10% सूट)"
    },
    French: {
      "Standard Double Room": "Chambre Double Standard",
      "Executive King Suite": "Suite Exécutive King",
      "Transit Twin Room": "Chambre Lits Jumeaux Transit",
      "Deluxe Sea-View Room": "Chambre Deluxe Vue Mer",
      "Family Poolside Room": "Chambre Familiale Bord de Piscine",
      "Superior City Room": "Chambre Supérieure Ville",
      "Premier Business King": "Chambre Affaires Premier King",
      "Oceanfront Sunset Suite": "Suite Coucher de Soleil Face à l'Océan",
      "Heritage Courtyard Suite": "Suite Patrimoine Cour Intérieure",
      "Comfortable queen room with ergonomic work desk, smart TV, and high-speed Wi-Fi.": "Chambre Queen confortable avec bureau ergonomique, TV connectée et Wi-Fi haut débit.",
      "Spacious king room with skyline view, lounge seating, and complimentary breakfast.": "Chambre King spacieuse avec vue panoramique, coin salon et petit-déjeuner offert.",
      "Soundproofed twin-bed room ideal for business travelers and early flights.": "Chambre insonorisée à lits jumeaux, idéale pour les voyages d'affaires et vols matinaux.",
      "Bright room overlooking the bay with private balcony and dedicated workspace.": "Chambre lumineuse surplombant la baie avec balcon privé et espace de travail.",
      "Large ground-floor room with two queen beds and direct pool courtyard access.": "Grande chambre en rez-de-jardin avec deux lits Queen et accès direct à la piscine.",
      "Modern room with king bed, rain shower, and central access to city landmarks.": "Chambre moderne avec lit King, douche pluie et accès central aux monuments.",
      "Quiet corner room with ergonomic workstation, espresso bar, and metro connectivity.": "Chambre d'angle calme avec poste de travail, bar à expresso et accès métro.",
      "Panoramically framed coastal suite with private plunge deck, rain shower, and artisan breakfast.": "Suite côtière panoramique avec terrasse privée, douche pluie et petit-déjeuner artisanal.",
      "Rajasthani sandstone accents with carved jharokha seating, soaking tub, and courtyard views.": "Grès du Rajasthan avec alcôve sculptée, baignoire profonde et vue sur la cour.",
      "Restora Central Hotel": "Hôtel Restora Central",
      "Restora Airport Suites": "Suites Restora Aéroport",
      "Restora Marine Drive": "Restora Marine Drive",
      "Restora Beachfront Stay": "Séjour Bord de Mer Restora",
      "Restora Pink City Hotel": "Hôtel Restora Ville Rose",
      "Restora Connaught Suites": "Suites Restora Connaught",
      "Bengaluru": "Bengaluru", "Mumbai": "Mumbai", "Goa": "Goa", "Jaipur": "Jaipur", "New Delhi": "New Delhi",
      "MG Road": "MG Road", "Devanahalli": "Devanahalli", "Churchgate": "Churchgate",
      "Calangute": "Calangute", "MI Road": "MI Road", "Connaught Place": "Connaught Place",
      "1 Queen Bed": "1 Lit Queen", "1 King Bed": "1 Lit King", "2 Twin Beds": "2 Lits Jumeaux", "2 Queen Beds": "2 Lits Queen",
      "Free Wi-Fi": "Wi-Fi Gratuit", "Air Conditioning": "Climatisation", "Work Desk": "Bureau",
      "Smart TV": "TV Connectée", "Breakfast Included": "Petit-déjeuner Inclus", "City View": "Vue Ville",
      "Mini Fridge": "Mini-Réfrigérateur", "24h Check-in": "Arrivée 24h/24", "Coffee Maker": "Machine à Café",
      "Balcony": "Balcon", "Room Service": "Service d'Étage", "Pool Access": "Accès Piscine",
      "Free Parking": "Parking Gratuit", "Parking": "Parking", "Airport Shuttle": "Navette Aéroport",
      "Standard Rate": "Tarif Standard", "Weekend Escape (5% Off)": "Escapade Week-end (-5%)",
      "Extended Stay (10% Off)": "Séjour Prolongé (-10%)", "Festive Offer (15% Off)": "Offre Festive (-15%)",
      "Anniversary Offer (12% Off)": "Offre Anniversaire (-12%)", "Business Stay (10% Off)": "Séjour Affaires (-10%)"
    }
  };

  function tr(text) {
    if (!text || state.language === "English") return String(text ?? "");
    const map = CONTENT_I18N[state.language];
    return (map && map[text]) ? map[text] : String(text);
  }

  const ROOM_GALLERIES = {
    1: [
      { key: "photoRoom", url: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoBathroom", url: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoDining", url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoOutside", url: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoLounge", url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&fm=webp&q=75" }
    ],
    2: [
      { key: "photoRoom", url: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoBathroom", url: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoDining", url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoOutside", url: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoLounge", url: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800&fm=webp&q=75" }
    ],
    3: [
      { key: "photoRoom", url: "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoBathroom", url: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoDining", url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoOutside", url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoLounge", url: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&fm=webp&q=75" }
    ],
    4: [
      { key: "photoRoom", url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoBathroom", url: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoDining", url: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoOutside", url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoLounge", url: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=800&fm=webp&q=75" }
    ],
    5: [
      { key: "photoRoom", url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoBathroom", url: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoDining", url: "https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoOutside", url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoLounge", url: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=800&fm=webp&q=75" }
    ],
    6: [
      { key: "photoRoom", url: "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoBathroom", url: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoDining", url: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoOutside", url: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoLounge", url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&fm=webp&q=75" }
    ],
    7: [
      { key: "photoRoom", url: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoBathroom", url: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoDining", url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoOutside", url: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoLounge", url: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&fm=webp&q=75" }
    ],
    8: [
      { key: "photoRoom", url: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoBathroom", url: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoDining", url: "https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoOutside", url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoLounge", url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&fm=webp&q=75" }
    ],
    9: [
      { key: "photoRoom", url: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoBathroom", url: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoDining", url: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoOutside", url: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoLounge", url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&fm=webp&q=75" }
    ]
  };

  function readSavedRoomIds() {
    try {
      const parsed = JSON.parse(localStorage.getItem("restora_saved_rooms") || "[]");
      return Array.isArray(parsed) ? parsed.map(Number).filter(Number.isFinite) : [];
    } catch (e) {
      return [];
    }
  }

  const state = {
    mode: "guest",
    language: localStorage.getItem("restora_lang") || "English",
    currency: localStorage.getItem("restora_currency") || "INR",
    user: null,
    adults: 2,
    children: 0,
    checkIn: "",
    checkOut: "",
    city: "",
    allRooms: [],
    filteredRooms: [],
    compareIds: [],
    savedIds: readSavedRoomIds(),
    showSavedOnly: false,
    cardPhotoIndex: {},
    activeFilters: { sortBy: "recommended", place: "", bed: "", staffLanguage: "all", occasion: "auto", maxPrice: 8000, amenities: [] }
  };

  function t(key) {
    const dict = I18N[state.language] || I18N.English;
    return dict[key] !== undefined ? dict[key] : (I18N.English[key] || key);
  }

  function escapeHtml(val) {
    return String(val ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function formatMoney(inrAmount) {
    const cfg = CURRENCY_RATES[state.currency] || CURRENCY_RATES.INR;
    return `${cfg.symbol}${Math.round(Number(inrAmount || 0) * cfg.rate).toLocaleString(cfg.locale)}`;
  }

  function getTodayIST() {
    try {
      const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
      return `${parts.find((p) => p.type === "year").value}-${parts.find((p) => p.type === "month").value}-${parts.find((p) => p.type === "day").value}`;
    } catch (e) {
      const d = new Date();
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    }
  }

  function addDays(dateStr, days) {
    const [y, m, d] = dateStr.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d + days));
    return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, "0")}-${String(dt.getUTCDate()).padStart(2, "0")}`;
  }

  function getRoomGallery(room) {
    return ROOM_GALLERIES[room.id] || [
      { key: "photoRoom", url: room.image_url },
      { key: "photoBathroom", url: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoDining", url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoOutside", url: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=800&fm=webp&q=75" },
      { key: "photoLounge", url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&fm=webp&q=75" }
    ];
  }

  async function api(url, options = {}) {
    try {
      const res = await fetch(url, { credentials: "same-origin", headers: { "Content-Type": "application/json", ...(options.headers || {}) }, ...options });
      const data = await res.json().catch(() => ({ ok: false, error: "Invalid server response." }));
      return { status: res.status, ...data };
    } catch (e) {
      return { ok: false, status: 0, error: "Cannot reach backend server. Ensure python3 app.py is running." };
    }
  }

  let toastTimer = null;
  function showToast(msg, isError = false) {
    const el = document.getElementById("toastBanner");
    if (!el) return;
    el.textContent = msg;
    el.className = `fixed bottom-5 right-5 z-50 max-w-sm rounded-xl px-4 py-3 text-sm font-medium shadow-xl border ${isError ? "bg-red-700 text-white border-red-500/30" : "bg-[#181c22] text-white border-white/10"}`;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 3400);
  }

  // ==================== MODAL & FILTER DRAWER ====================
  function openModal(title, html) {
    const titleEl = document.getElementById("modalTitle");
    const bodyEl = document.getElementById("modalBody");
    const modal = document.getElementById("bookingModal");
    if (titleEl) titleEl.textContent = title;
    if (bodyEl) bodyEl.innerHTML = html;
    if (modal) modal.classList.remove("hidden");
  }

  function closeModal() {
    const modal = document.getElementById("bookingModal");
    if (modal) modal.classList.add("hidden");
  }
  window.closeModal = closeModal;

  function openFilterDrawer() {
    const panel = document.getElementById("advancedFiltersPanel");
    const backdrop = document.getElementById("filtersDrawerBackdrop");
    if (backdrop) backdrop.classList.remove("hidden");
    if (panel) {
      panel.classList.remove("hidden");
      requestAnimationFrame(() => panel.classList.add("is-open"));
    }
  }

  function closeFilterDrawer() {
    const panel = document.getElementById("advancedFiltersPanel");
    const backdrop = document.getElementById("filtersDrawerBackdrop");
    if (panel) {
      panel.classList.remove("is-open");
      setTimeout(() => panel.classList.add("hidden"), 250);
    }
    if (backdrop) backdrop.classList.add("hidden");
  }

  // ==================== TRANSLATIONS & GUESTS ====================
  function updateGuestsSummaryUI() {
    const aWord = state.adults === 1 ? t("adultWord") : t("adultsWord");
    const cWord = state.children === 1 ? t("childWord") : t("childrenWord");
    const total = state.adults + state.children;
    const gWord = total === 1 ? t("guestWord") : t("guestsWord");

    const summary = document.getElementById("guestsSummaryText");
    if (summary) summary.textContent = `${state.adults} ${aWord}, ${state.children} ${cWord}`;
    const aVal = document.getElementById("adultsCountVal");
    if (aVal) aVal.textContent = String(state.adults);
    const cVal = document.getElementById("childrenCountVal");
    if (cVal) cVal.textContent = String(state.children);
    const totalBadge = document.getElementById("totalGuestsBadge");
    if (totalBadge) totalBadge.textContent = `${total} ${gWord}`;
  }

  function updatePriceSliderUI() {
    const slider = document.getElementById("priceRangeSlider");
    const label = document.getElementById("priceRangeLabel");
    const minL = document.getElementById("sliderMinLabel");
    const maxL = document.getElementById("sliderMaxLabel");
    if (minL) minL.textContent = formatMoney(2500);
    if (maxL) maxL.textContent = `${formatMoney(8000)}+`;
    if (slider && label) {
      const val = Number(slider.value);
      label.textContent = val >= 8000 ? t("anyWord") : formatMoney(val);
    }
  }

  function applyTranslations() {
    const langCodeMap = { English: "en", Hindi: "hi", Kannada: "kn", Marathi: "mr", French: "fr" };
    document.documentElement.lang = langCodeMap[state.language] || "en";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key) el.placeholder = t(key);
    });
    const heroTitle = document.getElementById("heroTitle");
    if (heroTitle) {
      heroTitle.innerHTML = `${escapeHtml(t("heroLine1"))}<br /><span class="italic font-semibold text-[#ffd6dc]">Restora</span>`;
    }
    const compareTxt = document.getElementById("compareCountText");
    if (compareTxt) compareTxt.textContent = `${state.compareIds.length} ${t("selectedWord")}`;

    updateGuestsSummaryUI();
    updatePriceSliderUI();
    renderActiveFilterChips();
  }

  window.adjustGuestCategory = function (cat, delta) {
    if (cat === "adults") state.adults = Math.max(1, Math.min(6, state.adults + delta));
    else state.children = Math.max(0, Math.min(4, state.children + delta));
    updateGuestsSummaryUI();
    applyClientFiltersAndRender();
  };

  // ==================== NAVIGATION ====================
  window.switchMode = function (mode, skipHash = false) {
    state.mode = mode === "profile" ? "profile" : "guest";
    const guestView = document.getElementById("guestView");
    const profileView = document.getElementById("profileView");
    const btnHome = document.getElementById("btnHomeNav");
    const btnMyBookings = document.getElementById("btnMyBookingsNav");

    if (guestView) guestView.classList.toggle("hidden", state.mode !== "guest");
    if (profileView) profileView.classList.toggle("hidden", state.mode !== "profile");

    if (btnHome && btnMyBookings) {
      const activeCls = "hidden sm:inline-block px-3 py-1.5 rounded-full text-xs font-bold bg-[#181c22] text-white transition";
      const idleCls = "hidden sm:inline-block px-3 py-1.5 rounded-full text-xs font-semibold text-[#57534e] hover:text-[#181c22] hover:bg-[#f3efe9] transition";
      btnHome.className = state.mode === "guest" ? activeCls : idleCls;
      btnMyBookings.className = state.mode === "profile" ? activeCls : idleCls;
    }

    const drawer = document.getElementById("headerControlsDrawer");
    if (drawer && window.innerWidth < 768) drawer.classList.add("hidden");

    if (!skipHash) {
      const targetHash = state.mode === "profile" ? "#my-bookings" : "#home";
      if (window.location.hash !== targetHash) history.pushState(null, "", targetHash);
    }

    if (state.mode === "profile") renderProfileView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  function syncCityPills() {
    document.querySelectorAll(".quick-city-btn").forEach((btn) => {
      const c = btn.getAttribute("data-quick-city") || "";
      const active = c.toLowerCase() === state.city.trim().toLowerCase();
      btn.className = active
        ? "quick-city-btn px-3.5 py-1.5 rounded-full bg-[#181c22] text-white text-xs font-semibold transition shadow-xs"
        : "quick-city-btn px-3.5 py-1.5 rounded-full bg-white border border-[#e7e2da] text-[#181c22] hover:border-[#181c22] text-xs font-medium transition";
    });
  }

  // ==================== AUTH ====================
  function syncAuthHeader() {
    const btnAuth = document.getElementById("btnHeaderAuth");
    const btnProf = document.getElementById("btnUserProfileNav");
    const avatar = document.getElementById("navUserAvatar");
    const nameEl = document.getElementById("navUserName");

    if (state.user) {
      if (btnAuth) btnAuth.classList.add("hidden");
      if (btnProf) { btnProf.classList.remove("hidden"); btnProf.classList.add("flex"); }
      if (avatar) avatar.textContent = (state.user.name || "U").charAt(0).toUpperCase();
      if (nameEl) nameEl.textContent = (state.user.name || "Profile").split(" ")[0];
    } else {
      if (btnAuth) btnAuth.classList.remove("hidden");
      if (btnProf) { btnProf.classList.add("hidden"); btnProf.classList.remove("flex"); }
    }
  }

  window.openAuthModal = function (tab = "login") {
    const isSignup = tab === "signup";
    openModal(
      isSignup ? t("authSignupTitle") : t("authLoginTitle"),
      `
        <div class="max-w-md mx-auto">
          <div class="flex gap-1.5 bg-[#f3efe9] p-1 rounded-xl mb-4 border border-[#e7e2da]">
            <button type="button" onclick="openAuthModal('login')"
              class="flex-1 py-2 rounded-lg text-xs font-bold transition ${!isSignup ? "bg-white text-[#181c22] shadow-xs" : "text-[#57534e] hover:text-[#181c22]"}">
              ${escapeHtml(t("authTabLogin"))}
            </button>
            <button type="button" onclick="openAuthModal('signup')"
              class="flex-1 py-2 rounded-lg text-xs font-bold transition ${isSignup ? "bg-white text-[#181c22] shadow-xs" : "text-[#57534e] hover:text-[#181c22]"}">
              ${escapeHtml(t("authTabSignup"))}
            </button>
          </div>

          <form id="authModalForm" class="space-y-3.5">
            ${isSignup ? `
              <div>
                <label for="authName" class="block text-xs font-bold uppercase text-[#181c22] mb-1">${escapeHtml(t("fullNameLabel"))}</label>
                <input type="text" id="authName" required autocomplete="name" placeholder="${escapeHtml(t("fullNameLabel"))}"
                  class="w-full px-3.5 py-2.5 border border-[#e7e2da] rounded-xl text-sm focus:outline-none focus:border-[#181c22]" />
              </div>
              <div>
                <label for="authPhone" class="block text-xs font-bold uppercase text-[#181c22] mb-1">${escapeHtml(t("phoneLabel"))}</label>
                <input type="tel" id="authPhone" required autocomplete="tel" placeholder="+91 98765 43210"
                  class="w-full px-3.5 py-2.5 border border-[#e7e2da] rounded-xl text-sm focus:outline-none focus:border-[#181c22]" />
              </div>
            ` : ""}

            <div>
              <label for="authEmail" class="block text-xs font-bold uppercase text-[#181c22] mb-1">${escapeHtml(t("emailLabel"))}</label>
              <input type="email" id="authEmail" required autocomplete="email" placeholder="you@example.com"
                class="w-full px-3.5 py-2.5 border border-[#e7e2da] rounded-xl text-sm focus:outline-none focus:border-[#181c22]" />
            </div>

            <div>
              <label for="authPassword" class="block text-xs font-bold uppercase text-[#181c22] mb-1">${escapeHtml(t("passwordLabel"))}</label>
              <input type="password" id="authPassword" required minlength="6" autocomplete="${isSignup ? "new-password" : "current-password"}" placeholder="${escapeHtml(t("passwordPlaceholder"))}"
                class="w-full px-3.5 py-2.5 border border-[#e7e2da] rounded-xl text-sm focus:outline-none focus:border-[#181c22]" />
            </div>

            <div id="authFormError" class="hidden p-3 rounded-xl bg-red-50 text-red-700 text-xs font-semibold"></div>

            <button type="submit" id="btnAuthSubmit"
              class="w-full bg-[#c43344] hover:bg-[#a82837] text-white font-bold text-sm py-3 rounded-xl transition cursor-pointer">
              ${isSignup ? escapeHtml(t("createAccBtn")) : escapeHtml(t("authTabLogin"))}
            </button>
          </form>
        </div>
      `
    );

    const form = document.getElementById("authModalForm");
    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const errEl = document.getElementById("authFormError");
        const submitBtn = document.getElementById("btnAuthSubmit");
        if (errEl) errEl.classList.add("hidden");

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = isSignup ? t("creatingAccBtn") : t("loggingInBtn");
        }

        const payload = {
          email: document.getElementById("authEmail").value.trim().toLowerCase(),
          password: document.getElementById("authPassword").value
        };
        if (isSignup) {
          payload.name = document.getElementById("authName").value.trim();
          payload.phone = document.getElementById("authPhone").value.trim();
        }

        const res = await api(isSignup ? "/api/auth/signup" : "/api/auth/login", {
          method: "POST",
          body: JSON.stringify(payload)
        });

        if (!res.ok) {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = isSignup ? t("createAccBtn") : t("authTabLogin");
          }
          if (errEl) {
            errEl.textContent = res.error || "Authentication failed.";
            errEl.classList.remove("hidden");
          }
          return;
        }

        state.user = res.user;
        syncAuthHeader();
        closeModal();
        showToast(`${t("heroLine1")}, ${res.user.name}!`);
        if (state.mode === "profile") renderProfileView();
      });
    }
  };

  // ==================== ROOMS FETCH & FILTERS ====================
  function renderSkeletonLoader() {
    const grid = document.getElementById("roomsGrid");
    const status = document.getElementById("searchStatus");
    if (status) status.classList.add("hidden");
    if (!grid) return;
    grid.innerHTML = [1, 2, 3].map(() => `
      <div class="bg-white border border-[#e7e2da] rounded-2xl overflow-hidden animate-pulse">
        <div class="h-52 bg-[#efeae2]"></div>
        <div class="p-4 space-y-3">
          <div class="h-3 w-1/2 bg-[#efeae2] rounded"></div>
          <div class="h-5 w-3/4 bg-[#efeae2] rounded"></div>
          <div class="h-3 w-full bg-[#efeae2] rounded"></div>
          <div class="pt-3 flex justify-between items-center">
            <div class="h-6 w-24 bg-[#efeae2] rounded"></div>
            <div class="h-9 w-28 bg-[#efeae2] rounded-xl"></div>
          </div>
        </div>
      </div>
    `).join("");
  }

  async function fetchLiveRooms() {
    renderSkeletonLoader();
    const params = new URLSearchParams({ check_in: state.checkIn, check_out: state.checkOut, occasion: state.activeFilters.occasion });
    const res = await api(`/api/rooms?${params.toString()}`);
    if (!res.ok) {
      const grid = document.getElementById("roomsGrid");
      const status = document.getElementById("searchStatus");
      if (grid) grid.innerHTML = "";
      if (status) { status.textContent = res.error || "Failed to load rooms."; status.classList.remove("hidden"); }
      return;
    }
    state.allRooms = res.rooms || [];
    applyClientFiltersAndRender();
  }

  function updateSavedBadge() {
    const badge = document.getElementById("savedCountBadge");
    const icon = document.getElementById("savedFilterIcon");
    const btn = document.getElementById("btnSavedFilter");
    if (badge) { badge.textContent = String(state.savedIds.length); badge.classList.toggle("hidden", state.savedIds.length === 0); }
    if (icon) icon.textContent = state.showSavedOnly ? "♥" : "♡";
    if (btn) {
      btn.setAttribute("aria-pressed", String(state.showSavedOnly));
      btn.classList.toggle("border-[#c43344]", state.showSavedOnly);
      btn.classList.toggle("text-[#c43344]", state.showSavedOnly);
    }
  }

  window.toggleWishlist = function (roomId, ev) {
    if (ev) ev.stopPropagation();
    const idx = state.savedIds.indexOf(roomId);
    if (idx >= 0) { state.savedIds.splice(idx, 1); showToast(`${t("savedBtn")} −`); }
    else { state.savedIds.push(roomId); showToast(`${t("savedBtn")} ♥`); }
    try {
      localStorage.setItem("restora_saved_rooms", JSON.stringify(state.savedIds));
    } catch (e) {}
    updateSavedBadge();
    applyClientFiltersAndRender();
  };

  function renderActiveFilterChips() {
    const wrap = document.getElementById("activeFilterChips");
    const badge = document.getElementById("activeFiltersBadge");
    if (!wrap) return;

    const chips = [];
    if (state.city) chips.push({ label: tr(state.city), clear: () => { state.city = ""; const el = document.getElementById("searchCity"); if (el) el.value = ""; syncCityPills(); } });
    if (state.showSavedOnly) chips.push({ label: `${t("savedBtn")} ♥`, clear: () => { state.showSavedOnly = false; updateSavedBadge(); } });
    if (state.activeFilters.place) chips.push({ label: tr(state.activeFilters.place), clear: () => { state.activeFilters.place = ""; const el = document.getElementById("placeFilter"); if (el) el.value = ""; } });
    if (state.activeFilters.bed) {
      const bedKey = state.activeFilters.bed === "King" ? "kingBed" : state.activeFilters.bed === "Queen" ? "queenBed" : "twinBed";
      chips.push({ label: t(bedKey), clear: () => { state.activeFilters.bed = ""; const el = document.getElementById("bedFilter"); if (el) el.value = ""; } });
    }
    if (state.activeFilters.staffLanguage !== "all") chips.push({ label: state.activeFilters.staffLanguage, clear: () => { state.activeFilters.staffLanguage = "all"; const el = document.getElementById("staffLanguageFilter"); if (el) el.value = "all"; } });
    if (state.activeFilters.maxPrice < 8000) chips.push({ label: `≤ ${formatMoney(state.activeFilters.maxPrice)}`, clear: () => { state.activeFilters.maxPrice = 8000; const el = document.getElementById("priceRangeSlider"); if (el) el.value = "8000"; updatePriceSliderUI(); } });
    state.activeFilters.amenities.forEach((am) => {
      chips.push({
        label: tr(am),
        clear: () => {
          state.activeFilters.amenities = state.activeFilters.amenities.filter((x) => x !== am);
          document.querySelectorAll(".amenity-filter-cb").forEach((cb) => { if (cb.value === am) cb.checked = false; });
        }
      });
    });

    if (badge) { badge.textContent = String(chips.length); badge.classList.toggle("hidden", chips.length === 0); }
    if (chips.length === 0) { wrap.classList.add("hidden"); wrap.classList.remove("flex"); wrap.innerHTML = ""; return; }

    wrap.classList.remove("hidden");
    wrap.classList.add("flex");
    wrap.innerHTML = chips.map((c, idx) => `
      <button type="button" data-chip-idx="${idx}" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#181c22] text-white text-xs font-semibold hover:bg-[#c43344] transition">
        <span>${escapeHtml(c.label)}</span><span aria-hidden="true">×</span>
      </button>
    `).join("");

    wrap.querySelectorAll("[data-chip-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-chip-idx"));
        if (chips[idx]) { chips[idx].clear(); applyClientFiltersAndRender(); }
      });
    });
  }

  function applyClientFiltersAndRender() {
    const totalGuests = state.adults + state.children;
    const cityQ = state.city.trim().toLowerCase();
    const f = state.activeFilters;

    const list = state.allRooms.filter((r) => {
      if (r.max_guests < totalGuests) return false;
      if (state.showSavedOnly && !state.savedIds.includes(r.id)) return false;
      if (cityQ) {
        const searchable = `${r.city} ${tr(r.city)} ${r.area} ${tr(r.area)} ${r.hotel_name} ${tr(r.hotel_name)} ${r.name} ${tr(r.name)}`.toLowerCase();
        if (!searchable.includes(cityQ)) return false;
      }
      if (f.place && !r.area.toLowerCase().includes(f.place.toLowerCase())) return false;
      if (f.bed && !r.bed_type.toLowerCase().includes(f.bed.toLowerCase())) return false;
      if (f.staffLanguage !== "all" && !(r.languages || []).includes(f.staffLanguage)) return false;
      if (f.maxPrice < 8000 && r.base_rate > f.maxPrice) return false;
      if (f.amenities.length > 0) {
        const rAm = (r.amenities || []).join(" ").toLowerCase();
        for (const req of f.amenities) { if (!rAm.includes(req.toLowerCase())) return false; }
      }
      return true;
    });

    if (f.sortBy === "price_asc") list.sort((a, b) => a.base_rate - b.base_rate);
    else if (f.sortBy === "price_desc") list.sort((a, b) => b.base_rate - a.base_rate);
    else if (f.sortBy === "rating_desc") list.sort((a, b) => b.rating - a.rating);
    else if (f.sortBy === "avail_desc") list.sort((a, b) => b.available_rooms - a.available_rooms);

    state.filteredRooms = list;
    renderActiveFilterChips();
    renderRoomsGrid();
  }

  // ==================== ROOM CARDS ====================
  window.cycleCardPhoto = function (roomId, delta, ev) {
    if (ev) ev.stopPropagation();
    const room = state.allRooms.find((r) => r.id === roomId);
    if (!room) return;
    const gallery = getRoomGallery(room);
    const cur = state.cardPhotoIndex[roomId] || 0;
    const next = (cur + delta + gallery.length) % gallery.length;
    state.cardPhotoIndex[roomId] = next;

    const imgEl = document.getElementById(`cardImg-${roomId}`);
    const tagEl = document.getElementById(`cardPhotoTag-${roomId}`);
    if (imgEl) imgEl.src = gallery[next].url;
    if (tagEl) tagEl.textContent = t(gallery[next].key);
    gallery.forEach((_, idx) => {
      const dot = document.getElementById(`cardDot-${roomId}-${idx}`);
      if (dot) dot.className = `w-1.5 h-1.5 rounded-full transition ${idx === next ? "bg-white scale-125" : "bg-white/50"}`;
    });
  };

  function renderRoomsGrid() {
    const grid = document.getElementById("roomsGrid");
    const status = document.getElementById("searchStatus");
    if (!grid) return;

    if (state.filteredRooms.length === 0) {
      grid.innerHTML = "";
      if (status) {
        status.innerHTML = `<p class="font-bold text-[#181c22] mb-1">${escapeHtml(t("noRoomsTitle"))}</p><p class="text-xs text-[#57534e]">${escapeHtml(t("noRoomsSub"))}</p>`;
        status.classList.remove("hidden");
      }
      return;
    }

    if (status) status.classList.add("hidden");

    grid.innerHTML = state.filteredRooms.map((r) => {
      const gallery = getRoomGallery(r);
      const pIdx = state.cardPhotoIndex[r.id] || 0;
      const isSaved = state.savedIds.includes(r.id);
      const isCompared = state.compareIds.includes(r.id);
      const soldOut = r.available_rooms < 1;
      const isLowStock = !soldOut && r.available_rooms <= 2;

      const availBadgeStyle = soldOut
        ? "background-color:#b91c1c;color:#ffffff;"
        : isLowStock
        ? "background-color:#d97706;color:#ffffff;"
        : "background-color:#047857;color:#ffffff;";

      const availBadgeText = soldOut
        ? escapeHtml(t("soldOutBtn"))
        : isLowStock
        ? `${escapeHtml(t("onlyWord"))} ${Number(r.available_rooms)} ${escapeHtml(t("leftWord"))}`
        : escapeHtml(t("roomAvailable"));

      const nightUnit = r.nights === 1 ? t("nightWord") : t("nightsWord");

      return `
        <article onclick="openRoomDetailsModal(${Number(r.id)})" class="room-card cursor-pointer bg-white border border-[#e7e2da] rounded-2xl overflow-hidden flex flex-col shadow-xs hover:shadow-lg transition">
          <div class="relative h-52 bg-[#181512] overflow-hidden group">
            <img id="cardImg-${Number(r.id)}" src="${escapeHtml(gallery[pIdx].url)}" alt="${escapeHtml(tr(r.name))} — ${escapeHtml(tr(r.hotel_name))}" width="600" height="360" loading="lazy" decoding="async" class="room-card-img w-full h-full object-cover" />
            <span style="${availBadgeStyle}" class="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold shadow-xs">
              ${availBadgeText}
            </span>
            <button type="button" onclick="toggleWishlist(${Number(r.id)}, event)" aria-label="${escapeHtml(t("savedBtn"))}"
              class="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 hover:bg-white shadow-sm grid place-items-center text-sm font-bold transition ${isSaved ? "text-[#c43344]" : "text-[#181c22]"}">
              ${isSaved ? "♥" : "♡"}
            </button>
            <button type="button" onclick="cycleCardPhoto(${Number(r.id)}, -1, event)" aria-label="Previous photo"
              class="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/55 hover:bg-black/80 text-white text-sm grid place-items-center opacity-0 group-hover:opacity-100 transition">‹</button>
            <button type="button" onclick="cycleCardPhoto(${Number(r.id)}, 1, event)" aria-label="Next photo"
              class="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/55 hover:bg-black/80 text-white text-sm grid place-items-center opacity-0 group-hover:opacity-100 transition">›</button>
            <div class="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
              <span id="cardPhotoTag-${Number(r.id)}" class="px-2 py-0.5 rounded-md bg-black/65 text-white text-[10px] font-semibold">${escapeHtml(t(gallery[pIdx].key))}</span>
              <div class="flex items-center gap-1">${gallery.map((_, idx) => `<span id="cardDot-${Number(r.id)}-${idx}" class="w-1.5 h-1.5 rounded-full transition ${idx === pIdx ? "bg-white scale-125" : "bg-white/50"}"></span>`).join("")}</div>
              <span class="px-2 py-0.5 rounded-md bg-black/75 text-white text-[11px] font-bold">★ ${Number(r.rating).toFixed(1)}</span>
            </div>
          </div>

          <div class="p-4 flex-1 flex flex-col">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[10px] font-extrabold uppercase tracking-wider text-[#c43344] truncate">${escapeHtml(tr(r.hotel_name))} · ${escapeHtml(tr(r.city))}</span>
              <label onclick="event.stopPropagation()" class="flex items-center gap-1 text-[11px] text-[#57534e] font-medium cursor-pointer shrink-0">
                <input type="checkbox" ${isCompared ? "checked" : ""} onchange="toggleCompare(${Number(r.id)}, event)" class="accent-[#181c22] rounded" />
                <span>${escapeHtml(t("compareWord"))}</span>
              </label>
            </div>
            <h3 class="text-base font-extrabold text-[#181c22] mt-1">${escapeHtml(tr(r.name))}</h3>
            <p class="text-xs text-[#57534e] mt-1 line-clamp-2 leading-relaxed">${escapeHtml(tr(r.description))}</p>
            <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#57534e] font-medium mt-3">
              <span>🛏 ${escapeHtml(tr(r.bed_type))}</span>
              <span>👥 ${escapeHtml(t("maxWord"))} ${Number(r.max_guests)}</span>
              <span>📐 ${Number(r.size_sqft)} ${escapeHtml(t("sqftWord"))}</span>
            </div>
            <div class="flex flex-wrap gap-1.5 mt-3">
              ${(r.amenities || []).slice(0, 3).map((a) => `<span class="px-2 py-0.5 rounded-md bg-[#faf8f5] border border-[#e7e2da] text-[10px] font-medium text-[#57534e]">${escapeHtml(tr(a))}</span>`).join("")}
            </div>
            <div class="mt-auto pt-3.5 border-t border-[#e7e2da] mt-4 flex items-end justify-between gap-2">
              <div>
                <div class="flex items-baseline gap-1">
                  <span class="text-lg font-extrabold text-[#181c22]">${escapeHtml(formatMoney(r.base_rate))}</span>
                  <span class="text-[11px] text-[#57534e]">${escapeHtml(t("perNight"))}</span>
                </div>
                <div class="text-[11px] text-[#57534e]">${escapeHtml(formatMoney(r.total_price))} ${escapeHtml(t("totalLabel"))} (${Number(r.nights)} ${escapeHtml(nightUnit)} + GST)</div>
              </div>
              <div class="flex items-center gap-1.5">
                <button type="button" onclick="openRoomDetailsModal(${Number(r.id)}, event)" class="px-3.5 py-2 rounded-xl border border-[#e7e2da] hover:border-[#181c22] text-xs font-bold text-[#181c22] transition">${escapeHtml(t("detailsBtn"))}</button>
                <button type="button" ${soldOut ? "disabled" : ""} onclick="openBookingCheckout(${Number(r.id)}, event)"
                  class="px-4 py-2 rounded-xl text-xs font-bold transition ${soldOut ? "bg-gray-200 text-gray-500 cursor-not-allowed" : "bg-[#c43344] hover:bg-[#a82837] text-white"}">
                  ${soldOut ? escapeHtml(t("soldOutBtn")) : escapeHtml(t("bookBtn"))}
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  // ==================== ROOM DETAILS MODAL ====================
  window.openRoomDetailsModal = function (roomId, ev) {
    if (ev) ev.stopPropagation();
    const r = state.allRooms.find((x) => x.id === roomId);
    if (!r) return;
    const gallery = getRoomGallery(r);
    const soldOut = r.available_rooms < 1;
    const nightUnit = r.nights === 1 ? t("nightWord") : t("nightsWord");

    openModal(
      `${tr(r.name)} — ${tr(r.hotel_name)}`,
      `
        <div class="space-y-5">
          <div class="photo-bento-grid">
            <div onclick="openFullGalleryModal(${Number(r.id)}, 0)" class="photo-bento-main relative cursor-pointer group overflow-hidden bg-[#181512]">
              <img src="${escapeHtml(gallery[0].url)}" alt="${escapeHtml(t(gallery[0].key))}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              <span class="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-black/65 text-white text-[11px] font-semibold">${escapeHtml(t(gallery[0].key))}</span>
            </div>
            ${gallery.slice(1, 5).map((g, idx) => `
              <div onclick="openFullGalleryModal(${Number(r.id)}, ${idx + 1})" class="photo-bento-sub relative cursor-pointer group overflow-hidden bg-[#181512]">
                <img src="${escapeHtml(g.url)}" alt="${escapeHtml(t(g.key))}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <span class="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-black/65 text-white text-[10px] font-semibold">${escapeHtml(t(g.key))}</span>
              </div>
            `).join("")}
            <button type="button" onclick="openFullGalleryModal(${Number(r.id)}, 0)"
              class="absolute bottom-3 right-3 px-3 py-1.5 rounded-xl bg-white/95 hover:bg-white text-[#181c22] text-xs font-bold shadow-md border border-[#e7e2da] transition">
              ⊞ ${escapeHtml(t("showAllPhotos"))} (${gallery.length})
            </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-5 gap-5">
            <div class="md:col-span-3 space-y-4">
              <div>
                <div class="flex flex-wrap items-center gap-2 text-xs font-bold text-[#c43344] uppercase tracking-wider">
                  <span>${escapeHtml(tr(r.hotel_name))} · ${escapeHtml(tr(r.area))}, ${escapeHtml(tr(r.city))}</span>
                  <span class="text-[#181c22]">★ ${Number(r.rating).toFixed(1)}</span>
                </div>
                <p class="text-sm text-[#57534e] mt-1.5 leading-relaxed">${escapeHtml(tr(r.description))}</p>
                <div class="flex flex-wrap gap-3 text-xs font-semibold text-[#181c22] mt-3">
                  <span>🛏 ${escapeHtml(tr(r.bed_type))}</span>
                  <span>👥 ${escapeHtml(t("maxWord"))} ${Number(r.max_guests)}</span>
                  <span>📐 ${Number(r.size_sqft)} ${escapeHtml(t("sqftWord"))}</span>
                </div>
              </div>
              <div>
                <h3 class="text-xs font-extrabold uppercase tracking-wider text-[#181c22] mb-2">${escapeHtml(t("amenitiesLabel"))}</h3>
                <div class="flex flex-wrap gap-1.5">
                  ${(r.amenities || []).map((a) => `<span class="px-2.5 py-1 rounded-lg bg-[#faf8f5] border border-[#e7e2da] text-xs font-medium text-[#181c22]">✓ ${escapeHtml(tr(a))}</span>`).join("")}
                </div>
              </div>
              <div class="bg-emerald-50/80 border border-emerald-200 rounded-2xl p-4 space-y-1.5">
                <div class="flex items-center gap-2 text-xs font-extrabold text-emerald-900">
                  <span aria-hidden="true">✓</span><span>${escapeHtml(t("transparentTitle"))}</span>
                </div>
                <p class="text-xs text-emerald-800 leading-relaxed">
                  ${escapeHtml(t("transparentDesc"))} <strong>${Number(r.cancellation_hours)} ${escapeHtml(t("hoursBeforeCheckin"))}</strong>
                </p>
              </div>
            </div>

            <div class="md:col-span-2 bg-[#faf8f5] border border-[#e7e2da] rounded-2xl p-4 flex flex-col justify-between space-y-4">
              <div class="space-y-3">
                <div class="flex items-center justify-between border-b border-[#e7e2da] pb-2.5">
                  <span class="text-xs font-extrabold uppercase tracking-wider text-[#181c22]">${escapeHtml(t("priceCartTitle"))}</span>
                  <span class="text-[11px] font-bold text-[#c43344]">${Number(r.nights)} ${escapeHtml(nightUnit)}</span>
                </div>
                <div class="grid grid-cols-2 gap-2 text-[11px] bg-white border border-[#e7e2da] rounded-xl p-2.5">
                  <div><span class="block text-[10px] font-bold uppercase text-[#57534e]">${escapeHtml(t("checkIn"))}</span><strong class="text-[#181c22]">${escapeHtml(state.checkIn)}</strong></div>
                  <div class="border-l border-[#e7e2da] pl-2.5"><span class="block text-[10px] font-bold uppercase text-[#57534e]">${escapeHtml(t("checkOut"))}</span><strong class="text-[#181c22]">${escapeHtml(state.checkOut)}</strong></div>
                </div>
                <div class="space-y-2 text-xs">
                  <div class="flex justify-between text-[#57534e]">
                    <span>${escapeHtml(formatMoney(r.base_rate))} × ${Number(r.nights)} (${escapeHtml(t("baseRateLabel"))})</span>
                    <span class="font-semibold text-[#181c22]">${escapeHtml(formatMoney(r.rawSubtotal))}</span>
                  </div>
                  ${r.discountAmount > 0 ? `<div class="flex justify-between text-emerald-700 font-semibold"><span>${escapeHtml(tr(r.occasionLabel) || t("discountLabel"))}</span><span>−${escapeHtml(formatMoney(r.discountAmount))}</span></div>` : ""}
                  <div class="flex justify-between text-[#57534e]">
                    <span>${escapeHtml(t("gstLabel"))}</span><span class="font-semibold text-[#181c22]">${escapeHtml(formatMoney(r.taxes))}</span>
                  </div>
                  <div class="flex justify-between text-emerald-700">
                    <span>${escapeHtml(t("platformFeeLabel"))}</span><span class="font-bold">${escapeHtml(formatMoney(0))}</span>
                  </div>
                  <div class="pt-2.5 border-t border-[#e7e2da] flex justify-between items-baseline">
                    <span class="font-extrabold text-[#181c22]">${escapeHtml(t("totalPayableLabel"))}</span>
                    <span class="text-lg font-extrabold text-[#c43344]">${escapeHtml(formatMoney(r.total_price))}</span>
                  </div>
                </div>
              </div>
              <button type="button" ${soldOut ? "disabled" : ""} onclick="openBookingCheckout(${Number(r.id)})"
                class="w-full py-3 rounded-xl text-xs font-extrabold transition shadow-sm ${soldOut ? "bg-gray-200 text-gray-500 cursor-not-allowed" : "bg-[#c43344] hover:bg-[#a82837] text-white"}">
                ${soldOut ? escapeHtml(t("soldOutBtn")) : escapeHtml(t("reserveRoomBtn"))}
              </button>
            </div>
          </div>
        </div>
      `
    );
  };

  window.openFullGalleryModal = function (roomId, activeIdx = 0) {
    const r = state.allRooms.find((x) => x.id === roomId);
    if (!r) return;
    const gallery = getRoomGallery(r);
    const current = gallery[activeIdx] || gallery[0];
    openModal(
      `${tr(r.name)} — ${t("photoTourWord")} (${activeIdx + 1}/${gallery.length})`,
      `
        <div class="space-y-4">
          <div class="relative rounded-2xl overflow-hidden bg-[#181512] h-72 sm:h-96">
            <img src="${escapeHtml(current.url)}" alt="${escapeHtml(t(current.key))}" class="w-full h-full object-cover" />
            <span class="absolute bottom-3 left-3 px-3 py-1 rounded-lg bg-black/75 text-white text-xs font-bold">${escapeHtml(t(current.key))}</span>
          </div>
          <div class="grid grid-cols-5 gap-2">
            ${gallery.map((g, i) => `
              <button type="button" onclick="openFullGalleryModal(${Number(r.id)}, ${i})"
                class="rounded-xl overflow-hidden border-2 transition ${i === activeIdx ? "border-[#c43344]" : "border-transparent opacity-75 hover:opacity-100"}">
                <img src="${escapeHtml(g.url)}" alt="${escapeHtml(t(g.key))}" class="w-full h-16 object-cover" />
                <span class="block text-[10px] font-bold py-1 bg-[#faf8f5] truncate px-1">${escapeHtml(t(g.key))}</span>
              </button>
            `).join("")}
          </div>
          <div class="flex justify-between items-center pt-2 border-t border-[#e7e2da]">
            <button type="button" onclick="openRoomDetailsModal(${Number(r.id)})" class="px-4 py-2 rounded-xl border border-[#e7e2da] text-xs font-bold">${escapeHtml(t("backToDetailsBtn"))}</button>
            <button type="button" onclick="openBookingCheckout(${Number(r.id)})" class="px-4 py-2 rounded-xl bg-[#c43344] text-white text-xs font-bold">${escapeHtml(t("reserveRoomBtn"))}</button>
          </div>
        </div>
      `
    );
  };

  // ==================== COMPARE ====================
  window.toggleCompare = function (roomId, ev) {
    if (ev) ev.stopPropagation();
    const idx = state.compareIds.indexOf(roomId);
    if (idx >= 0) state.compareIds.splice(idx, 1);
    else {
      if (state.compareIds.length >= 3) { showToast("Max 3", true); renderRoomsGrid(); return; }
      state.compareIds.push(roomId);
    }
    const bar = document.getElementById("compareBar");
    const txt = document.getElementById("compareCountText");
    if (bar) { bar.classList.toggle("hidden", state.compareIds.length === 0); bar.classList.toggle("flex", state.compareIds.length > 0); }
    if (txt) txt.textContent = `${state.compareIds.length} ${t("selectedWord")}`;
  };

  window.clearCompare = function () {
    state.compareIds = [];
    const bar = document.getElementById("compareBar");
    if (bar) { bar.classList.add("hidden"); bar.classList.remove("flex"); }
    renderRoomsGrid();
  };

  window.openCompareModal = function () {
    const rooms = state.compareIds.map((id) => state.allRooms.find((r) => r.id === id)).filter(Boolean);
    if (!rooms.length) return;
    openModal(
      t("compareModalTitle"),
      `
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="border-b border-[#e7e2da]">
                <th class="py-2 pr-3 text-[#57534e]">${escapeHtml(t("featureCol"))}</th>
                ${rooms.map((r) => `<th class="py-2 px-3 font-extrabold">${escapeHtml(tr(r.name))}<div class="text-[10px] font-medium text-[#c43344]">${escapeHtml(tr(r.hotel_name))}</div></th>`).join("")}
              </tr>
            </thead>
            <tbody class="divide-y divide-[#e7e2da]">
              <tr><td class="py-2.5 pr-3 font-bold">${escapeHtml(t("rateNightCol"))}</td>${rooms.map((r) => `<td class="py-2.5 px-3 font-extrabold">${escapeHtml(formatMoney(r.base_rate))}</td>`).join("")}</tr>
              <tr><td class="py-2.5 pr-3 font-bold">${escapeHtml(t("allIncTotalCol"))}</td>${rooms.map((r) => `<td class="py-2.5 px-3 font-extrabold text-[#c43344]">${escapeHtml(formatMoney(r.total_price))}</td>`).join("")}</tr>
              <tr><td class="py-2.5 pr-3 font-bold">${escapeHtml(t("bedTypeCol"))}</td>${rooms.map((r) => `<td class="py-2.5 px-3">${escapeHtml(tr(r.bed_type))}</td>`).join("")}</tr>
              <tr><td class="py-2.5 pr-3 font-bold">${escapeHtml(t("sizeGuestsCol"))}</td>${rooms.map((r) => `<td class="py-2.5 px-3">${Number(r.size_sqft)} ${escapeHtml(t("sqftWord"))} · ${escapeHtml(t("maxWord"))} ${Number(r.max_guests)}</td>`).join("")}</tr>
              <tr><td class="py-3 pr-3 font-bold">${escapeHtml(t("actionCol"))}</td>${rooms.map((r) => `<td class="py-3 px-3"><button type="button" onclick="openBookingCheckout(${Number(r.id)})" class="px-3 py-1.5 rounded-lg bg-[#c43344] text-white font-bold">${escapeHtml(t("bookBtn"))}</button></td>`).join("")}</tr>
            </tbody>
          </table>
        </div>
      `
    );
  };

  // ==================== CHECKOUT & OTP ====================
  window.openBookingCheckout = function (roomId, ev) {
    if (ev) ev.stopPropagation();
    const r = state.allRooms.find((x) => x.id === roomId);
    if (!r || r.available_rooms < 1) { showToast(t("soldOutBtn"), true); return; }

    const totalGuests = state.adults + state.children;
    const idempotencyKey = `web-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const nightUnit = r.nights === 1 ? t("nightWord") : t("nightsWord");

    openModal(
      `${t("completeBookingTitle")} — ${tr(r.name)}`,
      `
        <div class="grid grid-cols-1 md:grid-cols-5 gap-5">
          <div class="md:col-span-2 bg-[#faf8f5] border border-[#e7e2da] rounded-2xl p-4 space-y-3 text-xs">
            <div><div class="font-extrabold text-sm">${escapeHtml(tr(r.name))}</div><div class="text-[#57534e]">${escapeHtml(tr(r.hotel_name))} · ${escapeHtml(tr(r.city))}</div></div>
            <div class="bg-white border border-[#e7e2da] rounded-xl p-2.5 space-y-1">
              <div><strong>${escapeHtml(t("stayLabel"))}:</strong> ${escapeHtml(state.checkIn)} → ${escapeHtml(state.checkOut)} (${Number(r.nights)} ${escapeHtml(nightUnit)})</div>
              <div><strong>${escapeHtml(t("guestsLabel"))}:</strong> ${Number(totalGuests)} (${state.adults} ${escapeHtml(t("adultsLabel"))}, ${state.children} ${escapeHtml(t("childrenLabel"))})</div>
            </div>
            <div class="space-y-1.5 pt-1">
              <div class="flex justify-between"><span>${escapeHtml(t("baseLabel"))} (${escapeHtml(formatMoney(r.base_rate))} × ${Number(r.nights)})</span><span>${escapeHtml(formatMoney(r.rawSubtotal))}</span></div>
              ${r.discountAmount > 0 ? `<div class="flex justify-between text-emerald-700 font-semibold"><span>${escapeHtml(tr(r.occasionLabel))}</span><span>−${escapeHtml(formatMoney(r.discountAmount))}</span></div>` : ""}
              <div class="flex justify-between"><span>${escapeHtml(t("gstShortLabel"))}</span><span>${escapeHtml(formatMoney(r.taxes))}</span></div>
              <div class="flex justify-between font-extrabold text-sm pt-2 border-t border-[#e7e2da] text-[#c43344]"><span>${escapeHtml(t("totalPayableShort"))}</span><span>${escapeHtml(formatMoney(r.total_price))}</span></div>
            </div>
          </div>

          <form id="checkoutForm" class="md:col-span-3 space-y-3">
            <div><label for="coName" class="block text-xs font-bold uppercase mb-1">${escapeHtml(t("fullNameLabel"))}</label><input type="text" id="coName" required value="${escapeHtml(state.user ? state.user.name : "")}" placeholder="${escapeHtml(t("fullNameLabel"))}" class="w-full px-3 py-2 border border-[#e7e2da] rounded-xl text-sm" /></div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div><label for="coEmail" class="block text-xs font-bold uppercase mb-1">${escapeHtml(t("emailLabel"))}</label><input type="email" id="coEmail" required value="${escapeHtml(state.user ? state.user.email : "")}" placeholder="you@example.com" class="w-full px-3 py-2 border border-[#e7e2da] rounded-xl text-sm" /></div>
              <div><label for="coPhone" class="block text-xs font-bold uppercase mb-1">${escapeHtml(t("phoneLabel"))}</label><input type="tel" id="coPhone" required value="${escapeHtml(state.user ? state.user.phone : "")}" placeholder="+91 98765 43210" class="w-full px-3 py-2 border border-[#e7e2da] rounded-xl text-sm" /></div>
            </div>
            <div>
              <label for="coPayment" class="block text-xs font-bold uppercase mb-1">${escapeHtml(t("paymentMethodLabel"))}</label>
              <select id="coPayment" class="w-full px-3 py-2 border border-[#e7e2da] rounded-xl text-sm bg-white font-semibold">
                <option value="UPI / QR Pay">${escapeHtml(t("payUpi"))}</option>
                <option value="Credit / Debit Card">${escapeHtml(t("payCard"))}</option>
                <option value="NetBanking">${escapeHtml(t("payNetbanking"))}</option>
                <option value="Pay at Property">${escapeHtml(t("payHotel"))}</option>
              </select>
            </div>
            <div><label for="coRequests" class="block text-xs font-bold uppercase mb-1">${escapeHtml(t("specialReqLabel"))}</label><input type="text" id="coRequests" placeholder="${escapeHtml(t("specialReqPlaceholder"))}" class="w-full px-3 py-2 border border-[#e7e2da] rounded-xl text-sm" /></div>
            <label class="flex items-center gap-2 text-xs text-[#57534e] cursor-pointer"><input type="checkbox" id="coSimFail" class="accent-[#c43344]" /><span>${escapeHtml(t("simDeclineLabel"))}</span></label>
            <div id="coError" class="hidden p-3 rounded-xl bg-red-50 text-red-700 text-xs font-semibold"></div>
            <button type="submit" class="w-full bg-[#c43344] hover:bg-[#a82837] text-white font-extrabold text-sm py-3 rounded-xl transition">${escapeHtml(t("confirmPayBtn"))} ${escapeHtml(formatMoney(r.total_price))}</button>
          </form>
        </div>
      `
    );

    const form = document.getElementById("checkoutForm");
    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const payload = {
          idempotency_key: idempotencyKey, room_type_id: r.id, check_in: state.checkIn, check_out: state.checkOut,
          guests_count: totalGuests, guest_name: document.getElementById("coName").value.trim(),
          guest_email: document.getElementById("coEmail").value.trim().toLowerCase(),
          guest_phone: document.getElementById("coPhone").value.trim(), occasion_code: state.activeFilters.occasion,
          payment_method: document.getElementById("coPayment").value, special_requests: document.getElementById("coRequests").value.trim(),
          simulate_payment_fail: document.getElementById("coSimFail").checked
        };
        if (payload.payment_method !== "Pay at Property" && !payload.simulate_payment_fail) openOtpModal(payload, r);
        else await submitBookingToBackend(payload);
      });
    }
  };

  function openOtpModal(payload, room) {
    openModal(
      t("otpModalTitle"),
      `
        <div class="space-y-4 text-center max-w-sm mx-auto py-2">
          <div class="text-xs font-bold uppercase tracking-wider text-[#c43344]">${escapeHtml(t("otpGatewayTag"))}</div>
          <p class="text-xs text-[#57534e]"><strong>${escapeHtml(formatMoney(room.total_price))}</strong> · <strong>${escapeHtml(payload.payment_method)}</strong></p>
          <p class="text-[11px] bg-[#faf8f5] border border-[#e7e2da] rounded-xl py-2 px-3">Demo OTP: <strong>123456</strong></p>
          <form id="otpForm" class="space-y-3">
            <input type="text" id="otpInput" maxlength="6" pattern="[0-9]{6}" required value="123456" class="w-full text-center tracking-[0.4em] font-extrabold text-lg px-4 py-3 border border-[#e7e2da] rounded-xl" />
            <div id="otpError" class="hidden p-2.5 rounded-xl bg-red-50 text-red-700 text-xs font-semibold"></div>
            <button type="submit" class="w-full bg-[#181c22] hover:bg-black text-white font-bold text-sm py-3 rounded-xl">${escapeHtml(t("otpVerifyBtn"))}</button>
          </form>
        </div>
      `
    );
    const otpForm = document.getElementById("otpForm");
    if (otpForm) otpForm.addEventListener("submit", async (e) => { e.preventDefault(); await submitBookingToBackend(payload, "otpError"); });
  }

  async function submitBookingToBackend(payload, errorElId = "coError") {
    const res = await api("/api/bookings", { method: "POST", body: JSON.stringify(payload) });
    if (!res.ok) {
      const errEl = document.getElementById(errorElId);
      if (errEl) { errEl.textContent = res.error || "Booking failed."; errEl.classList.remove("hidden"); }
      else showToast(res.error || "Booking failed.", true);
      return;
    }
    const b = res.booking;
    const nightUnit = b.nights === 1 ? t("nightWord") : t("nightsWord");
    fetchLiveRooms();
    openModal(
      t("bookingConfirmedTitle"),
      `
        <div class="text-center space-y-4 py-2">
          <div class="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 grid place-items-center text-2xl mx-auto font-extrabold">✓</div>
          <div>
            <div class="text-xs font-bold uppercase text-emerald-700">${escapeHtml(t("atomicLockConfirmed"))}</div>
            <h3 class="text-2xl font-extrabold text-[#181c22] mt-1">${escapeHtml(b.booking_ref)}</h3>
            <p class="text-xs text-[#57534e] mt-1">${escapeHtml(tr(b.room_name))} · ${escapeHtml(tr(b.hotel_name))}</p>
          </div>
          <div class="bg-[#faf8f5] border border-[#e7e2da] rounded-2xl p-4 text-xs text-left space-y-1.5 max-w-md mx-auto">
            <div class="flex justify-between"><span>${escapeHtml(t("stayDatesLabel"))}</span><strong>${escapeHtml(b.check_in)} → ${escapeHtml(b.check_out)} (${Number(b.nights)} ${escapeHtml(nightUnit)})</strong></div>
            <div class="flex justify-between"><span>${escapeHtml(t("paymentLabel"))}</span><strong>${escapeHtml(b.payment_method)}</strong></div>
            <div class="flex justify-between"><span>${escapeHtml(t("txnIdLabel"))}</span><strong>${escapeHtml(b.transaction_id)}</strong></div>
            <div class="flex justify-between pt-2 border-t border-[#e7e2da] text-sm font-extrabold text-[#c43344]"><span>${escapeHtml(t("totalPaidLabel"))}</span><span>${escapeHtml(formatMoney(b.total_amount))}</span></div>
          </div>
          <div class="flex flex-wrap justify-center gap-2 pt-2">
            <button type="button" id="btnConfReceipt" class="px-4 py-2.5 rounded-xl border border-[#e7e2da] text-xs font-bold hover:border-[#181c22]">${escapeHtml(t("downloadReceipt"))}</button>
            <button type="button" onclick="closeModal(); switchMode('profile');" class="px-4 py-2.5 rounded-xl bg-[#181c22] text-white text-xs font-bold">${escapeHtml(t("viewMyBookingsBtn"))}</button>
          </div>
        </div>
      `
    );
    const recBtn = document.getElementById("btnConfReceipt");
    if (recBtn) recBtn.addEventListener("click", () => downloadReceipt(b));
  }

  function downloadReceipt(b) {
    const lines = [
      "==========================================",
      "           RESTORA — GST TAX INVOICE      ",
      "==========================================",
      `Booking Ref    : ${b.booking_ref}`,
      `Guest Name     : ${b.guest_name}`,
      `Email / Phone  : ${b.guest_email} | ${b.guest_phone}`,
      `Hotel & Room   : ${b.hotel_name} (${b.city}) — ${b.room_name}`,
      `Assigned Room  : ${b.assigned_room_no}`,
      `Stay Dates     : ${b.check_in} to ${b.check_out} (${b.nights} nights)`,
      `Payment Method : ${b.payment_method} (${b.payment_status})`,
      `Transaction ID : ${b.transaction_id}`,
      "------------------------------------------",
      `Nightly Rate   : ${formatMoney(b.nightly_rate_snapshot)} (${state.currency})`,
      `GST (12%)      : ${formatMoney(b.taxes_snapshot)} (${state.currency})`,
      `TOTAL PAID     : ${formatMoney(b.total_amount)} (${state.currency})`,
      "=========================================="
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `Restora-Receipt-${b.booking_ref}.txt`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  // ==================== PROFILE & BOOKINGS ====================
  function renderBookingCard(b) {
    const canCancel = ["confirmed", "pending"].includes(b.status);
    const badgeClass = b.status === "confirmed" ? "bg-emerald-100 text-emerald-800" : b.status === "checked_in" ? "bg-indigo-100 text-indigo-800" : b.status === "completed" ? "bg-sky-100 text-sky-800" : b.status === "cancelled" ? "bg-red-100 text-red-800" : "bg-amber-100 text-amber-800";
    const cardId = `bk-${b.booking_ref}`;
    const nightUnit = b.nights === 1 ? t("nightWord") : t("nightsWord");
    setTimeout(() => {
      const recBtn = document.getElementById(`rec-${cardId}`);
      if (recBtn) recBtn.onclick = () => downloadReceipt(b);
      const canBtn = document.getElementById(`can-${cardId}`);
      if (canBtn) canBtn.onclick = () => openCancelConfirmModal(b);
    }, 0);

    return `
      <div class="border border-[#e7e2da] rounded-2xl p-4 bg-[#faf8f5]/50 space-y-3">
        <div class="flex flex-wrap items-start justify-between gap-2">
          <div>
            <div class="text-xs font-extrabold text-[#c43344]">${escapeHtml(b.booking_ref)}</div>
            <div class="text-sm font-extrabold text-[#181c22]">${escapeHtml(tr(b.room_name))}</div>
            <div class="text-xs text-[#57534e]">${escapeHtml(tr(b.hotel_name))} · ${escapeHtml(tr(b.city))} · ${escapeHtml(t("roomWord"))}: <strong>${escapeHtml(b.assigned_room_no)}</strong></div>
          </div>
          <span class="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase ${badgeClass}">${escapeHtml(b.status.replace("_", " "))}</span>
        </div>
        <div class="grid grid-cols-3 gap-2 text-xs pt-2 border-t border-[#e7e2da]">
          <div><span class="block text-[10px] text-[#57534e]">${escapeHtml(t("checkIn"))}</span><strong>${escapeHtml(b.check_in)}</strong></div>
          <div><span class="block text-[10px] text-[#57534e]">${escapeHtml(t("checkOut"))}</span><strong>${escapeHtml(b.check_out)} (${Number(b.nights)} ${escapeHtml(nightUnit)})</strong></div>
          <div><span class="block text-[10px] text-[#57534e]">${escapeHtml(t("totalPaidLabel"))}</span><strong>${escapeHtml(formatMoney(b.total_amount))}</strong></div>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#e7e2da] text-xs">
          <button type="button" id="rec-${cardId}" class="font-bold text-[#181c22] hover:underline">${escapeHtml(t("downloadReceipt"))}</button>
          ${canCancel ? `<button type="button" id="can-${cardId}" class="font-bold text-red-700 hover:underline">${escapeHtml(t("cancelReservation"))}</button>`
            : b.status === "cancelled" ? `<span class="text-red-700 font-semibold">${escapeHtml(t("cancelledRefundPrefix"))} ${escapeHtml(formatMoney(b.refund_amount))}</span>`
            : `<span class="text-emerald-700 font-semibold">${escapeHtml(t("activeCompletedStay"))}</span>`}
        </div>
      </div>
    `;
  }

  function openCancelConfirmModal(b) {
    openModal(
      `${t("cancelReservation")} ${b.booking_ref}?`,
      `
        <div class="space-y-4">
          <p class="text-sm text-[#57534e]">${escapeHtml(t("cancelConfirmPrompt"))} <strong>${escapeHtml(tr(b.hotel_name))}</strong>? ${escapeHtml(t("cancelReleaseNote"))}</p>
          <div id="cancelErr" class="hidden p-3 rounded-xl bg-red-50 text-red-700 text-xs font-semibold"></div>
          <div class="flex justify-end gap-2 pt-2 border-t border-[#e7e2da]">
            <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl border border-[#e7e2da] text-xs font-bold">${escapeHtml(t("keepItBtn"))}</button>
            <button type="button" id="btnConfirmCancel" class="px-4 py-2 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-bold">${escapeHtml(t("yesCancelBtn"))}</button>
          </div>
        </div>
      `
    );
    const btn = document.getElementById("btnConfirmCancel");
    if (btn) {
      btn.addEventListener("click", async () => {
        const res = await api(`/api/bookings/${encodeURIComponent(b.booking_ref)}/cancel`, { method: "POST", body: JSON.stringify({ email: b.guest_email }) });
        if (!res.ok) {
          const err = document.getElementById("cancelErr");
          if (err) { err.textContent = res.error || "Cancellation failed."; err.classList.remove("hidden"); }
          return;
        }
        closeModal();
        showToast(`${b.booking_ref} — ${t("cancelledRefundPrefix")} ${formatMoney(res.refund_amount)}`);
        renderProfileView();
        fetchLiveRooms();
      });
    }
  }

  async function renderProfileView() {
    const detailsCard = document.getElementById("userProfileDetailsCard");
    const signInPrompt = document.getElementById("guestSignInPromptCard");
    const bookingsCard = document.getElementById("userAccountBookingsCard");
    const listEl = document.getElementById("userBookingsList");

    if (!state.user) {
      if (detailsCard) detailsCard.classList.add("hidden");
      if (bookingsCard) bookingsCard.classList.add("hidden");
      if (signInPrompt) signInPrompt.classList.remove("hidden");
      return;
    }

    if (detailsCard) detailsCard.classList.remove("hidden");
    if (bookingsCard) bookingsCard.classList.remove("hidden");
    if (signInPrompt) signInPrompt.classList.add("hidden");

    const avatarEl = document.getElementById("profileBigAvatar");
    const nameEl = document.getElementById("profileFullName");
    const emailEl = document.getElementById("profileEmailText");
    const phoneEl = document.getElementById("profilePhoneText");
    const headingEl = document.getElementById("userBookingsHeading");
    const countBadgeEl = document.getElementById("userBookingsCountBadge");

    if (avatarEl) avatarEl.textContent = (state.user.name || "U").charAt(0).toUpperCase();
    if (nameEl) nameEl.textContent = state.user.name;
    if (emailEl) emailEl.textContent = `✉️ ${state.user.email}`;
    if (phoneEl) phoneEl.textContent = `📞 ${state.user.phone || "—"}`;
    if (headingEl) headingEl.textContent = `${state.user.name}${t("reservationsSuffix")}`;

    const res = await api("/api/bookings/me");
    const bookings = res.ok ? (res.bookings || []) : [];
    const bkWord = bookings.length === 1 ? t("bookingWord") : t("bookingsWord");
    if (countBadgeEl) countBadgeEl.textContent = `${bookings.length} ${bkWord}`;
    if (listEl) {
      listEl.innerHTML = bookings.length === 0
        ? `<p class="text-xs text-[#57534e] py-4 text-center">${escapeHtml(t("noBookingsYet"))}</p>`
        : bookings.map((b) => renderBookingCard(b)).join("");
    }
  }

  // ==================== SYSTEM ARCHITECTURE & QA MODALS ====================
  window.openArchitectureModal = function () {
    openModal(
      t("footerDataModel"),
      `
        <div class="space-y-3 text-xs text-[#57534e] leading-relaxed">
          <p><strong class="text-[#181c22]">1. Atomic Concurrency Lock:</strong> Every booking wraps availability checks and insertion inside SQLite <code>BEGIN IMMEDIATE</code>, returning <code>HTTP 409 Conflict</code> if the last room is taken simultaneously.</p>
          <p><strong class="text-[#181c22]">2. Night-by-Night Overlap Math:</strong> Availability is checked per night over half-open intervals <code>[check_in, check_out)</code>.</p>
          <p><strong class="text-[#181c22]">3. Idempotency & Immutable Pricing:</strong> Unique <code>idempotency_key</code> prevents duplicate charges, while nightly rates and 12% GST are frozen as snapshots at booking time.</p>
          <p><strong class="text-[#181c22]">4. Security:</strong> PBKDF2-SHA256 password hashing (600,000 iterations), HttpOnly session cookies, CSRF Origin guard, and HTML escaping.</p>
        </div>
      `
    );
  };

  window.openQaRunnerModal = async function () {
    openModal(t("footerQaTests"), `<p class="text-xs text-[#57534e]">Running live backend tests against Flask + SQLite...</p>`);
    const results = [];
    const today = getTodayIST();

    const r1 = await api(`/api/rooms?check_in=${addDays(today, 5)}&check_out=${addDays(today, 2)}`);
    results.push({ name: "Reversed Dates Rejected (HTTP 400)", pass: !r1.ok && r1.status === 400 });

    const r2 = await api("/api/bookings", {
      method: "POST",
      body: JSON.stringify({ idempotency_key: `qa-cap-${Date.now()}`, room_type_id: 1, check_in: addDays(today, 10), check_out: addDays(today, 11), guests_count: 9, guest_name: "QA", guest_email: "qa@restora.in", guest_phone: "9999999999" })
    });
    results.push({ name: "Guest Capacity Limit Enforced (HTTP 400)", pass: !r2.ok && r2.status === 400 });

    const idemKey = `qa-idem-${Date.now()}`;
    const payload = { idempotency_key: idemKey, room_type_id: 1, check_in: addDays(today, 20), check_out: addDays(today, 21), guests_count: 1, guest_name: "QA Test", guest_email: "qa@restora.in", guest_phone: "9999999999", payment_method: "Pay at Property" };
    const r3a = await api("/api/bookings", { method: "POST", body: JSON.stringify(payload) });
    const r3b = await api("/api/bookings", { method: "POST", body: JSON.stringify(payload) });
    await api("/api/qa/cleanup", { method: "POST", body: JSON.stringify({ idempotency_key: idemKey }) });
    results.push({ name: "Idempotent Duplicate Retry Prevented", pass: r3a.ok && r3b.ok && Boolean(r3b.duplicate_prevented) });

    openModal(
      t("footerQaTests"),
      `<div class="space-y-2.5">${results.map((item) => `
        <div class="flex items-center justify-between p-3 rounded-xl border ${item.pass ? "bg-emerald-50 border-emerald-200 text-emerald-900" : "bg-red-50 border-red-200 text-red-900"} text-xs font-bold">
          <span>${escapeHtml(item.name)}</span><span>${item.pass ? "PASS ✓" : "FAIL ✕"}</span>
        </div>`).join("")}</div>`
    );
  };

  // ==================== EVENT LISTENERS & BOOT ====================
  function bindEvents() {
    const closeModalBtn = document.getElementById("closeModalBtn");
    if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
    const bookingModalEl = document.getElementById("bookingModal");
    if (bookingModalEl) bookingModalEl.addEventListener("click", (e) => { if (e.target === bookingModalEl) closeModal(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeModal(); closeFilterDrawer(); } });

    const brandHome = document.getElementById("brandHome");
    if (brandHome) brandHome.addEventListener("click", (e) => { e.preventDefault(); window.switchMode("guest"); });

    window.addEventListener("hashchange", () => window.switchMode(window.location.hash === "#my-bookings" ? "profile" : "guest", true));

    const btnHeaderAuth = document.getElementById("btnHeaderAuth");
    if (btnHeaderAuth) btnHeaderAuth.addEventListener("click", () => window.openAuthModal("login"));

    const btnProfileLogout = document.getElementById("btnProfileLogout");
    if (btnProfileLogout) {
      btnProfileLogout.addEventListener("click", async () => {
        await api("/api/auth/logout", { method: "POST" });
        state.user = null;
        syncAuthHeader();
        renderProfileView();
        showToast(t("logoutBtn"));
      });
    }

    const btnMobileMenu = document.getElementById("btnMobileMenu");
    if (btnMobileMenu) {
      btnMobileMenu.addEventListener("click", () => {
        const d = document.getElementById("headerControlsDrawer");
        if (!d) return;
        const hidden = d.classList.toggle("hidden");
        d.classList.toggle("flex", !hidden);
        d.classList.toggle("flex-wrap", !hidden);
        d.classList.toggle("w-full", !hidden);
        d.classList.toggle("pt-2", !hidden);
        btnMobileMenu.setAttribute("aria-expanded", String(!hidden));
      });
    }

    const langSel = document.getElementById("languageSelector");
    if (langSel) {
      langSel.value = state.language;
      langSel.addEventListener("change", () => {
        state.language = langSel.value;
        try { localStorage.setItem("restora_lang", state.language); } catch (e) {}
        applyTranslations();
        renderRoomsGrid();
        if (state.mode === "profile") renderProfileView();
      });
    }

    const currSel = document.getElementById("currencySelector");
    if (currSel) {
      currSel.value = state.currency;
      currSel.addEventListener("change", () => {
        state.currency = currSel.value;
        try { localStorage.setItem("restora_currency", state.currency); } catch (e) {}
        updatePriceSliderUI();
        renderActiveFilterChips();
        renderRoomsGrid();
        if (state.mode === "profile") renderProfileView();
      });
    }

    const gBtn = document.getElementById("guestsTriggerBtn");
    const gPop = document.getElementById("guestsPopover");
    if (gBtn && gPop) {
      gBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = !gPop.classList.toggle("hidden");
        gBtn.setAttribute("aria-expanded", String(isOpen));
      });
      const closeGuestsBtn = document.getElementById("closeGuestsPopoverBtn");
      if (closeGuestsBtn) {
        closeGuestsBtn.addEventListener("click", () => {
          gPop.classList.add("hidden");
          gBtn.setAttribute("aria-expanded", "false");
        });
      }
      document.addEventListener("click", (e) => {
        const wrap = document.getElementById("guestsPickerWrap");
        if (wrap && !wrap.contains(e.target)) {
          gPop.classList.add("hidden");
          gBtn.setAttribute("aria-expanded", "false");
        }
      });
    }

    const ciInput = document.getElementById("searchCheckIn");
    const coInput = document.getElementById("searchCheckOut");
    const cityInput = document.getElementById("searchCity");
    if (ciInput && coInput) {
      ciInput.addEventListener("change", () => {
        if (!ciInput.value) return;
        const nextDay = addDays(ciInput.value, 1);
        coInput.min = nextDay;
        if (!coInput.value || coInput.value <= ciInput.value) coInput.value = nextDay;
      });
    }

    const searchForm = document.getElementById("searchForm");
    if (searchForm) {
      searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        state.city = cityInput ? cityInput.value.trim() : "";
        if (ciInput && ciInput.value) state.checkIn = ciInput.value;
        if (coInput && coInput.value) state.checkOut = coInput.value;
        syncCityPills();
        fetchLiveRooms();
      });
    }

    document.querySelectorAll(".quick-city-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.city = btn.getAttribute("data-quick-city") || "";
        if (cityInput) cityInput.value = state.city ? tr(state.city) : "";
        syncCityPills();
        applyClientFiltersAndRender();
      });
    });

    const btnSaved = document.getElementById("btnSavedFilter");
    if (btnSaved) btnSaved.addEventListener("click", () => { state.showSavedOnly = !state.showSavedOnly; updateSavedBadge(); applyClientFiltersAndRender(); });

    const btnToggleFilters = document.getElementById("btnToggleFilters");
    if (btnToggleFilters) {
      btnToggleFilters.addEventListener("click", () => {
        openFilterDrawer();
        btnToggleFilters.setAttribute("aria-expanded", "true");
      });
    }
    const btnCloseFilters = document.getElementById("btnCloseFiltersPanel");
    if (btnCloseFilters) {
      btnCloseFilters.addEventListener("click", () => {
        closeFilterDrawer();
        if (btnToggleFilters) btnToggleFilters.setAttribute("aria-expanded", "false");
      });
    }
    const btnApplyDone = document.getElementById("btnApplyFiltersDone");
    if (btnApplyDone) {
      btnApplyDone.addEventListener("click", () => {
        closeFilterDrawer();
        if (btnToggleFilters) btnToggleFilters.setAttribute("aria-expanded", "false");
      });
    }
    const backdrop = document.getElementById("filtersDrawerBackdrop");
    if (backdrop) {
      backdrop.addEventListener("click", () => {
        closeFilterDrawer();
        if (btnToggleFilters) btnToggleFilters.setAttribute("aria-expanded", "false");
      });
    }

    const sortByFilter = document.getElementById("sortByFilter");
    if (sortByFilter) {
      sortByFilter.addEventListener("change", (e) => {
        state.activeFilters.sortBy = e.target.value;
        applyClientFiltersAndRender();
      });
    }

    const placeFilter = document.getElementById("placeFilter");
    if (placeFilter) {
      placeFilter.addEventListener("change", (e) => {
        state.activeFilters.place = e.target.value;
        applyClientFiltersAndRender();
      });
    }

    const bedFilter = document.getElementById("bedFilter");
    if (bedFilter) {
      bedFilter.addEventListener("change", (e) => {
        state.activeFilters.bed = e.target.value;
        applyClientFiltersAndRender();
      });
    }

    const staffLanguageFilter = document.getElementById("staffLanguageFilter");
    if (staffLanguageFilter) {
      staffLanguageFilter.addEventListener("change", (e) => {
        state.activeFilters.staffLanguage = e.target.value;
        applyClientFiltersAndRender();
      });
    }

    const occasionFilter = document.getElementById("occasionFilter");
    if (occasionFilter) {
      occasionFilter.addEventListener("change", (e) => {
        state.activeFilters.occasion = e.target.value;
        fetchLiveRooms();
      });
    }

    const priceRangeSlider = document.getElementById("priceRangeSlider");
    if (priceRangeSlider) {
      priceRangeSlider.addEventListener("input", (e) => {
        state.activeFilters.maxPrice = Number(e.target.value);
        updatePriceSliderUI();
        applyClientFiltersAndRender();
      });
    }

    document.querySelectorAll(".amenity-filter-cb").forEach((cb) => {
      cb.addEventListener("change", () => {
        state.activeFilters.amenities = Array.from(document.querySelectorAll(".amenity-filter-cb:checked")).map((x) => x.value);
        applyClientFiltersAndRender();
      });
    });

    const resetBtn = document.getElementById("btnResetAllFilters");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.city = "";
        state.showSavedOnly = false;
        state.activeFilters = { sortBy: "recommended", place: "", bed: "", staffLanguage: "all", occasion: "auto", maxPrice: 8000, amenities: [] };
        if (cityInput) cityInput.value = "";
        if (sortByFilter) sortByFilter.value = "recommended";
        if (placeFilter) placeFilter.value = "";
        if (bedFilter) bedFilter.value = "";
        if (staffLanguageFilter) staffLanguageFilter.value = "all";
        if (occasionFilter) occasionFilter.value = "auto";
        if (priceRangeSlider) priceRangeSlider.value = "8000";
        document.querySelectorAll(".amenity-filter-cb").forEach((cb) => { cb.checked = false; });
        syncCityPills();
        updateSavedBadge();
        updatePriceSliderUI();
        fetchLiveRooms();
      });
    }

    const lookupForm = document.getElementById("lookupForm");
    if (lookupForm) {
      lookupForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const errEl = document.getElementById("lookupError");
        const resEl = document.getElementById("lookupResult");
        if (errEl) errEl.classList.add("hidden");
        if (resEl) resEl.classList.add("hidden");
        const refInput = document.getElementById("lookupRef");
        const emailInput = document.getElementById("lookupEmail");
        const ref = refInput ? refInput.value.trim() : "";
        const email = emailInput ? emailInput.value.trim() : "";
        const res = await api(`/api/bookings/lookup?ref=${encodeURIComponent(ref)}&email=${encodeURIComponent(email)}`);
        if (!res.ok) {
          if (errEl) { errEl.textContent = res.error || "Booking not found."; errEl.classList.remove("hidden"); }
          return;
        }
        if (resEl) { resEl.innerHTML = renderBookingCard(res.booking); resEl.classList.remove("hidden"); }
      });
    }
  }

  async function boot() {
    const today = getTodayIST();
    state.checkIn = addDays(today, 2);
    state.checkOut = addDays(today, 4);

    const ciInput = document.getElementById("searchCheckIn");
    const coInput = document.getElementById("searchCheckOut");
    if (ciInput) { ciInput.min = today; ciInput.value = state.checkIn; }
    if (coInput) { coInput.min = addDays(state.checkIn, 1); coInput.value = state.checkOut; }

    bindEvents();
    applyTranslations();
    updateSavedBadge();
    syncCityPills();

    const me = await api("/api/auth/me");
    if (me.ok && me.user) { state.user = me.user; syncAuthHeader(); }

    if (window.location.hash === "#my-bookings") window.switchMode("profile", true);
    await fetchLiveRooms();
  }

  boot();
})();

function toggleDarkMode() {
  const isDark = document.body.classList.toggle("dark-mode");
  localStorage.setItem("restora_theme", isDark ? "dark" : "light");
  const btn = document.getElementById("themeToggleBtn");
  if (btn) btn.textContent = isDark ? "☀️ Light" : "🌙 Dark";
}

// Apply saved theme on page load
document.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("restora_theme") === "dark") {
    document.body.classList.add("dark-mode");
    const btn = document.getElementById("themeToggleBtn");
    if (btn) btn.textContent = "☀️ Light";
  }
});