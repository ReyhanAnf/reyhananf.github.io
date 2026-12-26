export const TECH = {
    javascript : {
        name: "JavaScript",
        image: "/tech/javascript.svg",
        size: "16"
    },
    nodejs : {
        name: "Node.js",
        image: "/tech/nodejs.png",
        size: "20"
    },
    reactjs : {
        name: "React",
        image: "/tech/reactjs.svg",
        size: "16"
    },
    nextjs : {
        name: "Next.js",
        image: "/tech/next.svg",
        size: "26"
    },
    vuejs : {
        name: "VueJs",
        image: "/tech/vuejs.svg",
        size: "16"
    },
    php : {
        name: "PHP",
        image: "/tech/php.png",
        size: "18"
    },
    laravel : {
        name: "Laravel",
        image: "/tech/laravel.svg",
        size: "18"
    },
    python : {
        name: "Python",
        image: "/tech/python.svg",
        size: "20"
    },
    django : {
        name: "Django",
        image: "/tech/django.svg",
        size: "16"
    },
    flask : {
        name: "Flask",
        image: "/tech/flask.svg",
        size: "16"
    },
    gin : {
        name: "Gin",
        image: "/tech/go-mask.svg",
        size: "16"
    },
    go : {
        name: "Go",
        image: "/tech/go.svg",
        size: "16"
    },
    tensorflow : {
        name: "Tensorflow",
        image: "/tech/tensorflow.svg",
        size: "16"
    },
    mysql : {
        name: "MySQL",
        image: "/tech/mysql.svg",
        size: "16"
    },
    postgresql : {
        name: "PostgreSQL",
        image: "/tech/postgresql.svg",
        size: "16"
    },
    tailwind : {
        name: "Tailwind CSS",
        image: "/tech/tailwind.svg",
        size: "16"
    },
    shadcn : {
        name: "Shadcn/UI",
        image: "/tech/shadcn.svg",
        size: "16"
    },
    aceternity : {
        name: "Aceternity UI",
        image: "/tech/aceternity.png",
        size: "16"
    },
    bootstrap : {
        name: "Bootstrap",
        image: "/tech/bootstrap.svg",
        size: "16"
    },
    docker : {
        name: "Docker",
        image: "/tech/docker.svg",
        size: "16"
    },
    git : {
        name: "Git",
        image: "/tech/git.svg",
        size: "16"
    },
    ml : {
        name: "Machine Learning",
        image: "/tech/ml.svg",
        size: "16"
    },
    design : {
        name: "Desain Grafis",
        image: "/tech/design.svg",
        size: "16"
    },
}

export const SOFTWARE = {
    word : {
        name: "Microsoft Word",
        image: "/tech/word.svg",
        size: "16"
    },
    powerpoint : {
        name: "Microsoft PowerPoint",
        image: "/tech/powerpoint.svg",
        size: "16"
    },
    excel : {
        name: "Microsoft Excel",
        image: "/tech/excel.svg",
        size: "16"
    },
    photoshop : {
        name: "Adobe Photoshop",
        image: "/tech/photoshop.svg",
        size: "16"
    },
    illustrator : {
        name: "Adobe Illustrator",
        image: "/tech/illustrator.svg",
        size: "16"
    },
    aftereffects : {
        name: "Adobe After Effects",
        image: "/tech/aftereffects.svg",
        size: "16"
    },
    inkscape : {
        name: "Inkscape",
        image: "/tech/inkscape.svg",
        size: "16"
    },
    canva : {
        name: "Canva",
        image: "/tech/canva.svg",
        size: "16"
    },
    capcut : {
        name: "Capcut",
        image: "/tech/capcut.svg",
        size: "16"
    },
}

export const PROJECT = [
    {
        title: "Talents Mapping",
        description : "A multi-tenant platform for learning and talent development, with training modules, document verification, and analytics dashboards.",
        image: "/project/talentsmapping.png",
        tech: [TECH.laravel, TECH.nextjs, TECH.tailwind, TECH.mysql],
        category: "fullstack",
        source: "#",
        link: "https://talentsmapping.id"
    },
    {
        title: "KMO Publishing",
        description : "An AI-assisted self-publishing platform for Indonesian authors, turning raw manuscripts into print-ready books with AI editing, cover generation, automated layout, and print-on-demand ordering.",
        image: "/project/kmo-publishing.jpg",
        tech: [TECH.laravel, TECH.tailwind, TECH.mysql],
        category: "fullstack",
        source: "#",
        link: "https://publish.kmoapp.id"
    },
    {
        title: "Rima Craft",
        description : "An online storefront and financial information system (SIMKURING) for handcrafted Nusantara woven goods from Rajapolah, featuring catalog filtering, stock status, and workshop storytelling.",
        image: "/project/rimacraft.jpg",
        tech: [TECH.laravel, TECH.tailwind, TECH.mysql],
        category: "fullstack",
        source: "#",
        link: "https://rimacraft.com"
    },
    {
        title: "EduTrack",
        description : "A collaborative study platform with AI-powered quizzes, flashcards, and note summaries. Built to make learning together easier.",
        image: "/project/edutrack.png",
        tech: [TECH.laravel, TECH.reactjs, TECH.tailwind, TECH.mysql],
        category: "fullstack",
        source: "#",
        link: "https://edutrack.enjoydewata.com"
    },
    {
        title: "Yasiin.id Registration System",
        description : "An event registration system with QR check-in, WhatsApp notifications, and attendance analytics to keep events running smoothly.",
        image: "/project/yasiin.png",
        tech: [TECH.laravel, TECH.javascript, TECH.tailwind],
        category: "fullstack",
        source: "#",
        link: "https://yasiin.id"
    },
    {
        title: "Eko Berseka",
        description : "An integrated waste bank management system for inventory, customer transactions, cash flow, and reporting.",
        image: "/project/ekoberseka.png",
        tech: [TECH.laravel, TECH.vuejs, TECH.tailwind, TECH.mysql],
        category: "fullstack",
        source: "#",
        link: "https://ekoberseka.com"
    },
    {
        title: "Desa Wisata Taraju",
        description : "A tourism booking platform connecting tour packages, reservations, digital vouchers, and QR ticket scanning.",
        image: "/project/dewata.png",
        tech: [TECH.laravel, TECH.vuejs, TECH.tailwind, TECH.mysql],
        category: "fullstack",
        source: "#",
        link: "https://enjoydewata.com"
    },
    // {
    //     title: "Rinfonet Blog",
    //     description : "Managed and developed SEO-optimized blog focusing on wireless technology articles and monetization via Google AdSense.",
    //     image: "none",
    //     tech: [TECH.nextjs, TECH.tailwind],
    //     category: "frontend",
    //     source: "https://reyhananf.me",
    //     link: "https://reyhananf.me"
    // },
]

export const EXPERIMENT = [
        {
        title: "Muslim Goodness",
        description : "Web Application to collect goodness in every Muslim through digital platform",
        image: "/project/muslim_ayah.png",
        tech: [TECH.nextjs],
        category: "fullstack",
        source: "https://github.com/ReyhanAnf/goodness",
        link: "https://muslim-goodness.vercel.app/"
    },
    {
        title: "Predict News",
        description : "App For Predict Fake News Using News URL",
        image: "/project/predictnews.png",
        tech: [TECH.django, TECH.tensorflow, TECH.python],
        category: "fullstack",
        source: "https://github.com/ReyhanAnf/sixtas-sortcut",
        link: "#"
    },
    {
        title: "Undertable",
        description : "App For Social Student and Lesson Sharing",
        image: "/project/undertable.png",
        tech: [TECH.django, TECH.nextjs],
        category: "fullstack",
        source: "https://github.com/ReyhanAnf/undertable",
        link: "#"
    },
    {
        title: "Anion Kation Test",
        description : "A program to memorize the periodic table by guessing and knowing the answer from an element name. (Casual project for myself)",
        image: "/project/anionkationtest.png",
        tech: [TECH.javascript],
        category: "frontend",
        source: "https://github.com/ReyhanAnf/anionkationtest",
        link: "#"
    },
    {
        title: "CLI Image to PDF",
        description : "A command-line tool to convert images to PDF.",
        image: "/project/cli_img2pdf.png",
        tech: [TECH.python],
        category: "CLI Tool",
        source: "#",
        link: "#"
    },
    {
        title: "GUI Remove Background",
        description : "A desktop application to remove background from images.",
        image: "/project/gui_removebg.png",
        tech: [TECH.python],
        category: "Desktop App",
        source: "#",
        link: "#"
    },
]

export const PRODUCT = [
    {
        title: "Presentation - Teknologi Wireless",
        description : "Educational PowerPoint project explaining the fundamentals of wireless communication technology.",
        image: "/product/wireless.png",
        tech: [SOFTWARE.powerpoint],
        category: "presentation",
        source: "#",
        link: "#"
    },
    {
        title: "Presentation - Pusat Pertumbuhan Indonesia",
        description : "Geography presentation project about economic growth centers in Indonesia.",
        image: "/product/pusatpertumbuhan.png",
        tech: [SOFTWARE.powerpoint],
        category: "presentation",
        source: "#",
        link: "#"
    },
]

export const EXPERIENCE = [
    {
        title: "Fullstack Developer",
        company: "PT. Pandu Potensi Indonesia (Talents Mapping)",
        date: "Jan 2025 - Present",
        description: "Engineered and maintained a multi-tenant Learning Management System (LMS), automated PowerPoint result assessment generators, and role-based access control (RBAC) systems. Implemented background task scheduling (cron jobs) for automated notifications and electronic document verification workflows."
    },
    {
        title: "Web Developer",
        company: "Bank Sampah Berseka Tasikmalaya (Eko Berseka)",
        date: "Sep 2025 - Oct 2025",
        description: "Designed database architectures and developed an integrated waste inventory manager, customer transaction ledger, and real-time cash flow accounting module to optimize waste management bank operations."
    },
    {
        title: "Web Developer",
        company: "Desa Wisata Taraju",
        date: "Aug 2025 - Sep 2025",
        description: "Built a comprehensive tour booking and reservation system integrated with digital voucher distribution, booking scheduling, and a QR ticket scanning system to streamline visitor check-in."
    },
    {
        title: "Web Developer",
        company: "Yasiin.id",
        date: "Jun 2025 - Jul 2025",
        description: "Developed a rapid QR-code-based event registration platform featuring automated mass notification delivery (WhatsApp integration) via background task schedulers."
    },
    {
        title: "Freelancer Website Manager",
        company: "HM Infotech",
        date: "Sep 2024 - Oct 2024",
        description: "Configured Google AdSense deployments, executed site speed optimizations and core web vitals tuning, and managed client web properties remotely with SEO content strategies."
    },
]

export const CERTIFICATES = [
    {
        title: "Go (Basic)",
        issuer: "HackerRank",
        date: "May 2024",
        image: "/certificates/go-basic.png",
        link: "#"
    },
    {
        title: "React (Basic)",
        issuer: "HackerRank",
        date: "Jun 2024",
        image: "/certificates/react-basic.png",
        link: "#"
    }
]
