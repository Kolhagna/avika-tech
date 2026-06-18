// ============================================================
// AVIKA TECH — CENTRALIZED SITE CONFIGURATION
// Edit this file to update ANY content on the website.
// No need to touch React components or HTML.
// ============================================================

export const siteConfig = {
  // ── Company Info ──────────────────────────────────────────
  company: {
    name: "AVIKA",
    fullName: "Avika Machines",
    tagline: "Precision Craftsmanship for Every Space",
    description:
      "At AVIKA, we bring together the artistry of traditional woodworking with the precision of CNC technology. Specializing in custom designs, we create unique, high-quality pieces that elevate any interior space.",
    website: "www.avikamachines.com",
    phone: ["+91 9973674466", "+91 9006591064"],
    email: "info@avikamachines.com",
    address: {
      line1: "Near Kamre Ashram, Kamre",
      line2: "Ratu Road",
      city: "Ranchi",
      state: "Jharkhand",
      country: "India",
      full: "Near Kamre Ashram, Kamre, Ratu Road, Ranchi – Jharkhand, India",
    },
    businessHours: {
      weekdays: "9:00 AM – 6:00 PM",
      saturday: "9:00 AM – 2:00 PM",
      sunday: "Closed",
    },
    socialLinks: {
      facebook: "https://facebook.com/avikamachines",
      instagram: "https://instagram.com/avikamachines",
      youtube: "https://youtube.com/@avikamachines",
      linkedin: "https://linkedin.com/company/avikamachines",
      whatsapp: "https://wa.me/919973674466",
    },
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3662.7!2d85.3!3d23.35!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDIxJzAwLjAiTiA4NcKwMTgnMDAuMCJF!5e0!3m2!1sen!2sin!4v1",
  },

  // ── Statistics ────────────────────────────────────────────
  stats: [
    { label: "Projects Completed", value: 500, suffix: "+" },
    { label: "Industrial Clients", value: 100, suffix: "+" },
    { label: "Machines Installed", value: 50, suffix: "+" },
    { label: "Students Trained", value: 1000, suffix: "+" },
  ],

  // ── Navigation ────────────────────────────────────────────
  navigation: [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    {
      label: "Products",
      path: "/products",
      children: [
        { label: "Partition Panels", path: "/products?category=partition-panels" },
        { label: "Home Temples", path: "/products?category=home-temples" },
        { label: "Parametric & Carvings", path: "/products?category=parametric-carvings" },
        { label: "CNC Machines", path: "/products?category=cnc-machines" },
      ],
    },
    { label: "Custom Solutions", path: "/custom-solutions" },
    { label: "Design Services", path: "/design-services" },
    { label: "Training", path: "/training" },
    { label: "Portfolio", path: "/portfolio" },
    { label: "Blog", path: "/blog" },
    { label: "Contact", path: "/contact" },
  ],

  // ── Services ──────────────────────────────────────────────
  services: [
    {
      id: "jali-partitions",
      title: "Jali Partitions",
      description:
        "Intricately designed and precisely cut jali partitions that add elegance and privacy to your interiors. Available in MDF, HDHMR, WPC, Acrylic, and ACP.",
      icon: "Grid3X3",
    },
    {
      id: "carved-wall-panels",
      title: "Carved Wood Wall Panels",
      description:
        "Custom-designed wall panels with intricate carvings, perfect for making a bold statement in any room. Meticulously carved using state-of-the-art CNC machines.",
      icon: "Layers",
    },
    {
      id: "interior-solutions",
      title: "Interior Solutions",
      description:
        "Tailored solutions for interior designers, providing bespoke pieces that enhance their design visions. From concept to completion.",
      icon: "Home",
    },
    {
      id: "home-temples",
      title: "Home Temples",
      description:
        "Beautifully crafted home temples that reflect tradition and artistry, designed to fit seamlessly into your living space using wood, MDF, HDHMR, and WPC.",
      icon: "Landmark",
    },
    {
      id: "mixed-material-arts",
      title: "Mixed Material Wall Arts",
      description:
        "Unique wall art pieces that combine wood with other materials, offering a blend of textures and visual appeal for modern interiors.",
      icon: "Palette",
    },
    {
      id: "cnc-machines",
      title: "CNC Machine Manufacturing",
      description:
        "Design and manufacture of industrial CNC router machines, 3D printers, laser machines, and custom automation solutions.",
      icon: "Cog",
    },
  ],

  // ── Products ──────────────────────────────────────────────
  productCategories: [
    {
      id: "partition-panels",
      title: "Partition & Ceiling Panels",
      description:
        "CNC jali cutting is a precise and versatile technique used to create intricate patterns and designs in various materials like MDF, HDHMR, WPC, Acrylic, and ACP.",
      image: "/images/partition-panels.png",
    },
    {
      id: "home-temples",
      title: "Home Temples",
      description:
        "CNC home temple making is a specialized craft that combines traditional religious artistry with modern technology to create customized mandirs.",
      image: "/images/home-temples.png",
    },
    {
      id: "parametric-carvings",
      title: "Parametric & Carving Arts",
      description:
        "Parametric Wall Panels are a seamless blend of modern design and advanced CNC craftsmanship. Ideal for feature walls that transform spaces.",
      image: "/images/parametric-carvings.png",
    },
    {
      id: "cnc-machines",
      title: "CNC Machines",
      description:
        "Industrial-grade CNC routers, 3D printers, laser machines, and turning machines for manufacturing businesses.",
      image: "/images/cnc-machines.png",
    },
  ],

  products: [
    // ── Partition Panels (from Catalogue: S5201–S5260) ──
    {
      id: "s5201",
      sku: "S5201",
      name: "Geometric Jali Panel",
      category: "partition-panels",
      size: "1220 × 2440 mm",
      ratio: "1:2",
      materials: ["MDF", "HDHMR", "WPC", "Acrylic", "ACP"],
      description: "Elegant geometric pattern jali partition panel, precision-cut for modern interiors.",
      image: "/images/products/s5201.png",
      features: ["Precision CNC cut", "Multiple material options", "Custom sizing available", "Easy installation"],
    },
    {
      id: "s5202",
      sku: "S5202",
      name: "Floral Lattice Panel",
      category: "partition-panels",
      size: "1220 × 2440 mm",
      ratio: "1:2",
      materials: ["MDF", "HDHMR", "WPC", "Acrylic", "ACP"],
      description: "Intricate floral lattice design for elegant room dividers and decorative panels.",
      image: "/images/products/s5202.png",
      features: ["Intricate floral pattern", "Smooth finish", "Durable construction", "Customizable dimensions"],
    },
    {
      id: "s5203",
      sku: "S5203",
      name: "Arabesque Jali Panel",
      category: "partition-panels",
      size: "1220 × 2440 mm",
      ratio: "1:2",
      materials: ["MDF", "HDHMR", "WPC", "Acrylic", "ACP"],
      description: "Traditional arabesque pattern with modern CNC precision for sophisticated interiors.",
      image: "/images/products/s5203.png",
      features: ["Arabesque design", "High detail accuracy", "Versatile application", "Premium finish"],
    },
    {
      id: "s5204",
      sku: "S5204",
      name: "Diamond Mesh Panel",
      category: "partition-panels",
      size: "1220 × 2440 mm",
      ratio: "1:2",
      materials: ["MDF", "HDHMR", "WPC", "Acrylic", "ACP"],
      description: "Contemporary diamond mesh pattern for clean, modern partitions.",
      image: "/images/products/s5204.png",
      features: ["Geometric diamond pattern", "Light filtering", "Modern aesthetic", "Multiple material choices"],
    },
    {
      id: "s5205",
      sku: "S5205",
      name: "Moroccan Star Panel",
      category: "partition-panels",
      size: "1220 × 2440 mm",
      ratio: "1:2",
      materials: ["MDF", "HDHMR", "WPC", "Acrylic", "ACP"],
      description: "Moroccan-inspired star pattern panel for exotic interior design statements.",
      image: "/images/products/s5205.png",
      features: ["Moroccan star motif", "Exotic design", "Precision crafted", "Suitable for commercial spaces"],
    },
    {
      id: "s5206",
      sku: "S5206",
      name: "Hexagonal Grid Panel",
      category: "partition-panels",
      size: "1220 × 2440 mm",
      ratio: "1:2",
      materials: ["MDF", "HDHMR", "WPC", "Acrylic", "ACP"],
      description: "Modern hexagonal grid pattern creating a contemporary honeycomb effect.",
      image: "/images/products/s5206.png",
      features: ["Hexagonal grid design", "Contemporary look", "Strong structural integrity", "Easy to maintain"],
    },

    // ── Home Temple Panels (from Catalogue: TB301–TB321) ──
    {
      id: "tb301",
      sku: "TB301",
      name: "Traditional Mandir Panel",
      category: "home-temples",
      materials: ["Wood", "MDF", "HDHMR", "WPC"],
      description: "Classic traditional mandir design with ornate pillars and dome, crafted with CNC precision.",
      image: "/images/products/tb301.png",
      features: ["Traditional temple architecture", "Ornate detailing", "Custom sizing", "Multiple wood options"],
    },
    {
      id: "tb302",
      sku: "TB302",
      name: "Contemporary Temple Unit",
      category: "home-temples",
      materials: ["Wood", "MDF", "HDHMR", "WPC"],
      description: "Modern minimalist temple design blending spirituality with contemporary interior aesthetics.",
      image: "/images/products/tb302.png",
      features: ["Contemporary design", "Space-efficient", "LED lighting compatible", "Premium finish"],
    },
    {
      id: "tb303",
      sku: "TB303",
      name: "Royal Carved Mandir",
      category: "home-temples",
      materials: ["Wood", "MDF", "HDHMR", "WPC"],
      description: "Elaborately carved royal-style mandir with intricate floral and divine motifs.",
      image: "/images/products/tb303.png",
      features: ["Royal carving style", "Intricate divine motifs", "Solid construction", "Customizable"],
    },
    {
      id: "tb304",
      sku: "TB304",
      name: "Wall-Mounted Temple",
      category: "home-temples",
      materials: ["Wood", "MDF", "HDHMR", "WPC"],
      description: "Space-saving wall-mounted temple design, perfect for apartments and modern homes.",
      image: "/images/products/tb304.png",
      features: ["Wall-mounted design", "Space-saving", "Modern aesthetics", "Easy installation"],
    },
    {
      id: "tb305",
      sku: "TB305",
      name: "Pillar Temple Design",
      category: "home-temples",
      materials: ["Wood", "MDF", "HDHMR", "WPC"],
      description: "Grand temple design featuring decorative pillars inspired by ancient Indian temple architecture.",
      image: "/images/products/tb305.png",
      features: ["Pillar architecture", "Grand appearance", "Traditional craftsmanship", "Durable materials"],
    },

    // ── Parametric & Carving Arts ──
    {
      id: "param-wall-001",
      sku: "PW001",
      name: "Wave Parametric Panel",
      category: "parametric-carvings",
      materials: ["MDF", "Wood", "Acrylic"],
      description: "Flowing wave parametric wall panel that creates dynamic visual environments. A seamless blend of modern design and CNC craftsmanship.",
      image: "/images/products/pw001.png",
      features: ["Parametric wave design", "3D visual depth", "Modern aesthetics", "Custom dimensions"],
    },
    {
      id: "param-wall-002",
      sku: "PW002",
      name: "Mountain Terrain Panel",
      category: "parametric-carvings",
      materials: ["MDF", "Wood", "Acrylic"],
      description: "Topographic mountain terrain pattern for stunning feature walls in luxury interiors.",
      image: "/images/products/pw002.png",
      features: ["Topographic design", "Deep carving depth", "Premium finish", "Statement piece"],
    },
    {
      id: "carved-door-001",
      sku: "CD001",
      name: "Classic Carved Door Panel",
      category: "parametric-carvings",
      materials: ["Wood", "MDF"],
      description: "Elegantly carved interior door panel with classic motifs, adding luxury to any doorway.",
      image: "/images/products/cd001.png",
      features: ["Classic motifs", "Deep relief carving", "Smooth finish", "Custom fit"],
    },

    // ── CNC Machines ──
    {
      id: "cnc-desktop",
      sku: "CNC-DT01",
      name: "Desktop CNC Router",
      category: "cnc-machines",
      description: "Compact desktop CNC router ideal for small workshops, hobbyists, and educational institutions. High precision in a small footprint.",
      image: "/images/products/cnc-desktop.png",
      specs: {
        workArea: "600 × 400 mm",
        spindlePower: "1.5 kW",
        spindleSpeed: "24,000 RPM",
        precision: "±0.05 mm",
      },
      features: ["Compact footprint", "High precision", "Easy to operate", "Ideal for training"],
    },
    {
      id: "cnc-4x4",
      sku: "CNC-4X4",
      name: "4×4 CNC Router",
      category: "cnc-machines",
      description: "Mid-range CNC router with 4×4 ft working area, suitable for small to medium production runs in wood, acrylic, and composites.",
      image: "/images/products/cnc-4x4.png",
      specs: {
        workArea: "1220 × 1220 mm",
        spindlePower: "3.0 kW",
        spindleSpeed: "24,000 RPM",
        precision: "±0.03 mm",
      },
      features: ["Medium work area", "Versatile cutting", "Robust frame", "Production ready"],
    },
    {
      id: "cnc-8x4",
      sku: "CNC-8X4",
      name: "8×4 CNC Router",
      category: "cnc-machines",
      description: "Full-size industrial CNC router with 8×4 ft working area for large-format cutting and carving operations.",
      image: "/images/products/cnc-8x4.png",
      specs: {
        workArea: "2440 × 1220 mm",
        spindlePower: "5.5 kW",
        spindleSpeed: "24,000 RPM",
        precision: "±0.02 mm",
      },
      features: ["Full-sheet capacity", "Industrial grade", "High-speed cutting", "Vacuum table"],
    },
    {
      id: "cnc-industrial",
      sku: "CNC-IND01",
      name: "Industrial CNC Router",
      category: "cnc-machines",
      description: "Heavy-duty industrial CNC router designed for high-volume production environments with automatic tool changing capabilities.",
      image: "/images/products/cnc-industrial.png",
      specs: {
        workArea: "3000 × 2000 mm",
        spindlePower: "9.0 kW",
        spindleSpeed: "24,000 RPM",
        precision: "±0.01 mm",
      },
      features: ["Auto tool changer", "Heavy-duty frame", "Dust collection", "High volume production"],
    },
    {
      id: "3d-printer-large",
      sku: "3DP-LF01",
      name: "Large Format 3D Printer",
      category: "cnc-machines",
      description: "Industrial large-format 3D printer for rapid prototyping and production of complex geometries.",
      image: "/images/products/3d-printer-large.png",
      specs: {
        buildVolume: "1000 × 1000 × 500 mm",
        layerResolution: "0.1 – 0.5 mm",
        materials: "PLA, ABS, PETG, Nylon",
        printSpeed: "150 mm/s",
      },
      features: ["Large build volume", "Multi-material support", "Enclosed chamber", "Remote monitoring"],
    },
    {
      id: "cnc-laser",
      sku: "CNC-LS01",
      name: "CNC Laser Machine",
      category: "cnc-machines",
      description: "High-precision CNC laser cutting and engraving machine for metal, wood, acrylic, and leather applications.",
      image: "/images/products/cnc-laser.png",
      specs: {
        workArea: "1300 × 900 mm",
        laserPower: "100W CO2",
        cuttingSpeed: "400 mm/s",
        precision: "±0.01 mm",
      },
      features: ["Dual-use cutting & engraving", "High speed", "Auto focus", "Red dot positioning"],
    },
  ],

  // ── Custom Solutions Process ──────────────────────────────
  customProcess: [
    { step: 1, title: "Consultation", description: "Discuss your requirements, vision, and project scope with our engineering team.", icon: "MessageSquare" },
    { step: 2, title: "Design", description: "Our CAD/CAM experts create detailed technical drawings and 3D models for approval.", icon: "PenTool" },
    { step: 3, title: "Engineering", description: "Precision engineering with material selection and structural analysis.", icon: "Settings" },
    { step: 4, title: "Manufacturing", description: "State-of-the-art CNC manufacturing with rigorous quality control.", icon: "Factory" },
    { step: 5, title: "Testing", description: "Comprehensive testing and quality assurance before delivery.", icon: "CheckCircle" },
    { step: 6, title: "Delivery", description: "Safe packaging and timely delivery to your location.", icon: "Truck" },
    { step: 7, title: "Support", description: "Ongoing technical support and maintenance assistance.", icon: "Headphones" },
  ],

  // ── Design Gallery Categories ─────────────────────────────
  designCategories: [
    { id: "jali", label: "Jali Designs" },
    { id: "temple-jali", label: "Temple Jali Designs" },
    { id: "parametric", label: "Parametric Designs" },
    { id: "carved-panels", label: "Carved Panels" },
    { id: "engraving", label: "Engraving Designs" },
    { id: "furniture", label: "Furniture Designs" },
    { id: "decorative", label: "Decorative Panels" },
    { id: "rotational", label: "Rotational Designs" },
  ],

  // ── Training Programs ─────────────────────────────────────
  trainingPrograms: [
    {
      id: "cnc-operator",
      title: "CNC Operator Training",
      duration: "3 Months",
      mode: "Hands-on / In-person",
      description: "Comprehensive training on CNC machine operation, setup, maintenance, and safety protocols.",
      curriculum: [
        "CNC Machine Fundamentals",
        "Machine Setup & Calibration",
        "Material Handling & Selection",
        "Tool Selection & Maintenance",
        "Machine Operation & Safety",
        "Quality Control & Inspection",
        "Troubleshooting & Maintenance",
        "Live Project Work",
      ],
      certification: "AVIKA Certified CNC Operator",
      icon: "Wrench",
    },
    {
      id: "cad-training",
      title: "CAD Training",
      duration: "2 Months",
      mode: "Classroom + Lab",
      description: "Master industry-standard CAD software for design and drafting in manufacturing applications.",
      curriculum: [
        "AutoCAD 2D & 3D Fundamentals",
        "Fusion 360 for Manufacturing",
        "SolidWorks Essentials",
        "Technical Drawing Standards",
        "Assembly Design",
        "Sheet Metal Design",
        "Design for Manufacturing (DFM)",
        "Project Work",
      ],
      certification: "AVIKA Certified CAD Designer",
      icon: "Monitor",
    },
    {
      id: "cam-training",
      title: "CAM Training",
      duration: "2 Months",
      mode: "Classroom + Lab",
      description: "Learn toolpath programming, CNC operations, and CAM software for production workflows.",
      curriculum: [
        "CAM Software Fundamentals",
        "Toolpath Generation",
        "2D & 3D Machining Strategies",
        "Post Processing",
        "G-Code & M-Code",
        "Simulation & Verification",
        "Optimization Techniques",
        "Live Machine Projects",
      ],
      certification: "AVIKA Certified CAM Programmer",
      icon: "Cpu",
    },
    {
      id: "industrial-internship",
      title: "Industrial Internship",
      duration: "6 Months",
      mode: "Full-time On-site",
      description: "Real-world industry exposure with live projects, mentorship, and hands-on manufacturing experience.",
      curriculum: [
        "Industry Orientation",
        "Live Manufacturing Projects",
        "Machine Operation Experience",
        "Quality Assurance Practices",
        "Design & Engineering Workflow",
        "Client Project Participation",
        "Final Capstone Project",
        "Industry Certification",
      ],
      certification: "AVIKA Industrial Internship Certificate",
      icon: "GraduationCap",
    },
  ],

  // ── Testimonials ──────────────────────────────────────────
  testimonials: [
    {
      id: 1,
      name: "Rajesh Kumar",
      role: "Interior Designer, Ranchi",
      content: "AVIKA's jali partitions transformed our client's living space. The precision of CNC cutting and the quality of MDF panels exceeded our expectations. Truly professional work.",
      rating: 5,
    },
    {
      id: 2,
      name: "Priya Sharma",
      role: "Architect, Kolkata",
      content: "We've been sourcing parametric wall panels from AVIKA for over a year. Their design capability and consistent quality make them our go-to partner for premium interiors.",
      rating: 5,
    },
    {
      id: 3,
      name: "Amit Verma",
      role: "Furniture Manufacturer, Patna",
      content: "The 8×4 CNC router I purchased from AVIKA has been running flawlessly. Their training and after-sales support are exceptional. Highly recommend for any workshop.",
      rating: 5,
    },
    {
      id: 4,
      name: "Sunita Devi",
      role: "Homeowner, Ranchi",
      content: "Our home temple crafted by AVIKA is absolutely beautiful. The intricate carvings and attention to detail reflect true artistry. A perfect blend of tradition and technology.",
      rating: 5,
    },
    {
      id: 5,
      name: "Vikram Singh",
      role: "CNC Operator Graduate",
      content: "The CNC training program at AVIKA gave me hands-on experience with real machines and live projects. I secured a job within a month of completing the course.",
      rating: 5,
    },
    {
      id: 6,
      name: "Deepak Mahto",
      role: "Workshop Owner, Jamshedpur",
      content: "AVIKA's custom CNC solutions helped us automate our production line. Their engineering team understood our exact requirements and delivered on time.",
      rating: 4,
    },
  ],

  // ── FAQ ───────────────────────────────────────────────────
  faqCategories: [
    {
      category: "Machines",
      questions: [
        {
          q: "What types of CNC machines does AVIKA manufacture?",
          a: "We manufacture Desktop CNC Routers, 4×4 CNC Routers, 8×4 CNC Routers, Industrial CNC Routers, Large Format 3D Printers, CNC Laser Machines, and CNC Turning Machines.",
        },
        {
          q: "What materials can your CNC machines cut?",
          a: "Our machines can work with MDF, HDHMR, WPC, Acrylic, ACP (Aluminum Composite Panel), solid wood, plywood, foam board, and various plastics.",
        },
        {
          q: "Do you provide machine installation and training?",
          a: "Yes, every machine purchase includes free installation at your site and comprehensive operator training to ensure smooth operations from day one.",
        },
        {
          q: "What warranty do you offer on machines?",
          a: "All our CNC machines come with a standard 1-year warranty covering mechanical and electrical components. Extended warranty plans are available.",
        },
      ],
    },
    {
      category: "Design Services",
      questions: [
        {
          q: "Can I get custom jali designs made?",
          a: "Absolutely! We specialize in custom jali designs. Share your concept or reference image, and our CAD team will create a precision design file tailored to your requirements.",
        },
        {
          q: "What file formats do you provide for CNC designs?",
          a: "We provide designs in DXF, DWG, CDR, and AI formats, compatible with all major CNC machine controllers and CAM software.",
        },
        {
          q: "What is the standard panel size for jali partitions?",
          a: "Our standard panel size is 1220 × 2440 mm (4×8 feet) in a 1:2 ratio. Custom sizes are available on request.",
        },
      ],
    },
    {
      category: "Training Programs",
      questions: [
        {
          q: "What is the duration of the CNC Operator Training?",
          a: "The CNC Operator Training program is 3 months long, covering machine fundamentals, operation, safety, and live project work with hands-on machine time.",
        },
        {
          q: "Do you provide placement assistance after training?",
          a: "Yes, we provide placement assistance to all our certified graduates. Our industry connections help students find employment in manufacturing and design firms.",
        },
        {
          q: "Can I join the internship program as a college student?",
          a: "Yes, our 6-month Industrial Internship is designed for engineering and polytechnic students seeking real-world manufacturing experience.",
        },
      ],
    },
    {
      category: "Pricing",
      questions: [
        {
          q: "How are jali panel prices determined?",
          a: "Pricing depends on the material (MDF, HDHMR, WPC, Acrylic, ACP), design complexity, panel size, and quantity. Contact us for a customized quote.",
        },
        {
          q: "Do you offer bulk discounts?",
          a: "Yes, we offer competitive pricing for bulk orders on both panels and machines. Contact our sales team with your quantity requirements.",
        },
      ],
    },
    {
      category: "Support",
      questions: [
        {
          q: "How can I contact AVIKA for support?",
          a: "You can reach us via phone at +91 9973674466 or +91 9006591064, email at info@avikamachines.com, or visit our workshop in Ranchi, Jharkhand.",
        },
        {
          q: "Do you offer after-sales support for machines?",
          a: "Yes, we provide comprehensive after-sales support including remote troubleshooting, on-site service visits, spare parts supply, and maintenance training.",
        },
      ],
    },
  ],

  // ── Blog Posts (sample) ───────────────────────────────────
  blogPosts: [
    {
      id: "choosing-right-cnc-router",
      title: "How to Choose the Right CNC Router for Your Workshop",
      excerpt: "A comprehensive guide to selecting the perfect CNC router based on your production needs, budget, and workspace.",
      category: "Buying Guides",
      date: "2025-12-15",
      readTime: "8 min",
      image: "/images/blog/cnc-router-guide.png",
    },
    {
      id: "mdf-vs-hdhmr",
      title: "MDF vs HDHMR: Which Material is Best for CNC Cutting?",
      excerpt: "Compare the properties, durability, and applications of MDF and HDHMR boards for CNC jali partitions.",
      category: "CNC Knowledge",
      date: "2025-11-28",
      readTime: "6 min",
      image: "/images/blog/mdf-vs-hdhmr.png",
    },
    {
      id: "cnc-maintenance-tips",
      title: "Essential CNC Machine Maintenance Tips for Longevity",
      excerpt: "Keep your CNC machine running at peak performance with these daily, weekly, and monthly maintenance routines.",
      category: "Maintenance Tips",
      date: "2025-11-10",
      readTime: "5 min",
      image: "/images/blog/cnc-maintenance.png",
    },
    {
      id: "parametric-design-intro",
      title: "Introduction to Parametric Design for CNC Manufacturing",
      excerpt: "Learn how parametric design is revolutionizing interior wall panels and creating stunning visual environments.",
      category: "CAD Tutorials",
      date: "2025-10-22",
      readTime: "7 min",
      image: "/images/blog/parametric-design.png",
    },
    {
      id: "jali-design-trends-2025",
      title: "Top Jali Design Trends for Modern Interiors in 2025",
      excerpt: "Explore the latest jali partition design trends that architects and interior designers are embracing this year.",
      category: "Industry News",
      date: "2025-10-05",
      readTime: "6 min",
      image: "/images/blog/jali-trends.png",
    },
    {
      id: "career-in-cnc",
      title: "Building a Career in CNC Technology: A Complete Guide",
      excerpt: "Discover the growing opportunities in CNC manufacturing and how to start your career with the right training.",
      category: "CNC Knowledge",
      date: "2025-09-18",
      readTime: "9 min",
      image: "/images/blog/career-cnc.png",
    },
  ],

  // ── Career Openings ───────────────────────────────────────
  careers: [
    {
      id: "cnc-operator",
      title: "CNC Machine Operator",
      type: "Full-time",
      location: "Ranchi, Jharkhand",
      description: "Operate and maintain CNC router machines for production of jali panels, temple panels, and custom designs.",
      requirements: ["Experience with CNC machines", "Knowledge of G-Code", "Attention to detail", "Physical fitness"],
    },
    {
      id: "cad-designer",
      title: "CAD/CAM Designer",
      type: "Full-time",
      location: "Ranchi, Jharkhand",
      description: "Create technical designs and toolpath programs for CNC manufacturing projects using AutoCAD and Fusion 360.",
      requirements: ["Proficiency in AutoCAD & Fusion 360", "Understanding of CNC manufacturing", "Creative design skills", "2+ years experience"],
    },
    {
      id: "sales-exec",
      title: "Sales Executive",
      type: "Full-time",
      location: "Ranchi, Jharkhand",
      description: "Drive sales of CNC machines and design services to architects, interior designers, and manufacturers.",
      requirements: ["Sales experience in industrial products", "Strong communication skills", "Willingness to travel", "Technical aptitude"],
    },
    {
      id: "intern-engineering",
      title: "Engineering Intern",
      type: "Internship (6 months)",
      location: "Ranchi, Jharkhand",
      description: "Gain hands-on experience in CNC manufacturing, machine operations, and design engineering.",
      requirements: ["Engineering student (Mechanical/Manufacturing)", "Basic CAD knowledge", "Eagerness to learn", "Available for 6 months"],
    },
  ],

  // ── Portfolio Projects ────────────────────────────────────
  portfolioProjects: [
    {
      id: "hotel-lobby-jali",
      title: "Hotel Lobby Jali Installation",
      category: "Commercial",
      description: "Large-scale jali partition installation at a 5-star hotel lobby in Kolkata, featuring custom geometric patterns in HDHMR.",
      image: "/images/portfolio/hotel-lobby.png",
    },
    {
      id: "residence-temple",
      title: "Luxury Residence Home Temple",
      category: "Residential",
      description: "Custom CNC-carved home temple with intricate traditional motifs for a luxury residence in Ranchi.",
      image: "/images/portfolio/residence-temple.png",
    },
    {
      id: "office-parametric",
      title: "Corporate Office Parametric Wall",
      category: "Commercial",
      description: "Full-wall parametric panel installation at a tech company office, creating a dynamic visual statement.",
      image: "/images/portfolio/office-parametric.png",
    },
    {
      id: "restaurant-decor",
      title: "Restaurant Interior Design",
      category: "Commercial",
      description: "Complete interior panel design and installation for a premium restaurant, including ceiling panels and wall cladding.",
      image: "/images/portfolio/restaurant-decor.png",
    },
    {
      id: "machine-installation",
      title: "8×4 CNC Router Installation",
      category: "Machine Installation",
      description: "Successful installation and commissioning of an 8×4 CNC router at a furniture manufacturing unit in Patna.",
      image: "/images/portfolio/machine-install.png",
    },
    {
      id: "training-batch",
      title: "CNC Training Batch Graduation",
      category: "Training",
      description: "Successful completion of a 30-student CNC operator training batch with 100% placement rate.",
      image: "/images/portfolio/training-batch.png",
    },
  ],

  // ── Materials Info ────────────────────────────────────────
  materials: [
    { id: "mdf", name: "MDF", fullName: "Medium Density Fiberboard", description: "Versatile, smooth surface, ideal for intricate CNC cutting and painting." },
    { id: "hdhmr", name: "HDHMR", fullName: "High Density High Moisture Resistant Board", description: "Superior moisture resistance, durable for humid environments." },
    { id: "wpc", name: "WPC", fullName: "Wood Plastic Composite", description: "Waterproof, termite-proof, ideal for outdoor and wet area applications." },
    { id: "acrylic", name: "Acrylic", fullName: "Acrylic Sheet", description: "Transparent or colored, perfect for decorative panels with backlighting." },
    { id: "acp", name: "ACP", fullName: "Aluminum Composite Panel", description: "Lightweight, weather-resistant, ideal for exterior cladding and signage." },
  ],
};

export type SiteConfig = typeof siteConfig;
