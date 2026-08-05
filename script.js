document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Elements ---
    const homeSection = document.getElementById('home-section');
    const uploadSection = document.getElementById('upload-section');
    const customerInfoSection = document.getElementById('customer-info-section');
    const printingOptionsSection = document.getElementById('printing-options-section');
    const orderSummarySection = document.getElementById('order-summary-section');
    const successSection = document.getElementById('success-section');

    const startPrintingBtn = document.getElementById('start-printing-btn');
    const selectFileBtn = document.getElementById('select-file-btn');
    const captureImageBtn = document.getElementById('capture-image-btn');
    const fileInput = document.getElementById('file-input');
    const fileDetails = document.getElementById('file-details');
    const uploadedFileName = document.getElementById('uploaded-file-name');
    const uploadedFileSize = document.getElementById('uploaded-file-size');
    const nextToCustomerInfoBtn = document.getElementById('next-to-customer-info-btn');

    const customerForm = document.getElementById('customer-form');
    const customerNameInput = document.getElementById('customer-name');
    const mobileNumberInput = document.getElementById('mobile-number');
    const addressInput = document.getElementById('address');

    const printingOptionsForm = document.getElementById('printing-options-form');
    const paperTypeRadios = document.querySelectorAll('input[name="paper-type"]');
    const printTypeRadios = document.querySelectorAll('input[name="print-type"]');
    const printSideRadios = document.querySelectorAll('input[name="print-side"]');
    const numPagesInput = document.getElementById('num-pages');
    const numCopiesInput = document.getElementById('num-copies');
    const spiralBindingCheckbox = document.getElementById('spiral-binding');
    const passportPhotoCheckbox = document.getElementById('passport-photo');
    const passportQuantityGroup = document.getElementById('passport-quantity-group');
    const passportQuantityInput = document.getElementById('passport-quantity');

    const costPrintingSpan = document.getElementById('cost-printing');
    const costSpiralSpan = document.getElementById('cost-spiral');
    const costPassportSpan = document.getElementById('cost-passport');
    const grandTotalSpan = document.getElementById('grand-total');

    const summaryCustomerName = document.getElementById('summary-customer-name');
    const summaryMobileNumber = document.getElementById('summary-mobile-number');
    const summaryAddress = document.getElementById('summary-address');
    const summaryFileName = document.getElementById('summary-file-name');
    const summaryPaperType = document.getElementById('summary-paper-type');
    const summaryPrintType = document.getElementById('summary-print-type');
    const summaryNumPages = document.getElementById('summary-num-pages');
    const summaryNumCopies = document.getElementById('summary-num-copies');
    const summarySpiralBinding = document.getElementById('summary-spiral-binding');
    const summaryPassportQuantity = document.getElementById('summary-passport-quantity');
    const summaryTotalAmount = document.getElementById('summary-total-amount');

    const editOrderBtn = document.getElementById('edit-order-btn');
    const placeOrderBtn = document.getElementById('place-order-btn');

    const successOrderId = document.getElementById('success-order-id');
    const successTotalAmount = document.getElementById('success-total-amount');
    const openWhatsappBtn = document.getElementById('open-whatsapp-btn');
    const placeAnotherOrderBtn = document.getElementById('place-another-order-btn');

    // --- New UI Elements ---
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    const langSwitcher = document.getElementById('lang-switcher');
    const navLinks = document.querySelectorAll('.nav-link');
    const bottomNavItems = document.querySelectorAll('.bottom-nav-item');


    // --- Global State Variables ---
    let uploadedFile = null;
    let customerData = {};
    let printingOptions = {};
    let calculatedCosts = {
        printing: 0,
        spiral: 0,
        passport: 0,
        total: 0
    };
    let currentOrderId = '';

    const GOOGLE_DRIVE_FOLDER_LINK = "https://drive.google.com/drive/folders/1_Z52VAMZZQ4xidhK41KB3dr4_Iiuvmfr?usp=sharing";
    const WHATSAPP_NUMBER = "9647707373"; // Shop's WhatsApp number

    // --- Translation Data ---
    const translations = {
        en: {
            shopName: "PrintBondhu",
            menu: "Menu",
            home: "Home",
            profile: "Profile",
            orderHistory: "Order History",
            settings: "Settings",
            serviceBwPrint: "B&W Print",
            serviceBwPrintDesc: "Starting at just ₹1 per page",
            serviceColorPrint: "Color Print",
            serviceColorPrintDesc: "Vibrant prints at ₹3 per page",
            serviceBinding: "Spiral Binding",
            serviceBindingDesc: "Professional binding from ₹50",
            servicePassport: "Passport Photo",
            servicePassportDesc: "10 photos for only ₹50",
            ctaText: "Ready to get started? Upload your file now!",
            startPrinting: "Start Printing",
            uploadTitle: "Upload Your Document",
            selectFile: "Select File",
            captureImage: "Capture Image",
            fileNameLabel: "File Name",
            fileSizeLabel: "File Size",
            uploadNote: "Your file will be uploaded securely when you place the order.",
            next: "Next",
            customerInfoTitle: "Your Details",
            nameLabel: "Name:",
            namePlaceholder: "Enter your full name",
            mobileLabel: "Mobile Number:",
            mobilePlaceholder: "e.g., 9876543210",
            addressLabel: "Village / Address:",
            addressPlaceholder: "Your village/street address",
            printingOptionsTitle: "Printing Options",
            paperTypeLabel: "Paper Type:",
            paperLegal: "Legal",
            printTypeLabel: "Print Type:",
            printBw: "Black & White",
            printColor: "Color",
            printSideLabel: "Printing Side:",
            sideSingle: "Single Side",
            sideDouble: "Double Side",
            pagesLabel: "Number of Pages:",
            copiesLabel: "Number of Copies:",
            additionalServicesLabel: "Additional Services:",
            spiralBinding: "Spiral Binding",
            passportPhoto: "Passport Photo Printing",
            passportQuantityLabel: "Quantity (sets of 10 photos):",
            costBreakdown: "Cost Breakdown",
            printingCost: "Printing Cost",
            bindingCost: "Spiral Binding Cost",
            passportCost: "Passport Photo Cost",
            grandTotal: "Grand Total",
            reviewOrder: "Review Order",
            orderSummaryTitle: "Order Summary",
            summaryName: "Customer Name:",
            summaryMobile: "Mobile Number:",
            summaryAddress: "Address:",
            summaryFileName: "File Name:",
            summaryPaperType: "Paper Type:",
            summaryPrintType: "Print Type:",
            summaryPages: "Number of Pages:",
            summaryCopies: "Number of Copies:",
            summaryBinding: "Spiral Binding:",
            summaryPassport: "Passport Photo Quantity:",
            summaryTotal: "Total Amount:",
            editOrder: "Edit Order",
            placeOrder: "Place Order",
            successTitle: "Order Placed Successfully!",
            orderIdLabel: "Order ID",
            totalAmountLabel: "Total Amount",
            openWhatsApp: "Open WhatsApp",
            placeAnotherOrder: "Place Another Order",
            history: "History",
            alertProfile: "Profile page is not yet implemented.",
            alertHistory: "Order History page is not yet implemented.",
            alertSettings: "Settings page is not yet implemented.",
            fileNotUploaded: "No file uploaded. Please go back and upload a file.",
            customerInfoIncomplete: "Customer information is incomplete. Please go back and fill it.",
            totalIsZero: "Total amount is zero. Please check your printing options and quantities.",
            uploadError: "There was a problem uploading your file. Please try again. Make sure the backend server is running.",
            selectFileFirst: "Please select or capture a file first.",
            fillCustomerDetails: "Please fill in all customer details correctly.",
            fillPrintingOptions: "Please ensure all printing options are filled correctly.",
            noFileUploadedSummary: "No file uploaded",
            yes: "Yes",
            no: "No",
            sets: "sets"
        },
        bn: {
            shopName: "প্রিন্টবন্ধু",
            menu: "মেনু",
            home: "হোম",
            profile: "প্রোফাইল",
            orderHistory: "অর্ডার ইতিহাস",
            settings: "সেটিংস",
            serviceBwPrint: "সাদা-কালো প্রিন্ট",
            serviceBwPrintDesc: "মাত্র ₹১ প্রতি পৃষ্ঠা থেকে শুরু",
            serviceColorPrint: "রঙিন প্রিন্ট",
            serviceColorPrintDesc: "আকর্ষণীয় প্রিন্ট ₹৩ প্রতি পৃষ্ঠা",
            serviceBinding: "স্পাইরাল বাইন্ডিং",
            serviceBindingDesc: "প্রফেশনাল বাইন্ডিং ₹৫০ থেকে",
            servicePassport: "পাসপোর্ট ফটো",
            servicePassportDesc: "১০টি ছবি মাত্র ₹৫০",
            ctaText: "শুরু করতে প্রস্তুত? এখনই আপনার ফাইল আপলোড করুন!",
            startPrinting: "প্রিন্ট শুরু করুন",
            uploadTitle: "আপনার ডকুমেন্ট আপলোড করুন",
            selectFile: "ফাইল নির্বাচন করুন",
            captureImage: "ছবি তুলুন",
            fileNameLabel: "ফাইলের নাম",
            fileSizeLabel: "ফাইলের আকার",
            uploadNote: "অর্ডার করার সময় আপনার ফাইলটি সুরক্ষিতভাবে আপলোড করা হবে।",
            next: "পরবর্তী",
            customerInfoTitle: "আপনার বিবরণ",
            nameLabel: "নাম:",
            namePlaceholder: "আপনার পুরো নাম লিখুন",
            mobileLabel: "মোবাইল নম্বর:",
            mobilePlaceholder: "যেমন, ৯৮৭৬৫৪৩২১০",
            addressLabel: "গ্রাম / ঠিকানা:",
            addressPlaceholder: "আপনার গ্রাম/রাস্তার ঠিকানা",
            printingOptionsTitle: "প্রিন্টিং অপশন",
            paperTypeLabel: "কাগজের ধরন:",
            paperLegal: "লিগাল",
            printTypeLabel: "প্রিন্টের ধরন:",
            printBw: "সাদা-কালো",
            printColor: "রঙিন",
            printSideLabel: "প্রিন্টিং সাইড:",
            sideSingle: "এক পিঠ",
            sideDouble: "দুই পিঠ",
            pagesLabel: "পৃষ্ঠার সংখ্যা:",
            copiesLabel: "কপির সংখ্যা:",
            additionalServicesLabel: "অতিরিক্ত পরিষেবা:",
            spiralBinding: "স্পাইরাল বাইন্ডিং",
            passportPhoto: "পাসপোর্ট ফটো প্রিন্টিং",
            passportQuantityLabel: "পরিমাণ (১০টি ছবির সেট):",
            costBreakdown: "খরচের বিবরণ",
            printingCost: "প্রিন্টিং খরচ",
            bindingCost: "স্পাইরাল বাইন্ডিং খরচ",
            passportCost: "পাসপোর্ট ফটো খরচ",
            grandTotal: "সর্বমোট",
            reviewOrder: "অর্ডার পর্যালোচনা করুন",
            orderSummaryTitle: "অর্ডারের সারাংশ",
            summaryName: "গ্রাহকের নাম:",
            summaryMobile: "মোবাইল নম্বর:",
            summaryAddress: "ঠিকানা:",
            summaryFileName: "ফাইলের নাম:",
            summaryPaperType: "কাগজের ধরন:",
            summaryPrintType: "প্রিন্টের ধরন:",
            summaryPages: "পৃষ্ঠার সংখ্যা:",
            summaryCopies: "কপির সংখ্যা:",
            summaryBinding: "স্পাইরাল বাইন্ডিং:",
            summaryPassport: "পাসপোর্ট ছবির পরিমাণ:",
            summaryTotal: "মোট পরিমাণ:",
            editOrder: "অর্ডার পরিবর্তন করুন",
            placeOrder: "অর্ডার করুন",
            successTitle: "অর্ডার সফলভাবে স্থাপন করা হয়েছে!",
            orderIdLabel: "অর্ডার আইডি",
            totalAmountLabel: "মোট পরিমাণ",
            openWhatsApp: "WhatsApp খুলুন",
            placeAnotherOrder: "আরেকটি অর্ডার করুন",
            history: "ইতিহাস",
            alertProfile: "প্রোফাইল পেজ এখনো তৈরি হয়নি।",
            alertHistory: "অর্ডার ইতিহাস পেজ এখনো তৈরি হয়নি।",
            alertSettings: "সেটিংস পেজ এখনো তৈরি হয়নি।",
            fileNotUploaded: "কোনো ফাইল আপলোড করা হয়নি। অনুগ্রহ করে ফিরে যান এবং একটি ফাইল আপলোড করুন।",
            customerInfoIncomplete: "গ্রাহকের তথ্য অসম্পূর্ণ। অনুগ্রহ করে ফিরে যান এবং এটি পূরণ করুন।",
            totalIsZero: "মোট পরিমাণ শূন্য। অনুগ্রহ করে আপনার প্রিন্টিং বিকল্প এবং পরিমাণ পরীক্ষা করুন।",
            uploadError: "আপনার ফাইল আপলোড করতে একটি সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন। নিশ্চিত করুন যে ব্যাকএন্ড সার্ভার চলছে।",
            selectFileFirst: "অনুগ্রহ করে প্রথমে একটি ফাইল নির্বাচন করুন বা ছবি তুলুন।",
            fillCustomerDetails: "অনুগ্রহ করে গ্রাহকের সমস্ত বিবরণ সঠিকভাবে পূরণ করুন।",
            fillPrintingOptions: "অনুগ্রহ করে নিশ্চিত করুন যে সমস্ত প্রিন্টিং বিকল্প সঠিকভাবে পূরণ করা হয়েছে।",
            noFileUploadedSummary: "কোনো ফাইল আপলোড করা হয়নি",
            yes: "হ্যাঁ",
            no: "না",
            sets: "সেট"
        }
    };

    // --- Helper Functions ---
    // --- Slider Elements ---
    const slidesContainer = document.querySelector('.slides');
    const slides = document.querySelectorAll('.slide');
    const dotsContainer = document.querySelector('.slider-dots');
    let currentSlide = 0;
 
    /**
     * Sets the application language.
     * @param {string} lang - The language code ('en' or 'bn').
     */
    function setLanguage(lang) {
        document.querySelectorAll('[data-lang-key]').forEach(el => {
            const key = el.getAttribute('data-lang-key');
            const translation = translations[lang]?.[key];
            if (translation) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.placeholder = translation;
                } else {
                    el.textContent = translation;
                }
            }
        });
        document.documentElement.lang = lang;
        localStorage.setItem('language', lang);
        langSwitcher.textContent = lang === 'bn' ? 'EN' : 'বাংলা';
        calculatePrice(); // Recalculate to update text if needed
    }

    /**
     * Hides all main sections and shows the specified one.
     * @param {HTMLElement} sectionToShow - The section to make visible.
     */
    function showSection(sectionToShow) {
        [homeSection, uploadSection, customerInfoSection, printingOptionsSection, orderSummarySection, successSection].forEach(s => {
            s.classList.add('hidden');
        });
        sectionToShow.classList.remove('hidden');
    }

    /**
     * Formats file size into a human-readable string.
     * @param {number} bytes - The size of the file in bytes.
     * @returns {string} Formatted file size.
     */
    function formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    /**
     * Generates a simple unique order ID.
     * For a production app, this should be generated by a backend.
     * @returns {string} A unique order ID.
     */
    function generateOrderId() {
        return 'PRNT-' + Math.random().toString(36).substr(2, 9).toUpperCase();
    }

    /**
     * Calculates the total price based on selected printing options.
     * Updates the cost breakdown and grand total display.
     */
    function calculatePrice() {
        const pages = parseInt(numPagesInput.value) || 0;
        const copies = parseInt(numCopiesInput.value) || 0;
        const isColorPrint = document.querySelector('input[name="print-type"]:checked').value === 'Color';
        const isSpiralBinding = spiralBindingCheckbox.checked;
        const isPassportPhoto = passportPhotoCheckbox.checked;
        const passportQty = isPassportPhoto ? (parseInt(passportQuantityInput.value) || 0) : 0;

        let printingCost = 0;
        let spiralCost = 0;
        let passportCost = 0;

        // Printing Cost
        if (pages > 0 && copies > 0) {
            if (isColorPrint) {
                printingCost = pages * copies * 3; // ₹3 per page for color
            } else {
                printingCost = pages * copies * 1; // ₹1 per page for B&W
            }
        }

        // Spiral Binding Cost
        if (isSpiralBinding && pages > 0) {
            // Round up to the next 15-page block
            const bindingBlocks = Math.ceil(pages / 15);
            spiralCost = bindingBlocks * 50; // ₹50 per 15 pages
        }

        // Passport Photo Cost
        if (isPassportPhoto && passportQty > 0) {
            passportCost = passportQty * 50; // ₹50 per set of 10 photos
        }

        calculatedCosts = {
            printing: printingCost,
            spiral: spiralCost,
            passport: passportCost,
            total: printingCost + spiralCost + passportCost
        };

        costPrintingSpan.textContent = calculatedCosts.printing;
        costSpiralSpan.textContent = calculatedCosts.spiral;
        costPassportSpan.textContent = calculatedCosts.passport;
        grandTotalSpan.textContent = calculatedCosts.total;
    }

    /**
     * Populates the order summary section with current data.
     */
    function updateOrderSummary() {
        summaryCustomerName.textContent = customerData.name;
        summaryMobileNumber.textContent = customerData.mobile;
        summaryAddress.textContent = customerData.address;
        const lang = localStorage.getItem('language') || 'bn';
        summaryFileName.textContent = uploadedFile ? uploadedFile.name : translations[lang].noFileUploadedSummary;
        summaryPaperType.textContent = printingOptions.paperType;
        summaryPrintType.textContent = printingOptions.printType;
        summaryNumPages.textContent = printingOptions.pages;
        summaryNumCopies.textContent = printingOptions.copies;
        summarySpiralBinding.textContent = printingOptions.spiralBinding ? translations[lang].yes : translations[lang].no;
        summaryPassportQuantity.textContent = printingOptions.passportPhoto ? `${printingOptions.passportQuantity} ${translations[lang].sets}` : translations[lang].no;
        summaryTotalAmount.textContent = calculatedCosts.total;
    }

    /**
     * Constructs the WhatsApp message string with all order details.
     * @returns {string} URL-encoded WhatsApp message.
     */
    function constructWhatsAppMessage() {
        const lang = localStorage.getItem('language') || 'bn';
        const spiralStatus = printingOptions.spiralBinding ? translations[lang].yes : translations[lang].no;
        const passportStatus = printingOptions.passportPhoto ? `${printingOptions.passportQuantity} ${translations[lang].sets}` : translations[lang].no;

        const message = `
🖨️ ${translations.bn.shopName} Order

${translations.bn.orderIdLabel}:
${currentOrderId}

${translations.bn.summaryName}:
${customerData.name}

${translations.bn.summaryMobile}:
${customerData.mobile}

${translations.bn.summaryAddress}:
${customerData.address}

${translations.bn.summaryFileName}:
${uploadedFile ? uploadedFile.name : 'N/A'}

${translations.bn.summaryPaperType}:
${printingOptions.paperType}

${translations.bn.summaryPrintType}:
${printingOptions.printType}

${translations.bn.summaryPages}:
${printingOptions.pages}

${translations.bn.summaryCopies}:
${printingOptions.copies}

${translations.bn.summaryBinding}:
${spiralStatus}

${translations.bn.summaryPassport}:
${passportStatus}

${translations.bn.summaryTotal}:
₹${calculatedCosts.total}

Google Drive Folder:
${GOOGLE_DRIVE_FOLDER_LINK}

Please prepare this order.
        `.trim();

        return encodeURIComponent(message);
    }

    // --- Slider Logic ---
    function setupSlider() {
        if (!slidesContainer || slides.length === 0 || !dotsContainer) return;

        // Create dots
        slides.forEach((_, i) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => {
                showSlide(i);
            });
            dotsContainer.appendChild(dot);
        });

        const dots = document.querySelectorAll('.dot');

        function showSlide(index) {
            // Loop back to the start or end
            if (index >= slides.length) {
                index = 0;
            } else if (index < 0) {
                index = slides.length - 1;
            }

            slidesContainer.style.transform = `translateX(-${index * (100 / slides.length)}%)`;
            currentSlide = index;

            // Update active dot
            dots.forEach(dot => dot.classList.remove('active'));
            dots[currentSlide].classList.add('active');
        }

        function nextSlide() {
            showSlide(currentSlide + 1);
        }

        // Auto-play slider
        setInterval(nextSlide, 4000); // Change slide every 4 seconds

        // Initialize slider
        showSlide(0);
    }

    // --- Event Listeners ---

    // Language Switcher
    langSwitcher.addEventListener('click', () => {
        const currentLang = localStorage.getItem('language') || 'bn';
        const newLang = currentLang === 'bn' ? 'en' : 'bn';
        setLanguage(newLang);
    });

    // Sidebar Toggle
    hamburgerMenu.addEventListener('click', () => {
        sidebar.classList.add('active');
        overlay.classList.add('active');
    });

    // Home Section
    startPrintingBtn.addEventListener('click', () => {
        showSection(uploadSection);
    });

    // Upload Section
    selectFileBtn.addEventListener('click', () => {
        fileInput.removeAttribute('capture'); // Remove capture for general file selection
        fileInput.setAttribute('accept', '.pdf,.doc,.docx,.jpg,.png,image/*'); // Reset accept types
        fileInput.click();
    });

    captureImageBtn.addEventListener('click', () => {
        fileInput.setAttribute('accept', 'image/*'); // Only accept images
        fileInput.setAttribute('capture', 'camera'); // Open camera directly
        fileInput.click();
    });

    fileInput.addEventListener('change', (event) => {
        uploadedFile = event.target.files[0];
        if (uploadedFile) {
            uploadedFileName.textContent = uploadedFile.name;
            uploadedFileSize.textContent = formatFileSize(uploadedFile.size);
            fileDetails.classList.remove('hidden');
            nextToCustomerInfoBtn.disabled = false;
            console.log("File selected:", uploadedFile);
        } else {
            uploadedFileName.textContent = '';
            uploadedFileSize.textContent = '';
            fileDetails.classList.add('hidden');
            nextToCustomerInfoBtn.disabled = true;
        }
    });

    nextToCustomerInfoBtn.addEventListener('click', () => {
        if (uploadedFile) {
            showSection(customerInfoSection);
        } else {
            const lang = localStorage.getItem('language') || 'bn';
            alert(translations[lang].selectFileFirst);
        }
    });

    // Customer Info Section
    customerForm.addEventListener('submit', (event) => {
        event.preventDefault();
        if (customerForm.checkValidity()) {
            customerData = {
                name: customerNameInput.value,
                mobile: mobileNumberInput.value,
                address: addressInput.value
            };
            showSection(printingOptionsSection);
            calculatePrice(); // Initial calculation when entering this section
        } else {
            const lang = localStorage.getItem('language') || 'bn';
            alert(translations[lang].fillCustomerDetails);
        }
    });

    // Printing Options Section
    // Recalculate price on any relevant input change
    [numPagesInput, numCopiesInput, spiralBindingCheckbox, passportPhotoCheckbox, passportQuantityInput,
     ...paperTypeRadios, ...printTypeRadios, ...printSideRadios].forEach(element => {
        element.addEventListener('change', calculatePrice);
        element.addEventListener('input', calculatePrice); // For number inputs to update instantly
    });

    passportPhotoCheckbox.addEventListener('change', () => {
        if (passportPhotoCheckbox.checked) {
            passportQuantityGroup.classList.remove('hidden');
            passportQuantityInput.setAttribute('required', 'true');
        } else {
            passportQuantityGroup.classList.add('hidden');
            passportQuantityInput.removeAttribute('required');
            passportQuantityInput.value = 1; // Reset value when unchecked
        }
        calculatePrice(); // Recalculate price after showing/hiding input
    });

    printingOptionsForm.addEventListener('submit', (event) => {
        event.preventDefault();
        if (printingOptionsForm.checkValidity()) {
            printingOptions = {
                paperType: document.querySelector('input[name="paper-type"]:checked').value,
                printType: document.querySelector('input[name="print-type"]:checked').value,
                printSide: document.querySelector('input[name="print-side"]:checked').value,
                pages: parseInt(numPagesInput.value),
                copies: parseInt(numCopiesInput.value),
                spiralBinding: spiralBindingCheckbox.checked,
                passportPhoto: passportPhotoCheckbox.checked,
                passportQuantity: passportPhotoCheckbox.checked ? parseInt(passportQuantityInput.value) : 0
            };
            updateOrderSummary();
            showSection(orderSummarySection);
        } else {
            const lang = localStorage.getItem('language') || 'bn';
            alert(translations[lang].fillPrintingOptions);
        }
    });

    // Order Summary Section
    editOrderBtn.addEventListener('click', () => {
        showSection(printingOptionsSection);
    });

    placeOrderBtn.addEventListener('click', async () => {
        // Show loading spinner and disable button
        placeOrderBtn.classList.add('loading');
        placeOrderBtn.disabled = true;
        const lang = localStorage.getItem('language') || 'bn';

        // Final validation before placing order
        if (!uploadedFile) {
            alert(translations[lang].fileNotUploaded);
            showSection(uploadSection);
            placeOrderBtn.classList.remove('loading');
            placeOrderBtn.disabled = false;
            return;
        }
        if (!customerData.name || !customerData.mobile || !customerData.address) {
            alert(translations[lang].customerInfoIncomplete);
            showSection(customerInfoSection);
            placeOrderBtn.classList.remove('loading');
            placeOrderBtn.disabled = false;
            return;
        }
        if (calculatedCosts.total <= 0) {
            alert(translations[lang].totalIsZero);
            showSection(printingOptionsSection);
            placeOrderBtn.classList.remove('loading');
            placeOrderBtn.disabled = false;
            return;
        }

        // --- File Upload Logic ---
        const formData = new FormData();
        formData.append('file', uploadedFile);

        try {
            const response = await fetch('http://localhost:3000/upload', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                throw new Error('File upload failed. Server responded with ' + response.status);
            }

            await response.json();

            // --- If upload is successful, proceed with the rest of the order ---
            currentOrderId = generateOrderId();
            successOrderId.textContent = currentOrderId;
            successTotalAmount.textContent = calculatedCosts.total;
            showSection(successSection);

            const whatsappMessage = constructWhatsAppMessage();
            const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;
            window.open(whatsappUrl, '_blank');
        } catch (error) {
            console.error('Error during file upload:', error);
            alert(translations[lang].uploadError);
        } finally {
            // Hide loading spinner and re-enable button
            placeOrderBtn.classList.remove('loading');
            placeOrderBtn.disabled = false;
        }
    });

    // Success Section
    openWhatsappBtn.addEventListener('click', () => {
        const whatsappMessage = constructWhatsAppMessage();
        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;
        window.open(whatsappUrl, '_blank');
    });

    placeAnotherOrderBtn.addEventListener('click', () => {
        // Reset all state variables
        uploadedFile = null;
        customerData = {};
        printingOptions = {};
        calculatedCosts = { printing: 0, spiral: 0, passport: 0, total: 0 };
        currentOrderId = '';

        // Reset form fields and UI elements
        customerForm.reset();
        printingOptionsForm.reset();
        fileInput.value = ''; // Clear file input
        fileDetails.classList.add('hidden');
        nextToCustomerInfoBtn.disabled = true;
        passportQuantityGroup.classList.add('hidden');
        passportQuantityInput.value = 1; // Reset to default
        passportQuantityInput.removeAttribute('required');

        // Recalculate price to reset display to 0
        calculatePrice();

        showSection(homeSection);
    });

    // --- New Navigation Logic ---
    function handleNavigation(event) {
        event.preventDefault();
        const targetSection = event.currentTarget.dataset.section;
        const lang = localStorage.getItem('language') || 'bn';

        // Deactivate all nav items
        bottomNavItems.forEach(item => item.classList.remove('active'));

        if (targetSection === 'home-section') {
            showSection(homeSection);
            // Activate home on bottom nav
            document.querySelector('.bottom-nav-item[data-section="home-section"]').classList.add('active');
        } else if (targetSection === 'profile') {
            alert(translations[lang].alertProfile);
        } else if (targetSection === 'history') {
            alert(translations[lang].alertHistory);
        } else if (targetSection === 'settings') {
            alert(translations[lang].alertSettings);
        }

        // Close sidebar after navigation
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
    }

    navLinks.forEach(link => link.addEventListener('click', handleNavigation));
    bottomNavItems.forEach(item => item.addEventListener('click', handleNavigation));

    overlay.addEventListener('click', () => {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
    });

    // Initial setup: Show home section and calculate initial price (which will be 0)
    showSection(homeSection);
    setupSlider();
    const savedLang = localStorage.getItem('language') || 'bn';
    setLanguage(savedLang);
    calculatePrice();
});
