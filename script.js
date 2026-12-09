const NET_BASIC_TOPICS = [
      {
        id: 1,
        num: "01",
        color: "#00f5ff",
        colorName: "نور فیروزه‌ای • Layer 0",
        faTitle: "مفاهیم پایه و انواع شبکه‌ها",
        faDesc: "برای شناخت ساختار کلی ارتباطات. شامل تعریف LAN و WAN، توپولوژی‌های شبکه، معماری Client/Server و مفاهیم پهنای باند و تاخیر (Latency).",
        enTopic: "Networking Fundamentals & Network Topologies",
        enSummary: "Builds the foundation of how devices communicate. Covers LAN/WAN, network topologies, Client/Server architecture, bandwidth, and latency."
      },
      {
        id: 2,
        num: "02",
        color: "#38bdf8",
        colorName: "نور آبی آسمانی • Models",
        faTitle: "مدل‌های مرجع شبکه",
        faDesc: "برای درک مسیر حرکت داده و عیب‌یابی لایه‌ای. شامل ۷ لایه OSI، ۴ لایه TCP/IP، وظیفه هر لایه و فرآیند کپسوله‌سازی (Encapsulation).",
        enTopic: "OSI Model & TCP/IP Model",
        enSummary: "Essential for understanding data flow and layered troubleshooting. Covers the 7 OSI layers, 4 TCP/IP layers, and data encapsulation."
      },
      {
        id: 3,
        num: "03",
        color: "#6366f1",
        colorName: "نور نیلی • Physical",
        faTitle: "رسانه‌های انتقال و تجهیزات شبکه",
        faDesc: "برای شناخت سخت‌افزار دنیای واقعی. شامل کابل‌های مسی و فیبر نوری، کارت شبکه (NIC)، هاب، سوئیچ، روتر و اکسس‌پوینت.",
        enTopic: "Network Cables & Network Devices",
        enSummary: "Helps you understand real-world physical infrastructure. Covers twisted-pair and fiber-optic cables, NICs, hubs, switches, routers, and access points."
      },
      {
        id: 4,
        num: "04",
        color: "#a855f7",
        colorName: "نور بنفش الکتریک • Layer 2",
        faTitle: "لایه دوم و سوئیچینگ",
        faDesc: "برای مدیریت ارتباط در شبکه محلی. شامل آدرس MAC، پروتکل ARP، جدول سوئیچ، جداسازی با VLAN و جلوگیری از حلقه (STP).",
        enTopic: "Layer 2 Switching, MAC Address, ARP & VLAN",
        enSummary: "Needed to manage local network traffic efficiently. Covers MAC addresses, ARP, switch tables, VLAN segmentation, and Spanning Tree Protocol (STP)."
      },
      {
        id: 5,
        num: "05",
        color: "#e879f9",
        colorName: "نور ارغوانی • Addressing",
        faTitle: "آدرس‌دهی IP و ساب‌نتینگ",
        faDesc: "ستون فقرات شبکه برای تقسیم‌بندی و آدرس‌دهی دستگاه‌ها. شامل تفاوت IPv4 و IPv6، IP خصوصی و عمومی، Subnet Mask، CIDR و محاسبه ساب‌نت.",
        enTopic: "IPv4/IPv6 Addressing, Subnetting & CIDR",
        enSummary: "The backbone of device identification and network division. Covers IPv4 vs. IPv6, public/private IPs, subnet masks, CIDR notation, and subnet calculations."
      },
      {
        id: 6,
        num: "06",
        color: "#ec4899",
        colorName: "نور سرخابی • Layer 3",
        faTitle: "مسیریابی شبکه",
        faDesc: "برای برقراری ارتباط بین شبکه‌های مختلف و اینترنت. شامل جدول مسیریابی، Default Gateway، مسیریابی ایستا و آشنایی با پروتکل‌های پویا مثل OSPF.",
        enTopic: "IP Routing: Static Routing & Dynamic Routing",
        enSummary: "Enables communication between different networks and the internet. Covers routing tables, default gateways, static routing, and dynamic protocols like OSPF."
      },
      {
        id: 7,
        num: "07",
        color: "#fb7185",
        colorName: "نور رز مرجانی • Layer 4",
        faTitle: "لایه انتقال و پورت‌ها",
        faDesc: "برای درک ارسال مطمئن یا سریع داده‌ها بین برنامه‌ها. شامل تفاوت TCP و UDP، فرآیند Three-Way Handshake و پورت‌های معروف (مثل 80، 443، 22).",
        enTopic: "TCP vs UDP & Common Network Ports",
        enSummary: "Explains reliable versus fast data delivery between applications. Covers TCP vs. UDP, the Three-Way Handshake, and well-known ports (80, 443, 22)."
      },
      {
        id: 8,
        num: "08",
        color: "#f97316",
        colorName: "نور نارنجی نئونی • Core Services",
        faTitle: "سرویس‌های حیاتی شبکه",
        faDesc: "بدون این دو، شبکه عملاً غیرقابل استفاده است. شامل تخصیص خودکار IP توسط DHCP و تبدیل نام دامنه به آدرس IP توسط DNS.",
        enTopic: "How DNS & DHCP Work",
        enSummary: "Core services that make networks usable. Covers automatic IP assignment via DHCP and translating domain names into IP addresses via DNS."
      },
      {
        id: 9,
        num: "09",
        color: "#facc15",
        colorName: "نور طلایی کهربایی • Translation",
        faTitle: "ترجمه آدرس شبکه",
        faDesc: "برای اتصال شبکه‌های داخلی به اینترنت با کمبود IPv4. شامل تبدیل IP خصوصی به عمومی، انواع NAT و نحوه کار Port Forwarding.",
        enTopic: "NAT, PAT & Port Forwarding",
        enSummary: "Connects private networks to the internet despite IPv4 limits. Covers translating private IPs to public IPs, NAT types, and port forwarding."
      },
      {
        id: 10,
        num: "10",
        color: "#a3e635",
        colorName: "نور لیمویی درخشان • Layer 7",
        faTitle: "پروتکل‌های لایه کاربرد",
        faDesc: "برای درک سرویس‌های روزمره و دنیای DevOps. شامل نحوه کار وب (HTTP/HTTPS)، اتصال امن به سرور (SSH)، انتقال فایل (FTP) و رمزنگاری TLS/SSL.",
        enTopic: "Application Layer Protocols: HTTP/HTTPS, SSH, FTP & TLS",
        enSummary: "Crucial for daily services and DevOps workflows. Covers web traffic (HTTP/HTTPS), secure remote access (SSH), file transfer (FTP), and TLS/SSL encryption."
      },
      {
        id: 11,
        num: "11",
        color: "#22c55e",
        colorName: "نور زمردی • Wireless",
        faTitle: "شبکه‌های بی‌سیم",
        faDesc: "برای راه‌اندازی و عیب‌یابی ارتباطات بدون کابل. شامل استانداردهای Wi-Fi، باندهای فرکانسی ۲.۴ و ۵ گیگاهرتز، کانال‌ها و امنیت WPA2/WPA3.",
        enTopic: "Wireless Networking & Wi-Fi Standards",
        enSummary: "Required for setting up and troubleshooting cable-free networks. Covers Wi-Fi standards, 2.4GHz/5GHz frequency bands, channels, and WPA2/WPA3 security."
      },
      {
        id: 12,
        num: "12",
        color: "#14b8a6",
        colorName: "نور سبز آبی • Security",
        faTitle: "مبانی امنیت شبکه",
        faDesc: "برای محافظت از زیرساخت در برابر حملات. شامل نحوه کار فایروال، قوانین دسترسی (ACL)، مفهوم VPN و آشنایی با حملات رایج مثل DDoS.",
        enTopic: "Network Security Basics: Firewall, ACL & VPN",
        enSummary: "Essential for protecting infrastructure from threats. Covers firewalls, Access Control Lists (ACLs), VPN concepts, and common attacks like DDoS."
      },
      {
        id: 13,
        num: "13",
        color: "#ff3b6b",
        colorName: "نور یاقوتی لیزری • Diagnostics",
        faTitle: "ابزارها و عیب‌یابی شبکه",
        faDesc: "مهم‌ترین مهارت بازار کار برای پیدا کردن سریع مشکل. شامل کار با ping، traceroute، nslookup، netstat و تحلیل ترافیک شبکه با Wireshark.",
        enTopic: "Network Troubleshooting Tools & Wireshark Basics",
        enSummary: "The most valuable job skill for diagnosing network issues quickly. Covers ping, traceroute, nslookup, netstat, and packet analysis with Wireshark."
      }
    ];

    const LINUX_BASIC_TOPICS = [
      {
        id: 1,
        num: "01",
        color: "#f59e0b",
        colorName: "نور کهربایی • Intro",
        faTitle: "آشنایی با لینوکس و انتخاب توزیع",
        faDesc: "شناخت هسته لینوکس (Kernel)، تفاوت آن با سیستم‌عامل، مفهوم متن‌باز (Open Source) و مقایسه توزیع‌های محبوب مانند Ubuntu، Debian، Fedora و Arch.",
        enTopic: "Linux Introduction & Distributions",
        enSummary: "Understand the Linux kernel, open-source ecosystem, and how popular distributions like Ubuntu, Debian, Fedora, and Arch differ."
      },
      {
        id: 2,
        num: "02",
        color: "#fb923c",
        colorName: "نور نارنجی • Setup",
        faTitle: "نصب لینوکس (VM، WSL و Dual-Boot)",
        faDesc: "روش‌های راه‌اندازی لینوکس برای تمرین و کار واقعی: نصب در ماشین مجازی (VirtualBox/VMware)، استفاده از WSL2 در ویندوز، ساخت فلش بوتیبل (Live USB) و آشنایی با پارتیشن‌بندی.",
        enTopic: "Installing Linux (VM, WSL & Dual-Boot)",
        enSummary: "Set up Linux safely via VirtualBox/VMware, Windows WSL2, or a bootable Live USB, and understand basic disk partitioning."
      },
      {
        id: 3,
        num: "03",
        color: "#f43f5e",
        colorName: "نور قرمز مرجانی • Shell",
        faTitle: "آشنایی با ترمینال و شل (Bash / Zsh)",
        faDesc: "نحوه کار با خط فرمان، ساختار دستورات (Command، Option، Argument)، تکمیل خودکار با Tab، تاریخچه دستورات (history) و میانبرهای کلیدی مثل Ctrl+C، Ctrl+L و Ctrl+R.",
        enTopic: "Terminal & Shell Basics (Bash / Zsh)",
        enSummary: "Master the command line: command syntax (options & arguments), Tab auto-completion, command history, and essential keyboard shortcuts."
      },
      {
        id: 4,
        num: "04",
        color: "#ec4899",
        colorName: "نور سرخابی • Filesystem",
        faTitle: "ساختار فایل‌سیستم لینوکس (FHS)",
        faDesc: "آشنایی با درخت دایرکتوری لینوکس از ریشه (/) و نقش پوشه‌های کلیدی مانند /home، /etc، /var، /usr، /bin، /tmp و /root.",
        enTopic: "Linux Filesystem Hierarchy (FHS)",
        enSummary: "Learn the Linux directory tree starting from root (/) and the purpose of /home, /etc, /var, /usr, /bin, /tmp, and /root."
      },
      {
        id: 5,
        num: "05",
        color: "#d946ef",
        colorName: "نور بنفش روشن • Navigation",
        faTitle: "جابجایی در ترمینال و مشاهده مسیرها",
        faDesc: "حرکت سریع بین پوشه‌ها با دستورات pwd، cd و ls، درک مسیر مطلق (Absolute) و نسبی (Relative)، کار با نمادهای ~، . و .. و مشاهده فایل‌های مخفی (ls -la).",
        enTopic: "Terminal Navigation (pwd, cd, ls)",
        enSummary: "Navigate directories fluently using pwd, cd, and ls; master absolute vs. relative paths, ~, ., .., and hidden files."
      },
      {
        id: 6,
        num: "06",
        color: "#a855f7",
        colorName: "نور بنفش • Files",
        faTitle: "ساخت، کپی، انتقال و حذف فایل و پوشه",
        faDesc: "مدیریت روزمره فایل‌ها و دایرکتوری‌ها با touch، mkdir -p، cp -r، mv (انتقال و تغییر نام) و rm -rf با رعایت نکات ایمنی.",
        enTopic: "Creating, Copying, Moving & Deleting Files",
        enSummary: "Manage files and folders daily with touch, mkdir, cp, mv (move/rename), and rm while avoiding destructive mistakes."
      },
      {
        id: 7,
        num: "07",
        color: "#8b5cf6",
        colorName: "نور ارغوانی • Reading",
        faTitle: "مشاهده و خواندن محتوای فایل‌ها",
        faDesc: "خواندن فایل‌های متنی و لاگ‌ها بدون باز کردن ویرایشگر، با استفاده از cat، less، more، head، tail، پایش زنده با tail -f و شمارش خطوط با wc.",
        enTopic: "Viewing & Reading File Contents",
        enSummary: "Inspect text files and live logs efficiently using cat, less, head, tail, tail -f, and wc."
      },
      {
        id: 8,
        num: "08",
        color: "#6366f1",
        colorName: "نور نیلی • Editors",
        faTitle: "ویرایشگرهای متن در ترمینال (Nano و Vim)",
        faDesc: "ویرایش فایل‌های تنظیمات مستقیم داخل ترمینال: کار سریع با nano و آشنایی با حالت‌های اصلی vim (Normal، Insert، Command) برای ویرایش و ذخیره.",
        enTopic: "Terminal Text Editors (Nano & Vim)",
        enSummary: "Edit configuration files directly in the terminal using nano and essential vim modes (Normal, Insert, Command)."
      },
      {
        id: 9,
        num: "09",
        color: "#3b82f6",
        colorName: "نور آبی • Search",
        faTitle: "جستجو در فایل‌ها و سیستم (grep و find)",
        faDesc: "پیدا کردن سریع فایل‌ها با find و locate، جستجوی متن داخل فایل‌ها با grep و پیدا کردن مسیر دستورات با which و whereis.",
        enTopic: "Searching Files & Text (find & grep)",
        enSummary: "Locate files with find and locate, search text patterns inside files with grep, and inspect binaries with which."
      },
      {
        id: 10,
        num: "10",
        color: "#0ea5e9",
        colorName: "نور آبی آسمانی • Pipes",
        faTitle: "هدایت ورودی/خروجی و پایپ (Pipes)",
        faDesc: "ترکیب دستورات برای ساخت جریان‌های کاری قدرتمند: آشنایی با stdin/stdout/stderr، عملگرهای >، >>، <، 2>، پایپ (|) و دستور tee.",
        enTopic: "I/O Redirection & Pipes",
        enSummary: "Chain commands together using stdin/stdout/stderr, redirection operators (>, >>, <, 2>), pipes (|), and tee."
      },
      {
        id: 11,
        num: "11",
        color: "#06b6d4",
        colorName: "نور فیروزه‌ای • Users",
        faTitle: "کاربران، گروه‌ها و دسترسی sudo",
        faDesc: "مدیریت حساب‌های کاربری و دسترسی ریشه: دستورات whoami، id، su، sudo، useradd، passwd و شناخت فایل‌های /etc/passwd و /etc/group.",
        enTopic: "Users, Groups & Sudo Privileges",
        enSummary: "Manage user accounts and root privileges with whoami, id, su, sudo, useradd, passwd, /etc/passwd, and /etc/group."
      },
      {
        id: 12,
        num: "12",
        color: "#14b8a6",
        colorName: "نور سبز آبی • Permissions",
        faTitle: "مجوزها و مالکیت فایل‌ها (Permissions)",
        faDesc: "درک دسترسی‌های خواندن، نوشتن و اجرا (rwx) برای مالک، گروه و سایرین، و تغییر آن‌ها با chmod (عددی و نمادین)، chown و chgrp.",
        enTopic: "File Permissions & Ownership (chmod / chown)",
        enSummary: "Understand rwx permissions for owner, group, and others, and modify them with chmod (numeric & symbolic) and chown."
      },
      {
        id: 13,
        num: "13",
        color: "#10b981",
        colorName: "نور زمردی • Packages",
        faTitle: "مدیریت بسته‌ها و نصب نرم‌افزار",
        faDesc: "نصب، به‌روزرسانی و حذف نرم‌افزارها از مخازن رسمی با مدیر بسته‌هایی مثل apt (در اوبونتو/دبیان) یا dnf و pacman.",
        enTopic: "Package Management (apt / dnf / pacman)",
        enSummary: "Install, update, upgrade, and remove software packages from official repositories using apt, dnf, or pacman."
      },
      {
        id: 14,
        num: "14",
        color: "#22c55e",
        colorName: "نور سبز • Archives",
        faTitle: "فشرده‌سازی و آرشیو فایل‌ها",
        faDesc: "ساخت و استخراج فایل‌های آرشیو و فشرده برای بکاپ‌گیری و انتقال داده با دستورات tar، gzip، gunzip، zip و unzip.",
        enTopic: "Archiving & Compression (tar, gzip, zip)",
        enSummary: "Create and extract compressed archives for backups and file transfers using tar, gzip, gunzip, zip, and unzip."
      },
      {
        id: 15,
        num: "15",
        color: "#84cc16",
        colorName: "نور لیمویی • Processes",
        faTitle: "مدیریت پروسه‌ها و منابع سیستم",
        faDesc: "مشاهده و کنترل برنامه‌های در حال اجرا و بررسی مصرف منابع: ps، top، htop، kill، اجرای پس‌زمینه (bg/fg) و بررسی دیسک و رم با df، du و free.",
        enTopic: "Process & System Resource Monitoring",
        enSummary: "Monitor and control running processes and system resources using ps, top, htop, kill, bg/fg, df, du, and free."
      },
      {
        id: 16,
        num: "16",
        color: "#eab308",
        colorName: "نور طلایی • Systemd",
        faTitle: "سرویس‌ها و Systemd مقدماتی",
        faDesc: "مدیریت سرویس‌های پس‌زمینه سیستم با systemctl (وضعیت، شروع، توقف، ریستارت و فعال‌سازی در بوت) و بررسی لاگ سرویس‌ها با journalctl.",
        enTopic: "Basic Services & Systemd (systemctl)",
        enSummary: "Start, stop, restart, and enable background services with systemctl, and inspect service logs with journalctl."
      },
      {
        id: 17,
        num: "17",
        color: "#00f5ff",
        colorName: "نور نئون آبی • Net CLI",
        faTitle: "دستورات پایه شبکه در لینوکس",
        faDesc: "بررسی کارت شبکه و ارتباطات از طریق ترمینال: ip a، ping، curl، wget، مشاهده پورت‌های باز با ss و اتصال امن به سرور با ssh و scp.",
        enTopic: "Basic Linux Networking Commands",
        enSummary: "Inspect interfaces and troubleshoot connectivity from the CLI using ip a, ping, curl, wget, ss, ssh, and scp."
      },
      {
        id: 18,
        num: "18",
        color: "#38bdf8",
        colorName: "نور یخی • Help & Env",
        faTitle: "راهنماگیری و متغیرهای محیطی (man و PATH)",
        faDesc: "پیدا کردن راهنمای هر دستور با man و --help، ساخت میانبر با alias و شناخت متغیرهای محیطی مثل env، export، echo و متغیر PATH.",
        enTopic: "Getting Help & Environment Variables",
        enSummary: "Look up documentation with man and --help, create shortcuts with alias, and understand environment variables like PATH."
      }
    ];

    const QUIZ_DATA = {"network-basic":{"1":[["کدام نوع شبکه معمولاً دستگاه‌های یک خانه، دفتر کار یا یک ساختمان را به هم متصل می‌کند؟",["LAN","MAN","WAN","SAN"],0,"LAN (Local Area Network) برای پوشش یک محدوده جغرافیایی کوچک مثل خانه یا اداره طراحی شده است.","Which network type typically connects devices within a single home, office, or building?",["LAN","MAN","WAN","SAN"],"A LAN (Local Area Network) covers a small geographic area such as a home or office."],["شبکه گسترده‌ای که چند شهر یا کشور را به هم وصل می‌کند چه نام دارد؟",["LAN","WAN","CAN","PAN"],1,"WAN (Wide Area Network) شبکه‌های محلی را در فواصل جغرافیایی بسیار بزرگ به هم متصل می‌کند و اینترنت بزرگ‌ترین نمونه آن است.","What is a network that spans multiple cities or countries called?",["LAN","WAN","CAN","PAN"],"A WAN (Wide Area Network) connects networks over large geographic distances; the Internet is the largest example."],["در کدام توپولوژی شبکه همه دستگاه‌ها به یک دستگاه مرکزی (مانند سوئیچ) متصل می‌شوند؟",["حلقوی (Ring)","زنجیره‌ای","ستاره‌ای (Star)","خطی (Bus)"],2,"در توپولوژی Star تمام نودها به‌طور مستقیم به یک هاب یا سوئیچ مرکزی وصل می‌شوند.","In which network topology are all devices connected to a central device such as a switch?",["Ring","Daisy Chain","Star","Bus"],"In a Star topology, every node connects directly to a central switch or hub."],["کدام توپولوژی بیشترین افزونگی (Redundancy) و تحمل خطا را دارد؟",["Bus","Star","Ring","Full Mesh"],3,"در توپولوژی Full Mesh هر گره به تمام گره‌های دیگر لینک مستقیم دارد، بنابراین قطع یک لینک ارتباط را متوقف نمی‌کند.","Which topology provides the highest redundancy and fault tolerance?",["Bus","Star","Ring","Full Mesh"],"In a Full Mesh topology, every node connects to every other node, eliminating single points of failure."],["مهم‌ترین نقطه ضعف توپولوژی ستاره‌ای (Star) چیست؟",["نیاز به ترمیناتور در دو سر کابل","نقطه شکست واحد در دستگاه مرکزی","عدم پشتیبانی از کابل کشی اترنت","نصب بسیار پیچیده"],1,"اگر سوئیچ یا هاب مرکزی در توپولوژی Star از کار بیفتد، ارتباط تمام دستگاه‌های متصل قطع می‌شود.","What is the main weakness of a Star topology?",["Requires terminators at both ends","Single point of failure at the central device","Does not support Ethernet cabling","Extremely complex installation"],"If the central switch or hub fails in a Star topology, all connected devices lose connectivity."],["در معماری Client/Server نقش Server چیست؟",["فقط ارسال درخواست برای دریافت وب‌سایت","ارائه سرویس، منابع یا داده در پاسخ به درخواست کلاینت‌ها","ذخیره‌سازی صرفاً در حافظه کش مرورگر","تبدیل سیگنال آنالوگ به دیجیتال"],1,"سرورها به‌صورت دائمی آماده دریافت درخواست از کلاینت‌ها و ارائه سرویس‌هایی مثل وب، فایل یا دیتابیس هستند.","What is the role of a Server in a Client/Server architecture?",["Only sending requests to view websites","Providing services, resources, or data in response to client requests","Caching browser pages only","Converting analog signals to digital"],"Servers continuously listen for and respond to client requests by providing services or resources."],["کدام ویژگی شبکه همتابه‌همتا (Peer-to-Peer) را به‌درستی توصیف می‌کند؟",["وجود یک سرور مرکزی قدرتمند الزامی است","بدون آدرس IP کار می‌کند","هر دستگاه می‌تواند همزمان هم کلاینت و هم سرور باشد","فقط در شبکه‌های WAN کاربرد دارد"],2,"در شبکه P2P دستگاه‌ها به‌صورت مستقیم منابع خود را به اشتراک می‌گذارند و سرور مرکزی اختصاصی وجود ندارد.","Which statement accurately describes a Peer-to-Peer (P2P) network?",["A dedicated central server is mandatory","It operates without IP addresses","Each device can act as both a client and a server","It is only used in WANs"],"In a P2P network, devices share resources directly without relying on a dedicated central server."],["«پهنای باند» (Bandwidth) در شبکه به چه معناست؟",["مدت زمان رفت و برگشت یک بسته","طول فیزیکی کابل شبکه","حداکثر ظرفیت تئوری انتقال داده در یک کانال در واحد زمان","تعداد دستگاه‌های متصل به وای‌فای"],2,"پهنای باند بیشینه نرخ انتقال داده قابل پشتیبانی توسط یک لینک است که معمولاً با Mbps یا Gbps اندازه‌گیری می‌شود.","What does Bandwidth mean in networking?",["The round-trip time of a packet","The physical length of a network cable","The maximum theoretical data transfer capacity of a link per unit time","The number of devices connected to Wi-Fi"],"Bandwidth is the maximum theoretical capacity of a network link, typically measured in Mbps or Gbps."],["تفاوت Throughput با Bandwidth چیست؟",["هیچ تفاوتی ندارند","Throughput نرخ واقعی انتقال داده در عمل است و معمولاً کمتر یا مساوی Bandwidth است","Bandwidth با ثانیه و Throughput با متر اندازه گرفته می‌شود","Throughput همیشه دو برابر Bandwidth است"],1,"به‌دلیل سربار پروتکل‌ها، ترافیک و خطاها، نرخ واقعی انتقال داده (Throughput) معمولاً کمتر از پهنای باند اسمی است.","How does Throughput differ from Bandwidth?",["They are completely identical","Throughput is the actual achieved transfer rate, usually less than or equal to Bandwidth","Bandwidth is measured in seconds and Throughput in meters","Throughput is always double the Bandwidth"],"Due to protocol overhead, congestion, and errors, actual Throughput is typically lower than nominal Bandwidth."],["«تأخیر» (Latency) در شبکه چیست؟",["مدت زمانی که طول می‌کشد داده از مبدأ به مقصد برسد","قدرت سیگنال مودم","حجم کل فایل‌های دانلودشده در ماه","تعداد پورت‌های باز روی سرور"],0,"Latency زمان انتقال یک بسته از فرستنده به گیرنده است و معمولاً با میلی‌ثانیه (ms) بیان می‌شود.","What is Latency in networking?",["The time it takes for data to travel from source to destination","The modem's signal strength","Total volume of files downloaded per month","The number of open ports on a server"],"Latency is the travel time for data from sender to receiver, typically measured in milliseconds (ms)."],["نوسان یا تغییرپذیری در میزان تأخیر (Latency) بین بسته‌های متوالی چه نام دارد؟",["Bandwidth","Attenuation","Duplex","Jitter"],3,"Jitter به ناهماهنگی در زمان رسیدن بسته‌ها گفته می‌شود و روی تماس‌های صوتی و تصویری (VoIP) اثر منفی می‌گذارد.","What is the variation in latency between consecutive packets called?",["Bandwidth","Attenuation","Duplex","Jitter"],"Jitter is the variance in packet arrival times and negatively impacts real-time traffic like VoIP."],["اتصال یک هدفون بلوتوثی یا ساعت هوشمند به گوشی موبایل نمونه‌ای از کدام شبکه است؟",["MAN","PAN","WAN","VLAN"],1,"PAN (Personal Area Network) شبکه‌ای با برد چند متری برای دستگاه‌های شخصی یک فرد است.","Connecting Bluetooth headphones or a smartwatch to a phone is an example of which network?",["MAN","PAN","WAN","VLAN"],"A PAN (Personal Area Network) spans a few meters around an individual's personal devices."],["در ارتباط Full-Duplex چه اتفاقی می‌افتد؟",["دو طرف به‌طور همزمان می‌توانند داده ارسال و دریافت کنند","فقط پیام‌های Broadcast ارسال می‌شوند","داده فقط در یک جهت دائمی ارسال می‌شود","دو طرف به‌نوبت ارسال و دریافت می‌کنند"],0,"در حالت Full-Duplex ارسال و دریافت همزمان انجام می‌شود و برخورد (Collision) رخ نمی‌دهد.","What happens in a Full-Duplex communication link?",["Both sides can send and receive data simultaneously","Only broadcast messages are transmitted","Data flows permanently in only one direction","Both sides take turns sending and receiving"],"Full-Duplex allows simultaneous two-way transmission without collisions."],["ارتباط بی‌سیم واکی‌تاکی (که هر لحظه فقط یک نفر می‌تواند صحبت کند) نمونه‌ای از کدام حالت است؟",["Full-Duplex","Multiplex","Simplex","Half-Duplex"],3,"در Half-Duplex ارتباط دوطرفه است اما در هر لحظه فقط یک طرف می‌تواند ارسال کند.","A walkie-talkie (where only one party can talk at a time) is an example of which mode?",["Full-Duplex","Multiplex","Simplex","Half-Duplex"],"Half-Duplex supports two-way communication, but only in one direction at a time."],["کدام نمونه زیر ارتباط یک‌طرفه (Simplex) محسوب می‌شود؟",["تماس تلفنی","چت آنلاین در پیام‌رسان","اتصال سوئیچ به سرور با کابل اترنت","پخش رادیویی یا تلویزیونی سنتی"],3,"در حالت Simplex داده همیشه فقط از فرستنده به گیرنده ارسال می‌شود و کانال برگشتی وجود ندارد.","Which of the following is an example of Simplex communication?",["A phone call","Online instant messaging","Ethernet switch-to-server link","Traditional radio or TV broadcasting"],"In Simplex mode, data travels permanently in one direction from sender to receiver."],["شبکه‌ای که چند ساختمان را در سطح یک شهر به هم متصل می‌کند معمولاً چه نامیده می‌شود؟",["LAN","SAN","MAN","PAN"],2,"MAN (Metropolitan Area Network) محدوده‌ای در مقیاس یک شهر یا کلان‌شهر را پوشش می‌دهد.","A network connecting multiple buildings across a single city is typically called a:",["LAN","SAN","MAN","PAN"],"A MAN (Metropolitan Area Network) covers a city or metropolitan region."],["در توپولوژی Bus قدیمی، وظیفه ترمیناتور (Terminator) در دو انتهای کابل چیست؟",["تخصیص آدرس IP به سیستم‌ها","افزایش سرعت اینترنت","جلوگیری از بازتاب سیگنال در انتهای کابل","رمزنگاری داده‌ها"],2,"ترمیناتورها سیگنال را در دو سر کابل جذب می‌کنند تا بازتاب سیگنال باعث تداخل نشود.","In a legacy Bus topology, what is the purpose of terminators at both ends of the cable?",["Assigning IP addresses to hosts","Increasing internet speed","Preventing signal reflection at the cable ends","Encrypting data"],"Terminators absorb electrical signals at cable endpoints to prevent disruptive signal bounce."],["چرا داده‌های حجیم در شبکه به بسته‌های کوچک (Packets) تقسیم می‌شوند؟",["برای ارسال کارآمدتر، مسیریابی مستقل و ارسال مجدد فقط بخش‌های گم‌شده","برای حذف نیاز به آدرس مقصد","چون کارت شبکه بیش از یک بایت را نمی‌فهمد","برای افزایش حجم فایل"],0,"بسته‌بندی باعث استفاده اشتراکی بهتر از لینک‌ها و ارسال مجدد صرفاً بسته‌های آسیب‌دیده می‌شود.","Why is large data broken into smaller packets across a network?",["For efficient sharing of links, routing, and retransmitting only lost pieces","To remove the need for destination addresses","Because NICs only understand one byte","To increase file size"],"Packetization allows efficient bandwidth sharing and lets networks retransmit only lost packets."],["به هر دستگاهی که به شبکه متصل است و می‌تواند داده ارسال یا دریافت کند چه می‌گویند؟",["Trunk","Payload","Loop","Node (گره)"],3,"هر رایانه، گوشی، چاپگر شبکه، سوئیچ یا روتر در شبکه یک Node یا گره به شمار می‌رود.","What is any device connected to a network that can send or receive data called?",["Trunk","Payload","Loop","Node"],"Any connected device such as a PC, phone, printer, or router is called a network node."],["اگر یک دانلود با سرعت واقعی 80 Mbps انجام شود، تقریباً چند مگابایت بر ثانیه (MB/s) داده دریافت می‌شود؟",["10 MB/s","8 MB/s","640 MB/s","80 MB/s"],0,"هر بایت برابر ۸ بیت است، بنابراین 80 Mbps تقسیم بر ۸ برابر 10 MB/s می‌شود.","If a download runs at 80 Mbps, roughly how many megabytes per second (MB/s) is that?",["10 MB/s","8 MB/s","640 MB/s","80 MB/s"],"Since 1 byte equals 8 bits, dividing 80 Mbps by 8 gives 10 MB/s."]],"2":[["مدل مرجع OSI چند لایه دارد؟",["۵ لایه","۷ لایه","۴ لایه","۸ لایه"],1,"مدل OSI شامل ۷ لایه از Physical (لایه ۱) تا Application (لایه ۷) است.","How many layers does the OSI reference model have?",["5 layers","7 layers","4 layers","8 layers"],"The OSI model consists of 7 layers, from Physical (Layer 1) to Application (Layer 7)."],["لایه اول (پایین‌ترین لایه) در مدل OSI کدام است؟",["Transport","Data Link","Network","Physical"],3,"لایه Physical (فیزیکی) مسئول انتقال خام بیت‌ها به‌صورت سیگنال الکتریکی، نوری یا رادیویی است.","Which is Layer 1 (the lowest layer) of the OSI model?",["Transport","Data Link","Network","Physical"],"The Physical layer transmits raw bits as electrical, optical, or radio signals."],["کدام لایه OSI مسئول آدرس‌دهی منطقی (IP) و مسیریابی (Routing) است؟",["لایه ۵ (Session)","لایه ۳ (Network)","لایه ۴ (Transport)","لایه ۲ (Data Link)"],1,"لایه ۳ یا Network وظیفه آدرس‌دهی IP و انتخاب بهترین مسیر بین شبکه‌ها را بر عهده دارد.","Which OSI layer is responsible for logical addressing (IP) and routing?",["Layer 5 (Session)","Layer 3 (Network)","Layer 4 (Transport)","Layer 2 (Data Link)"],"Layer 3 (Network) handles IP addressing and routing packets between networks."],["واحد داده (PDU) در لایه ۲ (Data Link) چه نام دارد؟",["Packet","Bit","Frame","Segment"],2,"در لایه Data Link داده‌ها به‌صورت Frame (فریم) با آدرس MAC بسته‌بندی می‌شوند.","What is the Protocol Data Unit (PDU) at Layer 2 (Data Link)?",["Packet","Bit","Frame","Segment"],"At the Data Link layer, data is encapsulated into Frames containing MAC addresses."],["واحد داده (PDU) در لایه ۴ (Transport) هنگام استفاده از TCP چیست؟",["Packet","Frame","Segment","Bit"],2,"در لایه Transport، واحد داده TCP به نام Segment (و در UDP به نام Datagram) شناخته می‌شود.","What is the PDU at Layer 4 (Transport) when using TCP?",["Packet","Frame","Segment","Bit"],"TCP encapsulates data into Segments at the Transport layer."],["واحد داده (PDU) در لایه ۳ (Network) چه نام دارد؟",["Packet","Symbol","Segment","Frame"],0,"در لایه Network، داده‌ها همراه با هدر IP به شکل Packet (بسته) درمی‌آیند.","What is the PDU at Layer 3 (Network)?",["Packet","Symbol","Segment","Frame"],"The Network layer encapsulates data with IP headers to form Packets."],["کدام لایه OSI مسئول رمزنگاری (Encryption)، فشرده‌سازی و قالب‌بندی داده است؟",["Session (لایه ۵)","Transport (لایه ۴)","Application (لایه ۷)","Presentation (لایه ۶)"],3,"لایه ۶ (Presentation) وظیفه ترجمه فرمت داده‌ها، فشرده‌سازی و رمزنگاری/رمزگشایی را دارد.","Which OSI layer handles encryption, compression, and data formatting?",["Session (Layer 5)","Transport (Layer 4)","Application (Layer 7)","Presentation (Layer 6)"],"Layer 6 (Presentation) translates data formats and handles compression and encryption."],["لایه ۵ مدل OSI (Session) چه وظیفه‌ای دارد؟",["مسیریابی بین روترها","ایجاد، مدیریت و خاتمه نشست‌های ارتباطی بین برنامه‌ها","تعیین آدرس MAC","انتقال سیگنال روی فیبر نوری"],1,"لایه Session برقراری، نگهداری و همگام‌سازی نشست (Dialog) بین دو برنامه را مدیریت می‌کند.","What is the role of Layer 5 (Session) in the OSI model?",["Routing packets between routers","Establishing, managing, and terminating sessions between applications","Determining MAC addresses","Transmitting optical signals over fiber"],"The Session layer establishes, maintains, and terminates communication sessions."],["مدل کلاسیک TCP/IP چند لایه دارد؟",["۷ لایه","۴ لایه","۶ لایه","۳ لایه"],1,"مدل استاندارد TCP/IP دارای ۴ لایه است: Network Access (Link)، Internet، Transport و Application.","How many layers are in the classic TCP/IP model?",["7 layers","4 layers","6 layers","3 layers"],"The classic TCP/IP model has 4 layers: Network Access, Internet, Transport, and Application."],["لایه Application در مدل TCP/IP معادل کدام لایه‌های مدل OSI است؟",["لایه‌های ۳ و ۴","فقط لایه ۷","لایه‌های ۵، ۶ و ۷ (Session, Presentation, Application)","لایه‌های ۱ و ۲"],2,"در مدل TCP/IP وظایف سه لایه بالایی OSI در یک لایه Application ادغام شده‌اند.","The Application layer of the TCP/IP model corresponds to which OSI layers?",["Layers 3 and 4","Layer 7 only","Layers 5, 6, and 7 (Session, Presentation, Application)","Layers 1 and 2"],"TCP/IP combines OSI Layers 5, 6, and 7 into its single Application layer."],["لایه Network Access (Link) در مدل TCP/IP معادل کدام لایه‌های OSI است؟",["Session و Presentation","فقط Physical","Network و Transport (لایه‌های ۳ و ۴)","Physical و Data Link (لایه‌های ۱ و ۲)"],3,"لایه Network Access در TCP/IP هر دو لایه ۱ (فیزیکی) و ۲ (پیوند داده) مدل OSI را پوشش می‌دهد.","The Network Access layer of the TCP/IP model maps to which OSI layers?",["Session and Presentation","Physical only","Network and Transport (Layers 3 and 4)","Physical and Data Link (Layers 1 and 2)"],"TCP/IP's Network Access layer encompasses both the Physical and Data Link layers of OSI."],["فرآیند اضافه‌شدن هدر (Header) هر لایه به داده هنگام حرکت از لایه ۷ به لایه ۱ چه نام دارد؟",["Modulation","Fragmentation","Encapsulation","Decapsulation"],2,"در فرستنده، هر لایه هدر خود (و در لایه ۲ تریلر) را به داده اضافه می‌کند که به آن Encapsulation (کپسوله‌سازی) می‌گویند.","What is the process of adding headers as data moves down from Layer 7 to Layer 1 called?",["Modulation","Fragmentation","Encapsulation","Decapsulation"],"Encapsulation adds each layer's control header as data moves down the sender's stack."],["در سیستم گیرنده، برداشتن هدرها از لایه ۱ تا لایه ۷ چه نام دارد؟",["Serialization","Multiplexing","Decapsulation","Encapsulation"],2,"گیرنده به‌ترتیب از پایین به بالا هدر هر لایه را خوانده و جدا می‌کند تا داده اصلی به برنامه برسد (Decapsulation).","What is the process of stripping headers from Layer 1 up to Layer 7 at the receiver called?",["Serialization","Multiplexing","Decapsulation","Encapsulation"],"Decapsulation removes layer headers in reverse order at the receiving host."],["کدام لایه مدل OSI علاوه بر Header، یک Trailer (مانند FCS برای تشخیص خطا) نیز اضافه می‌کند؟",["لایه ۲ (Data Link)","لایه ۳ (Network)","لایه ۷ (Application)","لایه ۴ (Transport)"],0,"لایه Data Link یک Trailer شامل Frame Check Sequence (FCS) به انتهای فریم می‌افزاید تا خطاهای انتقال تشخیص داده شوند.","Which OSI layer adds a Trailer (such as FCS for error detection) in addition to a Header?",["Layer 2 (Data Link)","Layer 3 (Network)","Layer 7 (Application)","Layer 4 (Transport)"],"Layer 2 appends a Frame Check Sequence (FCS) trailer to detect transmission errors."],["پروتکل‌های HTTP، DNS و SMTP در کدام لایه OSI قرار می‌گیرند؟",["Application (لایه ۷)","Transport (لایه ۴)","Network (لایه ۳)","Data Link (لایه ۲)"],0,"پروتکل‌های کاربری مانند HTTP، DNS، FTP و SMTP در لایه ۷ (Application) فعالیت می‌کنند.","Which OSI layer do HTTP, DNS, and SMTP operate at?",["Application (Layer 7)","Transport (Layer 4)","Network (Layer 3)","Data Link (Layer 2)"],"End-user protocols such as HTTP, DNS, and SMTP operate at Layer 7 (Application)."],["پروتکل‌های TCP و UDP متعلق به کدام لایه از مدل OSI هستند؟",["لایه ۲ (Data Link)","لایه ۳ (Network)","لایه ۵ (Session)","لایه ۴ (Transport)"],3,"TCP و UDP دو پروتکل اصلی لایه ۴ (Transport) برای ارسال داده بین پروسه‌ها و پورت‌ها هستند.","Which OSI layer do TCP and UDP belong to?",["Layer 2 (Data Link)","Layer 3 (Network)","Layer 5 (Session)","Layer 4 (Transport)"],"TCP and UDP are the primary protocols of Layer 4 (Transport)."],["ترتیب صحیح لایه‌های OSI از پایین به بالا (لایه ۱ تا ۷) کدام است؟",["Physical, Data Link, Network, Transport, Session, Presentation, Application","Application, Presentation, Session, Transport, Network, Data Link, Physical","Data Link, Physical, Network, Session, Transport, Presentation, Application","Physical, Network, Data Link, Transport, Presentation, Session, Application"],0,"ترتیب استاندارد از لایه ۱ به ۷: Physical -> Data Link -> Network -> Transport -> Session -> Presentation -> Application.","What is the correct order of OSI layers from bottom to top (Layer 1 to 7)?",["Physical, Data Link, Network, Transport, Session, Presentation, Application","Application, Presentation, Session, Transport, Network, Data Link, Physical","Data Link, Physical, Network, Session, Transport, Presentation, Application","Physical, Network, Data Link, Transport, Presentation, Session, Application"],"From Layer 1 to 7: Physical, Data Link, Network, Transport, Session, Presentation, Application."],["آدرس‌دهی فیزیکی (MAC) و کنترل دسترسی به رسانه در کدام لایه انجام می‌شود؟",["لایه ۱ (Physical)","لایه ۴ (Transport)","لایه ۳ (Network)","لایه ۲ (Data Link)"],3,"لایه ۲ (Data Link) شامل زیرلایه‌های LLC و MAC است و آدرس‌دهی فیزیکی را مدیریت می‌کند.","Physical (MAC) addressing and media access control happen at which layer?",["Layer 1 (Physical)","Layer 4 (Transport)","Layer 3 (Network)","Layer 2 (Data Link)"],"Layer 2 (Data Link) handles MAC addressing and media access control."],["کدام لایه در مدل TCP/IP معادل لایه Network در مدل OSI است؟",["Transport","Internet","Network Access","Application"],1,"در مدل TCP/IP، لایه Internet وظیفه آدرس‌دهی IP و مسیریابی (معادل لایه ۳ OSI) را بر عهده دارد.","Which layer in the TCP/IP model corresponds to the OSI Network layer?",["Transport","Internet","Network Access","Application"],"The Internet layer in TCP/IP corresponds directly to Layer 3 (Network) of the OSI model."],["چرا مدل‌های لایه‌ای مثل OSI برای عیب‌یابی شبکه بسیار مفید هستند؟",["چون امکان جداسازی مشکل و بررسی گام‌به‌گام از لایه فیزیکی تا کاربردی را فراهم می‌کنند","چون نیازی به IP باقی نمی‌گذارند","چون جایگزین فایروال می‌شوند","چون سرعت کابل را افزایش می‌دهند"],0,"ساختار لایه‌ای کمک می‌کند عیب‌یابی به‌صورت منظم (مثلاً Bottom-Up از کابل تا برنامه) انجام شود و ریشه خطا سریع پیدا شود.","Why are layered models like OSI so useful for network troubleshooting?",["They allow isolating problems step-by-step from physical connectivity to applications","They eliminate the need for IP addresses","They replace firewalls","They physically speed up cables"],"Layered models let engineers isolate faults systematically, e.g., bottom-up from cables to applications."]],"3":[["در کابل شبکه زوج‌به‌هم‌تابیده (Twisted Pair)، چرا سیم‌ها به‌صورت جفت به دور هم تابیده می‌شوند؟",["برای کاهش تداخل الکترومغناطیسی (EMI) و Crosstalk","برای زیباتر شدن ظاهر کابل","برای افزایش وزن کابل","برای تبدیل سیگنال نوری به الکتریکی"],0,"تابیدن زوج سیم‌ها میدان‌های مغناطیسی مزاحم را خنثی کرده و Crosstalk را به حداقل می‌رساند.","Why are wire pairs twisted together inside Twisted Pair Ethernet cables?",["To reduce electromagnetic interference (EMI) and crosstalk","For better appearance","To make the cable heavier","To convert optical signals to electrical ones"],"Twisting pairs cancels out electromagnetic interference (EMI) and reduces crosstalk."],["تفاوت اصلی کابل STP و UTP چیست؟",["STP فقط برای تلفن ثابت است","UTP از فیبر نوری ساخته می‌شود","UTP سرعت بالاتری از فیبر نوری دارد","STP دارای لایه محافظ (Shield) در برابر نویز است ولی UTP بدون شیلد است"],3,"STP (Shielded Twisted Pair) دارای فویل یا بافت فلزی محافظ برای محیط‌های پرنویز است.","What is the main difference between STP and UTP cables?",["STP is only for landline phones","UTP is made of optical fiber","UTP is faster than fiber optics","STP has protective shielding against EMI while UTP is unshielded"],"STP (Shielded Twisted Pair) includes foil/braided shielding for high-interference environments."],["حداکثر طول استاندارد برای یک کابل اترنت مسی (مانند Cat5e یا Cat6) بدون تکرارکننده چقدر است؟",["۱۰۰۰ متر","۱۰ متر","۱۰۰ متر","۵۰ متر"],2,"استاندارد اترنت حداکثر طول کابل مسی زوج‌به‌هم‌تابیده را ۱۰۰ متر (۳۲۸ فوت) تعیین کرده است.","What is the maximum standard cable length for copper Ethernet (Cat5e/Cat6) without a repeater?",["1000 meters","10 meters","100 meters","50 meters"],"Ethernet standards specify a maximum run of 100 meters (328 feet) for twisted-pair copper."],["کانکتور استاندارد مورد استفاده در کابل‌های اترنت UTP چیست؟",["RJ-11","BNC","LC","RJ-45"],3,"کابل‌های شبکه اترنت از کانکتور ۸پین RJ-45 (8P8C) استفاده می‌کنند.","What is the standard connector used on UTP Ethernet cables?",["RJ-11","BNC","LC","RJ-45"],"Ethernet twisted-pair cables use 8-pin RJ-45 (8P8C) connectors."],["مهم‌ترین مزیت کابل فیبر نوری نسبت به کابل مسی چیست؟",["مصونیت در برابر تداخل الکترومغناطیسی و پشتیبانی از مسافت‌ها و سرعت‌های بسیار بالاتر","قیمت ارزان‌تر تجهیزات","انتقال مستقیم برق PoE","قابلیت خم‌شدن ۹۰ درجه بدون آسیب"],0,"فیبر نوری داده را با پالس نور منتقل می‌کند، پس تحت تأثیر EMI نیست و مسافت‌های کیلومتری را پشتیبانی می‌کند.","What is a major advantage of fiber-optic cable over copper cable?",["Immunity to EMI and support for much higher speeds and longer distances","Cheaper transceivers","Carries PoE electrical power directly","Can bend sharply at 90 degrees without damage"],"Fiber uses light pulses, making it immune to EMI and capable of very long distances and high speeds."],["کدام نوع فیبر نوری برای فواصل بسیار طولانی (چندین کیلومتر) و با منبع لیزر استفاده می‌شود؟",["Multi-Mode Fiber (MMF)","Single-Mode Fiber (SMF)","Coaxial RG-6","Cat6a"],1,"فیبر Single-Mode هسته بسیار باریک (حدود ۹ میکرون) دارد و با لیزر برای مسافت‌های طولانی استفاده می‌شود.","Which fiber-optic type uses a laser and is designed for very long distances (kilometers)?",["Multi-Mode Fiber (MMF)","Single-Mode Fiber (SMF)","Coaxial RG-6","Cat6a"],"Single-Mode Fiber (SMF) has a tiny core (~9 µm) and uses lasers for long-haul transmission."],["هاب (Hub) در کدام لایه مدل OSI کار می‌کند؟",["لایه ۴ (Transport)","لایه ۳ (Network)","لایه ۱ (Physical)","لایه ۲ (Data Link)"],2,"هاب یک دستگاه لایه ۱ است که سیگنال دریافتی را بدون درک آدرس MAC به تمام پورت‌های دیگر تکرار می‌کند.","At which OSI layer does a network Hub operate?",["Layer 4 (Transport)","Layer 3 (Network)","Layer 1 (Physical)","Layer 2 (Data Link)"],"A hub is a Layer 1 repeater that broadcasts incoming electrical signals out every other port."],["تفاوت کلیدی سوئیچ (Switch) با هاب (Hub) چیست؟",["سوئیچ آدرس‌های MAC را یاد می‌گیرد و فریم را فقط به پورت مقصد می‌فرستد","هاب از سوئیچ هوشمندتر است","سوئیچ فقط در وای‌فای کار می‌کند","هاب مسیریابی IP انجام می‌دهد"],0,"سوئیچ در لایه ۲ با جدول MAC ترافیک را هوشمندانه به پورت مقصد هدایت می‌کند و هر پورت را به یک Collision Domain جدا تبدیل می‌کند.","What is the key difference between a Switch and a Hub?",["A switch learns MAC addresses and forwards frames only to the destination port","A hub is smarter than a switch","A switch only works with Wi-Fi","A hub performs IP routing"],"A Layer 2 switch learns MAC addresses and isolates each port into its own collision domain."],["روتر (Router) عمدتاً در کدام لایه مدل OSI فعالیت می‌کند؟",["لایه ۳ (Network)","لایه ۵ (Session)","لایه ۱ (Physical)","لایه ۲ (Data Link)"],0,"روتر یک دستگاه لایه ۳ است که بسته‌ها را بر اساس آدرس IP بین شبکه‌های مختلف مسیریابی می‌کند.","At which OSI layer does a Router primarily operate?",["Layer 3 (Network)","Layer 5 (Session)","Layer 1 (Physical)","Layer 2 (Data Link)"],"Routers operate at Layer 3, forwarding packets between different networks based on IP addresses."],["وظیفه کارت شبکه (NIC) در رایانه چیست؟",["تولید برق برای مادربورد","ایجاد رابط سخت‌افزاری برای اتصال دستگاه به شبکه و ارائه آدرس MAC","پخش امواج ماهواره‌ای","ذخیره دائمی سیستم‌عامل"],1,"NIC (Network Interface Card) رابط فیزیکی و لایه ۲ سیستم با شبکه است و یک آدرس MAC یکتا دارد.","What is the function of a Network Interface Card (NIC)?",["Supplying power to the motherboard","Providing the hardware interface to connect to a network with a MAC address","Transmitting satellite beams","Permanently storing the OS"],"A NIC provides the physical and Layer 2 connection to a network and holds a unique MAC address."],["اکسس‌پوینت بی‌سیم (Wireless Access Point) چه نقشی در شبکه دارد؟",["سرعت پردازنده سیستم‌ها را افزایش می‌دهد","دستگاه‌های بی‌سیم (Wi-Fi) را به شبکه کابلی LAN متصل می‌کند","فقط کابل فیبر را به کواکسیال تبدیل می‌کند","جایگزین کامل سرور DNS می‌شود"],1,"Access Point به‌عنوان پل لایه ۲، کلاینت‌های بی‌سیم را به زیرساخت شبکه سیمی متصل می‌سازد.","What role does a Wireless Access Point (WAP) play in a network?",["Increases client CPU speed","Connects wireless (Wi-Fi) clients to a wired LAN","Converts fiber cables to coaxial only","Replaces the DNS server entirely"],"A WAP bridges wireless devices onto an existing wired LAN at Layer 2."],["وظیفه اصلی مودم (Modem) چیست؟",["تبدیل سیگنال دیجیتال شبکه به سیگنال قابل انتقال روی خطوط مخابراتی (و برعکس)","ساخت آدرس MAC جدید","تقسیم کابل فیبر بدون برق","مسیریابی بین VLANها"],0,"Modem مخفف Modulator-Demodulator است و سیگنال‌ها را برای خطوط ISP (مثل DSL یا Cable) تبدیل می‌کند.","What is the primary purpose of a Modem?",["Modulating and demodulating signals between digital networks and ISP lines","Generating new MAC addresses","Splitting fiber without power","Routing between VLANs"],"A modem (Modulator-Demodulator) converts digital data to and from signals suitable for ISP lines."],["کدام کابل Cat معمولاً حداکثر تا سرعت 10Gbps در مسافت کامل ۱۰۰ متر پشتیبانی می‌کند؟",["Cat5","Cat5e","Cat3","Cat6a"],3,"کابل Cat6a برای 10Gbps تا فاصله کامل ۱۰۰ متر طراحی شده است (در حالی که Cat6 برای 10G معمولاً تا ۵۵ متر محدود می‌شود).","Which Ethernet cable category supports 10 Gbps across the full 100-meter distance?",["Cat5","Cat5e","Cat3","Cat6a"],"Cat6a supports 10 Gbps up to the full 100-meter standard distance."],["در یک سوئیچ ۲۴پورت (با یک VLAN پیش‌فرض)، تعداد Collision Domain و Broadcast Domain چقدر است؟",["۱ Collision Domain و ۱ Broadcast Domain","۲۴ Collision Domain و ۱ Broadcast Domain","۲۴ Collision Domain و ۲۴ Broadcast Domain","۱ Collision Domain و ۲۴ Broadcast Domain"],1,"هر پورت سوئیچ یک Collision Domain مستقل است، اما همه پورت‌ها در یک VLAN عضو یک Broadcast Domain مشترک هستند.","On a 24-port switch (single default VLAN), how many collision and broadcast domains exist?",["1 collision domain and 1 broadcast domain","24 collision domains and 1 broadcast domain","24 collision domains and 24 broadcast domains","1 collision domain and 24 broadcast domains"],"Each switch port is its own collision domain, while all ports in one VLAN share one broadcast domain."],["کدام دستگاه شبکه Broadcast Domainها را از هم جدا می‌کند؟",["تکرارکننده (Repeater)","کابل Straight-Through","روتر (Router)","هاب (Hub)"],2,"روترها به‌طور پیش‌فرض بسته‌های Broadcast را از یک شبکه به شبکه دیگر عبور نمی‌دهند، پس هر رابط روتر یک Broadcast Domain جداست.","Which network device separates Broadcast Domains?",["Repeater","Straight-Through cable","Router","Hub"],"Routers do not forward broadcasts by default, so each router interface defines a separate broadcast domain."],["تضعیف قدرت سیگنال در طول مسیر کابل چه نام دارد؟",["Switching","Encryption","Attenuation","Multiplexing"],2,"Attenuation به افت تدریجی قدرت سیگنال با افزایش طول کابل یا فاصله گفته می‌شود.","What is the gradual weakening of a signal as it travels along a cable called?",["Switching","Encryption","Attenuation","Multiplexing"],"Attenuation is the loss of signal strength over distance."],["قابلیت PoE (Power over Ethernet) چه امکانی فراهم می‌کند؟",["وصل کردن مستقیم فیبر نوری به USB","انتقال همزمان داده و برق روی یک کابل اترنت برای تجهیزاتی مثل Access Point و دوربین IP","تبدیل IPv4 به IPv6","افزایش فرکانس وای‌فای به ۱۰ گیگاهرتز"],1,"PoE برق دستگاه‌هایی مثل تلفن VoIP، دوربین مداربسته و اکسس‌پوینت را از طریق همان کابل شبکه تأمین می‌کند.","What does PoE (Power over Ethernet) allow?",["Connecting fiber directly to USB","Delivering both data and electrical power over one Ethernet cable to devices like APs and IP cameras","Converting IPv4 to IPv6","Boosting Wi-Fi to 10 GHz"],"PoE supplies both electrical power and network data over standard Ethernet cabling."],["تفاوت کابل Straight-Through و Crossover چیست؟",["Crossover فقط در فیبر نوری وجود دارد","هیچ تفاوتی در چیدمان پین‌ها نیست","Straight-Through فقط ۴ سیم دارد","در Straight-Through هر دو سر استاندارد یکسان دارند (مثلاً T568B)، اما در Crossover پین‌های ارسال و دریافت جابجا می‌شوند"],3,"کابل Crossover یک سر T568A و یک سر T568B دارد؛ البته تجهیزات مدرن با Auto-MDIX هر دو را خودکار تشخیص می‌دهند.","What is the difference between a Straight-Through and a Crossover Ethernet cable?",["Crossover only exists for fiber optics","There is no difference in pinout","Straight-Through only has 4 wires","Straight-Through uses the same wiring standard on both ends, while Crossover swaps transmit and receive pairs"],"Straight-Through uses identical ends (e.g., T568B-T568B), whereas Crossover pairs T568A with T568B."],["قابلیت Auto-MDIX در سوئیچ‌ها و کارت‌های شبکه جدید چه کاری انجام می‌دهد؟",["کابل قطع‌شده را ترمیم می‌کند","رمز وای‌فای را تغییر می‌دهد","به‌طور خودکار نیاز به کابل Straight-Through یا Crossover را تشخیص داده و پین‌ها را تطبیق می‌دهد","آدرس IP را به‌طور خودکار تنظیم می‌کند"],2,"Auto-MDIX باعث می‌شود دیگر نیازی به نگرانی درباره انتخاب کابل مستقیم یا کراس در تجهیزات مدرن نباشد.","What does Auto-MDIX do on modern switches and NICs?",["Repairs broken cables","Changes Wi-Fi passwords","Automatically detects cable type and adjusts transmit/receive pins","Automatically configures IP addresses"],"Auto-MDIX automatically senses and adapts to straight-through or crossover cabling."],["وظیفه Repeater (تکرارکننده) در لایه ۱ چیست؟",["تخصیص VLAN به کاربران","ساخت جدول مسیریابی","فیلتر کردن بسته‌ها بر اساس پورت TCP","تقویت و بازسازی سیگنال ضعیف‌شده برای افزایش برد انتقال"],3,"تکرارکننده در لایه فیزیکی سیگنال تضعیف‌شده را بازسازی و مجدداً ارسال می‌کند.","What is the function of a Layer 1 Repeater?",["Assigning VLANs to users","Building routing tables","Filtering packets by TCP port","Regenerating and amplifying weakened signals to extend transmission distance"],"A repeater regenerates weakened physical signals to extend network reach."]],"4":[["طول یک آدرس MAC استاندارد چند بیت است؟",["۶۴ بیت","۴۸ بیت","۳۲ بیت","۱۲۸ بیت"],1,"آدرس MAC دارای ۴۸ بیت (۶ بایت) است که معمولاً به شکل ۱۲ رقم هگزادسیمال نمایش داده می‌شود.","How many bits long is a standard MAC address?",["64 bits","48 bits","32 bits","128 bits"],"A MAC address is 48 bits (6 bytes), typically written as 12 hexadecimal characters."],["سه بایت اول (۲۴ بیت ابتدایی) یک آدرس MAC چه چیزی را مشخص می‌کند؟",["شماره پورت سوئیچ","آدرس IP شبکه","شناسه شرکت سازنده (OUI)","شماره VLAN"],2,"بخش OUI (Organizationally Unique Identifier) سازنده کارت شبکه را مشخص می‌کند.","What do the first 3 bytes (24 bits) of a MAC address identify?",["The switch port number","The network IP address","The manufacturer identifier (OUI)","The VLAN ID"],"The first 24 bits form the OUI (Organizationally Unique Identifier) assigned to the vendor."],["آدرس MAC همه‌پخشی (Broadcast) در لایه ۲ کدام است؟",["00:00:00:00:00:00","255.255.255.255","FF:FF:FF:FF:FF:FF","AA:BB:CC:DD:EE:FF"],2,"فریمی با مقصد FF:FF:FF:FF:FF:FF توسط سوئیچ به همه پورت‌های همان VLAN (به‌جز پورت ورودی) ارسال می‌شود.","What is the Layer 2 Broadcast MAC address?",["00:00:00:00:00:00","255.255.255.255","FF:FF:FF:FF:FF:FF","AA:BB:CC:DD:EE:FF"],"FF:FF:FF:FF:FF:FF is the Layer 2 broadcast address sent to all hosts in the broadcast domain."],["وظیفه پروتکل ARP (Address Resolution Protocol) چیست؟",["رمزنگاری فریم‌های اترنت","تخصیص خودکار آدرس IP","تبدیل نام دامنه به IP","پیدا کردن آدرس MAC متناظر با یک آدرس IPv4 در شبکه محلی"],3,"ARP با ارسال یک درخواست Broadcast در شبکه محلی، آدرس MAC صاحب یک IPv4 مشخص را پیدا می‌کند.","What is the purpose of ARP (Address Resolution Protocol)?",["Encrypting Ethernet frames","Automatically assigning IP addresses","Resolving domain names to IP addresses","Finding the MAC address corresponding to an IPv4 address on a local network"],"ARP maps a known IPv4 address on the local LAN to its Layer 2 MAC address."],["درخواست ARP (ARP Request) به چه صورت ارسال می‌شود و پاسخ آن (ARP Reply) چگونه است؟",["هر دو Multicast هستند","هر دو Broadcast هستند","درخواست Broadcast و پاسخ Unicast","درخواست Unicast و پاسخ Broadcast"],2,"چون فرستنده MAC مقصد را نمی‌داند درخواست را Broadcast می‌فرستد، اما گیرنده پاسخ را به‌طور مستقیم (Unicast) برمی‌گرداند.","How are ARP Requests and ARP Replies transmitted?",["Both are Multicast","Both are Broadcast","Request is Broadcast; Reply is Unicast","Request is Unicast; Reply is Broadcast"],"An ARP Request is broadcast to everyone on the LAN, and the target sends a unicast ARP Reply."],["سوئیچ چگونه جدول آدرس MAC (CAM Table) خود را یاد می‌گیرد؟",["با خواندن آدرس MAC مقصد فریم‌های ورودی","با پرسیدن از سرور DNS","فقط با ورود دستی توسط ادمین","با خواندن آدرس MAC مبدأ (Source MAC) فریم‌های ورودی و ثبت شماره پورت آن‌ها"],3,"هرگاه فریمی وارد پورتی از سوئیچ شود، سوئیچ Source MAC آن را همراه با آن پورت در جدول MAC ثبت می‌کند.","How does a switch dynamically learn entries for its MAC address (CAM) table?",["By reading the destination MAC of incoming frames","By querying a DNS server","Only through manual admin entry","By inspecting the source MAC address of incoming frames and recording their ingress port"],"Switches learn MAC addresses by recording the source MAC and ingress port of every incoming frame."],["اگر آدرس MAC مقصد یک فریم در جدول MAC سوئیچ وجود نداشته باشد، سوئیچ چه کاری انجام می‌دهد؟",["فریم را به تمام پورت‌های همان VLAN به‌جز پورت ورودی ارسال (Flood) می‌کند","فریم را به اینترنت می‌فرستد","سوئیچ ریستارت می‌شود","فریم را بلافاصله دور می‌ریزد"],0,"به این رفتار Unknown Unicast Flooding می‌گویند تا دستگاه مقصد فریم را دریافت کرده و پاسخ دهد.","What does a switch do if a frame's destination MAC is not in its MAC table?",["Floods the frame out all ports in the same VLAN except the ingress port","Forwards it directly to the Internet","Reboots the switch","Drops the frame immediately"],"When a destination MAC is unknown, the switch floods the frame out all other ports in that VLAN."],["مهم‌ترین کاربرد VLAN (Virtual LAN) چیست؟",["جداسازی منطقی یک شبکه فیزیکی به چند Broadcast Domain مجزا برای امنیت و کارایی بهتر","افزایش طول کابل مسی به ۵۰۰ متر","تبدیل سوئیچ به مودم","حذف نیاز به کارت شبکه"],0,"VLAN اجازه می‌دهد روی یک سوئیچ فیزیکی، دپارتمان‌ها (مثل مالی و مهمان) در شبکه‌های منطقی جدا قرار بگیرند.","What is the main benefit of VLANs (Virtual LANs)?",["Logically segmenting a physical switch into separate broadcast domains for security and efficiency","Extending copper cables to 500 meters","Turning a switch into a modem","Eliminating the need for NICs"],"VLANs logically divide a physical network into isolated broadcast domains, improving security and reducing broadcast traffic."],["برای ارتباط دستگاه‌های دو VLAN متفاوت با یکدیگر چه چیزی لازم است؟",["تغییر آدرس MAC","یک دستگاه لایه ۳ (روتر یا سوئیچ لایه ۳) برای Inter-VLAN Routing","یک کابل Crossover","یک هاب ساده"],1,"هر VLAN یک ساب‌نت و Broadcast Domain جداست، بنابراین عبور ترافیک بین آن‌ها نیازمند مسیریابی لایه ۳ است.","What is required for devices in two different VLANs to communicate?",["Changing MAC addresses","A Layer 3 device (Router or Layer 3 Switch) for Inter-VLAN routing","A Crossover cable","A simple Hub"],"Because each VLAN is a separate broadcast domain/subnet, a Layer 3 device is needed to route between them."],["تفاوت پورت Access و پورت Trunk در سوئیچ چیست؟",["پورت Access ترافیک همه VLANها را همزمان می‌فرستد","پورت Trunk فقط در لایه ۱ کار می‌کند","پورت Trunk فقط یک دستگاه کامپیوتر را وصل می‌کند","پورت Access معمولاً به یک VLAN تعلق دارد (برای اتصال کلاینت)، اما پورت Trunk ترافیک چند VLAN را با تگ منتقل می‌کند"],3,"لینک بین دو سوئیچ یا سوئیچ به روتر معمولاً Trunk تنظیم می‌شود تا چند VLAN روی یک کابل عبور کنند.","What is the difference between an Access port and a Trunk port on a switch?",["An Access port carries all VLANs simultaneously","A Trunk port operates only at Layer 1","A Trunk port only connects a single PC","An Access port carries one VLAN (for end devices), while a Trunk port carries multiple tagged VLANs"],"Access ports belong to a single VLAN for endpoints, whereas Trunk ports carry traffic for multiple VLANs."],["کدام استاندارد IEEE برای تگ‌گذاری فریم‌های VLAN روی لینک‌های Trunk استفاده می‌شود؟",["IEEE 802.1Q","IEEE 802.11","IEEE 802.3af","IEEE 802.1X"],0,"استاندارد 802.1Q یک تگ ۴ بایتی شامل شناسه VLAN (VLAN ID) به هدر فریم اترنت اضافه می‌کند.","Which IEEE standard is used for VLAN frame tagging on Trunk links?",["IEEE 802.1Q","IEEE 802.11","IEEE 802.3af","IEEE 802.1X"],"IEEE 802.1Q inserts a 4-byte VLAN tag into Ethernet frames traversing a trunk link."],["در لینک Trunk مبتنی بر 802.1Q، به VLANی که فریم‌هایش بدون تگ ارسال می‌شوند چه می‌گویند؟",["Voice VLAN","Dead VLAN","Guest VLAN","Native VLAN"],3,"فریم‌های متعلق به Native VLAN به‌صورت Untagged روی لینک Trunk عبور می‌کنند و دو سر لینک باید Native VLAN یکسان داشته باشند.","On an 802.1Q trunk, what is the VLAN whose frames are sent untagged called?",["Voice VLAN","Dead VLAN","Guest VLAN","Native VLAN"],"Frames belonging to the Native VLAN traverse an 802.1Q trunk without an 802.1Q tag."],["وظیفه پروتکل STP (Spanning Tree Protocol) در شبکه‌های سوئیچ‌شده چیست؟",["فشرده‌سازی فریم‌ها","جایگزینی پروتکل ARP","تخصیص آدرس IP به سوئیچ‌ها","جلوگیری از ایجاد حلقه (Switching Loop) و طوفان Broadcast در مسیرهای افزونه"],3,"STP مسیرهای اضافی را به‌طور منطقی مسدود (Block) می‌کند تا حلقه لایه ۲ رخ ندهد و هنگام قطع لینک اصلی، مسیر پشتیبان را باز می‌کند.","What is the purpose of STP (Spanning Tree Protocol) in switched networks?",["Compressing Ethernet frames","Replacing ARP","Assigning IP addresses to switches","Preventing Layer 2 switching loops and broadcast storms across redundant links"],"STP blocks redundant Layer 2 paths to prevent loops and broadcast storms while keeping backups ready."],["اگر در یک شبکه با مسیرهای افزونه بین سوئیچ‌ها، STP خاموش باشد چه مشکلی رخ می‌دهد؟",["قطع شدن فقط سرویس DNS","طوفان Broadcast (Broadcast Storm) و بی‌ثباتی جدول MAC که شبکه را از کار می‌اندازد","تغییر خودکار IPv4 به IPv6","افزایش امنیت شبکه"],1,"فریم‌های Broadcast در حلقه بی‌نهایت می‌چرخند و پردازنده سوئیچ و پهنای باند را اشباع می‌کنند.","What happens if STP is disabled on a switched network with redundant links?",["Only DNS stops working","Broadcast storms and MAC table instability crash the network","IPv4 automatically becomes IPv6","Network security improves"],"Without STP, broadcast frames loop endlessly, causing broadcast storms and MAC table flapping."],["در الگوریتم STP، سوئیچ مرجع مرکزی که تمام مسیرها نسبت به آن محاسبه می‌شوند چه نام دارد؟",["Default Gateway","Access Controller","Root Bridge","Primary DNS"],2,"سوئیچ با کمترین Bridge ID به‌عنوان Root Bridge انتخاب می‌شود و سایر سوئیچ‌ها کوتاه‌ترین مسیر به آن را برمی‌گزینند.","In STP, what is the central reference switch that all paths are calculated toward called?",["Default Gateway","Access Controller","Root Bridge","Primary DNS"],"STP elects a Root Bridge (lowest Bridge ID) as the logical center of the loop-free topology."],["اگر مقصد یک فریم در جدول MAC سوئیچ روی پورت دیگری ثبت شده باشد، سوئیچ چه می‌کند؟",["فریم را به روتر می‌فرستد","فریم را به همه پورت‌ها می‌فرستد","فریم را فقط از پورت مربوط به MAC مقصد عبور می‌دهد (Forward)","فریم را حذف می‌کند"],2,"هنگام وجود ورودی مشخص در جدول CAM، سوئیچ فریم را به‌صورت دقیق فقط به همان پورت ارسال می‌کند.","If a frame's destination MAC is already in the switch's MAC table on another port, what does the switch do?",["Sends it to the router","Floods it to all ports","Forwards it only out the specific port associated with that MAC","Drops the frame"],"With a known destination MAC, the switch forwards the frame solely out the matching port."],["کدام دستور در ویندوز و لینوکس برای مشاهده جدول ARP کش‌شده سیستم به کار می‌رود؟",["mkdir -p","arp -a","chmod 755","ping -t"],1,"دستور arp -a (یا ip neigh در لینوکس مدرن) نگاشت‌های IP به MAC ذخیره‌شده در سیستم را نمایش می‌دهد.","Which command displays the cached ARP table on Windows and Linux?",["mkdir -p","arp -a","chmod 755","ping -t"],"arp -a (or ip neigh on modern Linux) displays the host's cached IP-to-MAC mappings."],["کدام گزینه درباره آدرس MAC هنگام عبور بسته از روترها درست است؟",["در هر روتر در مسیر تغییر می‌کند (فریم جدید ساخته می‌شود) ولی IP مقصد ثابت می‌ماند","همیشه توسط سرور DHCP تولید می‌شود","در سراسر اینترنت از مبدأ تا مقصد نهایی هرگز عوض نمی‌شود","فقط در IPv6 وجود دارد"],0,"آدرس‌های MAC فقط در محدوده یک لینک محلی (Hop-by-Hop) معنا دارند و هر روتر فریم لایه ۲ جدیدی با MACهای جدید می‌سازد.","Which statement about MAC addresses during routing is true?",["Source and destination MACs change at every router hop while end-to-end IPs stay the same","MAC addresses are always generated by DHCP","MAC addresses remain unchanged across the entire Internet","MAC addresses only exist in IPv6"],"Layer 2 MAC headers are rewritten at each router hop, while end-to-end Layer 3 IP addresses persist."],["اگر آدرس MAC مبدأ و مقصد یک فریم روی یک پورت یکسان از سوئیچ باشند، سوئیچ چه اقدامی انجام می‌دهد؟",["پورت را خاموش می‌کند","فریم را فیلتر (Drop) می‌کند چون مقصد در همان سگمنت است","فریم را به همه پورت‌ها Flood می‌کند","آن را به VLAN دیگر می‌برد"],1,"وقتی فرستنده و گیرنده روی یک پورت باشند، نیازی به عبور فریم از سوئیچ نیست و سوئیچ آن را فیلتر می‌کند.","If both source and destination MACs are on the same switch port, what does the switch do?",["Shuts down the port","Filters (drops) the frame since the destination is on the same segment","Floods the frame everywhere","Moves it to another VLAN"],"When source and destination reside on the same port, the switch filters the frame instead of forwarding it."],["محدوده معتبر شماره VLAN (VLAN ID) استاندارد در 802.1Q کدام است؟",["1 تا 4094","10 تا 255","1 تا 65535","0 تا 100"],0,"فیلد ۱۲ بیتی VLAN ID مقادیر 0 تا 4095 را دارد که 0 و 4095 رزرو هستند و 1 تا 4094 قابل استفاده است.","What is the usable range of standard 802.1Q VLAN IDs?",["1 to 4094","10 to 255","1 to 65535","0 to 100"],"The 12-bit VLAN ID supports 1 through 4094 (0 and 4095 are reserved)."]],"5":[["یک آدرس IPv4 چند بیت دارد؟",["۱۶ بیت","۳۲ بیت","۱۲۸ بیت","۶۴ بیت"],1,"IPv4 شامل ۳۲ بیت است که در ۴ اکتت ۸ بیتی (مثل 192.168.1.1) نمایش داده می‌شود.","How many bits are in an IPv4 address?",["16 bits","32 bits","128 bits","64 bits"],"An IPv4 address is 32 bits long, written as four 8-bit octets."],["یک آدرس IPv6 چند بیت دارد؟",["۲۵۶ بیت","۱۲۸ بیت","۶۴ بیت","۳۲ بیت"],1,"IPv6 دارای ۱۲۸ بیت است و فضای آدرس‌دهی بسیار عظیمی در قالب هگزادسیمال فراهم می‌کند.","How many bits are in an IPv6 address?",["256 bits","128 bits","64 bits","32 bits"],"IPv6 uses 128-bit addresses written in hexadecimal notation."],["کدام یک از آدرس‌های زیر در محدوده IP خصوصی (Private IPv4 / RFC 1918) قرار می‌گیرد؟",["172.20.10.5","11.0.0.1","8.8.8.8","192.169.1.1"],0,"محدوده‌های خصوصی RFC 1918 عبارتند از: 10.0.0.0/8، 172.16.0.0/12 (تا 172.31.255.255) و 192.168.0.0/16.","Which of the following is a Private IPv4 address (RFC 1918)?",["172.20.10.5","11.0.0.1","8.8.8.8","192.169.1.1"],"RFC 1918 private ranges are 10.0.0.0/8, 172.16.0.0–172.31.255.255, and 192.168.0.0/16."],["آدرس 127.0.0.1 چه کاربردی دارد؟",["آدرس پیش‌فرض روترهای سیسکو","آدرس DNS گوگل","آدرس Loopback برای تست پشته شبکه روی خود دستگاه","آدرس Broadcast کل اینترنت"],2,"رنج 127.0.0.0/8 (معمولاً 127.0.0.1) آدرس Loopback یا localhost برای ارتباط داخلی دستگاه با خودش است.","What is the IPv4 address 127.0.0.1 used for?",["Default Cisco router gateway","Google DNS server","Loopback address to test the local host's TCP/IP stack","Global Internet broadcast"],"127.0.0.1 is the IPv4 loopback address (localhost) referring back to the local machine."],["اگر سیستمی آدرس IP در محدوده 169.254.x.x بگیرد، این معمولاً نشانه چیست؟",["اتصال موفق به اینترنت فیبر نوری","حمله DDoS فعال","استفاده از VPN","عدم دسترسی به سرور DHCP و دریافت آدرس خودکار APIPA"],3,"وقتی کلاینت نتواند از DHCP آدرس بگیرد، سیستم‌عامل یک آدرس Link-Local (APIPA) از رنج 169.254.0.0/16 اختصاص می‌دهد.","If a host receives an IP in the 169.254.x.x range, what does this usually indicate?",["A successful fiber connection","An active DDoS attack","An active VPN tunnel","Failure to reach a DHCP server, resulting in an APIPA link-local address"],"169.254.0.0/16 (APIPA) is self-assigned when a device cannot obtain an IP from a DHCP server."],["Subnet Mask معادل پیشوند CIDR برابر با /24 کدام است؟",["255.255.255.0","255.255.255.128","255.255.0.0","255.255.255.192"],0,"در /24 بیست‌وچهار بیت اول ۱ هستند که معادل 255.255.255.0 است.","Which subnet mask corresponds to the CIDR prefix /24?",["255.255.255.0","255.255.255.128","255.255.0.0","255.255.255.192"],"/24 means 24 network bits set to 1, which equals 255.255.255.0."],["در یک شبکه با پیشوند /24 حداکثر چند آدرس میزبان قابل استفاده (Usable Host) وجود دارد؟",["254","255","126","256"],0,"تعداد بیت‌های هاست ۸ است: 2^8 - 2 = 254 (دو آدرس برای Network ID و Broadcast رزرو می‌شوند).","How many usable host IP addresses are in a /24 IPv4 subnet?",["254","255","126","256"],"With 8 host bits, usable hosts = 2^8 - 2 = 254 (subtracting network and broadcast addresses)."],["Subnet Mask معادل /26 کدام است؟",["255.255.255.128","255.255.255.224","255.255.255.240","255.255.255.192"],3,"دو بیت اضافه در اکتت چهارم (128 + 64) برابر 192 می‌شود، پس /26 برابر 255.255.255.192 است.","Which subnet mask equals /26?",["255.255.255.128","255.255.255.224","255.255.255.240","255.255.255.192"],"Adding 2 bits in the fourth octet gives 128 + 64 = 192, so /26 is 255.255.255.192."],["یک ساب‌نت /26 چند آدرس هاست قابل استفاده دارد؟",["62","64","126","30"],0,"در /26 تعداد ۶ بیت برای هاست باقی می‌ماند: 2^6 - 2 = 62 آدرس قابل تخصیص.","How many usable host addresses are in a /26 subnet?",["62","64","126","30"],"/26 leaves 6 host bits: 2^6 - 2 = 62 usable hosts."],["برای لینک نقطه‌به‌نقطه بین دو روتر که دقیقاً ۲ آدرس IP قابل استفاده نیاز دارد، بهینه‌ترین پیشوند IPv4 کدام است؟",["/28","/24","/30","/32"],2,"در /30 دو بیت برای هاست باقی می‌ماند (2^2 - 2 = 2 آدرس قابل استفاده) و کمترین اتلاف آدرس را دارد.","Which IPv4 prefix is most efficient for a point-to-point link needing exactly 2 usable host IPs?",["/28","/24","/30","/32"],"/30 leaves 2 host bits (2^2 - 2 = 2 usable IPs), minimizing wasted addresses on point-to-point links."],["آدرس شبکه (Network Address) برای هاست 192.168.10.75/26 کدام است؟",["192.168.10.65","192.168.10.0","192.168.10.128","192.168.10.64"],3,"اندازه هر بلوک /26 برابر ۶۴ است (0، 64، 128، 192)؛ پس 75 در ساب‌نت 192.168.10.64 قرار می‌گیرد.","What is the Network Address for the host 192.168.10.75/26?",["192.168.10.65","192.168.10.0","192.168.10.128","192.168.10.64"],"A /26 has a block size of 64 (0, 64, 128, 192), so 75 falls in the 192.168.10.64 subnet."],["آدرس Broadcast ساب‌نت 192.168.10.64/26 کدام است؟",["192.168.10.126","192.168.10.255","192.168.10.127","192.168.10.128"],2,"ساب‌نت بعدی از 128 شروع می‌شود، بنابراین آخرین آدرس ساب‌نت فعلی (Broadcast) برابر 192.168.10.127 است.","What is the Broadcast address of the subnet 192.168.10.64/26?",["192.168.10.126","192.168.10.255","192.168.10.127","192.168.10.128"],"The next /26 subnet starts at .128, making .127 the broadcast address of the .64 subnet."],["وظیفه Subnet Mask چیست؟",["رمزنگاری بسته IP","جدا کردن بخش شبکه (Network Portion) از بخش میزبان (Host Portion) در آدرس IP","تبدیل نام سایت به IP","تعیین سرعت کارت شبکه"],1,"با عملیات منطقی AND بین آدرس IP و Subnet Mask، دستگاه متوجه می‌شود مقصد در همان شبکه محلی است یا خارج از آن.","What is the purpose of a Subnet Mask?",["Encrypting IP packets","Distinguishing the network portion from the host portion of an IP address","Translating domain names to IPs","Setting NIC speed"],"A subnet mask defines which bits represent the network and which represent the host."],["کدام آدرس زیر یک آدرس IPv4 معتبر نیست؟",["192.168.1.254","172.16.300.5","10.0.0.1","1.1.1.1"],1,"هر اکتت IPv4 یک عدد ۸ بیتی بین 0 تا 255 است، بنابراین مقدار 300 نامعتبر است.","Which of the following is NOT a valid IPv4 address?",["192.168.1.254","172.16.300.5","10.0.0.1","1.1.1.1"],"Each IPv4 octet can only range from 0 to 255, making 300 invalid."],["یک ساب‌نت /28 چند آدرس میزبان قابل استفاده ارائه می‌دهد؟",["30","16","6","14"],3,"در /28 چهار بیت برای هاست داریم: 2^4 - 2 = 14 آدرس قابل استفاده.","How many usable host addresses does a /28 subnet provide?",["30","16","6","14"],"/28 leaves 4 host bits, giving 2^4 - 2 = 14 usable hosts."],["آدرس Loopback در IPv6 کدام است؟",["2001::1","fe80::1","::1","ff02::1"],2,"در IPv6 آدرس ::1 معادل 127.0.0.1 در IPv4 است.","What is the IPv6 Loopback address?",["2001::1","fe80::1","::1","ff02::1"],"::1 is the IPv6 loopback address, equivalent to 127.0.0.1 in IPv4."],["آدرس‌های IPv6 که با پیشوند fe80:: شروع می‌شوند چه نوع آدرسی هستند؟",["Anycast","Multicast","Link-Local","Global Unicast"],2,"آدرس‌های fe80::/10 آدرس‌های Link-Local هستند که فقط در همان لینک محلی معتبرند و مسیریابی نمی‌شوند.","IPv6 addresses starting with fe80:: are what type of address?",["Anycast","Multicast","Link-Local","Global Unicast"],"fe80::/10 addresses are Link-Local and are valid only on the local network segment."],["در فشرده‌سازی آدرس IPv6، نماد :: چند بار می‌تواند در یک آدرس استفاده شود؟",["دقیقاً دو بار","فقط در ابتدای آدرس","هر چند بار که لازم باشد","حداکثر یک بار"],3,"اگر :: بیش از یک بار بیاید، مشخص نخواهد بود هر کدام جایگزین چند گروه صفر شده و آدرس مبهم می‌شود.","In IPv6 address compression, how many times may :: appear in a single address?",["Exactly twice","Only at the start","As many times as needed","At most once"],"Using :: more than once would make the number of compressed zero groups ambiguous."],["تفاوت اصلی IP عمومی (Public) و IP خصوصی (Private) چیست؟",["IP عمومی در اینترنت جهانی یکتا و قابل مسیریابی است ولی IP خصوصی فقط در شبکه‌های داخلی کاربرد دارد","IP عمومی فقط برای چاپگرهاست","IP خصوصی سریع‌تر از IP عمومی است","IP خصوصی نیاز به Subnet Mask ندارد"],0,"روترهای اینترنت بسته‌های دارای IP خصوصی را مسیریابی نمی‌کنند و برای خروج به اینترنت از NAT استفاده می‌شود.","What is the main difference between Public and Private IP addresses?",["Public IPs are globally unique and routable on the Internet, while Private IPs are for internal networks","Public IPs are only for printers","Private IPs are faster than Public IPs","Private IPs do not use subnet masks"],"Public IPs are routable across the Internet, whereas Private IPs are confined to internal LANs (using NAT to reach the Internet)."],["پیشوند /32 در IPv4 چه چیزی را نشان می‌دهد؟",["یک شبکه با ۶۵۵۳۴ هاست","دقیقاً یک آدرس میزبان (Host Route) خاص","یک آدرس نامعتبر","کل اینترنت"],1,"در /32 تمام ۳۲ بیت ثابت هستند و دقیقاً به یک آدرس IP منفرد (مثلاً در قوانین فایروال یا Host Route) اشاره دارد.","What does a /32 CIDR prefix represent in IPv4?",["A network with 65,534 hosts","A single specific host IP address (Host Route)","An invalid prefix","The entire Internet"],"/32 fixes all 32 bits to identify one exact host IP, commonly used in firewall rules and host routes."]],"6":[["وظیفه اصلی جدول مسیریابی (Routing Table) در یک روتر چیست؟",["ثبت تاریخچه وب‌گردی کاربران","نگهداری لیست آدرس‌های MAC محلی","ذخیره نام کاربری و رمز کاربران","تعیین بهترین مسیر و Next-Hop برای ارسال بسته‌های IP به شبکه‌های مقصد"],3,"روتر برای هر بسته ورودی جدول مسیریابی را بررسی می‌کند تا مشخص کند بسته از کدام رابط و به کدام Next-Hop ارسال شود.","What is the primary purpose of a router's Routing Table?",["Logging users' browsing history","Storing local MAC addresses","Storing usernames and passwords","Determining the best path and next-hop to forward IP packets to destination networks"],"A router checks its routing table to select the outgoing interface and next-hop for each packet."],["Default Gateway (دروازه پیش‌فرض) چیست؟",["نام شبکه وای‌فای","کابل اصلی فیبر نوری","آدرس IP رابط روتری که ترافیک خارج از ساب‌نت محلی به سمت آن فرستاده می‌شود","سرور اصلی DNS شرکت"],2,"وقتی مقصد در ساب‌نت محلی نباشد، هاست بسته را به Default Gateway می‌فرستد تا به شبکه‌های دیگر مسیریابی شود.","What is a Default Gateway?",["The Wi-Fi SSID name","The main fiber-optic cable","The IP address of the router interface used to reach destinations outside the local subnet","The company's primary DNS server"],"Hosts send packets destined for outside their local subnet to the Default Gateway router."],["مسیر پیش‌فرض (Default Route) در IPv4 چگونه نمایش داده می‌شود؟",["127.0.0.1/8","192.168.0.0/16","255.255.255.255/32","0.0.0.0/0"],3,"مسیر 0.0.0.0/0 (معروف به Gateway of Last Resort) تمام مقاصدی را پوشش می‌دهد که مسیر اختصاصی‌تری در جدول ندارند.","How is the IPv4 Default Route written?",["127.0.0.1/8","192.168.0.0/16","255.255.255.255/32","0.0.0.0/0"],"0.0.0.0/0 acts as the gateway of last resort matching any IP without a more specific route."],["اگر برای یک IP مقصد هم مسیر 10.1.0.0/16 و هم مسیر 10.1.2.0/24 در جدول روتر باشد، روتر کدام را انتخاب می‌کند؟",["10.1.0.0/16","هر دو را حذف می‌کند","به‌صورت تصادفی یکی را انتخاب می‌کند","10.1.2.0/24 (قانون Longest Prefix Match)"],3,"روترها همیشه دقیق‌ترین مسیر یعنی مسیری که بیشترین تعداد بیت تطابق (طولانی‌ترین پیشوند) را دارد انتخاب می‌کنند.","If a routing table has both 10.1.0.0/16 and 10.1.2.0/24 matching a destination, which does the router pick?",["10.1.0.0/16","It drops the packet","It picks randomly","10.1.2.0/24 (Longest Prefix Match)"],"Routers always select the most specific matching route using the Longest Prefix Match rule."],["تفاوت اصلی مسیریابی ایستا (Static Routing) با پویا (Dynamic Routing) چیست؟",["Dynamic بدون روتر کار می‌کند","Static فقط برای اینترنت جهانی است","Static توسط مدیر شبکه به‌صورت دستی تعریف می‌شود ولی Dynamic به‌طور خودکار توسط پروتکل‌ها یاد گرفته می‌شود","Static مصرف CPU بسیار بالاتری از OSPF دارد"],2,"در شبکه‌های کوچک Static ساده و امن است، اما در شبکه‌های بزرگ Dynamic Routing تغییرات توپولوژی را خودکار تطبیق می‌دهد.","What is the main difference between Static Routing and Dynamic Routing?",["Dynamic routing works without routers","Static routing is only for the global Internet","Static routes are manually configured by admins, while Dynamic routes are learned automatically by protocols","Static routing uses far more CPU than OSPF"],"Admins configure static routes manually, whereas dynamic routing protocols discover and adapt to topology changes automatically."],["پروتکل OSPF از چه نوع پروتکل مسیریابی است؟",["Distance-Vector","Link-State","Path-Vector","Static-Only"],1,"OSPF (Open Shortest Path First) یک پروتکل Link-State است که نقشه کامل شبکه را ساخته و با الگوریتم Dijkstra کوتاه‌ترین مسیر را می‌یابد.","What type of routing protocol is OSPF?",["Distance-Vector","Link-State","Path-Vector","Static-Only"],"OSPF is a Link-State protocol that builds a full topology map and runs Dijkstra's SPF algorithm."],["OSPF برای محاسبه بهترین مسیر (Metric / Cost) عمدتاً از چه معیاری استفاده می‌کند؟",["تعداد کاربران وای‌فای","پهنای باند لینک‌ها (Bandwidth / Cost)","تعداد هاپ‌ها (Hop Count)","اندازه آدرس MAC"],1,"در OSPF هزینه (Cost) هر لینک بر اساس پهنای باند آن محاسبه می‌شود؛ لینک‌های سریع‌تر Cost کمتری دارند.","What metric does OSPF primarily use to choose the best path?",["Number of Wi-Fi clients","Link bandwidth (Cost)","Hop count","MAC address size"],"OSPF calculates path cost inversely based on link bandwidth—faster links have lower cost."],["پروتکل مسیریابی قدیمی RIP از چه معیاری برای انتخاب مسیر استفاده می‌کند؟",["تعداد هاپ (Hop Count) با حداکثر ۱۵ هاپ","تاخیر (Latency)","پهنای باند","توان مصرفی روتر"],0,"RIP یک پروتکل Distance-Vector است که فقط تعداد روترهای مسیر (Hop Count) را می‌شمارد و ۱۶ را غیرقابل دسترس می‌داند.","Which metric does the legacy RIP routing protocol use?",["Hop Count (maximum 15 hops)","Latency","Bandwidth","Router power usage"],"RIP uses hop count as its sole metric and treats 16 hops as unreachable."],["کدام پروتکل مسیریابی ستون فقرات اینترنت است و بین سیستم‌های خودمختار (AS) مختلف مسیر تبادل می‌کند؟",["BGP","ARP","OSPF","RIP"],0,"BGP (Border Gateway Protocol) یک پروتکل Exterior Gateway (EGP) است که مسیرها را بین ISPها و ASهای اینترنت تبادل می‌کند.","Which routing protocol is the backbone of the Internet, exchanging routes between Autonomous Systems (AS)?",["BGP","ARP","OSPF","RIP"],"BGP (Border Gateway Protocol) routes traffic between Autonomous Systems across the Internet."],["فیلد TTL (Time To Live) در هدر IPv4 چه نقشی در مسیریابی دارد؟",["تعیین سرعت دانلود کاربر","رمزنگاری بسته در هر روتر","جلوگیری از چرخش بی‌پایان بسته‌ها در حلقه مسیریابی (Routing Loop)","تنظیم ساعت سیستم"],2,"هر روتر مقدار TTL را یکی کم می‌کند و اگر به صفر برسد بسته را حذف کرده و پیام ICMP Time Exceeded می‌فرستد.","What is the role of the TTL (Time To Live) field in an IPv4 header?",["Setting download speed","Encrypting packets at each router","Preventing packets from looping endlessly in routing loops","Syncing system clocks"],"Each router decrements TTL by 1 and drops the packet if TTL reaches 0, preventing endless loops."],["مفهوم Administrative Distance (AD) در مسیریابی چیست؟",["حداکثر اندازه بسته IP","فاصله جغرافیایی بین دو روتر به کیلومتر","تعداد پورت‌های یک روتر","میزان اولویت و اعتبار منبع مسیر هنگام یادگیری یک مقصد از دو پروتکل مختلف"],3,"وقتی یک مسیر همزمان از Static و OSPF وجود داشته باشد، روتر مسیری با Administrative Distance کمتر (معتبرتر) را انتخاب می‌کند.","What is Administrative Distance (AD) in routing?",["Maximum IP packet size","Physical distance in kilometers between routers","Number of router ports","A trustworthiness ranking used when the same route is learned from multiple routing sources"],"Administrative Distance ranks the trustworthiness of routing sources; lower AD is preferred."],["اگر بسته‌ای به روتر برسد و هیچ مسیری (حتی Default Route) برای IP مقصد آن در جدول نباشد، روتر چه می‌کند؟",["بسته را به تمام پورت‌ها Flood می‌کند","بسته را حذف (Drop) کرده و معمولاً پیام ICMP Destination Unreachable می‌فرستد","بسته را به لایه ۱ برمی‌گرداند","یک مسیر تصادفی می‌سازد"],1,"برخلاف سوئیچ لایه ۲، روتر بسته‌های ناشناخته را Flood نمی‌کند بلکه آن‌ها را Drop می‌کند.","If a packet arrives at a router and no matching route (not even a default route) exists, what happens?",["The router floods it out all ports","The router drops the packet and typically sends an ICMP Destination Unreachable message","It loops it back to Layer 1","It invents a random route"],"Unlike switches, routers never flood unknown destinations—they drop the packet."],["تفاوت IGP (مثل OSPF) و EGP (مثل BGP) چیست؟",["IGP برای مسیریابی داخل یک سازمان/AS و EGP برای مسیریابی بین ASهای مختلف است","IGP فقط روی وای‌فای کار می‌کند","IGP فقط برای IPv6 است","EGP جایگزین کابل اترنت است"],0,"پروتکل‌های IGP درون یک سیستم خودمختار (Autonomous System) و EGP بین سیستم‌های خودمختار به کار می‌روند.","What is the difference between an IGP (like OSPF) and an EGP (like BGP)?",["IGPs route within a single Autonomous System, while EGPs route between different Autonomous Systems","IGPs only work over Wi-Fi","IGPs are IPv6-only","EGPs replace Ethernet cables"],"IGPs operate inside one Autonomous System; EGPs like BGP route between separate Autonomous Systems."],["در مسیریابی، عبارت «Next-Hop» به چه چیزی اشاره دارد؟",["نام کاربری ادمین روتر","آدرس IP روتر بعدی در مسیر که بسته باید به آن تحویل داده شود","آخرین سرور در اینترنت","آدرس MAC کارت شبکه کلاینت"],1,"Next-Hop آدرس IP رابط روتر همسایه است که گام بعدی به سمت شبکه مقصد محسوب می‌شود.","In routing, what does 'Next-Hop' refer to?",["The router admin's username","The IP address of the next router along the path to the destination","The final destination server","The client's MAC address"],"The next-hop is the IP address of the adjacent router that receives the packet next."],["کدام نوع مسیر در جدول مسیریابی، شبکه‌هایی را نشان می‌دهد که مستقیماً به رابط‌های فعال روتر متصل هستند؟",["Directly Connected Route","Default Route","Static Route","Floating Route"],0,"به‌محض تنظیم IP و فعال شدن یک رابط روتر، شبکه متصل به آن به‌طور خودکار به‌عنوان Directly Connected در جدول ثبت می‌شود.","Which route type represents networks attached directly to a router's active interfaces?",["Directly Connected Route","Default Route","Static Route","Floating Route"],"Configuring and enabling a router interface automatically adds a Directly Connected route."],["چرا معمولاً از Static Route در شبکه‌های خیلی بزرگ و متغیر استفاده نمی‌شود؟",["چون نگهداری دستی مسیرها سخت است و در صورت قطعی لینک به‌طور خودکار مسیر جایگزین نمی‌یابد","چون امنیت ندارد","چون با TCP کار نمی‌کند","چون فقط از یک ساب‌نت پشتیبانی می‌کند"],0,"در شبکه‌های بزرگ، تغییر دستی همه روترها هنگام قطعی لینک خطاپذیر و زمان‌بر است و پروتکل‌های پویا ترجیح داده می‌شوند.","Why is Static Routing rarely used alone in very large, dynamic networks?",["Manual maintenance doesn't scale and it doesn't automatically reroute around link failures","It is insecure","It cannot carry TCP traffic","It only supports one subnet"],"Static routes require manual updates and cannot automatically converge around topology changes."],["واژه Convergence (همگرایی) در مسیریابی پویا به چه معناست؟",["ادغام دو آدرس MAC","تبدیل IPv6 به IPv4","حالتی که تمام روترهای شبکه به دید یکسان و به‌روز از توپولوژی و مسیرها برسند","خاموش شدن همه روترها همزمان"],2,"پس از تغییر یا قطع یک لینک، زمان لازم برای رسیدن تمام روترها به جداول مسیریابی سازگار، زمان همگرایی نام دارد.","What does 'Convergence' mean in dynamic routing?",["Merging two MAC addresses","Translating IPv6 to IPv4","The state where all routers share a consistent, up-to-date view of the network topology","All routers powering off together"],"Convergence occurs when all routers finish updating their routing tables to reflect a topology change."],["روتر برای ارسال بسته به Next-Hop بعدی، چه تغییری در بسته و فریم ایجاد می‌کند؟",["محتوای HTTP را تغییر می‌دهد","شماره پورت TCP را پاک می‌کند","آدرس IP مبدأ و مقصد را تغییر می‌دهد","TTL را یکی کم می‌کند و هدر لایه ۲ (آدرس‌های MAC) را برای لینک بعدی بازنویسی می‌کند"],3,"در مسیریابی عادی (بدون NAT)، IPها ثابت می‌مانند اما TTL کاهش می‌یابد و فریم لایه ۲ جدید ساخته می‌شود.","What changes does a router make when forwarding a packet to the next hop (without NAT)?",["It modifies HTTP payload content","It strips TCP port numbers","It rewrites source and destination IPs","It decrements TTL and rewrites the Layer 2 header (MAC addresses) for the next link"],"A router decrements TTL and encapsulates the packet in a new Layer 2 frame with updated MAC addresses."],["یک مسیر Static Backup که Administrative Distance بالاتری برای فعال‌شدن صرفاً هنگام قطع مسیر اصلی دارد چه نامیده می‌شود؟",["Broadcast Route","Loopback Route","Floating Static Route","Null Route"],2,"Floating Static Route تا زمانی که مسیر اصلی سالم است وارد جدول فعال نمی‌شود و هنگام قطعی لینک اصلی جایگزین می‌گردد.","What is a backup static route configured with a higher Administrative Distance called?",["Broadcast Route","Loopback Route","Floating Static Route","Null Route"],"A Floating Static Route stays inactive until the primary route with a lower AD fails."],["کدام دستور در لینوکس جدول مسیریابی سیستم را نمایش می‌دهد؟",["cat /etc/passwd","ip route","ls -la","chmod +x"],1,"دستور ip route (یا route -n) مسیرهای شبکه و Default Gateway سیستم لینوکسی را نشان می‌دهد.","Which Linux command displays the system's routing table?",["cat /etc/passwd","ip route","ls -la","chmod +x"],"ip route (or route -n) displays the kernel IP routing table and default gateway."]],"7":[["تفاوت بنیادی TCP و UDP در لایه انتقال چیست؟",["TCP اتصال‌گرا (Connection-Oriented) و مطمئن است، اما UDP بدون اتصال (Connectionless) و سریع با سربار کم است","TCP شماره پورت ندارد","UDP مطمئن‌تر از TCP است","UDP فقط برای ایمیل است"],0,"TCP تحویل منظم و بدون خطا را با تاییدیه و ارسال مجدد تضمین می‌کند، ولی UDP سرعت و تاخیر کم را اولویت می‌دهد.","What is the fundamental difference between TCP and UDP?",["TCP is connection-oriented and reliable, while UDP is connectionless, lightweight, and fast","TCP does not use port numbers","UDP is more reliable than TCP","UDP is only for email"],"TCP guarantees ordered, reliable delivery via acknowledgments, whereas UDP prioritizes low overhead and speed."],["ترتیب صحیح پیام‌ها در فرآیند Three-Way Handshake پروتکل TCP کدام است؟",["SYN -> SYN-ACK -> ACK","ACK -> SYN -> FIN","SYN -> ACK -> RST","FIN -> ACK -> SYN"],0,"کلاینت SYN می‌فرستد، سرور با SYN-ACK پاسخ می‌دهد و کلاینت با ACK اتصال را نهایی می‌کند.","What is the correct sequence of flags in the TCP Three-Way Handshake?",["SYN -> SYN-ACK -> ACK","ACK -> SYN -> FIN","SYN -> ACK -> RST","FIN -> ACK -> SYN"],"A TCP connection starts with SYN from client, SYN-ACK from server, and final ACK from client."],["کدام پورت استاندارد به پروتکل HTTPS اختصاص دارد؟",["53","443","22","80"],1,"HTTPS ترافیک وب رمزنگاری‌شده با TLS است و به‌طور پیش‌فرض روی پورت TCP 443 اجرا می‌شود.","Which standard port is assigned to HTTPS?",["53","443","22","80"],"HTTPS uses TCP port 443 by default for encrypted web traffic."],["پورت پیش‌فرض پروتکل HTTP (غیررمزنگاری‌شده) کدام است؟",["8080","21","443","80"],3,"وب‌سرورها برای ترافیک استاندارد HTTP به‌صورت پیش‌فرض روی پورت TCP 80 گوش می‌دهند.","What is the default port for unencrypted HTTP?",["8080","21","443","80"],"Standard unencrypted HTTP uses TCP port 80."],["پورت پیش‌فرض پروتکل SSH برای اتصال امن از راه دور به سرورها کدام است؟",["25","22","23","21"],1,"SSH به‌طور پیش‌فرض روی پورت TCP 22 کار می‌کند و جایگزین امن Telnet (پورت 23) است.","What is the default port for SSH secure remote access?",["25","22","23","21"],"SSH runs on TCP port 22 by default, replacing insecure Telnet (port 23)."],["محدوده شماره پورت‌های شناخته‌شده (Well-Known Ports) کدام است؟",["49152 تا 65535","1 تا 255","1024 تا 49151","0 تا 1023"],3,"پورت‌های 0 تا 1023 توسط IANA به سرویس‌های سیستمی و معروف مانند HTTP، SSH و DNS اختصاص یافته‌اند.","What is the range of Well-Known Ports?",["49152 to 65535","1 to 255","1024 to 49151","0 to 1023"],"Ports 0–1023 are Well-Known Ports assigned to standard services like HTTP, SSH, and DNS."],["حداکثر شماره پورت ممکن در TCP و UDP چقدر است؟",["1024","65535","100000","4096"],1,"شماره پورت یک فیلد ۱۶ بیتی است، بنابراین مقادیر 0 تا 65535 (2^16 - 1) را پوشش می‌دهد.","What is the highest possible TCP/UDP port number?",["1024","65535","100000","4096"],"Port numbers are 16-bit unsigned integers, ranging from 0 to 65535."],["پروتکل DNS به‌طور معمول برای پرس‌وجوهای عادی از کدام پورت و پروتکل انتقال استفاده می‌کند؟",["TCP 80","UDP 67","UDP 53","TCP 22"],2,"پرس‌وجوهای سریع DNS معمولاً روی UDP پورت 53 ارسال می‌شوند (و برای پاسخ‌های بزرگ یا Zone Transfer از TCP 53 استفاده می‌شود).","Which port and transport protocol does DNS typically use for standard queries?",["TCP 80","UDP 67","UDP 53","TCP 22"],"Standard DNS queries primarily use UDP port 53 (falling back to TCP 53 for large replies or zone transfers)."],["برای کدام کاربرد استفاده از UDP معمولاً مناسب‌تر از TCP است؟",["تماس صوتی زنده (VoIP)، استریم ویدیوی زنده و بازی‌های آنلاین","انتقال فایل بانکی بدون خطا","اتصال ترمینال SSH","ارسال ایمیل SMTP"],0,"در VoIP و بازی‌های آنلاین تأخیر کم حیاتی‌تر از ارسال مجدد یک بسته قدیمی است، پس UDP انتخاب بهتری است.","For which use case is UDP generally preferred over TCP?",["Real-time VoIP calls, live video streaming, and online gaming","Error-free bank file transfers","SSH terminal sessions","Sending SMTP emails"],"Real-time apps like VoIP and gaming prefer UDP because low latency matters more than retransmitting old packets."],["پورت پیش‌فرض پروتکل SMTP برای ارسال ایمیل کدام است؟",["110","143","25","53"],2,"SMTP به‌طور سنتی روی پورت TCP 25 (و برای ارسال کلاینت با احراز هویت اغلب 587) کار می‌کند.","What is the traditional default port for SMTP (sending email)?",["110","143","25","53"],"SMTP traditionally uses TCP port 25 (with 587 commonly used for authenticated client submission)."],["پورت‌های پیش‌فرض پروتکل FTP برای کنترل و انتقال داده کدام‌اند؟",["22 و 23","67 و 68","20 و 21","80 و 443"],2,"FTP از TCP پورت 21 برای کانال کنترل (دستورات) و پورت 20 برای انتقال داده در حالت Active استفاده می‌کند.","Which default TCP ports are used by FTP?",["22 and 23","67 and 68","20 and 21","80 and 443"],"FTP uses TCP port 21 for control commands and port 20 for active-mode data transfer."],["پورت پیش‌فرض پروتکل RDP (Remote Desktop Protocol) در ویندوز کدام است؟",["445","80","22","3389"],3,"سرویس Remote Desktop ویندوز به‌طور پیش‌فرض از پورت 3389 استفاده می‌کند.","What is the default port for Windows Remote Desktop Protocol (RDP)?",["445","80","22","3389"],"Windows RDP listens on port 3389 by default."],["ترکیب یک آدرس IP و یک شماره پورت (مانند 192.168.1.10:443) چه نام دارد؟",["Socket","Subnet","Frame","Gateway"],0,"Socket ترکیب IP و Port است که دقیقاً یک برنامه مشخص روی یک دستگاه مشخص را شناسایی می‌کند.","What is the combination of an IP address and a port number (e.g., 192.168.1.10:443) called?",["Socket","Subnet","Frame","Gateway"],"A Socket pairs an IP address with a port number to uniquely identify an application endpoint."],["مکانیزم Flow Control (کنترل جریان) در TCP چگونه از سرریز شدن بافر گیرنده جلوگیری می‌کند؟",["با خاموش کردن DNS","با کاهش طول کابل","با استفاده از فیلد Window Size (پنجره لغزان / Sliding Window)","با حذف تمام پورت‌ها"],2,"گیرنده ظرفیت آزاد بافر خود را در فیلد Window Size اعلام می‌کند تا فرستنده بیش از توان پردازش گیرنده داده نفرستد.","How does TCP Flow Control prevent overwhelming the receiver's buffer?",["By disabling DNS","By shortening cables","By advertising capacity via the Window Size (Sliding Window) mechanism","By closing all ports"],"TCP Flow Control uses the advertised Window Size so the sender never outpaces the receiver's buffer."],["پورت‌های موقتی (Ephemeral / Dynamic Ports) که سیستم‌عامل به‌عنوان پورت مبدأ برای اتصالات خروجی کلاینت انتخاب می‌کند در کدام بازه IANA هستند؟",["0 تا 1023","1024 تا 2048","49152 تا 65535","1 تا 100"],2,"بازه استاندارد IANA برای پورت‌های موقت کلاینت 49152 تا 65535 است.","Which IANA port range is designated for Ephemeral (Dynamic) client source ports?",["0 to 1023","1024 to 2048","49152 to 65535","1 to 100"],"IANA designates ports 49152–65535 for temporary client-side ephemeral source ports."],["در TCP، کدام پرچم (Flag) برای پایان دادن محترمانه و استاندارد به یک اتصال استفاده می‌شود؟",["PSH","FIN","URG","SYN"],1,"پرچم FIN (Finish) برای بستن منظم اتصال TCP (Four-Way Teardown) و RST برای قطع ناگهانی استفاده می‌شود.","Which TCP flag is used to gracefully close a connection?",["PSH","FIN","URG","SYN"],"FIN initiates a graceful connection close, whereas RST abruptly resets the connection."],["چرا TCP از Sequence Number (شماره توالی) در سگمنت‌ها استفاده می‌کند؟",["برای تعیین رمز عبور کاربر","برای انتخاب آدرس MAC","برای افزایش اندازه MTU","برای مرتب‌سازی صحیح سگمنت‌هایی که خارج از ترتیب می‌رسند و تشخیص بسته‌های گم‌شده"],3,"شماره‌های توالی به گیرنده کمک می‌کنند داده‌ها را به ترتیب دقیق بازسازی کند و سگمنت‌های گم‌شده را درخواست دهد.","Why does TCP include a Sequence Number in every segment?",["To store user passwords","To choose MAC addresses","To increase MTU size","To reassemble out-of-order segments and detect missing data"],"Sequence numbers enable TCP to reorder out-of-sequence segments and detect lost data."],["پروتکل DHCP از کدام پورت‌های UDP استفاده می‌کند؟",["67 (سرور) و 68 (کلاینت)","53 و 54","80 و 443","161 و 162"],0,"سرور DHCP روی UDP پورت 67 و کلاینت DHCP روی UDP پورت 68 گوش می‌دهد.","Which UDP ports does DHCP use?",["67 (server) and 68 (client)","53 and 54","80 and 443","161 and 162"],"DHCP uses UDP port 67 on the server and UDP port 68 on the client."],["پورت پیش‌فرض پروتکل ناامن Telnet کدام است؟",["25","110","22","23"],3,"Telnet روی TCP پورت 23 کار می‌کند و چون داده‌ها (از جمله رمز عبور) را به‌صورت متن ساده می‌فرستد، SSH جایگزین آن شده است.","What is the default port for insecure Telnet?",["25","110","22","23"],"Telnet uses TCP port 23 in plaintext and has been superseded by encrypted SSH (port 22)."],["اندازه هدر پایه UDP در مقایسه با هدر پایه TCP چگونه است؟",["هر دو دقیقاً ۲۰ بایت هستند","هدر UDP بسیار کوچک‌تر است (۸ بایت در برابر حداقل ۲۰ بایت برای TCP)","هدر UDP بزرگ‌تر است (۶۴ بایت)","UDP اصلاً هدر ندارد"],1,"هدر ساده ۸ بایتی UDP فقط Source Port، Dest Port، Length و Checksum دارد و سربار بسیار پایینی ایجاد می‌کند.","How does the basic UDP header size compare to the basic TCP header?",["Both are always 20 bytes","UDP's header is much smaller (8 bytes vs. at least 20 bytes for TCP)","UDP's header is larger (64 bytes)","UDP has no header"],"UDP has a tiny 8-byte header compared to TCP's minimum 20-byte header."]],"8":[["وظیفه اصلی سرویس DHCP (Dynamic Host Configuration Protocol) چیست؟",["فیلتر کردن سایت‌های مخرب","تبدیل نام دامنه به IP","رمزنگاری ایمیل‌ها","تخصیص خودکار آدرس IP، Subnet Mask، Default Gateway و DNS به دستگاه‌های شبکه"],3,"DHCP پیکربندی شبکه را خودکار می‌کند تا نیازی به تنظیم دستی IP روی تک‌تک دستگاه‌ها نباشد.","What is the primary purpose of DHCP (Dynamic Host Configuration Protocol)?",["Blocking malicious websites","Resolving domain names to IPs","Encrypting emails","Automatically assigning IP addresses, subnet masks, default gateways, and DNS servers"],"DHCP automates IP configuration (IP, mask, gateway, DNS) for hosts joining a network."],["چهار مرحله فرآیند دریافت IP از سرور DHCP (معروف به DORA) به ترتیب کدامند؟",["DNS -> Offer -> Route -> ARP","Discover -> Offer -> Request -> Acknowledge","Download -> Open -> Read -> Apply","Detect -> Order -> Reply -> Accept"],1,"کلاینت Discover می‌فرستد، سرور Offer می‌دهد، کلاینت Request می‌فرستد و سرور با Acknowledge تایید می‌کند.","What are the four steps of the DHCP DORA process in order?",["DNS -> Offer -> Route -> ARP","Discover -> Offer -> Request -> Acknowledge","Download -> Open -> Read -> Apply","Detect -> Order -> Reply -> Accept"],"DORA stands for Discover, Offer, Request, and Acknowledge."],["در مرحله اول DHCP (Discover)، کلاینت که هنوز IP ندارد پیام را چگونه ارسال می‌کند؟",["روی پورت 443","به شکل Broadcast در شبکه محلی (255.255.255.255)","به شکل Unicast به گوگل","از طریق پروتکل SSH"],1,"کلاینت با IP مبدأ 0.0.0.0 و مقصد Broadcast 255.255.255.255 سرور DHCP موجود در شبکه را پیدا می‌کند.","In the DHCP Discover step, how does a client without an IP send its message?",["On port 443","As a local Broadcast (255.255.255.255)","As a Unicast to Google","Over SSH"],"Without an IP, the client broadcasts a DHCP Discover from 0.0.0.0 to 255.255.255.255."],["«مدت اجاره» یا DHCP Lease Time چیست؟",["مدت زمانی که یک آدرس IP به کلاینت اختصاص داده می‌شود و پس از آن باید تمدید گردد","عمر مفید کابل شبکه","زمان قطع شدن مودم","زمان پاسخ سرور DNS"],0,"آدرس‌های DHCP به‌طور موقت اجاره داده می‌شوند و کلاینت معمولاً در ۵۰٪ زمان Lease درخواست تمدید (Renewal) می‌فرستد.","What is DHCP Lease Time?",["The duration an IP address is assigned to a client before needing renewal","Ethernet cable lifespan","How long a modem stays offline","DNS query response time"],"DHCP leases assign IPs temporarily; clients typically attempt renewal at 50% of the lease time."],["اگر سرور DHCP در یک VLAN یا ساب‌نت دیگر باشد، برای رساندن درخواست‌های Broadcast کلاینت‌ها به آن چه چیزی روی روتر تنظیم می‌شود؟",["DHCP Relay Agent (یا ip helper-address)","STP Root","Telnet Server","ARP Proxy"],0,"چون روتر Broadcast را عبور نمی‌دهد، DHCP Relay درخواست Broadcast کلاینت را به Unicast تبدیل کرده و به سرور DHCP می‌فرستد.","If the DHCP server is in a different subnet, what router feature forwards client DHCP broadcasts to it?",["DHCP Relay Agent (e.g., ip helper-address)","STP Root","Telnet Server","ARP Proxy"],"A DHCP Relay Agent intercepts local DHCP broadcasts and forwards them as unicast to the remote DHCP server."],["قابلیت DHCP Reservation چه کاربردی دارد؟",["پاک کردن کل جدول DHCP","تغییر خودکار MAC دستگاه","مسدود کردن اینترنت کاربر","اختصاص همیشگی یک IP ثابت و مشخص به یک دستگاه خاص بر اساس آدرس MAC آن"],3,"برای دستگاه‌هایی مثل چاپگر شبکه یا سرور داخلی، با Reservation همیشه همان IP مشخص از طریق DHCP به MAC آن داده می‌شود.","What is DHCP Reservation used for?",["Clearing the DHCP table","Automatically randomizing a device's MAC","Blocking a user's Internet access","Always assigning the same specific IP address to a device based on its MAC address"],"DHCP Reservation binds a device's MAC address to a fixed IP address within the DHCP server."],["وظیفه اصلی سرویس DNS (Domain Name System) چیست؟",["ساخت تونل VPN","تبدیل نام‌های دامنه خوانا برای انسان (مثل google.com) به آدرس‌های IP (و برعکس)","تخصیص آدرس MAC","انتقال فایل‌های حجیم"],1,"DNS مانند دفترچه تلفن اینترنت عمل می‌کند و نام دامنه را به آدرس IP متناظر ترجمه می‌نماید.","What is the primary function of DNS (Domain Name System)?",["Creating VPN tunnels","Translating human-readable domain names (like google.com) into IP addresses (and vice versa)","Assigning MAC addresses","Transferring large files"],"DNS resolves human-readable domain names into IP addresses."],["کدام رکورد DNS یک نام دامنه را به آدرس IPv4 متصل می‌کند؟",["MX","AAAA","A","TXT"],2,"رکورد A (Address) نام دامنه را به یک آدرس ۳۲ بیتی IPv4 نگاشت می‌کند.","Which DNS record maps a domain name to an IPv4 address?",["MX","AAAA","A","TXT"],"An A record maps a hostname to a 32-bit IPv4 address."],["کدام رکورد DNS یک نام دامنه را به آدرس IPv6 متصل می‌کند؟",["NS","A","CNAME","AAAA"],3,"رکورد AAAA (Quad-A) برای نگاشت نام دامنه به آدرس ۱۲۸ بیتی IPv6 استفاده می‌شود.","Which DNS record maps a domain name to an IPv6 address?",["NS","A","CNAME","AAAA"],"An AAAA record maps a hostname to a 128-bit IPv6 address."],["کدام رکورد DNS سرورهای دریافت ایمیل یک دامنه را مشخص می‌کند؟",["MX","A","PTR","CNAME"],0,"رکورد MX (Mail Exchange) مشخص می‌کند ایمیل‌های ارسالی به یک دامنه باید به کدام سرور ایمیل تحویل داده شوند.","Which DNS record specifies the mail servers responsible for receiving email for a domain?",["MX","A","PTR","CNAME"],"MX (Mail Exchange) records direct email traffic to the domain's mail servers."],["کاربرد رکورد CNAME در DNS چیست؟",["انجام Reverse DNS Lookup","تعیین آدرس IPv4 مستقیم","ساخت یک نام مستعار (Alias) که یک نام دامنه را به نام دامنه دیگر ارجاع می‌دهد","رمزنگاری ترافیک وب"],2,"رکورد CNAME (Canonical Name) مثلاً www.example.com را به example.com اشاره می‌دهد.","What is a DNS CNAME record used for?",["Performing reverse DNS lookups","Mapping directly to an IPv4 address","Creating an alias that points one domain name to another domain name","Encrypting web traffic"],"A CNAME record aliases one domain name to another canonical domain name."],["کدام رکورد DNS برای Reverse DNS Lookup (تبدیل آدرس IP به نام دامنه) به کار می‌رود؟",["PTR","MX","SOA","A"],0,"رکورد PTR (Pointer) آدرس IP را به نام میزبان (Hostname) برمی‌گرداند و در بررسی اعتبار سرورهای ایمیل مهم است.","Which DNS record is used for Reverse DNS Lookups (IP address to domain name)?",["PTR","MX","SOA","A"],"PTR (Pointer) records map IP addresses back to hostnames."],["رکورد TXT در DNS امروزه بیشتر برای چه منظوری استفاده می‌شود؟",["ذخیره اطلاعات متنی مانند تأیید مالکیت دامنه و رکوردهای امنیت ایمیل (SPF، DKIM، DMARC)","تخصیص IP به مودم","تعیین تعداد هاپ مسیر","انتقال فیلم و صوت"],0,"رکورد TXT متن دلخواه نگه می‌دارد و به‌طور گسترده برای تایید دامنه و سیاست‌های ضدجعل ایمیل به کار می‌رود.","What is a DNS TXT record commonly used for today?",["Storing text data such as domain verification and email security policies (SPF, DKIM, DMARC)","Assigning modem IPs","Setting hop counts","Streaming video and audio"],"TXT records hold arbitrary text, widely used for domain ownership verification and SPF/DKIM/DMARC."],["در ساختار سلسله‌مراتبی DNS، ترتیب صحیح پرس‌وجو توسط Recursive Resolver (در نبود کش) چگونه است؟",["فقط از فایل hosts محلی","Root Server -> TLD Server (.com) -> Authoritative Name Server","DHCP -> ARP -> Root","Authoritative -> TLD -> Root"],1,"Resolver ابتدا از Root Server می‌پرسد، سپس به TLD Server (مثل .com) و در نهایت به Authoritative Server دامنه مراجعه می‌کند.","In hierarchical DNS resolution (with an empty cache), what order does a Recursive Resolver query?",["Only the local hosts file","Root Server -> TLD Server (.com) -> Authoritative Name Server","DHCP -> ARP -> Root","Authoritative -> TLD -> Root"],"A recursive resolver queries Root -> TLD -> Authoritative Name Server."],["مقدار TTL در یک رکورد DNS چه چیزی را تعیین می‌کند؟",["تعداد روترهای مسیر","سرعت اینترنت","مدت زمانی (به ثانیه) که پاسخ DNS می‌تواند در حافظه کش (Cache) ذخیره بماند","حداکثر طول نام دامنه"],2,"DNS Caching با استفاده از TTL تعداد پرس‌وجوها را کاهش و سرعت باز شدن سایت‌ها را افزایش می‌دهد.","What does the TTL value on a DNS record determine?",["Maximum router hops","Internet download speed","How long (in seconds) resolvers may cache the DNS response","Maximum domain name length"],"DNS TTL controls how long a resolved record stays cached before requiring a fresh lookup."],["اگر بتوانید 8.8.8.8 را با موفقیت ping کنید اما نتوانید google.com را باز یا ping کنید، محتمل‌ترین مشکل در کجاست؟",["کارت شبکه سوخته است","کابل شبکه قطع است","آدرس MAC اشتباه است","سرویس یا تنظیمات DNS دچار مشکل است"],3,"موفقیت ping به IP عمومی نشان می‌دهد اینترنت و مسیریابی سالم است، اما عدم ترجمه نام دامنه به مشکل DNS اشاره دارد.","If you can ping 8.8.8.8 successfully but cannot ping or load google.com, what is the most likely issue?",["The NIC hardware is dead","The Ethernet cable is unplugged","An invalid MAC address","A DNS resolution or configuration problem"],"Reaching a public IP proves connectivity works, while failing on domain names points directly to DNS."],["کاربرد رکورد NS در DNS چیست؟",["اتصال IPv6","مسدود کردن اسپم","مشخص کردن سرورهای نام معتبر (Authoritative Name Servers) برای یک دامنه","ذخیره رمز عبور ادمین"],2,"رکورد NS مشخص می‌کند کدام سرورهای DNS مرجع رسمی پاسخگویی برای رکوردهای آن دامنه هستند.","What does a DNS NS record specify?",["IPv6 addresses","Spam filters","The authoritative name servers responsible for a domain","Admin passwords"],"NS records identify the authoritative name servers for a DNS zone."],["فایل محلی که سیستم‌عامل معمولاً قبل از ارسال درخواست به سرور DNS آن را برای ترجمه نام به IP بررسی می‌کند چیست؟",["/var/log/syslog","/etc/passwd","boot.ini","/etc/hosts (در لینوکس) یا C:\\Windows\\System32\\drivers\\etc\\hosts (در ویندوز)"],3,"فایل hosts نگاشت‌های دستی و محلی IP به نام دامنه را نگه می‌دارد و معمولاً اولویت بالاتری از DNS دارد.","Which local file does an OS typically check for hostname-to-IP mappings before querying DNS?",["/var/log/syslog","/etc/passwd","boot.ini","/etc/hosts (Linux) or C:\\Windows\\System32\\drivers\\etc\\hosts (Windows)"],"The local hosts file provides static hostname-to-IP overrides prior to DNS queries."],["پروتکل‌های مدرن DoH (DNS over HTTPS) و DoT (DNS over TLS) چه مشکلی از DNS سنتی را حل می‌کنند؟",["افزایش اندازه پکت به ۱۰ مگابایت","رمزنگاری پرس‌وجوهای DNS برای حفظ حریم خصوصی و جلوگیری از شنود یا دستکاری","حذف کامل آدرس‌های IP","جایگزینی DHCP"],1,"DNS کلاسیک به‌صورت متن ساده (Plaintext) ارسال می‌شود؛ DoH و DoT آن را رمزنگاری می‌کنند.","What problem of traditional DNS do DoH (DNS over HTTPS) and DoT (DNS over TLS) solve?",["Increasing packet size to 10 MB","Encrypting DNS queries to protect privacy and prevent eavesdropping or tampering","Eliminating IP addresses","Replacing DHCP"],"Traditional DNS is plaintext; DoH and DoT encrypt queries in transit."],["منظور از DHCP Scope (محدوده DHCP) چیست؟",["حداکثر برد آنتن وای‌فای","لیست سایت‌های مسدودشده","بازه آدرس‌های IP قابل تخصیص و تنظیمات مرتبطی که سرور DHCP برای یک ساب‌نت مدیریت می‌کند","سرعت پردازنده سرور"],2,"یک DHCP Scope شامل رنج IPها (Pool)، آدرس‌های مستثنی‌شده (Exclusions)، Lease Time و گزینه‌هایی مثل Gateway و DNS است.","What is a DHCP Scope?",["Maximum Wi-Fi antenna range","A list of blocked websites","The pool of assignable IP addresses and network options managed by a DHCP server for a subnet","The server's CPU clock speed"],"A DHCP Scope defines the IP address pool, exclusions, lease duration, and options for a subnet."]],"9":[["هدف اصلی فناوری NAT (Network Address Translation) در شبکه‌های IPv4 چیست؟",["جایگزینی پروتکل DNS","افزایش فرکانس وای‌فای","تبدیل کابل مسی به فیبر","ترجمه آدرس‌های IP خصوصی داخلی به آدرس IP عمومی برای اتصال به اینترنت و صرفه‌جویی در IPv4"],3,"NAT به هزاران دستگاه دارای IP خصوصی اجازه می‌دهد با تعداد محدودی (یا حتی یک) IP عمومی به اینترنت متصل شوند.","What is the primary purpose of NAT (Network Address Translation) in IPv4 networks?",["Replacing DNS","Increasing Wi-Fi frequency","Converting copper to fiber","Translating private internal IPs to public IPs to access the Internet and conserve IPv4 addresses"],"NAT translates private LAN IPs to public IPs, enabling Internet access while conserving IPv4 space."],["در روترهای خانگی و اداری که صدها دستگاه تنها از یک IP عمومی مشترک برای اینترنت استفاده می‌کنند، کدام نوع NAT فعال است؟",["PAT (Port Address Translation / NAT Overload)","Reverse ARP","VLAN Tagging","Static NAT"],0,"PAT (یا NAT Overload) با استفاده از شماره پورت‌های مبدأ منحصربه‌فرد، نشست‌های چندین دستگاه داخلی را روی یک IP عمومی تفکیک می‌کند.","Which NAT type allows many home/office devices to share a single public IP address?",["PAT (Port Address Translation / NAT Overload)","Reverse ARP","VLAN Tagging","Static NAT"],"PAT (NAT Overload) maps multiple private hosts to one public IP by tracking unique source port numbers."],["Static NAT چگونه کار می‌کند؟",["هزار دستگاه را روی یک IP عمومی می‌برد","یک آدرس IP خصوصی را به‌صورت دائمی یک‌به‌یک (1-to-1) به یک آدرس IP عمومی مشخص نگاشت می‌کند","فقط در لایه ۲ کار می‌کند","به‌صورت تصادفی هر ثانیه IP را عوض می‌کند"],1,"Static NAT معمولاً برای سرورهایی (مثل وب‌سرور داخلی) استفاده می‌شود که باید همیشه با یک IP عمومی ثابت از بیرون در دسترس باشند.","How does Static NAT work?",["It maps thousands of devices onto one public IP","It creates a permanent one-to-one mapping between a specific private IP and a specific public IP","It operates only at Layer 2","It randomizes IPs every second"],"Static NAT provides a fixed 1-to-1 translation between a private IP and a public IP."],["تفاوت Dynamic NAT با PAT (NAT Overload) چیست؟",["PAT فقط برای IPv6 است","هیچ تفاوتی ندارند","Dynamic NAT از یک استخر (Pool) از چند IP عمومی به‌صورت یک‌به‌یک موقت استفاده می‌کند، اما PAT چند IP خصوصی را با تغییر پورت روی یک IP عمومی جمع می‌کند","Dynamic NAT بدون IP عمومی کار می‌کند"],2,"در Dynamic NAT اگر استخر ۵ IP عمومی داشته باشد، همزمان حداکثر ۵ دستگاه می‌توانند وصل شوند؛ اما PAT این محدودیت را با پورت‌ها برطرف می‌کند.","How does Dynamic NAT differ from PAT (NAT Overload)?",["PAT is only for IPv6","They are identical","Dynamic NAT maps private IPs 1-to-1 from a pool of public IPs, whereas PAT multiplexes many hosts onto one public IP using ports","Dynamic NAT requires no public IPs"],"Dynamic NAT assigns public IPs 1-to-1 from a pool, while PAT shares one public IP across many hosts via port numbers."],["Port Forwarding (هدایت پورت) چه کاری انجام می‌دهد؟",["سرعت دانلود را دو برابر می‌کند","آدرس MAC کلاینت را پنهان می‌کند","همه پورت‌های سرور را می‌بندد","ترافیک ورودی اینترنت به یک پورت مشخص روی IP عمومی روتر را به IP و پورت یک دستگاه داخلی هدایت می‌کند"],3,"مثلاً با Port Forwarding می‌توانید درخواست‌های ورودی روی پورت 443 روتر را به وب‌سرور داخلی 192.168.1.50:443 هدایت کنید.","What does Port Forwarding do?",["Doubles download speed","Hides client MAC addresses","Blocks all server ports","Directs incoming Internet traffic on a specific public router port to a designated internal IP and port"],"Port Forwarding routes external requests hitting a specific public port to an internal host's IP and port."],["در اصطلاح‌شناسی NAT (مثلاً در سیسکو)، آدرس «Inside Local» چیست؟",["آدرس عمومی روتر ISP","آدرس DNS گوگل","آدرس IP خصوصی واقعی دستگاه در داخل شبکه LAN","آدرس عمومی وب‌سایت مقصد در اینترنت"],2,"Inside Local همان IP خصوصی اختصاص‌داده‌شده به دستگاه داخل شبکه داخلی (مثلاً 192.168.1.15) است.","In NAT terminology, what is an 'Inside Local' address?",["The ISP router's public IP","Google's DNS address","The actual private IP address assigned to a host inside the LAN","The public IP of a remote website"],"Inside Local is the private IP address of an internal device before translation."],["در اصطلاح‌شناسی NAT، آدرس «Inside Global» به چه چیزی اشاره دارد؟",["آدرس Broadcast ساب‌نت","آدرس خصوصی کلاینت داخل LAN","آدرس Loopback روتر","آدرس IP عمومی که دستگاه داخلی پس از ترجمه NAT در اینترنت با آن دیده می‌شود"],3,"Inside Global آدرس عمومی نمایان‌شده در بیرون از شبکه برای هاست داخلی است.","In NAT terminology, what is an 'Inside Global' address?",["The subnet broadcast address","The client's private LAN IP","The router's loopback IP","The public IP address representing the internal host to the outside Internet after NAT"],"Inside Global is the translated public IP representing an internal host externally."],["جدول NAT (NAT Translation Table) روی روتر چه اطلاعاتی را نگهداری می‌کند؟",["لیست کامل سایت‌های اینترنت","نگاشت بین IP/پورت داخلی و IP/پورت عمومی ترجمه‌شده برای برگرداندن صحیح بسته‌های پاسخ","رمز وای‌فای کاربران","کد منبع برنامه‌ها"],1,"هنگام بازگشت بسته پاسخ از اینترنت، روتر با مراجعه به NAT Table می‌فهمد بسته را به کدام دستگاه داخلی تحویل دهد.","What does the router's NAT Translation Table store?",["A directory of all websites","Mappings between internal private IP/ports and translated public IP/ports so return traffic reaches the right host","Users' Wi-Fi passwords","Application source code"],"The NAT table tracks active internal-to-external IP/port translations to route reply packets back properly."],["SNAT (Source NAT) معمولاً در چه سناریویی رخ می‌دهد؟",["رمزنگاری ایمیل","تغییر آدرس MAC روی سوئیچ","تغییر IP مقصد برای انتشار سرور داخلی","تغییر IP مبدأ بسته‌های خروجی از شبکه داخلی به IP عمومی روتر هنگام خروج به اینترنت"],3,"در SNAT (مانند Masquerade در لینوکس) آدرس مبدأ خصوصی به آدرس عمومی روتر تبدیل می‌شود.","When is Source NAT (SNAT) typically used?",["Encrypting email","Changing MAC addresses on a switch","Rewriting destination IPs to expose an internal server","Rewriting the source IP of outbound internal packets to the router's public IP when accessing the Internet"],"SNAT translates private source IPs on outbound traffic to a public IP."],["DNAT (Destination NAT) اساس کار کدام قابلیت پرکاربرد است؟",["جلوگیری از حلقه سوئیچینگ","Port Forwarding و انتشار سرویس‌های داخلی پشت روتر یا Load Balancer","تخصیص خودکار IP توسط DHCP","فشرده‌سازی تصاویر وب"],1,"در DNAT آدرس/پورت مقصد بسته ورودی تغییر داده می‌شود تا به سرور داخلی مورد نظر تحویل داده شود.","Destination NAT (DNAT) is the underlying mechanism behind which common feature?",["Preventing switching loops","Port Forwarding and publishing internal services behind a router or load balancer","Automatic IP assignment via DHCP","Compressing web images"],"DNAT rewrites the destination IP/port of incoming packets, powering Port Forwarding."],["پدیده CGNAT (Carrier-Grade NAT) که برخی ISPها استفاده می‌کنند چیست؟",["فناوری افزایش سرعت فیبر نوری","نوعی کابل شبکه ضدآب","اجرای یک لایه NAT اضافی در سطح ISP که باعث می‌شود چند مشترک یک IP عمومی مشترک داشته باشند","پروتکل ایمن‌سازی DNS"],2,"در CGNAT مشترک به‌جای IP عمومی مستقیم، یک IP از رنج 100.64.0.0/10 می‌گیرد و Port Forwarding معمولی روی مودم خانگی کار نمی‌کند.","What is CGNAT (Carrier-Grade NAT) used by some ISPs?",["A fiber speed booster","A waterproof Ethernet cable","An extra NAT layer at the ISP level where multiple subscribers share a single public IP","A DNS encryption protocol"],"CGNAT puts subscribers behind ISP-level NAT (often 100.64.0.0/10), breaking standard home port forwarding."],["چرا در شبکه کاملاً IPv6 معمولاً نیازی به NAT برای اتصال به اینترنت نیست؟",["چون فضای ۱۲۸ بیتی IPv6 به اندازه کافی آدرس عمومی یکتا برای تمام دستگاه‌های دنیا فراهم می‌کند","چون IPv6 با روتر کار نمی‌کند","چون IPv6 پورت ندارد","چون IPv6 فقط آفلاین است"],0,"IPv6 ارتباط End-to-End واقعی را بدون کمبود آدرس احیا می‌کند و امنیت آن به‌جای NAT توسط فایروال تأمین می‌شود.","Why is NAT generally unnecessary for Internet connectivity in pure IPv6 networks?",["IPv6's 128-bit space provides enough globally unique public addresses for every device","IPv6 doesn't use routers","IPv6 has no ports","IPv6 is offline-only"],"IPv6 eliminates IPv4 address exhaustion, restoring direct end-to-end addressing (with firewalls providing security)."],["آیا NAT به‌تنهایی جایگزین کامل فایروال (Firewall) است؟",["بله، دیگر هیچ نیازی به فایروال نیست","بله، NAT تمام ویروس‌ها را حذف می‌کند","خیر؛ اگرچه NAT مانع دسترسی مستقیم ناخواسته از بیرون به IP خصوصی می‌شود، اما جایگزین بازرسی امنیتی و قوانین فایروال نیست","خیر، چون NAT فقط روی چاپگرها نصب می‌شود"],2,"NAT یک مکانیزم ترجمه آدرس است نه ابزار امنیتی کامل؛ ترافیک خروجی مخرب، بدافزارها و آسیب‌پذیری‌های سرویس‌های پورت‌فورواردشده نیازمند فایروال هستند.","Is NAT alone a complete replacement for a Firewall?",["Yes, no firewall is ever needed","Yes, NAT removes all viruses","No; while it hides private IPs from unsolicited inbound traffic, it does not replace firewall security inspection and policies","No, because NAT only runs on printers"],"NAT is an address-translation mechanism, not a full security control; firewalls remain essential."],["اگر دو کامپیوتر در LAN همزمان از پورت مبدأ 50000 به یک وب‌سرور روی پورت 443 متصل شوند، PAT چگونه تداخل را حل می‌کند؟",["برای یکی از آن‌ها شماره پورت مبدأ عمومی متفاوتی (مثلاً 50001) اختصاص داده و در جدول NAT ثبت می‌کند","هر دو را به HTTP تبدیل می‌کند","آدرس MAC آن‌ها را عوض می‌کند","اتصال دوم را مسدود می‌کند"],0,"PAT هنگام تداخل پورت مبدأ، یک پورت آزاد دیگر روی IP عمومی انتخاب می‌کند تا پاسخ هر نشست دقیقاً به صاحبش برگردد.","If two LAN PCs connect from source port 50000 to the same web server on port 443, how does PAT avoid a conflict?",["It translates one of them to a different unique external source port (e.g., 50001) in the NAT table","It downgrades both to HTTP","It changes their MAC addresses","It blocks the second PC"],"PAT remaps conflicting source ports to distinct external ports so replies map back unambiguously."],["از نظر مدل OSI، قابلیت PAT (NAT Overload) هدر کدام لایه‌ها را تغییر می‌دهد؟",["فقط لایه ۱","لایه ۷ (HTTP)","فقط لایه ۲ (MAC)","لایه‌های ۳ (IP) و ۴ (شماره پورت TCP/UDP)"],3,"NAT ساده هدر لایه ۳ (IP) را تغییر می‌دهد، اما PAT علاوه بر لایه ۳، شماره پورت در هدر لایه ۴ را نیز بازنویسی می‌کند.","Which OSI layer headers does PAT (NAT Overload) modify?",["Layer 1 only","Layer 7 (HTTP)","Layer 2 (MAC) only","Layer 3 (IP) and Layer 4 (TCP/UDP port)"],"PAT modifies both the Layer 3 IP address and the Layer 4 TCP/UDP port number."],["«Double NAT» چه زمانی اتفاق می‌افتد؟",["وقتی دستگاه دو کارت شبکه داشته باشد","وقتی IPv4 و IPv6 همزمان فعال باشند","وقتی دو روتر پشت سر هم (مثلاً مودم ISP و یک روتر دوم در حالت Router) هر دو NAT انجام دهند","وقتی از کابل فیبر استفاده شود"],2,"Double NAT می‌تواند باعث مشکل در بازی‌های آنلاین، VPN و پیچیده‌شدن Port Forwarding شود (راه‌حل: Bridge Mode روی یکی از دستگاه‌ها).","When does 'Double NAT' occur?",["When a PC has two NICs","When IPv4 and IPv6 run together","When two routers in series (e.g., ISP gateway and a second router) both perform NAT","When using fiber-optic cables"],"Chaining two NAT routers causes Double NAT, complicating port forwarding and some real-time apps."],["برای دسترسی امن‌تر به یک سرویس داخلی از اینترنت بدون باز کردن مستقیم پورت با Port Forwarding، کدام راهکار معمولاً توصیه می‌شود؟",["استفاده از Telnet","استفاده از VPN یا Reverse Proxy امن به‌جای باز گذاشتن پورت‌های حساس (مثل RDP/SSH) به کل اینترنت","حذف Subnet Mask","غیرفعال کردن فایروال"],1,"باز گذاشتن پورت‌هایی مثل 3389 یا 22 با Port Forwarding هدف مستقیم حملات Brute-Force است؛ VPN سطح حمله را به شدت کم می‌کند.","What is generally recommended instead of exposing sensitive internal ports (like RDP) directly via Port Forwarding?",["Switching to Telnet","Using a VPN or secure reverse proxy to restrict access","Removing subnet masks","Disabling the firewall"],"Exposing sensitive services directly invites brute-force attacks; a VPN dramatically reduces attack surface."],["در لینوکس (iptables/nftables)، هدف MASQUERADE چه نوع NATی است؟",["Reverse DNS","نوعی Dynamic Source NAT (PAT) که خودکار از IP فعلی رابط خروجی (مناسب برای IP عمومی متغیر) استفاده می‌کند","VLAN Trunking","Static NAT"],1,"MASQUERADE وقتی IP عمومی رابط WAN ممکن است توسط ISP تغییر کند بسیار کاربردی است.","In Linux (iptables/nftables), what type of NAT is the MASQUERADE target?",["Reverse DNS","A dynamic Source NAT (PAT) that automatically uses the outbound interface's current IP","VLAN Trunking","Static NAT"],"MASQUERADE performs dynamic SNAT/PAT using whatever IP is currently assigned to the outgoing interface."],["چه اتفاقی می‌افتد اگر روی یک روتر با Port Forwarding، دو دستگاه داخلی را همزمان به یک پورت عمومی یکسان (مثلاً TCP 80) فوروارد بخواهید بکنید؟",["ممکن نیست یک جفت (IP عمومی + پورت 80) مستقیماً به دو IP داخلی متفاوت فوروارد شود؛ برای این کار Reverse Proxy یا پورت‌های متفاوت لازم است","هر دو بدون مشکل روی همان یک IP عمومی و پورت 80 کار می‌کنند","روتر سرعت را نصف می‌کند","DHCP خودکار حلش می‌کند"],0,"یک IP عمومی و یک پورت مشخص فقط به یک مقصد NAT می‌شود؛ برای میزبانی چند سایت روی پورت 80/443 از Reverse Proxy (مثل Nginx) استفاده می‌شود.","Can you directly port-forward the exact same public IP and TCP port 80 to two different internal servers?",["No; one public IP:port can map to only one internal target unless you use a Reverse Proxy or different external ports","Yes, natively without any extra tool","Yes, the router splits traffic 50/50","DHCP handles it automatically"],"A single public IP:port maps to one destination; hosting multiple servers on port 80/443 requires a reverse proxy."],["وقتی روتر در فرآیند NAT/PAT آدرس IP یا شماره پورت بسته را تغییر می‌دهد، چه مقدار دیگری در هدر باید دوباره محاسبه شود؟",["Checksum هدر IP و TCP/UDP","آدرس MAC شرکت سازنده","نسخه پروتکل HTTP","تعداد بیت‌های IPv4"],0,"هرگونه تغییر در فیلدهای هدر IP یا TCP/UDP نیازمند محاسبه مجدد Checksum است تا مقصد بسته را خراب تلقی نکند.","When NAT/PAT modifies an IP address or port in a packet, what else in the headers must be recalculated?",["The IP and TCP/UDP header checksums","The manufacturer OUI","The HTTP version","The IPv4 bit length"],"Changing IP or port fields invalidates existing checksums, so the NAT device recalculates them."]],"10":[["تفاوت اصلی پروتکل HTTP و HTTPS چیست؟",["HTTPS نیازی به DNS ندارد","HTTPS از لایه رمزنگاری TLS/SSL برای ایمن‌سازی ارتباط بین مرورگر و سرور استفاده می‌کند","HTTP از پورت 443 استفاده می‌کند","HTTP فقط روی موبایل کار می‌کند"],1,"HTTPS همان HTTP بر بستر TLS است که محرمانگی، یکپارچگی و احراز هویت سرور را تضمین می‌کند.","What is the main difference between HTTP and HTTPS?",["HTTPS doesn't use DNS","HTTPS uses TLS/SSL encryption to secure communication between browser and server","HTTP uses port 443","HTTP only works on mobile"],"HTTPS wraps HTTP inside TLS to ensure confidentiality, integrity, and server authentication."],["کدام کد وضعیت HTTP (Status Code) نشان‌دهنده موفقیت کامل درخواست است؟",["200 OK","301 Moved Permanently","500 Internal Server Error","404 Not Found"],0,"کدهای رده 2xx (به‌ویژه 200 OK) نشان‌دهنده پردازش موفق درخواست توسط سرور هستند.","Which HTTP status code indicates a completely successful request?",["200 OK","301 Moved Permanently","500 Internal Server Error","404 Not Found"],"2xx codes, especially 200 OK, indicate that the request succeeded."],["کد وضعیت HTTP 404 به چه معناست؟",["منبع یا صفحه درخواستی روی سرور پیدا نشد","سرور به طور موقت در دسترس نیست","درخواست به آدرس دیگری ریدایرکت شد","نیاز به ورود نام کاربری و رمز است"],0,"404 Not Found خطای سمت کلاینت (4xx) است که می‌گوید مسیر درخواستی روی سرور وجود ندارد.","What does HTTP status code 404 mean?",["The requested resource was not found on the server","Server temporarily unavailable","The request was redirected","Authentication is required"],"404 Not Found means the server could not find the requested resource."],["کدهای وضعیت HTTP در رده 5xx (مانند 500، 502، 503) معمولاً نشان‌دهنده خطا در کدام سمت هستند؟",["موفقیت با کش","خطای سمت سرور (Server Error)","تغییر مسیر دائمی","خطای تایپی در مرورگر کاربر"],1,"کدهای 5xx نشان می‌دهند سرور در پردازش یک درخواست ظاهراً معتبر دچار خطا شده است.","HTTP 5xx status codes (such as 500, 502, 503) indicate an error on which side?",["Cached success","Server-side error","Permanent redirect","Browser typo"],"5xx status codes indicate server-side failures while processing a request."],["کد وضعیت 301 در HTTP چه کاری انجام می‌دهد؟",["مسدود کردن دسترسی کاربر","تایید ایجاد رکورد جدید","حذف فایل از سرور","انتقال دائمی (Permanent Redirect) به یک URL جدید"],3,"301 Moved Permanently مرورگر و موتورهای جستجو را به آدرس دائمی جدید هدایت می‌کند.","What does HTTP status code 301 signify?",["Access forbidden","New resource created","File deleted on server","Permanent redirect to a new URL"],"301 Moved Permanently redirects clients and search engines permanently to a new URL."],["تفاوت کلیدی متدهای GET و POST در HTTP چیست؟",["GET برای دریافت داده (و بدون تغییر وضعیت سرور) و POST برای ارسال داده جهت ایجاد یا پردازش روی سرور است","هیچ تفاوتی ندارند","GET فقط برای آپلود فیلم است","POST در URL رمزنگاری می‌شود ولی GET نه"],0,"در GET پارامترها در Query String می‌آیند و باید امن/بدون عارضه جانبی باشد، اما POST داده را در بدنه (Body) درخواست می‌فرستد.","What is the key difference between HTTP GET and POST methods?",["GET retrieves data without modifying state, while POST submits data in the body to create or process resources","There is no difference","GET is only for uploading videos","POST automatically encrypts traffic without TLS"],"GET requests retrieve resources; POST submits payloads in the request body to create or modify server state."],["چرا گفته می‌شود پروتکل HTTP به‌ذات Stateless (بدون حالت) است؟",["چون فقط یک بار در روز کار می‌کند","چون هدر ندارد","چون اصلاً به سرور وصل نمی‌شود","چون سرور به‌صورت پیش‌فرض هر درخواست را مستقل می‌بیند و اطلاعات درخواست قبلی را به خاطر نمی‌سپارد (مگر با Cookie/Session/Token)"],3,"برای حفظ وضعیت لاگین کاربر در HTTP از مکانیزم‌هایی مثل Cookies، Sessions یا JWT استفاده می‌شود.","Why is HTTP described as a Stateless protocol?",["It only works once per day","It has no headers","It never connects to a server","The server treats each request independently and retains no memory of prior requests unless cookies/sessions/tokens are used"],"HTTP retains no state between requests by itself, relying on cookies, sessions, or tokens for statefulness."],["کاربرد اصلی پروتکل SSH (Secure Shell) چیست؟",["مدیریت و دسترسی امن رمزنگاری‌شده به خط فرمان سرورهای راه‌دور و انتقال فایل امن","تخصیص IP خودکار","تبدیل نام دامنه","اجرای بازی آنلاین"],0,"SSH جایگزین امن Telnet است و اتصال ترمینال رمزنگاری‌شده (و همچنین SFTP/SCP و تونل‌زنی) را روی پورت 22 فراهم می‌کند.","What is the primary purpose of SSH (Secure Shell)?",["Encrypted remote command-line access to servers and secure file transfer","Automatic IP assignment","Domain name resolution","Online gaming"],"SSH provides encrypted remote shell access, secure file transfers (SFTP/SCP), and port tunneling."],["احراز هویت با کلید SSH (SSH Key Authentication) چگونه امنیت بالاتری نسبت به رمز عبور ایجاد می‌کند؟",["اصلاً نیازی به کلید خصوصی ندارد","رمز را در فایل متنی عمومی منتشر می‌کند","از رمزنگاری نامتقارن (کلید عمومی روی سرور و کلید خصوصی نزد کاربر) استفاده می‌کند و در برابر حملات Brute-Force بسیار مقاوم‌تر است","پورت 22 را به 80 تغییر می‌دهد"],2,"در احراز هویت کلید SSH، کلید خصوصی هرگز از سیستم کاربر خارج نمی‌شود و تنها کلید عمومی در فایل authorized_keys سرور قرار می‌گیرد.","Why is SSH Key Authentication more secure than password authentication?",["It requires no private key","It publishes passwords in plaintext","It uses asymmetric key pairs (public key on server, private key kept locally) and resists brute-force attacks","It switches port 22 to port 80"],"SSH keys use asymmetric cryptography so the private key never leaves the client and cannot easily be brute-forced."],["تفاوت اصلی FTP سنتی با SFTP چیست؟",["SFTP بدون اینترنت کار می‌کند","FTP سریع‌تر از SFTP نیست چون فقط متنی است","SFTP روی پورت 21 کار می‌کند","FTP نام کاربری، رمز و فایل‌ها را بدون رمزنگاری (Plaintext) می‌فرستد، ولی SFTP روی کانال امن SSH رمزنگاری می‌شود"],3,"SFTP (SSH File Transfer Protocol) تمام دستورات و داده‌ها را داخل نشست رمزنگاری‌شده SSH (پورت 22) جابجا می‌کند.","What is the main difference between traditional FTP and SFTP?",["SFTP works without a network","FTP only transfers text files","SFTP runs on port 21","FTP sends credentials and data in plaintext, whereas SFTP encrypts everything over SSH"],"Traditional FTP is unencrypted; SFTP transfers files securely over an encrypted SSH channel (port 22)."],["تفاوت FTPS با SFTP در چیست؟",["هر دو کاملاً یک پروتکل یکسان‌اند","FTPS همان پروتکل FTP است که با لایه TLS/SSL ایمن شده، اما SFTP یک پروتکل جداگانه مبتنی بر SSH است","SFTP از مرورگر وب استفاده می‌کند","FTPS رمزنگاری ندارد"],1,"FTPS افزودن TLS به FTP سنتی است (اغلب پورت 990/21)، در حالی که SFTP زیرسیستم SSH روی یک پورت واحد (22) است.","How does FTPS differ from SFTP?",["They are the exact same protocol","FTPS is FTP secured with TLS/SSL, while SFTP is a distinct protocol running over SSH","SFTP runs inside web browsers","FTPS has no encryption"],"FTPS layers TLS onto FTP, whereas SFTP is an SSH subsystem running over a single port (22)."],["گواهی دیجیتال SSL/TLS (SSL Certificate) که توسط Certificate Authority (CA) صادر می‌شود چه نقشی دارد؟",["افزایش سرعت پردازنده سرور","جلوگیری از خاموش شدن سرور","تأیید هویت وب‌سایت/سرور و ارائه کلید عمومی آن برای شروع ارتباط امن HTTPS","اختصاص آدرس IP به کاربر"],2,"مرجع صدور گواهی (CA مثل Let's Encrypt) هویت دامنه را تأیید می‌کند تا مرورگر مطمئن شود به سرور واقعی متصل شده است.","What role does an SSL/TLS Certificate issued by a Certificate Authority (CA) serve?",["Boosting server CPU speed","Preventing server reboots","Verifying the server's identity and providing its public key to establish HTTPS","Assigning client IPs"],"A CA-signed certificate proves domain identity and delivers the server's public key for TLS."],["در TLS Handshake، چرا پس از تبادل اولیه کلید (با رمزنگاری نامتقارن)، ادامه انتقال داده‌ها با رمزنگاری متقارن (Symmetric مثل AES) انجام می‌شود؟",["چون رمزنگاری نامتقارن اصلاً امنیت ندارد","چون AES نیازی به کلید ندارد","چون مرورگرها از رمزنگاری نامتقارن پشتیبانی نمی‌کنند","چون رمزنگاری متقارن بسیار سریع‌تر و کم‌مصرف‌تر برای حجم زیاد داده است"],3,"رمزنگاری نامتقارن برای توافق امن روی Session Key استفاده می‌شود و سپس رمزنگاری متقارن پرسرعت (مثل AES-GCM) داده‌های اصلی را رمز می‌کند.","In a TLS Handshake, why is symmetric encryption (like AES) used for bulk data after asymmetric key exchange?",["Asymmetric encryption is completely insecure","AES requires no key","Browsers don't support asymmetric math","Symmetric encryption is vastly faster and more CPU-efficient for large volumes of data"],"TLS uses asymmetric crypto to securely establish a shared session key, then switches to fast symmetric encryption."],["تفاوت پروتکل‌های ایمیل SMTP، POP3 و IMAP چیست؟",["هر سه فقط برای ارسال ایمیل‌اند","POP3 جایگزین DNS است","IMAP برای وب‌گردی است","SMTP برای ارسال ایمیل است؛ POP3 و IMAP برای دریافت ایمیل هستند (IMAP ایمیل‌ها را روی سرور همگام نگه می‌دارد)"],3,"SMTP ایمیل را ارسال و منتقل می‌کند؛ IMAP برای دسترسی چنددستگاهی و همگام‌سازی پوشه‌ها روی سرور مدرن‌تر از POP3 است.","How do SMTP, POP3, and IMAP differ?",["All three only send email","POP3 replaces DNS","IMAP is for web browsing","SMTP sends email, while POP3 and IMAP retrieve email (with IMAP syncing folders on the server)"],"SMTP sends mail; POP3 downloads mail locally, whereas IMAP keeps mail synchronized across devices on the server."],["پورت پیش‌فرض IMAP ایمن (IMAPS) و SMTP امن برای ارسال کلاینت (Submission) به‌ترتیب کدامند؟",["80 و 21","53 و 67","993 و 587","22 و 23"],2,"IMAPS روی پورت 993 (با TLS) و SMTP Submission معمولاً روی پورت 587 (با STARTTLS) کار می‌کند.","What are the standard ports for secure IMAP (IMAPS) and authenticated SMTP submission?",["80 and 21","53 and 67","993 and 587","22 and 23"],"IMAPS uses port 993 over TLS, and authenticated SMTP submission uses port 587 with STARTTLS."],["هدر Host در درخواست‌های HTTP/1.1 چه اهمیتی دارد؟",["آدرس MAC سرور را می‌فرستد","امکان میزبانی چندین وب‌سایت/دامنه مختلف روی یک آدرس IP واحد (Virtual Hosting) را فراهم می‌کند","سرعت دانلود را تعیین می‌کند","رمز کاربر را ذخیره می‌کند"],1,"وب‌سرور (مثل Nginx یا Apache) با خواندن هدر Host تشخیص می‌دهد کاربر کدام سایت میزبانی‌شده روی آن IP را می‌خواهد.","Why is the HTTP/1.1 'Host' header essential?",["It carries the server's MAC address","It enables hosting multiple domains on a single IP address (Virtual Hosting)","It controls download speed","It stores the user's password"],"The Host header tells the web server which virtual domain the client is requesting on a shared IP."],["کدام نسخه پروتکل HTTP به‌جای TCP بر بستر QUIC (مبتنی بر UDP) کار می‌کند؟",["HTTP/1.0","HTTP/2","HTTP/3","HTTP/1.1"],2,"HTTP/3 از پروتکل QUIC بر پایه UDP همراه با TLS 1.3 داخلی استفاده می‌کند تا تأخیر اتصال و مشکل Head-of-Line Blocking را کاهش دهد.","Which version of HTTP runs over QUIC (UDP-based) instead of TCP?",["HTTP/1.0","HTTP/2","HTTP/3","HTTP/1.1"],"HTTP/3 uses QUIC over UDP with built-in TLS 1.3 to reduce handshake latency and head-of-line blocking."],["پروتکل NTP (Network Time Protocol) روی پورت UDP 123 چه وظیفه‌ای در شبکه دارد؟",["ساخت آدرس IPv6","همگام‌سازی دقیق ساعت و زمان سیستم‌ها و سرورهای شبکه","ارسال ایمیل تبلیغاتی","انتقال فایل‌های صوتی"],1,"دقیق بودن زمان در لاگ‌ها، گواهی‌های TLS و احراز هویت (مثل Kerberos و TOTP) حیاتی است و توسط NTP تأمین می‌شود.","What is the purpose of NTP (Network Time Protocol) on UDP port 123?",["Generating IPv6 addresses","Synchronizing clocks accurately across network devices and servers","Sending bulk email","Streaming audio files"],"NTP keeps system clocks synchronized, which is vital for logs, TLS certificates, and authentication."],["در HTTP، تفاوت کد وضعیت 401 Unauthorized و 403 Forbidden چیست؟",["401 خطای سرور است","403 یعنی صفحه پیدا نشد","401 یعنی کاربر هنوز احراز هویت نشده (نیاز به لاگین)، اما 403 یعنی هویت مشخص است ولی مجوز دسترسی به آن منبع را ندارد","هر دو دقیقاً یک معنی دارند"],2,"در 401 کلاینت باید اعتبارنامه معتبر ارائه دهد، اما در 403 سرور درخواست را فهمیده و صراحتاً اجازه دسترسی نمی‌دهد.","What is the difference between HTTP 401 Unauthorized and 403 Forbidden?",["401 is a server crash","403 means page not found","401 means authentication is missing or invalid, while 403 means the server refuses permission even if authenticated","They mean the exact same thing"],"401 indicates missing/failed authentication, whereas 403 indicates insufficient authorization/permission."],["پروتکل SNMP (Simple Network Management Protocol) عمدتاً برای چه کاری استفاده می‌شود؟",["پایش (Monitoring) و مدیریت وضعیت تجهیزات شبکه مثل روترها، سوئیچ‌ها و سرورها","تخصیص نام دامنه","رمزنگاری وب‌سایت","دانلود فیلم"],0,"SNMP (پورت‌های UDP 161/162) امکان جمع‌آوری آمار ترافیک، مصرف CPU و دریافت هشدار (Trap) از تجهیزات شبکه را می‌دهد.","What is SNMP (Simple Network Management Protocol) primarily used for?",["Monitoring and managing the status and metrics of network devices like routers and switches","Registering domain names","Encrypting websites","Downloading movies"],"SNMP (UDP 161/162) lets monitoring systems collect metrics and receive alerts (traps) from network hardware."]],"11":[["کدام خانواده استاندارد IEEE مربوط به شبکه‌های بی‌سیم Wi-Fi است؟",["IEEE 802.15","IEEE 802.1Q","IEEE 802.3","IEEE 802.11"],3,"استاندارد 802.11 مربوط به Wi-Fi است (در حالی که 802.3 برای اترنت سیمی است).","Which IEEE standard family defines Wireless LAN (Wi-Fi)?",["IEEE 802.15","IEEE 802.1Q","IEEE 802.3","IEEE 802.11"],"IEEE 802.11 governs Wi-Fi networks, whereas IEEE 802.3 governs wired Ethernet."],["مقایسه باند فرکانسی 2.4 GHz و 5 GHz در Wi-Fi کدام مورد را به‌درستی بیان می‌کند؟",["2.4 GHz کانال‌های غیرهمپوشان بیشتری نسبت به 5 GHz دارد","5 GHz هیچ‌وقت برای لپ‌تاپ کار نمی‌کند","5 GHz برد بیشتری از 2.4 GHz دارد","2.4 GHz برد بیشتر و نفوذ بهتر از دیوار دارد، اما 5 GHz سرعت بالاتر و تداخل کمتر با برد کوتاه‌تر دارد"],3,"امواج 2.4 GHz راحت‌تر از موانع عبور می‌کنند ولی شلوغ‌ترند؛ 5 GHz کانال‌های بیشتر و سرعت بالاتری ارائه می‌دهد.","How do the 2.4 GHz and 5 GHz Wi-Fi bands compare?",["2.4 GHz has more non-overlapping channels than 5 GHz","5 GHz does not work with laptops","5 GHz has longer range than 2.4 GHz","2.4 GHz offers longer range and better wall penetration, while 5 GHz offers higher speeds and less interference over shorter range"],"2.4 GHz travels farther through walls but is congested; 5 GHz delivers higher throughput with less interference."],["سه کانال غیرهمپوشان (Non-Overlapping Channels) استاندارد در باند 2.4 GHz کدامند؟",["2، 5 و 9","1، 6 و 11","36، 40 و 44","1، 2 و 3"],1,"در باند 2.4 GHz (پهنای کانال 20MHz)، کانال‌های 1، 6 و 11 با یکدیگر همپوشانی فرکانسی ندارند و کمترین تداخل را ایجاد می‌کنند.","Which three channels are the standard non-overlapping channels in the 2.4 GHz Wi-Fi band?",["2, 5, and 9","1, 6, and 11","36, 40, and 44","1, 2, and 3"],"Channels 1, 6, and 11 are the three non-overlapping 20 MHz channels in 2.4 GHz Wi-Fi."],["کدام استاندارد بی‌سیم با نام تجاری «Wi-Fi 6» شناخته می‌شود؟",["802.11ac","802.11g","802.11n","802.11ax"],3,"802.11ax همان Wi-Fi 6 است که کارایی در محیط‌های شلوغ را با OFDMA و MU-MIMO به‌شدت بهبود می‌دهد.","Which IEEE wireless standard is marketed as 'Wi-Fi 6'?",["802.11ac","802.11g","802.11n","802.11ax"],"IEEE 802.11ax is Wi-Fi 6, introducing OFDMA and enhanced efficiency in dense environments."],["تفاوت اصلی Wi-Fi 6E با Wi-Fi 6 در چیست؟",["Wi-Fi 6E از باند فرکانسی جدید 6 GHz پشتیبانی می‌کند","Wi-Fi 6E فقط با کابل کار می‌کند","Wi-Fi 6E سرعت را به 10 Mbps محدود می‌کند","Wi-Fi 6E بدون رمز است"],0,"حرف E در Wi-Fi 6E به Extended به باند 6 GHz اشاره دارد که طیف وسیع و بدون تداخل اضافی فراهم می‌کند.","What is the key addition in Wi-Fi 6E compared to Wi-Fi 6?",["Wi-Fi 6E adds support for the 6 GHz frequency band","Wi-Fi 6E uses Ethernet cables","Wi-Fi 6E caps speed at 10 Mbps","Wi-Fi 6E disables encryption"],"Wi-Fi 6E extends 802.11ax into the cleaner, wider 6 GHz spectrum."],["SSID در شبکه‌های بی‌سیم چیست؟",["شماره سریال آنتن","رمز عبور مودم","نام قابل مشاهده شبکه Wi-Fi که دستگاه‌ها برای اتصال به آن انتخاب می‌کنند","آدرس IP روتر"],2,"SSID (Service Set Identifier) نام شبکه بی‌سیم است که اکسس‌پوینت در فریم‌های Beacon اعلام می‌کند.","What is an SSID in wireless networking?",["The antenna serial number","The router's admin password","The human-readable Wi-Fi network name broadcast for clients to join","The router's IP address"],"SSID (Service Set Identifier) is the name identifying a wireless network."],["کدام استاندارد امنیتی Wi-Fi در میان گزینه‌های زیر قوی‌ترین و جدیدترین است؟",["WEP","WPA2","WPA3","WPA"],2,"WPA3 با پروتکل SAE (Dragonfly) در برابر حملات Offline Dictionary مقاوم‌تر است و رمزنگاری قوی‌تری ارائه می‌دهد.","Which of the following is the newest and strongest Wi-Fi security standard?",["WEP","WPA2","WPA3","WPA"],"WPA3 replaces the vulnerable 4-way PSK handshake with SAE, providing much stronger protection."],["چرا استاندارد قدیمی WEP دیگر هرگز نباید استفاده شود؟",["چون ضعف‌های رمزنگاری جدی دارد و ظرف چند دقیقه قابل شکستن است","چون با Windows 11 فقط روی فیبر کار می‌کند","چون فقط روی 5 GHz کار می‌کند","چون سرعت برق را کم می‌کند"],0,"WEP از کلیدهای ضعیف و IV کوتاه با الگوریتم RC4 استفاده می‌کرد که بسیار سریع کرک می‌شود.","Why should the legacy WEP wireless security protocol never be used?",["It has severe cryptographic flaws and can be cracked in minutes","It requires fiber optics","It only works on 5 GHz","It reduces electrical voltage"],"WEP's weak IVs and RC4 implementation allow attackers to crack the key in minutes."],["استاندارد WPA2 از کدام الگوریتم رمزنگاری قوی به‌عنوان استاندارد اصلی استفاده می‌کند؟",["DES","AES (CCMP)","MD5","Base64"],1,"WPA2 به‌جای TKIP ضعیف، از رمزنگاری قدرتمند AES-CCMP بهره می‌برد.","Which strong encryption algorithm is the standard for WPA2?",["DES","AES (CCMP)","MD5","Base64"],"WPA2 mandates AES-CCMP encryption, replacing older weak TKIP."],["تفاوت WPA2-Personal (PSK) و WPA2-Enterprise (802.1X) چیست؟",["در Personal همه یک رمز مشترک دارند، اما در Enterprise هر کاربر با نام کاربری/رمز یا گواهی مستقل توسط سرور RADIUS احراز هویت می‌شود","Personal فقط برای شرکت‌های بزرگ است","Enterprise اصلاً رمز ندارد","تفاوتی در احراز هویت ندارند"],0,"در محیط‌های سازمانی، WPA2/WPA3-Enterprise امنیت بسیار بالاتری دارد چون با قطع دسترسی یک کارمند نیازی به تغییر رمز کل شرکت نیست.","What is the difference between WPA2-Personal (PSK) and WPA2-Enterprise (802.1X)?",["Personal uses one shared passphrase, whereas Enterprise authenticates each user individually via a RADIUS server","Personal is only for large enterprises","Enterprise uses no encryption","They authenticate identically"],"Enterprise mode authenticates individual users/devices via 802.1X and RADIUS instead of one shared password."],["مکانیزم دسترسی به رسانه در Wi-Fi (802.11) برای جلوگیری از تداخل ارسال همزمان دستگاه‌ها چیست؟",["CSMA/CD","Token Ring","CSMA/CA (اجتناب از برخورد)","ARP Flooding"],2,"در شبکه‌های بی‌سیم دستگاه نمی‌تواند همزمان ارسال و شنود برخورد کند، بنابراین از CSMA/CA (Collision Avoidance) استفاده می‌شود.","Which media access method does Wi-Fi (802.11) use to avoid simultaneous transmission collisions?",["CSMA/CD","Token Ring","CSMA/CA (Collision Avoidance)","ARP Flooding"],"Wireless radios cannot reliably detect collisions while transmitting, so Wi-Fi uses CSMA/CA."],["فناوری MIMO (Multiple-Input Multiple-Output) در روترهای وای‌فای چه مزیتی ایجاد می‌کند؟",["حذف کامل نیاز به برق","افزایش طول کابل شبکه","استفاده از چند آنتن همزمان برای افزایش سرعت، ظرفیت و پایداری سیگنال بی‌سیم","تبدیل وای‌فای به بلوتوث"],2,"MIMO و MU-MIMO اجازه می‌دهند جریان‌های فضایی متعدد همزمان به یک یا چند دستگاه ارسال شوند.","What benefit does MIMO (Multiple-Input Multiple-Output) provide in Wi-Fi routers?",["Eliminating power requirements","Extending Ethernet cable length","Using multiple antennas simultaneously to increase throughput, capacity, and signal reliability","Converting Wi-Fi into Bluetooth"],"MIMO leverages multiple antennas for simultaneous spatial streams, boosting throughput and reliability."],["آیا مخفی کردن SSID (Hidden SSID) یک روش امنیتی کافی برای محافظت از شبکه وای‌فای است؟",["خیر، چون باعث قطع شدن اینترنت می‌شود","خیر، نام SSID همچنان هنگام اتصال کلاینت‌ها در فریم‌های Probe/Association قابل شنود است و امنیت واقعی به WPA2/WPA3 وابسته است","بله، جایگزین رمز عبور می‌شود","بله، شبکه را کاملاً غیرقابل کشف می‌کند"],1,"مخفی کردن SSID صرفاً امنیت از طریق ابهام (Security by Obscurity) است و ابزارهای شنود ساده به‌راحتی آن را می‌بینند.","Is hiding the SSID (Hidden SSID) sufficient security to protect a Wi-Fi network?",["No, because it blocks Internet access","No; the SSID is still exposed in probe/association frames and real security requires WPA2/WPA3","Yes, it replaces passwords","Yes, it makes the network invisible to attackers"],"Hidden SSIDs are trivial to uncover with passive wireless sniffers; strong WPA2/WPA3 encryption is required."],["کدام استاندارد بی‌سیم به‌عنوان «Wi-Fi 5» شناخته می‌شود و منحصراً در باند 5 GHz کار می‌کند؟",["802.11g","802.11b","802.11a","802.11ac"],3,"استاندارد 802.11ac (Wi-Fi 5) سرعت‌های گیگابیتی را روی باند 5 GHz معرفی کرد.","Which standard is known as 'Wi-Fi 5' and operates exclusively in the 5 GHz band?",["802.11g","802.11b","802.11a","802.11ac"],"IEEE 802.11ac (Wi-Fi 5) operates exclusively on the 5 GHz band."],["تفاوت Wi-Fi Repeater (تکرارکننده ساده) و سیستم Mesh Wi-Fi مدرن چیست؟",["Mesh بدون برق کار می‌کند","Repeater سریع‌تر از فیبر است","Mesh نودهای هماهنگ با Roaming یکپارچه و مدیریت هوشمند مسیر (اغلب با Backhaul اختصاصی) دارد، اما Repeater ساده معمولاً پهنای باند را نصف می‌کند","هیچ تفاوتی ندارند"],2,"تکرارکننده تک‌بانده باید سیگنال را روی همان کانال دریافت و مجدد پخش کند که باعث افت محسوس سرعت می‌شود.","How does a modern Mesh Wi-Fi system improve upon a basic Wi-Fi Repeater?",["Mesh needs no power","A repeater is faster than fiber","Mesh coordinates nodes with seamless roaming and smart backhaul, whereas a basic repeater often halves throughput","There is no difference"],"Basic single-band repeaters halve bandwidth by re-broadcasting on the same radio, while Mesh uses coordinated nodes and roaming."],["حمله «Evil Twin» در شبکه‌های بی‌سیم چیست؟",["به‌روزرسانی فرم‌ور روتر","استفاده از دو آنتن روی یک مودم","اتصال همزمان دو گوشی به یک روتر","ساخت یک اکسس‌پوینت جعلی با نام SSID مشابه یک شبکه معتبر (مثل وای‌فای کافه) برای فریب کاربران و شنود ترافیک آن‌ها"],3,"در Evil Twin مهاجم نقطه دسترسی جعلی با سیگنال قوی‌تر ایجاد می‌کند تا کاربران به آن وصل شوند.","What is an 'Evil Twin' attack in wireless networking?",["Updating router firmware","Using two antennas on a router","Connecting two phones to one AP","Setting up a rogue Access Point mimicking a legitimate SSID to trick users and intercept traffic"],"An Evil Twin is a fraudulent AP impersonating a legitimate Wi-Fi network to capture credentials or traffic."],["واحد اندازه‌گیری قدرت سیگنال دریافتی Wi-Fi (RSSI) معمولاً چیست و کدام مقدار قوی‌تر است؟",["dBm؛ مقدار 90- dBm قوی‌تر از 40- dBm است","dBm؛ مقدار 45- dBm بسیار قوی‌تر از 85- dBm است","Hz؛ مقدار 60 هرتز","Watt؛ مقدار 1000 وات"],1,"در مقیاس منفی dBm هرچه عدد به صفر نزدیک‌تر باشد (مثلاً -45 dBm نسبت به -85 dBm) سیگنال قوی‌تر است.","What unit measures Wi-Fi signal strength (RSSI), and which value is stronger?",["dBm; -90 dBm is stronger than -40 dBm","dBm; -45 dBm is much stronger than -85 dBm","Hz; 60 Hz","Watts; 1000 W"],"Wi-Fi RSSI is measured in negative dBm; closer to 0 (e.g., -45 dBm) means a stronger signal."],["قابلیت WPS (Wi-Fi Protected Setup) با پین ۸ رقمی چرا معمولاً توصیه می‌شود غیرفعال شود؟",["چون در برابر حملات Brute-Force روی پین آسیب‌پذیری شناخته‌شده دارد","چون کابل اترنت را می‌سوزاند","چون سرعت وای‌فای را صفر می‌کند","چون IPv6 را حذف می‌کند"],0,"طراحی پین WPS اجازه می‌دهد در دو بخش ۴ رقمی جداگانه حدس زده شود و ظرف چند ساعت شکسته شود.","Why is it generally recommended to disable WPS (Wi-Fi Protected Setup) PIN mode?",["Its 8-digit PIN design has known flaws making it vulnerable to rapid brute-force attacks","It damages Ethernet ports","It drops Wi-Fi speed to zero","It disables IPv6"],"WPS PIN validation splits the PIN into two halves, making it vulnerable to quick brute-force attacks."],["باند فرکانسی 2.4 GHz معمولاً با کدام وسایل غیرشبکه‌ای خانگی دچار تداخل (Interference) می‌شود؟",["مایکروویو، دستگاه‌های بلوتوث و برخی تلفن‌های بی‌سیم","کابل HDMI","یخچال بدون وای‌فای","چراغ مطالعه سیمی"],0,"باند آزاد ISM 2.4 GHz توسط مایکروویوها، بلوتوث و بسیاری ابزارهای بی‌سیم دیگر هم استفاده می‌شود.","Which common non-Wi-Fi household devices can cause interference on the 2.4 GHz band?",["Microwave ovens, Bluetooth devices, and some cordless phones","HDMI cables","Non-smart refrigerators","Wired desk lamps"],"The unlicensed 2.4 GHz ISM band is shared by microwaves, Bluetooth devices, and baby monitors."],["فناوری Beamforming در اکسس‌پوینت‌های مدرن چه کاری انجام می‌دهد؟",["کابل شبکه را شارژ می‌کند","سیگنال رادیویی را به‌جای پخش یکنواخت در همه جهات، به‌طور هوشمند به سمت دستگاه کلاینت متمرکز می‌کند","رمز وای‌فای را خودکار تغییر می‌دهد","فقط در خط مستقیم نوری کار می‌کند"],1,"Beamforming با تنظیم فاز سیگنال بین آنتن‌ها، کیفیت و برد اتصال دستگاه‌های متصل را بهبود می‌بخشد.","What does Beamforming do in modern Wi-Fi access points?",["Charges network cables","Focuses the wireless radio signal directly toward connected clients instead of radiating evenly in all directions","Rotates Wi-Fi passwords automatically","Only works with visible lasers"],"Beamforming shapes the radio wave pattern toward active client devices to improve signal quality and range."]],"12":[["وظیفه اصلی فایروال (Firewall) در شبکه چیست؟",["تخصیص خودکار آدرس IP","فشرده‌سازی فایل‌های بکاپ","پایش و کنترل ترافیک ورودی و خروجی شبکه بر اساس قوانین امنیتی (Allow/Deny)","افزایش سرعت پردازنده سرورها"],2,"فایروال مانند نگهبان مرز شبکه عمل کرده و تنها ترافیک مجاز را عبور می‌دهد و ترافیک غیرمجاز را مسدود می‌کند.","What is the primary role of a network Firewall?",["Assigning IP addresses via DHCP","Compressing backup files","Monitoring and controlling incoming and outgoing traffic based on security rules (Allow/Deny)","Boosting server CPU clock speed"],"A firewall enforces security policies to permit legitimate traffic and block unauthorized connections."],["تفاوت فایروال Stateful و Stateless (Packet Filter) چیست؟",["Stateless هوشمندتر و امن‌تر از Stateful است","Stateful فقط روی ایمیل کار می‌کند","Stateful وضعیت اتصالات فعال (Session State) را دنبال می‌کند و پاسخ اتصالات مجاز را خودکار می‌شناسد، اما Stateless هر بسته را منفرد بررسی می‌کند","هیچ تفاوتی ندارند"],2,"فایروال Stateful با نگهداری جدول اتصالات (State Table)، امنیت بالاتر و مدیریت قانون بسیار ساده‌تری نسبت به Stateless دارد.","How does a Stateful firewall differ from a Stateless packet-filtering firewall?",["Stateless is smarter than Stateful","Stateful only inspects email","A Stateful firewall tracks active connection states and automatically allows valid return traffic, while Stateless evaluates each packet in isolation","There is no difference"],"Stateful firewalls maintain a connection state table, recognizing return traffic belonging to established sessions."],["لیست کنترل دسترسی یا ACL (Access Control List) در روترها و فایروال‌ها به چه ترتیبی پردازش می‌شود؟",["همیشه آخرین قانون اجرا می‌شود","از بالا به پایین و در اولین قانون منطبق متوقف می‌شود؛ در انتها یک Implicit Deny All (مسدودسازی پیش‌فرض) وجود دارد","از پایین به بالا","به‌صورت تصادفی"],1,"ترتیب قوانین در ACL حیاتی است؛ قوانین خاص‌تر باید بالاتر از قوانین کلی‌تر قرار بگیرند و در پایان هر چیزی که مجاز نشده مسدود می‌شود.","In what order are rules in an ACL (Access Control List) processed?",["Always executing the last rule","Top-to-bottom, stopping at the first match, with an implicit 'Deny All' at the end","Bottom-to-top","Randomly"],"ACLs evaluate rules sequentially top-to-bottom, stop on the first match, and end with an implicit deny."],["شبکه خصوصی مجازی یا VPN (Virtual Private Network) چه کاری انجام می‌دهد؟",["یک تونل رمزنگاری‌شده و امن روی یک شبکه عمومی (مثل اینترنت) ایجاد می‌کند","جایگزین کامل آنتی‌ویروس می‌شود","سرعت فیزیکی خط اینترنت را ۱۰ برابر می‌کند","آدرس MAC کارت شبکه را از بین می‌برد"],0,"VPN ترافیک شما را رمزنگاری کرده و از طریق یک سرور واسط امن عبور می‌دهد تا محرمانگی در شبکه‌های ناامن (مثل وای‌فای عمومی) حفظ شود.","What does a VPN (Virtual Private Network) do?",["Creates an encrypted, secure tunnel across an untrusted public network such as the Internet","Completely replaces antivirus software","Multiplies physical broadband speed by 10","Deletes the NIC's MAC address"],"A VPN establishes an encrypted tunnel over public networks to protect privacy and connect securely to private networks."],["تفاوت Site-to-Site VPN و Remote-Access VPN چیست؟",["Remote-Access فقط بین دیتاسنترهاست","Site-to-Site دو شبکه/شعبه را به‌طور دائمی از طریق گیت‌وی‌ها وصل می‌کند، اما Remote-Access یک کاربر منفرد (لپ‌تاپ/گوشی) را به شبکه سازمان وصل می‌کند","هر دو دقیقاً یک سناریو هستند","Site-to-Site رمزنگاری ندارد"],1,"شعبه‌های شرکت با Site-to-Site VPN و کارمندان دورکار با Remote-Access VPN به شبکه داخلی متصل می‌شوند.","What is the difference between Site-to-Site VPN and Remote-Access VPN?",["Remote-Access is only for data centers","Site-to-Site links entire networks/offices via gateways, while Remote-Access connects individual user devices to a network","They are identical","Site-to-Site is unencrypted"],"Site-to-Site VPN interconnects branch networks; Remote-Access VPN connects individual remote users."],["حمله DDoS (Distributed Denial of Service) چه هدفی دارد؟",["تغییر فونت صفحه وب","سرقت فیزیکی سرور از دیتاسنتر","افزایش فضای هارد دیسک","از کار انداختن سرویس یا وب‌سایت با سرازیر کردن حجم عظیمی از ترافیک از هزاران سیستم آلوده (Botnet)"],3,"در DDoS منابع شبکه، پهنای باند یا پردازنده هدف اشباع می‌شود تا کاربران واقعی نتوانند به سرویس دسترسی داشته باشند.","What is the objective of a DDoS (Distributed Denial of Service) attack?",["Changing a website's font","Physically stealing a server","Expanding disk space","Overwhelming a service or network with massive traffic from many distributed sources (botnet) to make it unavailable"],"DDoS attacks flood a target from numerous sources to exhaust bandwidth or server resources and deny service."],["در مثلث امنیت اطلاعات (CIA Triad)، سه رکن اصلی امنیت کدامند؟",["Cloud، Identity، API","Confidentiality (محرمانگی)، Integrity (یکپارچگی)، Availability (دسترس‌پذیری)","Cable، IP، Address","CPU، Internet، Access"],1,"محرمانگی یعنی عدم افشای داده، یکپارچگی یعنی عدم دستکاری غیرمجاز و دسترس‌پذیری یعنی آماده به کار بودن سرویس برای کاربران مجاز.","What are the three pillars of the CIA Triad in information security?",["Cloud, Identity, API","Confidentiality, Integrity, Availability","Cable, IP, Address","CPU, Internet, Access"],"The CIA Triad stands for Confidentiality, Integrity, and Availability."],["منطقه DMZ (Demilitarized Zone) در طراحی امنیت شبکه چیست؟",["شبکه‌ای که اصلاً به اینترنت وصل نیست","حالت پرواز در گوشی","یک زیرشبکه میانی ایزوله بین اینترنت و شبکه داخلی که سرورهای عمومی (مثل وب‌سرور و ایمیل) در آن قرار می‌گیرند","اتاق خنک‌کننده دیتاسنتر"],2,"اگر مهاجم به وب‌سرور داخل DMZ نفوذ کند، به‌دلیل فایروال داخلی همچنان دسترسی مستقیم به شبکه حساس شرکتی (LAN) ندارد.","What is a DMZ (Demilitarized Zone) in network security architecture?",["An air-gapped offline network","Airplane mode on phones","An isolated perimeter subnet between the Internet and internal LAN that hosts public-facing servers","A data center cooling room"],"A DMZ isolates public-facing servers so a compromise there does not grant direct access to the internal LAN."],["تفاوت IDS (سیستم تشخیص نفوذ) و IPS (سیستم پیشگیری از نفوذ) چیست؟",["IDS حملات را مسدود می‌کند ولی IPS فقط لاگ می‌گیرد","هر دو جایگزین کابل هستند","IPS فقط برای چاپگرهاست","IDS فقط ترافیک مخرب را تشخیص داده و هشدار می‌دهد (Passive)، اما IPS در مسیر ترافیک قرار گرفته و می‌تواند حمله را به‌طور فعال مسدود کند"],3,"IPS به‌صورت Inline نصب می‌شود تا در صورت مشاهده الگوی حمله، بسته‌های مخرب را بلافاصله Drop کند.","How does an IPS (Intrusion Prevention System) differ from an IDS (Intrusion Detection System)?",["IDS blocks attacks while IPS only logs","Both replace Ethernet cabling","IPS is only for printers","IDS passively detects and alerts on threats, whereas IPS sits inline and actively blocks malicious traffic"],"An IDS detects and alerts passively; an IPS sits inline to actively block detected attacks."],["حمله Man-in-the-Middle (MITM) چگونه عمل می‌کند؟",["سرور به‌طور خودکار آپدیت می‌شود","مهاجم رمز را روی کاغذ می‌نویسد","کاربر مرورگر را می‌بندد","مهاجم خود را مخفیانه بین دو طرف ارتباط قرار می‌دهد تا ترافیک را شنود کرده یا تغییر دهد"],3,"حملاتی مثل ARP Spoofing یا Evil Twin Wi-Fi می‌توانند زمینه MITM را فراهم کنند؛ استفاده از HTTPS/TLS و VPN دفاع کلیدی در برابر آن است.","How does a Man-in-the-Middle (MITM) attack work?",["A server auto-updates","An attacker writes down a password on paper","A user closes the browser","An attacker secretly intercepts and potentially alters communication between two parties"],"In a MITM attack, the attacker relays and eavesdrops on or tampers with traffic between two endpoints."],["اصل «حداقل دسترسی» (Principle of Least Privilege) در امنیت به چه معناست؟",["اعطای تنها حداقل مجوزهای لازم برای انجام وظیفه به هر کاربر، سرویس یا پورت","بستن تمام دسترسی‌ها برای همه از جمله ادمین","دادن دسترسی Root به همه کاربران برای راحتی","استفاده از رمزهای یک‌حرفی"],0,"محدود کردن دسترسی‌ها به حداقل ضروری باعث می‌شود در صورت لو رفتن یک حساب یا آسیب‌پذیری سرویس، دامنه خسارت به شدت محدود شود.","What does the Principle of Least Privilege mean?",["Granting users, services, and network rules only the minimum permissions required to perform their tasks","Blocking access for everyone including admins","Giving everyone root access for convenience","Using single-character passwords"],"Least Privilege minimizes blast radius by granting only the bare minimum access necessary."],["حمله ARP Spoofing (ARP Poisoning) در شبکه محلی چگونه اتفاق می‌افتد؟",["مهاجم پیام‌های جعلی ARP ارسال می‌کند تا آدرس MAC خودش را به‌عنوان Gateway معرفی کند و ترافیک قربانی را به سمت خود بکشد","مهاجم سرور DNS جهانی را خاموش می‌کند","مهاجم سرعت CPU را کم می‌کند","مهاجم کابل فیبر را قطع می‌کند"],0,"از آنجا که ARP احراز هویت ندارد، سوئیچ‌های سازمانی از قابلیت Dynamic ARP Inspection (DAI) برای مقابله با آن استفاده می‌کنند.","How does an ARP Spoofing (ARP Poisoning) attack work on a LAN?",["An attacker sends forged ARP replies linking their MAC to the gateway IP to intercept victim traffic","An attacker shuts down root DNS servers","An attacker throttles CPU speed","An attacker cuts a fiber cable"],"Forged ARP replies poison local ARP caches so traffic routes through the attacker's machine."],["پروتکل‌های مدرن و محبوب برای ساخت تونل VPN کدامند؟",["Telnet و HTTP","ARP و ICMP","WireGuard، OpenVPN و IPsec","FTP و POP3"],2,"WireGuard (سریع و مدرن)، OpenVPN و IPsec از استانداردترین و امن‌ترین پروتکل‌های VPN هستند.","Which protocols are widely used to build secure VPN tunnels?",["Telnet and HTTP","ARP and ICMP","WireGuard, OpenVPN, and IPsec","FTP and POP3"],"WireGuard, OpenVPN, and IPsec are leading modern VPN tunneling protocols."],["«Zero Trust Architecture» (معماری اعتماد صفر) بر چه اصلی استوار است؟",["از اینترنت استفاده نکن","به هر دستگاهی که داخل شبکه LAN است به‌طور پیش‌فرض اعتماد کن","هرگز اعتماد نکن، همیشه اعتبارسنجی کن (Never Trust, Always Verify) — چه داخل شبکه و چه خارج از آن","فایروال را حذف کن"],2,"در Zero Trust موقعیت فیزیکی داخل LAN به معنای اعتماد نیست و هر درخواست باید احراز هویت و مجوزدهی شود.","What core principle defines Zero Trust Architecture?",["Disconnect from the Internet","Automatically trust all devices inside the corporate LAN","Never trust, always verify—authenticate and authorize every access request regardless of network location","Remove all firewalls"],"Zero Trust assumes no implicit trust based on network location and verifies every request."],["حمله Phishing (فیشینگ) چیست؟",["ارسال ایمیل، پیامک یا صفحه جعلی شبیه سرویس‌های معتبر برای فریب کاربر و سرقت رمز عبور یا اطلاعات مالی","فشرده‌سازی پایگاه داده","اسکن پورت‌های باز با Nmap","خراب کردن فن سرور"],0,"فیشینگ رایج‌ترین روش مهندسی اجتماعی برای به دست آوردن اعتبارنامه‌ها و نفوذ اولیه به سازمان‌هاست.","What is a Phishing attack?",["Using deceptive emails, messages, or fake websites to trick users into revealing passwords or sensitive data","Compressing a database","Scanning open ports with Nmap","Breaking a server cooling fan"],"Phishing is a social engineering attack using spoofed communications to steal credentials or install malware."],["چرا احراز هویت چندعاملی (MFA / 2FA) امنیت حساب‌ها را به‌شدت بالا می‌برد؟",["چون حتی اگر رمز عبور لو برود، مهاجم بدون عامل دوم (مثل کد اپلیکیشن Authenticator یا کلید سخت‌افزاری) نمی‌تواند وارد شود","چون فایروال را خاموش می‌کند","چون نیاز به رمز عبور را حذف می‌کند","چون سرعت اینترنت را زیاد می‌کند"],0,"MFA ترکیب دو یا چند عامل مستقل (چیزی که می‌دانید، چیزی که دارید، چیزی که هستید) است.","Why does Multi-Factor Authentication (MFA / 2FA) dramatically strengthen account security?",["Even if a password is stolen, an attacker still cannot log in without the second factor (e.g., authenticator app or security key)","It disables firewalls","It removes all authentication","It increases Internet speed"],"MFA requires an additional verification factor beyond a password, blocking most credential-theft attacks."],["تفاوت فایروال شبکه (Network Firewall) و فایروال میزبان (Host-based Firewall مثل ufw یا Windows Firewall) چیست؟",["هر دو یک سخت‌افزار هستند","فایروال میزبان فقط روی روتر نصب می‌شود","فایروال شبکه فقط برای یک فایل است","فایروال شبکه در مرز شبکه از کل شبکه محافظت می‌کند، ولی فایروال میزبان روی خود سیستم‌عامل نصب شده و ترافیک همان دستگاه را کنترل می‌کند"],3,"ترکیب هر دو (دفاع در عمق / Defense in Depth) باعث می‌شود حتی ترافیک مخرب داخل LAN هم روی سرورها مسدود شود.","How does a Network Firewall differ from a Host-based Firewall (like UFW or Windows Firewall)?",["Both are identical hardware appliances","Host firewalls only run on routers","Network firewalls only guard one file","A network firewall protects a network perimeter, while a host-based firewall runs on an individual OS to filter that device's traffic"],"Network firewalls guard the perimeter; host-based firewalls protect individual machines (defense in depth)."],["حمله Brute-Force (جستجوی فراگیر) چگونه انجام می‌شود؟",["ارسال بسته Ping بزرگ","امتحان خودکار و سریع هزاران یا میلیون‌ها ترکیب نام کاربری و رمز عبور تا پیدا کردن رمز صحیح","حذف فایل hosts","تغییر کابل شبکه"],1,"مقابله با Brute-Force شامل رمزهای قوی، محدودسازی نرخ تلاش (Rate Limiting / Fail2ban)، کلید SSH و MFA است.","How does a Brute-Force attack work?",["Sending oversized pings","Automatically trying large numbers of password/credential combinations until the correct one succeeds","Deleting the hosts file","Swapping Ethernet cables"],"Brute-force attacks systematically guess credentials; defenses include strong passwords, rate limiting, SSH keys, and MFA."],["«Port Scanning» (مانند اجرا با ابزار Nmap) در امنیت شبکه چیست؟",["تمیز کردن گردوغبار پورت‌های سوئیچ","تست سرعت هارد دیسک","باز کردن همه پورت‌ها در فایروال","ارسال بسته‌های آزمایشی به پورت‌های یک میزبان برای کشف پورت‌های باز و سرویس‌های در حال اجرا"],3,"متخصصان امنیت برای ارزیابی سطح حمله و مهاجمان برای شناسایی سرویس‌های آسیب‌پذیر از اسکن پورت استفاده می‌کنند.","What is Port Scanning (e.g., with Nmap) in network security?",["Cleaning dust from switch ports","Benchmarking hard drive speed","Opening every port on a firewall","Probing a host's TCP/UDP ports to discover open ports and running services"],"Port scanning identifies listening services and exposed attack surface on a target host."],["در فایروال نسل جدید (NGFW - Next-Generation Firewall)، چه قابلیت مهمی نسبت به فایروال‌های سنتی اضافه شده است؟",["حذف کامل پشتیبانی از TCP","بازرسی عمیق بسته (DPI) در لایه ۷ (شناخت برنامه‌ها و پروتکل‌ها)، IPS یکپارچه و تحلیل تهدیدات","کار کردن بدون برق","فقط بررسی آدرس MAC"],1,"NGFW علاوه بر IP و Port می‌تواند نوع اپلیکیشن (لایه ۷)، ترافیک رمزنگاری‌شده و امضای نفوذ را تحلیل کند.","What key capability does a Next-Generation Firewall (NGFW) add over traditional firewalls?",["Dropping TCP support","Layer 7 Deep Packet Inspection (application awareness), integrated IPS, and threat intelligence","Battery-free operation","MAC-only filtering"],"NGFWs inspect traffic up to Layer 7 with application awareness, integrated IPS, and threat feeds."]],"13":[["دستور ping برای بررسی دسترسی‌پذیری یک میزبان از کدام پروتکل استفاده می‌کند؟",["SMTP","ICMP (Echo Request / Echo Reply)","FTP","TCP"],1,"ابزار ping بسته‌های ICMP Echo Request ارسال می‌کند و با دریافت ICMP Echo Reply وضعیت اتصال و زمان رفت‌وبرگشت (RTT) را می‌سنجد.","Which protocol does the ping utility use to test host reachability?",["SMTP","ICMP (Echo Request / Echo Reply)","FTP","TCP"],"ping sends ICMP Echo Request packets and listens for ICMP Echo Replies to measure reachability and RTT."],["اگر هنگام اجرای ping به یک وب‌سایت هیچ پاسخی نگرفتید، آیا قطعاً آن وب‌سایت از کار افتاده است؟",["بله، ۱۰۰٪ سرور خاموش است","خیر؛ بسیاری از سرورها و فایروال‌ها ترافیک ICMP (پینگ) را به دلایل امنیتی مسدود می‌کنند در حالی که HTTP/HTTPS سالم است","خیر، چون پینگ فقط در شب کار می‌کند","بله، چون پینگ و وب یک پورت دارند"],1,"مسدود بودن ICMP در فایروال بسیار رایج است؛ برای تست سرویس وب بهتر است از curl یا تست پورت TCP (مثل nc/telnet) استفاده شود.","If pinging a website times out, does that guarantee the website is down?",["Yes, the server is 100% offline","No; many servers and firewalls block ICMP Echo requests even while HTTP/HTTPS works normally","No, because ping only works at night","Yes, because ping and HTTP share port 80"],"Firewalls frequently drop ICMP traffic; test the actual TCP service port (e.g., curl or nc) to confirm."],["ابزار traceroute (در لینوکس/مک) یا tracert (در ویندوز) چه کاری انجام می‌دهد؟",["سرعت هارد دیسک را می‌سنجد","ترافیک را رمزنگاری می‌کند","مسیر کامل روترها (هاپ‌ها) و تأخیر هر گام از مبدأ تا مقصد را نمایش می‌دهد","رمز وای‌فای را بازیابی می‌کند"],2,"traceroute کمک می‌کند دقیقاً ببینید بسته‌ها در کدام روتر از مسیر متوقف شده یا دچار تأخیر شدید می‌شوند.","What does traceroute (Linux/macOS) or tracert (Windows) do?",["Measures hard drive speed","Encrypts traffic","Displays every router hop and latency along the path from source to destination","Recovers Wi-Fi passwords"],"traceroute maps each router hop along the path to a destination and reports per-hop latency."],["traceroute چگونه آدرس هر روتر میانی در مسیر را کشف می‌کند؟",["با پرسیدن از سرور DHCP","با ارسال بسته‌هایی با مقدار TTL افزایشی (1، 2، 3، ...) و دریافت پیام ICMP Time Exceeded از هر روتر","با اتصال SSH به تک‌تک روترها","با ارسال ARP به اینترنت"],1,"بسته با TTL=1 در اولین روتر منقضی می‌شود و آن روتر پیام Time Exceeded برمی‌گرداند؛ سپس TTL=2 روتر دوم را آشکار می‌کند و الی آخر.","How does traceroute discover each intermediate router along a path?",["By asking DHCP","By sending probes with incrementing TTL values (1, 2, 3...) and collecting ICMP Time Exceeded replies","By SSHing into every router","By sending ARP across the Internet"],"Incrementing TTL forces each successive router to expire the packet and return an ICMP Time Exceeded reply."],["ابزارهای nslookup و dig برای عیب‌یابی کدام سرویس شبکه استفاده می‌شوند؟",["SSH","DNS (بررسی رکوردهای A، MX، NS و ترجمه نام دامنه)","DHCP","STP"],1,"nslookup و dig پرس‌وجوهای مستقیم به سرورهای DNS می‌فرستند تا صحت رکوردها و پاسخگویی DNS بررسی شود.","Which network service are nslookup and dig used to troubleshoot?",["SSH","DNS (querying A, MX, NS records and name resolution)","DHCP","STP"],"nslookup and dig query DNS servers directly to inspect records and diagnose resolution issues."],["دستور netstat (یا جایگزین مدرن آن ss در لینوکس) چه اطلاعاتی را نمایش می‌دهد؟",["اتصالات فعال شبکه، پورت‌های در حال شنود (Listening Ports) و پروسه‌های مرتبط با آن‌ها","لیست فایل‌های داخل پوشه خانه","تاریخچه مرورگر","دمای پردازنده"],0,"برای مثال ss -tulnp یا netstat -tulnp نشان می‌دهد دقیقاً کدام سرویس روی کدام پورت TCP/UDP در حال گوش دادن است.","What information does netstat (or its modern Linux replacement ss) display?",["Active network connections, listening ports, and associated processes","Files in the home directory","Browser history","CPU temperature"],"netstat and ss inspect active sockets, listening TCP/UDP ports, and owning processes."],["ابزار Wireshark چیست و در عیب‌یابی شبکه چه نقشی دارد؟",["یک سیستم‌عامل لینوکسی","یک آنتی‌ویروس ساده","یک سرور DNS","یک تحلیل‌گر بسته‌های شبکه (Packet Analyzer / Sniffer) برای ضبط و بررسی دقیق تک‌تک فریم‌ها و بسته‌ها در همه لایه‌ها"],3,"Wireshark ترافیک شبکه را زنده ضبط یا فایل‌های pcap را باز می‌کند تا هدرهای Ethernet، IP، TCP، DNS و HTTP با جزئیات بررسی شوند.","What is Wireshark and what role does it play in troubleshooting?",["A Linux distribution","A simple antivirus","A DNS server","A network packet analyzer (sniffer) that captures and inspects individual frames and packets across all layers"],"Wireshark captures and decodes network packets across layers to diagnose deep protocol and connectivity issues."],["در Wireshark، کدام Display Filter فقط بسته‌های پروتکل DNS را نمایش می‌دهد؟",["filter(dns)","only dns","dns","show.dns"],2,"فیلترهای نمایشی Wireshark بسیار خوانا هستند؛ نوشتن dns فقط ترافیک DNS و نوشتن tcp.port == 443 فقط پورت 443 را نشان می‌دهد.","In Wireshark, which Display Filter shows only DNS packets?",["filter(dns)","only dns","dns","show.dns"],"Typing simply 'dns' in the Wireshark display filter bar isolates DNS traffic."],["در Wireshark، کدام Display Filter تمام بسته‌هایی را نشان می‌دهد که آدرس IP مبدأ یا مقصد آن‌ها 192.168.1.10 است؟",["ping 192.168.1.10","src_dst(192.168.1.10)","ip.addr == 192.168.1.10","host = 192.168.1.10"],2,"فیلتر ip.addr هم مبدأ (ip.src) و هم مقصد (ip.dst) را تطبیق می‌دهد.","Which Wireshark Display Filter matches packets with either source or destination IP 192.168.1.10?",["ping 192.168.1.10","src_dst(192.168.1.10)","ip.addr == 192.168.1.10","host = 192.168.1.10"],"ip.addr == 192.168.1.10 matches packets where that IP is either the source or destination."],["اگر اولین گام در عیب‌یابی یک سیستم بدون اینترنت، اجرای ping 127.0.0.1 باشد، این تست چه چیزی را بررسی می‌کند؟",["سالم بودن مودم وای‌فای","سالم بودن سرور DNS گوگل","سالم بودن کابل فیبر ISP","سالم بودن پشته نرم‌افزاری TCP/IP روی خود سیستم محلی"],3,"پینگ به آدرس Loopback (127.0.0.1) نشان می‌دهد پشته TCP/IP سیستم‌عامل به درستی کار می‌کند.","What does running 'ping 127.0.0.1' verify during troubleshooting?",["The Wi-Fi router","Google's DNS server","The ISP's fiber cable","That the local host's TCP/IP software stack is functioning"],"Pinging the loopback address confirms the local TCP/IP stack is operational."],["پینگ کردن Default Gateway (مثلاً ping 192.168.1.1) چه چیزی را تأیید می‌کند؟",["سالم بودن اتصال لایه ۱ تا ۳ بین دستگاه شما و روتر محلی (LAN)","فعال بودن VPN","باز بودن پورت 443 روی سایت مقصد","سالم بودن DNS اینترنت"],0,"اگر پینگ به Gateway جواب دهد، یعنی کابل/وای‌فای، کارت شبکه، IP و مسیر تا روتر محلی سالم است.","What does successfully pinging your Default Gateway (e.g., 192.168.1.1) confirm?",["Local LAN connectivity (Layers 1–3) between your device and the local router","That a VPN is active","That port 443 is open on a remote website","External DNS resolution"],"A successful gateway ping verifies local physical, link, and IP connectivity to your router."],["اگر در تحلیل Wireshark بسته‌های «TCP Retransmission» زیادی مشاهده کنید، این معمولاً نشانه چیست؟",["از دست رفتن بسته (Packet Loss)، ازدحام شبکه یا خطای لینک فیزیکی","تغییر نام دامنه","نصب گواهی TLS","عملکرد بی‌نقص شبکه"],0,"تکرار زیاد TCP Retransmission یعنی بسته‌ها به مقصد نرسیده یا ACK آن‌ها گم شده است و فرستنده مجبور به ارسال مجدد شده است.","What does seeing many 'TCP Retransmission' entries in Wireshark usually indicate?",["Packet loss, network congestion, or physical link issues","A DNS name change","A newly installed TLS certificate","Perfect network health"],"Frequent TCP retransmissions point to packet loss, congestion, or faulty cabling/links."],["ابزار tcpdump در سرورهای لینوکسی (بدون رابط گرافیکی) چه کاربردی دارد؟",["مدیریت کاربران","نصب بسته‌های نرم‌افزاری","جایگزین خط فرمانی (CLI) برای ضبط و تحلیل بسته‌های شبکه (و ذخیره خروجی pcap برای باز کردن در Wireshark)","ویرایش فایل‌های متنی"],2,"tcpdump اجازه می‌دهد مستقیماً از ترمینال سرور ترافیک را شنود کرده و با -w در فایل .pcap ذخیره کنید.","What is tcpdump used for on headless Linux servers?",["Managing user accounts","Installing software packages","Command-line packet capture and inspection (saving .pcap files for Wireshark analysis)","Editing text files"],"tcpdump captures packets from the CLI and can save .pcap files for deeper inspection in Wireshark."],["برای تست اینکه آیا یک پورت TCP خاص (مثلاً 443 یا 5432) روی یک سرور باز و قابل دسترس است، کدام دستور بسیار کاربردی است؟",["ls -la <host>","arp -d","mkdir <port>","nc -zv <host> <port> (یا Test-NetConnection در پاورشل)"],3,"ابزار Netcat با گزینه -zv (یا Test-NetConnection -Port در ویندوز) سریعاً اتصال TCP به پورت مقصد را تست می‌کند.","Which command quickly tests whether a specific TCP port (e.g., 443 or 5432) is reachable on a remote host?",["ls -la <host>","arp -d","mkdir <port>","nc -zv <host> <port> (or Test-NetConnection in PowerShell)"],"nc -zv (Netcat) or PowerShell's Test-NetConnection tests TCP handshakes to a specific port."],["در رویکرد عیب‌یابی Bottom-Up (از پایین به بالا بر اساس مدل OSI)، اولین لایه‌ای که باید بررسی شود کدام است؟",["لایه ۴ (پورت‌های TCP)","لایه ۷ (برنامه و مرورگر)","لایه ۵ (نشست)","لایه ۱ (فیزیکی: کابل، چراغ لینک، اتصال وای‌فای و برق تجهیزات)"],3,"در روش Bottom-Up ابتدا مطمئن می‌شوید کابل وصل است، چراغ لینک روشن است و ارتباط فیزیکی برقرار است؛ سپس لایه‌های بالاتر بررسی می‌شوند.","In the Bottom-Up OSI troubleshooting methodology, which layer do you check first?",["Layer 4 (TCP ports)","Layer 7 (Application)","Layer 5 (Session)","Layer 1 (Physical: cables, link lights, Wi-Fi signal, power)"],"Bottom-Up troubleshooting starts at Layer 1 (cables, link LEDs, power) before moving upward."],["ابزار mtr (My Traceroute) چه مزیتی نسبت به ping و traceroute جداگانه دارد؟",["رمز سرور را ریست می‌کند","فقط آدرس MAC را نشان می‌دهد","عملکرد ping و traceroute را ترکیب کرده و آمار پیوسته Packet Loss و تأخیر هر هاپ را زنده نشان می‌دهد","بسته‌ها را رمزنگاری می‌کند"],2,"mtr برای شناسایی دقیق هاپی که دچار افت بسته یا تأخیر متناوب است فوق‌العاده کارآمد است.","What advantage does mtr (My Traceroute) offer over running ping and traceroute separately?",["It resets server passwords","It only displays MAC addresses","It combines both to show continuous live latency and packet loss statistics for every hop","It encrypts traffic"],"mtr continuously probes every hop along the path, revealing intermittent packet loss and latency spikes."],["اگر خروجی دستور ping عبارت «Request timed out» را نشان دهد، این به چه معناست؟",["هیچ پاسخی طی زمان مجاز از مقصد دریافت نشد (بسته یا پاسخ در مسیر گم شده یا توسط فایروال مسدود شده است)","نام دامنه اشتباه تایپ شده است","سرعت پینگ صفر میلی‌ثانیه است","آدرس IP لوپ‌بک است"],0,"Request timed out یعنی فرستنده Echo Request را فرستاده اما تا پایان مهلت زمانی هیچ Echo Reply یا خطایی برنگشته است.","What does 'Request timed out' in ping output indicate?",["No reply was received within the timeout period (packets were dropped or blocked by a firewall)","The domain name has a typo","Latency is 0 ms","The target is loopback"],"Request timed out means no Echo Reply returned before the timeout, due to loss, routing failure, or firewall drops."],["ابزار curl در عیب‌یابی سرویس‌های وب و API چه کاربردی دارد؟",["ارسال درخواست‌های HTTP/HTTPS از خط فرمان، مشاهده هدرها (curl -I)، کدهای وضعیت و بررسی اتصال TLS","ساخت VLAN روی سوئیچ","اسکن ویروس هارد دیسک","تغییر آدرس MAC کارت شبکه"],0,"با curl -Iv https://example.com می‌توان روند DNS، اتصال TCP، گواهی TLS و پاسخ HTTP سرور را دقیقاً دید.","How is curl used in troubleshooting web services and APIs?",["Sending CLI HTTP/HTTPS requests, inspecting headers (curl -I), status codes, and TLS handshakes","Creating VLANs on a switch","Scanning drives for viruses","Changing NIC MAC addresses"],"curl tests HTTP/HTTPS endpoints from the CLI, showing headers, status codes, and TLS details."],["چرا در Wireshark برای دیدن کل ترافیک عبوری از یک کارت شبکه (حتی فریم‌هایی که خطاب به MAC سیستم خودتان نیست)، حالت Promiscuous Mode فعال می‌شود؟",["برای تغییر آدرس IP","تا کارت شبکه همه فریم‌های دریافتی روی سگمنت را به‌جای فیلتر کردن به Wireshark تحویل دهد","برای خاموش کردن فایروال","برای افزایش سرعت وای‌فای"],1,"به‌طور عادی NIC فریم‌هایی که MAC مقصدشان متفاوت است را دور می‌ریزد، اما Promiscuous Mode همه را تحویل می‌دهد (البته روی سوئیچ برای دیدن ترافیک پورت‌های دیگر Port Mirroring/SPAN لازم است).","Why does Wireshark enable Promiscuous Mode on a NIC?",["To change the IP address","So the NIC passes all received frames on the segment to Wireshark instead of discarding frames not addressed to its MAC","To turn off the firewall","To boost Wi-Fi speed"],"Promiscuous Mode instructs the NIC to pass all received frames to the capture engine rather than filtering by MAC."],["کدام ابزار خط فرمان اطلاعات کامل رابط‌های شبکه (IP، Subnet Mask، Gateway، DNS) را در ویندوز نمایش می‌دهد؟",["tasklist","ping /all","dir /s","ipconfig /all"],3,"در ویندوز ipconfig /all (و در لینوکس ip a همراه با ip route و resolvectl) تمام جزئیات تنظیمات IP را نمایش می‌دهد.","Which Windows command displays full network adapter configuration (IP, subnet mask, gateway, DNS, MAC)?",["tasklist","ping /all","dir /s","ipconfig /all"],"ipconfig /all displays complete interface details on Windows (including MAC, DHCP, gateway, and DNS)."]]},"linux-basic":{"1":[["در معنای دقیق فنی، «لینوکس» (Linux) به چه بخشی از سیستم اشاره دارد؟",["فقط زبان برنامه‌نویسی C","فقط مرورگر وب و محیط گرافیکی","هسته سیستم‌عامل (Kernel) که سخت‌افزار، حافظه و پروسه‌ها را مدیریت می‌کند","یک نرم‌افزار ویرایش عکس"],2,"لینوکس به‌طور دقیق هسته (Kernel) ساخته‌شده توسط لینوس توروالدز است و همراه با ابزارهای GNU و نرم‌افزارها یک سیستم‌عامل کامل (توزیع) می‌سازد.","Strictly speaking, what part of the operating system is 'Linux'?",["Only the C programming language","Only the web browser and GUI","The OS Kernel that manages hardware, memory, and processes","A photo editor"],"Linux is specifically the kernel created by Linus Torvalds; combined with user-space tools it forms a full OS distribution."],["هسته لینوکس در سال ۱۹۹۱ توسط چه کسی معرفی شد؟",["تیم برنرز لی","استیو جابز","بیل گیتس","لینوس توروالدز (Linus Torvalds)"],3,"لینوس توروالدز در سال ۱۹۹۱ اولین نسخه هسته لینوکس را به‌عنوان پروژه آزاد منتشر کرد.","Who created and released the Linux kernel in 1991?",["Tim Berners-Lee","Steve Jobs","Bill Gates","Linus Torvalds"],"Linus Torvalds created and announced the Linux kernel in 1991."],["منظور از «متن‌باز» (Open Source) بودن لینوکس چیست؟",["نیازی به سخت‌افزار ندارد","کد منبع آن به‌صورت عمومی در دسترس است و می‌توان آن را مطالعه، ویرایش و بازنشر کرد","فقط روی کامپیوترهای اپل اجرا می‌شود","اصلاً رمز عبور ندارد"],1,"لینوکس تحت مجوز GPLv2 منتشر شده که آزادی بررسی، اصلاح و اشتراک‌گذاری کد منبع را فراهم می‌کند.","What does it mean that Linux is Open Source?",["It needs no hardware","Its source code is publicly accessible to inspect, modify, and redistribute","It only runs on Apple hardware","It has no passwords"],"Open Source means the source code is freely inspectable, modifiable, and shareable (Linux uses GPLv2)."],["توزیع لینوکس (Linux Distribution / Distro) چیست؟",["فقط یک فایل متنی","مجموعه‌ای شامل هسته لینوکس، ابزارهای سیستمی، مدیر بسته و نرم‌افزارهای پیش‌فرض در یک بسته آماده نصب","نام کارت گرافیک","یک نوع کابل شبکه"],1,"توزیع‌هایی مانند Ubuntu، Debian، Fedora و Arch هسته لینوکس را با مدیر بسته‌ها و تنظیمات مختلف عرضه می‌کنند.","What is a Linux Distribution (Distro)?",["Just a text file","A complete OS bundle combining the Linux kernel, system utilities, package manager, and software","A graphics card brand","A type of network cable"],"A distro packages the Linux kernel with user-space tools, a package manager, and default configurations."],["توزیع Ubuntu بر پایه کدام توزیع مادر (Upstream) ساخته شده است؟",["Debian","Arch Linux","Slackware","Gentoo"],0,"اوبونتو از Debian مشتق شده و از فرمت بسته‌های .deb و مدیر بسته apt استفاده می‌کند.","Which parent distribution is Ubuntu based on?",["Debian","Arch Linux","Slackware","Gentoo"],"Ubuntu is derived from Debian and inherits the .deb package format and APT."],["کدام عبارت در نام نسخه‌های اوبونتو مانند «Ubuntu 24.04 LTS» به پشتیبانی طولانی‌مدت (Long-Term Support) اشاره دارد؟",["24","LTS","Ubuntu","04"],1,"نسخه‌های LTS اوبونتو هر دو سال یک‌بار منتشر می‌شوند و ۵ سال پشتیبانی امنیتی استاندارد دارند (مناسب سرورها و محیط کار).","In 'Ubuntu 24.04 LTS', what indicates Long-Term Support?",["24","LTS","Ubuntu","04"],"LTS stands for Long-Term Support, offering years of stability and security updates ideal for servers."],["توزیع Fedora رابطه نزدیکی با کدام سیستم‌عامل سازمانی لینوکس دارد؟",["Arch Linux","macOS","Debian","Red Hat Enterprise Linux (RHEL)"],3,"Fedora به‌عنوان پروژه پیشرو (Upstream) برای RHEL عمل می‌کند و از بسته‌های RPM و مدیر بسته dnf استفاده می‌کند.","Fedora is closely associated as the upstream community project for which enterprise OS?",["Arch Linux","macOS","Debian","Red Hat Enterprise Linux (RHEL)"],"Fedora serves as the upstream community distribution for Red Hat Enterprise Linux (RHEL)."],["مدل انتشار «Rolling Release» در توزیع‌هایی مثل Arch Linux به چه معناست؟",["انتشار نسخه جدید هر ۱۰ سال یک‌بار","به‌روزرسانی‌های مداوم و پیوسته بسته‌ها بدون نیاز به ارتقای نسخه‌ای بزرگ (مثلاً از نسخه ۲۲ به ۲۴)","نصب مجدد ویندوز هر ماه","عدم دریافت آپدیت امنیتی"],1,"در Rolling Release سیستم همیشه با آپدیت‌های پیوسته جدیدترین نسخه‌های نرم‌افزار را دریافت می‌کند.","What does the 'Rolling Release' model (used by Arch Linux) mean?",["A new release every 10 years","Continuous incremental updates without discrete major version upgrades","Reinstalling the OS monthly","No security updates"],"Rolling release distros update software continuously instead of releasing periodic major versions."],["کدام محیط دسکتاپ (Desktop Environment) به‌صورت پیش‌فرض در نسخه استاندارد Ubuntu و Fedora استفاده می‌شود؟",["Finder","PowerShell","GNOME","Explorer"],2,"GNOME یکی از محبوب‌ترین محیط‌های دسکتاپ لینوکس است و پیش‌فرض Ubuntu و Fedora Workstation به شمار می‌رود (در کنار KDE Plasma و XFCE).","Which Desktop Environment is the default on standard Ubuntu and Fedora Workstation?",["Finder","PowerShell","GNOME","Explorer"],"GNOME is the default desktop environment for both standard Ubuntu and Fedora Workstation."],["چرا لینوکس بر سرورهای وب، کلود (Cloud) و زیرساخت‌های DevOps تسلط دارد؟",["پایداری بالا، امنیت، متن‌باز و رایگان بودن، مصرف منابع بهینه و انعطاف‌پذیری در خط فرمان و اتوماسیون","چون فقط یک نرم‌افزار دارد","چون فقط روی کامپیوترهای خانگی اجرا می‌شود","چون به اینترنت وصل نمی‌شود"],0,"اکثر سرورهای اینترنت، کانتینرهای Docker و کلاسترهای Kubernetes بر پایه لینوکس اجرا می‌شوند.","Why does Linux dominate web servers, cloud infrastructure, and DevOps?",["High stability, security, open-source licensing, low resource overhead, and powerful CLI automation","It only runs one program","It only runs on home laptops","It doesn't connect to the Internet"],"Linux's stability, low overhead, open-source nature, and CLI automation make it the foundation of cloud and DevOps."],["کدام توزیع لینوکس به پایداری فوق‌العاده و چرخه آزمایش سخت‌گیرانه معروف است و پایه بسیاری از سرورها و توزیع‌هاست؟",["Symbian","Kali (برای دسکتاپ روزمره)","Debian","DOS"],2,"Debian Stable به دلیل ثبات کم‌نظیر، یکی از محبوب‌ترین انتخاب‌ها برای سرورها و پایه توزیع‌هایی مثل Ubuntu است.","Which Linux distro is renowned for rock-solid stability and serves as the base for Ubuntu and many servers?",["TempleOS","MS-DOS","Debian","Symbian"],"Debian Stable is famous for rigorous testing and reliability on servers."],["توزیع‌های Rocky Linux و AlmaLinux به‌عنوان جایگزین‌های سازگار دودویی (Binary-Compatible) با کدام سیستم‌عامل ساخته شده‌اند؟",["macOS","Android","Ubuntu Touch","Red Hat Enterprise Linux (RHEL)"],3,"پس از تغییر مسیر CentOS، توزیع‌های Rocky Linux و AlmaLinux سازگاری کامل با RHEL را به‌صورت رایگان ارائه می‌دهند.","Rocky Linux and AlmaLinux were created as binary-compatible alternatives to which OS?",["macOS","Android","Ubuntu Touch","Red Hat Enterprise Linux (RHEL)"],"Rocky Linux and AlmaLinux are community enterprise distros binary-compatible with RHEL."],["کدام ویژگی محیط دسکتاپ XFCE را از GNOME یا KDE متمایز می‌کند؟",["اجرا فقط روی موبایل","نیاز به ۶۴ گیگابایت رم","عدم پشتیبانی از ماوس","سبک بودن و مصرف رم و CPU بسیار پایین (مناسب سیستم‌های قدیمی‌تر و VMها)"],3,"XFCE یک محیط دسکتاپ سبک و سریع است که منابع بسیار کمی مصرف می‌کند.","What distinguishes the XFCE desktop environment from heavier environments?",["Mobile-only","Requires 64 GB RAM","No mouse support","Lightweight design with very low RAM and CPU usage, ideal for older hardware or VMs"],"XFCE is prized for being lightweight, fast, and frugal with RAM and CPU."],["کاربرد اصلی توزیع تخصصی Kali Linux چیست؟",["جایگزینی برای کاربران تازه‌کار روزمره","تدوین فیلم‌های هالیوودی","تست نفوذ (Penetration Testing)، ممیزی امنیت و تحقیقات امنیت سایبری","حسابداری فروشگاهی"],2,"کالی لینوکس مبتنی بر دبیان است و با صدها ابزار تست نفوذ پیش‌نصب برای متخصصان امنیت طراحی شده است.","What is the specialized purpose of Kali Linux?",["General beginner desktop OS","Video editing","Penetration testing, security auditing, and cybersecurity research","Retail accounting"],"Kali Linux is a Debian-based distro preloaded with penetration testing and security auditing tools."],["سیستم‌عامل اندروید (Android) در لایه پایین خود از هسته کدام سیستم‌عامل استفاده می‌کند؟",["هسته Solaris","هسته ویندوز NT","هسته MS-DOS","هسته لینوکس (Linux Kernel)"],3,"اندروید از یک نسخه سفارشی‌شده از هسته لینوکس برای مدیریت سخت‌افزار گوشی‌ها استفاده می‌کند.","Android is built on top of which operating system kernel?",["Solaris Kernel","Windows NT Kernel","MS-DOS Kernel","The Linux Kernel"],"Android uses a modified version of the Linux kernel underneath its user space."],["تفاوت کلیدی «سرور لینوکس» (مثلاً Ubuntu Server) با نسخه Desktop در چیست؟",["نسخه Server معمولاً بدون رابط گرافیکی (GUI) نصب می‌شود تا رم و CPU کمتر مصرف کند و سطح حمله کمتری داشته باشد","نسخه Server نمی‌تواند به شبکه وصل شود","نسخه Server فقط از یک کاربر پشتیبانی می‌کند","نسخه Desktop ترمینال ندارد"],0,"سرورهای لینوکس معمولاً از طریق SSH و خط فرمان مدیریت می‌شوند تا تمام منابع به سرویس‌های اصلی اختصاص یابد.","What is the key difference between a Linux Server edition and a Desktop edition?",["Server editions typically omit a GUI to minimize RAM/CPU usage and attack surface","Server editions cannot use networking","Server editions only allow one user","Desktop editions lack a terminal"],"Linux servers usually run headless without a GUI, reducing overhead and attack surface."],["کدام مجوز نرم‌افزاری (License) برای هسته لینوکس استفاده می‌شود؟",["GNU GPL v2","Adobe EULA","All Rights Reserved Commercial","Proprietary Closed License"],0,"هسته لینوکس تحت مجوز GNU General Public License نسخه ۲ (GPLv2) منتشر می‌شود.","Which open-source license governs the Linux kernel?",["GNU GPL v2","Adobe EULA","Commercial All-Rights-Reserved","Proprietary Closed License"],"The Linux kernel is licensed under the GNU General Public License version 2 (GPLv2)."],["توزیع بسیار سبک Alpine Linux بیشتر در کدام حوزه محبوبیت فوق‌العاده‌ای دارد؟",["بازی‌های سه‌بعدی سنگین","نصب روی کنسول بازی","ساخت ایمیج‌های بسیار کم‌حجم کانتینر (Docker / Containers)","ویرایش ویدیوی 8K"],2,"Alpine Linux به‌دلیل حجم پایه حدود ۵ مگابایت (با musl و BusyBox) انتخاب محبوب برای ایمیج‌های Docker است.","Where is ultra-lightweight Alpine Linux especially popular?",["AAA 3D gaming","Game consoles","Building tiny container images (Docker / Containers)","8K video editing"],"Alpine Linux (~5 MB base image) is widely favored for minimal, secure Docker container images."],["پروژه GNU (به رهبری ریچارد استالمن) چه نقشی در کنار هسته لینوکس داشت؟",["تولید ابزارهای کلیدی خط فرمان، کامپایلر GCC، کتابخانه glibc و پوسته Bash","ساخت سخت‌افزار مودم","طراحی پروتکل Wi-Fi","تولید سیستم‌عامل ویندوز"],0,"بخش بزرگی از ابزارهای روزمره لینوکس (مثل ls، cp، bash، gcc) متعلق به پروژه GNU هستند.","What did the GNU Project contribute alongside the Linux kernel?",["Core CLI utilities, the GCC compiler, glibc, and the Bash shell","Modem hardware","Wi-Fi standards","Windows OS"],"GNU supplied essential user-space tools like GCC, glibc, coreutils, and Bash."],["کدام دستور در اکثر توزیع‌های مدرن لینوکس نام و نسخه دقیق توزیع را نمایش می‌دهد؟",["mkdir version","cat /etc/os-release","ping distro","rm -rf /"],1,"فایل استاندارد /etc/os-release شامل نام، شناسه و شماره نسخه توزیع لینوکس است.","Which command displays the name and version of most modern Linux distributions?",["mkdir version","cat /etc/os-release","ping distro","rm -rf /"],"Reading /etc/os-release shows standardized distro name and version metadata."]],"2":[["برای تمرین امن لینوکس داخل ویندوز یا مک بدون تغییر پارتیشن‌های هارد اصلی، کدام روش بهترین و کم‌ریسک‌ترین انتخاب است؟",["نصب در ماشین مجازی (Virtual Machine مانند VirtualBox یا VMware)","جدا کردن هارد","فرمت کامل هارد دیسک اصلی","پاک کردن BIOS"],0,"ماشین مجازی یک محیط ایزوله با قابلیت Snapshot فراهم می‌کند که هیچ خطری برای سیستم‌عامل اصلی ندارد.","What is the safest, lowest-risk way to practice Linux inside Windows or macOS without modifying disk partitions?",["Installing Linux inside a Virtual Machine (VirtualBox, VMware, etc.)","Unplugging the disk","Formatting the primary hard drive","Erasing BIOS"],"VMs isolate Linux safely and support snapshots without risking your host OS."],["قابلیت WSL2 در ویندوز چیست؟",["برنامه فشرده‌سازی ZIP","یک نوع کابل بی‌سیم","آنتی‌ویروس ویندوز","Windows Subsystem for Linux نسخه ۲ که یک هسته واقعی لینوکس را به‌صورت سبک در کنار ویندوز اجرا می‌کند"],3,"WSL2 امکان اجرای مستقیم ترمینال اوبونتو/دبیان و ابزارهای لینوکس (و حتی Docker) را با یکپارچگی عالی داخل ویندوز می‌دهد.","What is WSL2 on Windows?",["A ZIP compressor","A wireless cable standard","Windows Antivirus","Windows Subsystem for Linux 2, running a real Linux kernel seamlessly alongside Windows"],"WSL2 runs a lightweight VM with a real Linux kernel tightly integrated into Windows."],["فایل با پسوند .iso هنگام دانلود یک توزیع لینوکس چیست؟",["یک فایل اکسل","یک فایل صوتی","یک اسکریپت پایتون","یک تصویر کامل از دیسک نصب (Disk Image) که می‌توان آن را روی فلش بوتیبل رایت کرد یا به ماشین مجازی داد"],3,"فایل ISO ایمیج کامل نصاب سیستم‌عامل است که در VM مستقیماً Mount می‌شود یا با ابزارهایی مثل Rufus/Ventoy روی USB ریخته می‌شود.","What is the .iso file downloaded for a Linux distribution?",["A spreadsheet","An audio file","A Python script","A complete installation disk image that can be mounted in a VM or flashed onto a bootable USB"],"An ISO file is an optical/disk image used to boot VMs or create bootable installation USBs."],["مزیت حالت «Live USB» در نصب لینوکس چیست؟",["امکان اجرا و تست کامل لینوکس مستقیماً از روی فلش USB بدون نصب روی هارد دیسک","نیاز نداشتن به رم","حذف خودکار ویندوز","افزایش ظرفیت هارد به ۱۰ ترابایت"],0,"با Live USB می‌توانید سازگاری سخت‌افزار (وای‌فای، صدا، گرافیک) را قبل از نصب دائمی امتحان کنید.","What is the advantage of booting Linux from a 'Live USB'?",["You can test-drive Linux directly from the USB drive without installing or altering your hard disk","It requires zero RAM","It automatically deletes Windows","It expands hard drive capacity"],"A Live USB runs Linux in RAM from the flash drive so you can test hardware before installing."],["در نصب Dual-Boot (نصب لینوکس در کنار ویندوز روی یک سیستم)، کدام نرم‌افزار معمولاً منوی انتخاب سیستم‌عامل هنگام روشن‌شدن کامپیوتر را نمایش می‌دهد؟",["Grep","DHCP","Nano","GRUB (Bootloader)"],3,"GRUB (Grand Unified Bootloader) هنگام بوت سیستم اجرا شده و به کاربر اجازه می‌دهد بین لینوکس و ویندوز انتخاب کند.","In a Dual-Boot setup with Windows and Linux, what software typically presents the OS selection menu at startup?",["Grep","DHCP","Nano","GRUB (Bootloader)"],"GRUB is the standard Linux bootloader that displays the boot menu to choose between OSes."],["پیش‌نیاز سخت‌افزاری که معمولاً باید در BIOS/UEFI فعال باشد تا ماشین‌های مجازی ۶۴ بیتی (VirtualBox/VMware/WSL2) روان اجرا شوند چیست؟",["حالت صرفه‌جویی چاپگر","بلوتوث نسخه ۱","مجازی‌سازی سخت‌افزاری (Intel VT-x یا AMD-V)","کارت صدا"],2,"فعال بودن VT-x (در پردازنده‌های Intel) یا AMD-V/SVM (در پردازنده‌های AMD) برای اجرای VMهای ۶۴ بیتی ضروری است.","Which BIOS/UEFI hardware feature must typically be enabled to run 64-bit VMs and WSL2 smoothly?",["Printer power saving","Bluetooth 1.0","Hardware Virtualization (Intel VT-x or AMD-V)","Sound card"],"Intel VT-x or AMD-V/SVM hardware virtualization is required for modern 64-bit hypervisors and WSL2."],["رایج‌ترین فایل‌سیستم پیش‌فرض برای پارتیشن‌های لینوکس (مانند اوبونتو و دبیان) کدام است؟",["FAT12","NTFS","ext4","HFS"],2,"ext4 (Fourth Extended Filesystem) فایل‌سیستم استاندارد، پایدار و Journaling در اکثر توزیع‌های لینوکس است (در کنار XFS و Btrfs).","What is the most common default filesystem for Linux partitions (such as in Ubuntu and Debian)?",["FAT12","NTFS","ext4","HFS"],"ext4 is the mature, reliable journaling filesystem used by default in many Linux distributions."],["نقش فضای Swap (پارتیشن یا فایل Swap) در لینوکس چیست؟",["کارت شبکه مجازی","فضای کمکی روی دیسک که هنگام پر شدن حافظه RAM (و برای Hibernate) استفاده می‌شود","پوشه ذخیره فیلم‌ها","رمزنگاری BIOS"],1,"وقتی رم پر شود، هسته لینوکس صفحات کم‌مصرف حافظه را موقتاً به Swap منتقل می‌کند تا سیستم کرش نکند.","What is the purpose of Swap space (partition or swapfile) in Linux?",["A virtual NIC","Overflow disk space used by the kernel when physical RAM fills up (and for hibernation)","A folder for videos","BIOS encryption"],"Swap acts as virtual memory overflow on disk when physical RAM is under pressure."],["قابلیت Snapshot در ماشین مجازی (VirtualBox / VMware) چه فایده‌ای برای یادگیری لینوکس دارد؟",["گرفتن عکس با وب‌کم","افزایش سرعت اینترنت","تغییر نسخه هسته","ذخیره وضعیت دقیق سیستم در یک لحظه تا در صورت خرابکاری بتوان ظرف چند ثانیه به حالت سالم برگشت"],3,"قبل از تست دستورات حساس یا تغییرات تنظیمات، گرفتن Snapshot خیال شما را برای بازگشت فوری راحت می‌کند.","Why is the Snapshot feature in VirtualBox/VMware so useful while learning Linux?",["It takes webcam photos","It boosts Internet speed","It upgrades the kernel","It captures the VM's exact state so you can instantly roll back if you break something"],"VM snapshots let you revert to a clean working state in seconds after risky experiments."],["چرا برخی کاربران هنگام پارتیشن‌بندی دستی لینوکس، پارتیشن /home را جدا از پارتیشن ریشه (/) می‌سازند؟",["تا در صورت نصب مجدد یا تعویض توزیع، فایل‌های شخصی کاربران در /home دست‌نخورده باقی بمانند","برای حذف نیاز به رمز عبور","چون لینوکس بدون دو هارد نصب نمی‌شود","برای کاهش سرعت بوت"],0,"جدا کردن /home نگهداری و بازیابی اطلاعات شخصی را هنگام ارتقا یا نصب مجدد سیستم‌عامل بسیار ساده می‌کند.","Why do some users place /home on a separate partition from root (/)?",["So personal user files remain intact if the OS is reinstalled or switched","To remove passwords","Because Linux requires two physical drives","To slow down boot time"],"A separate /home partition preserves user data across OS reinstalls."],["در تنظیمات شبکه ماشین مجازی، تفاوت حالت NAT با Bridged Adapter چیست؟",["هر دو دقیقاً یک کار می‌کنند","در Bridged ماشین مجازی آفلاین است","در NAT اینترنت وجود ندارد","در NAT ماشین مجازی پشت IP میزبان به اینترنت وصل می‌شود، اما در Bridged مانند یک دستگاه مستقل روی LAN واقعی IP می‌گیرد"],3,"اگر می‌خواهید از سایر دستگاه‌های شبکه محلی به‌راحتی به VM با SSH وصل شوید، Bridged (یا Host-Only/Port Forwarding) کاربردی است.","In VirtualBox/VMware networking, how does Bridged Adapter differ from NAT?",["They behave identically","Bridged is offline-only","NAT has no Internet","NAT shares the host's IP for outbound access, while Bridged places the VM directly on the physical LAN with its own LAN IP"],"NAT hides the VM behind the host's IP; Bridged gives the VM its own direct IP on the physical LAN."],["کدام ابزارهای محبوب برای ساخت فلش بوتیبل لینوکس (Live USB) استفاده می‌شوند؟",["Excel و Word","Rufus، BalenaEtcher و Ventoy","Wireshark و Nmap","Notepad و Paint"],1,"Rufus (در ویندوز)، BalenaEtcher (چندپلتفرمی) و Ventoy (پشتیبانی از چند ISO روی یک فلش) محبوب‌ترین ابزارها هستند.","Which popular tools are used to create a bootable Linux USB drive?",["Excel and Word","Rufus, BalenaEtcher, and Ventoy","Wireshark and Nmap","Notepad and Paint"],"Rufus, BalenaEtcher, and Ventoy are widely used to create bootable Linux USBs."],["در سیستم‌های مدرن مبتنی بر UEFI، جدول پارتیشن‌بندی استاندارد کدام است؟",["GPT (GUID Partition Table)","FAT16","ASCII","DNS"],0,"UEFI از جدول پارتیشن GPT و یک پارتیشن کوچک EFI System Partition (با فرمت FAT32) برای بوت‌لودرها استفاده می‌کند.","Which partition table standard is paired with modern UEFI firmware?",["GPT (GUID Partition Table)","FAT16","ASCII","DNS"],"Modern UEFI systems use GPT (GUID Partition Table) along with an EFI System Partition."],["چرا پس از دانلود فایل ISO لینوکس، بررسی Checksum (مانند SHA-256) توصیه می‌شود؟",["برای اطمینان از اینکه فایل حین دانلود خراب نشده و توسط شخص ثالث دستکاری (Tamper) نشده است","برای کم کردن حجم فایل","برای فعال‌سازی کارت گرافیک","برای گرفتن لایسنس پولی"],0,"مقایسه هش SHA-256 فایل دانلودشده با هش رسمی سایت توزیع، اصالت و سلامت کامل فایل را تضمین می‌کند.","Why is verifying the SHA-256 checksum of a downloaded Linux ISO recommended?",["To confirm the download isn't corrupted and hasn't been tampered with","To shrink the file size","To enable graphics drivers","To activate a paid license"],"Checking the SHA-256 hash verifies file integrity and authenticity."],["در ویندوز ۱۰/۱۱، ساده‌ترین دستور در PowerShell/CMD (با دسترسی ادمین) برای نصب سریع WSL2 و اوبونتو چیست؟",["format c:","wsl --install","linux --start","ping wsl"],1,"دستور wsl --install به‌طور خودکار پیش‌نیازهای WSL2 و توزیع پیش‌فرض Ubuntu را نصب می‌کند.","What is the simplest Windows command (in an elevated terminal) to install WSL2 and default Ubuntu?",["format c:","wsl --install","linux --start","ping wsl"],"Running 'wsl --install' enables WSL2 and installs Ubuntu automatically."],["در نصب دستی لینوکس، نقطه اتصال (Mount Point) اصلی سیستم‌عامل که همه پوشه‌های دیگر زیرمجموعه آن هستند با چه نمادی مشخص می‌شود؟",["C:\\","/","#","~"],1,"در لینوکس یک درخت دایرکتوری واحد وجود دارد که از ریشه (/) شروع می‌شود و درایو C:\\ یا D:\\ نداریم.","During Linux installation, what symbol represents the root mount point?",["C:\\","/","#","~"],"Linux uses a single unified directory hierarchy rooted at '/'."],["برای اجرای راحت‌تر کلیپ‌بورد مشترک و تغییر اندازه خودکار صفحه در VirtualBox چه بسته کمکی داخل ماشین مجازی نصب می‌شود؟",["WinRAR","Adobe Flash","VirtualBox Guest Additions","DirectX 9"],2,"Guest Additions درایورهای گرافیک، اشتراک پوشه و کپی/پیست دوطرفه بین میزبان و مهمان را فعال می‌کند.","Which package installed inside a VirtualBox VM enables shared clipboard, folder sharing, and dynamic screen resizing?",["WinRAR","Adobe Flash","VirtualBox Guest Additions","DirectX 9"],"VirtualBox Guest Additions adds drivers for display scaling, shared folders, and clipboard sharing."],["تفاوت Hypervisor نوع ۱ (Type-1 مثل ESXi/KVM/Proxmox) و نوع ۲ (Type-2 مثل VirtualBox) چیست؟",["Type-1 بدون CPU کار می‌کند","Type-1 مستقیماً روی سخت‌افزار (Bare-Metal) اجرا می‌شود، اما Type-2 به‌عنوان یک برنامه روی سیستم‌عامل میزبان نصب می‌شود","Type-2 فقط روی سرورهاست","هیچ تفاوتی ندارند"],1,"در دیتاسنترها از Hypervisorهای Type-1 برای کارایی بالا و روی لپ‌تاپ شخصی معمولاً از Type-2 (مثل VirtualBox) استفاده می‌شود.","What is the difference between a Type-1 and Type-2 Hypervisor?",["Type-1 needs no CPU","Type-1 runs directly on bare-metal hardware, whereas Type-2 runs as an application on top of a host OS","Type-2 is only for data centers","There is no difference"],"Type-1 hypervisors run bare-metal on hardware; Type-2 hypervisors run atop an existing host OS."],["چرا قبل از نصب Dual-Boot همیشه توصیه می‌شود از اطلاعات مهم ویندوز بکاپ بگیرید؟",["چون Dual-Boot غیرقانونی است","چون لینوکس همیشه کل هارد را پاک می‌کند","چون کوچک‌ترین اشتباه در تغییر اندازه یا انتخاب پارتیشن می‌تواند باعث از بین رفتن داده‌ها شود","چون ویندوز پس از آن دیگر روشن نمی‌شود"],2,"عملیات تغییر پارتیشن دیسک ذاتاً ریسک خطای انسانی یا قطع برق دارد، پس بکاپ‌گیری قبل از نصب یک اصل طلایی است.","Why is backing up important data strongly advised before setting up Dual-Boot?",["Dual-Boot is unsupported","Linux always erases the entire drive","Any mistake or power loss while resizing or selecting partitions can cause data loss","Windows can never boot again"],"Partition resizing carries risk of accidental overwrite or interruption, so backups are essential."],["در WSL2، فایل‌های درایو C ویندوز معمولاً در کدام مسیر داخل ترمینال لینوکس قابل دسترسی هستند؟",["/bin/win","/var/c","/mnt/c","/etc/windows"],2,"WSL درایوهای ویندوز را به‌طور خودکار زیر شاخه /mnt/ (مثلاً /mnt/c و /mnt/d) مانت می‌کند.","Inside WSL2, where is the Windows C: drive automatically mounted?",["/bin/win","/var/c","/mnt/c","/etc/windows"],"WSL automatically mounts Windows drives under /mnt/, such as /mnt/c."]],"3":[["تفاوت اصلی «ترمینال» (Terminal Emulator) و «شل» (Shell مانند Bash یا Zsh) چیست؟",["هیچ تفاوتی ندارند","ترمینال فقط برای ویندوز است","شل همان مانیتور است","ترمینال پنجره/رابطی است که متن را نمایش و دریافت می‌کند، اما شل برنامه‌ای است که دستورات شما را تفسیر و اجرا می‌کند"],3,"Terminal Emulator محیط ورودی/خروجی متنی است و Shell (مثل Bash) مفسر دستوراتی است که داخل آن اجرا می‌شود.","What is the difference between a Terminal and a Shell (like Bash or Zsh)?",["They are identical","Terminals only exist on Windows","The shell is the monitor","The terminal is the interface window for input/output, while the shell is the command interpreter running inside it"],"A terminal emulator provides the text UI; the shell parses and executes your commands."],["در خط فرمان لینوکس، ساختار استاندارد یک دستور چگونه است؟",["options arguments command","command [options] [arguments]","arguments command options","فقط یک کلمه بدون آرگومان"],1,"ابتدا نام دستور، سپس گزینه‌ها (معمولاً با - یا --) و بعد آرگومان‌ها (مثلاً نام فایل یا مسیر) می‌آیند؛ مثل ls -la /etc.","What is the standard syntax structure of a Linux command?",["options arguments command","command [options] [arguments]","arguments command options","Always one single word"],"Linux commands follow the pattern: command [options] [arguments], e.g., ls -la /etc."],["کلید میانبر Tab در ترمینال لینوکس چه کاری انجام می‌دهد؟",["سیستم را ریستارت می‌کند","نام دستورات، فایل‌ها و مسیرها را به‌طور خودکار تکمیل (Auto-Complete) می‌کند","فایل را حذف می‌کند","ترمینال را می‌بندد"],1,"زدن یک‌بار Tab نام یکتا را تکمیل می‌کند و دوبار Tab تمام گزینه‌های ممکن را فهرست می‌کند.","What does pressing the Tab key do in a Linux terminal?",["Reboots the system","Auto-completes command names, filenames, and paths","Deletes files","Closes the terminal"],"Tab auto-completes commands and paths; double-Tab lists multiple matching possibilities."],["میانبر صفحه‌کلید Ctrl + C در ترمینال چه عملی انجام می‌دهد؟",["متن را کپی می‌کند","سیستم را خاموش می‌کند","سیگنال SIGINT می‌فرستد و اجرای دستور/پروسه فعلی در پیش‌زمینه را متوقف (لغو) می‌کند","صفحه را پاک می‌کند"],2,"در ترمینال لینوکس Ctrl+C برای لغو اجرای دستور فعلی (مثلاً ping بی‌پایان) است؛ برای کپی معمولاً Ctrl+Shift+C به کار می‌رود.","What does Ctrl + C do in a Linux terminal?",["Copies selected text","Shuts down the PC","Sends SIGINT to interrupt/cancel the currently running foreground command","Clears the screen"],"Ctrl+C sends SIGINT to abort the active foreground command (Ctrl+Shift+C typically copies text)."],["میانبر Ctrl + L در ترمینال معادل کدام دستور است؟",["ls","reboot","exit","clear (پاک کردن صفحه ترمینال)"],3,"Ctrl + L صفحه نمایش ترمینال را بدون از بین بردن دستور در حال تایپ پاک و مرتب می‌کند.","Which command is the shortcut Ctrl + L equivalent to in a terminal?",["ls","reboot","exit","clear (clears the terminal screen)"],"Ctrl+L clears the terminal screen just like typing 'clear'."],["میانبر Ctrl + R در Bash و Zsh چه کاربرد بسیار مفیدی دارد؟",["جستجوی تعاملی برعکس در تاریخچه دستورات قبلی (Reverse Search)","ریستارت کردن سیستم","تغییر رنگ ترمینال","حذف همه فایل‌ها"],0,"با Ctrl + R و تایپ بخشی از یک دستور قدیمی، شل آخرین دستور منطبق را از history پیدا می‌کند.","What useful feature does Ctrl + R trigger in Bash and Zsh?",["Interactive reverse search through command history","Reboots the computer","Changes terminal colors","Deletes all files"],"Ctrl+R opens reverse-i-search to quickly find previously run commands in history."],["در پرامپت ترمینال، نماد $ در برابر نماد # معمولاً چه تفاوتی را نشان می‌دهد؟",["هیچ تفاوتی ندارند","$ فقط برای پول است و # برای شبکه","# یعنی ترمینال قفل است","$ نشان‌دهنده کاربر عادی و # نشان‌دهنده کاربر ریشه (root) است"],3,"دیدن # در پرامپت یک هشدار بصری مهم است که دستورات شما با دسترسی کامل مدیر کل (root) اجرا می‌شوند.","In a shell prompt, what do the symbols $ and # conventionally indicate?",["No difference","$ is for currency and # is for networking","# means the terminal is locked","$ indicates a regular user, while # indicates the root (superuser)"],"$ denotes a standard user prompt, whereas # warns that you have root privileges."],["کدام دستور تاریخچه دستورات اخیراً اجراشده شما در شل را نمایش می‌دهد؟",["logme","showcmd","history","past"],2,"دستور history فهرست شماره‌گذاری‌شده دستورات قبلی را نشان می‌دهد (که در فایل ~/.bash_history یا ~/.zsh_history ذخیره می‌شود).","Which command displays your recently executed shell commands?",["logme","showcmd","history","past"],"The 'history' command lists previously entered commands stored in your shell history."],["در Bash، تایپ !! (دو علامت تعجب) چه کاری انجام می‌دهد؟",["آخرین دستور اجراشده را دوباره اجرا می‌کند (مثلاً sudo !!)","تاریخچه را پاک می‌کند","دو پوشه می‌سازد","ترمینال را می‌بندد"],0,"برای مثال اگر دستوری بدون sudo خطای دسترسی داد، با تایپ sudo !! دقیقاً همان دستور با sudo اجرا می‌شود.","In Bash, what does typing '!!' expand to?",["The entire previous command (commonly used as 'sudo !!')","Clears history","Creates two folders","Closes the terminal"],"!! repeats the last executed command—'sudo !!' reruns it with root privileges."],["میانبر Ctrl + D در یک خط خالی ترمینال چه کاری انجام می‌دهد؟",["پروسه را متوقف نمی‌کند","فایل را دانلود می‌کند","صفحه را پاک می‌کند","سیگنال EOF می‌فرستد و نشست فعلی شل را می‌بندد (معادل exit)"],3,"Ctrl + D نشانگر End-Of-File است و در پرامپت خالی باعث خروج تمیز از شل یا نشست SSH می‌شود.","What does pressing Ctrl + D on an empty command line do?",["Opens a new window","Downloads a file","Clears the screen","Sends EOF and exits the current shell session (like typing exit)"],"Ctrl+D sends End-of-File (EOF), cleanly closing the current shell session."],["میانبرهای Ctrl + A و Ctrl + E در خط فرمان به ترتیب مکان‌نما را به کجا می‌برند؟",["ابتدای خط (A) و انتهای خط (E)","بالای صفحه و پایین صفحه","پوشه قبلی و بعدی","انتهای خط (A) و ابتدای خط (E)"],0,"Ctrl + A (ابتدا) و Ctrl + E (End / انتها) سرعت ویرایش دستورات طولانی را بسیار بالا می‌برند.","Where do Ctrl + A and Ctrl + E move the cursor on the command line?",["Beginning of the line (A) and end of the line (E)","Top and bottom of screen","Previous and next folder","End of the line (A) and beginning of the line (E)"],"Ctrl+A jumps to the start of the line; Ctrl+E jumps to the end."],["تفاوت دستور echo 'Hello $USER' با echo \"Hello $USER\" در Bash چیست؟",["تک‌کوتیشن خطای سینتکس می‌دهد","در تک‌کوتیشن ('') متغیر $USER تفسیر نمی‌شود و عیناً چاپ می‌شود، اما در دابل‌کوتیشن (\"\") مقدار متغیر جایگزین می‌شود","هر دو دقیقاً یک خروجی دارند","دابل‌کوتیشن متن را پاک می‌کند"],1,"Single quotes همه کاراکترها را کاملاً تحت‌اللفظی نگه می‌دارند، ولی Double quotes اجازه گسترش متغیرها ($VAR) را می‌دهند.","What is the difference between echo 'Hello $USER' and echo \"Hello $USER\" in Bash?",["Single quotes cause a syntax error","Single quotes treat $USER literally, whereas double quotes expand the $USER variable","Both produce identical output","Double quotes delete text"],"Single quotes preserve literal strings; double quotes allow variable expansion."],["کاربرد عملگر && بین دو دستور (مانند cmd1 && cmd2) چیست؟",["فقط دستور دوم اجرا می‌شود","هر دو دستور بدون توجه به خطا اجرا می‌شوند","دستور دوم فقط در صورتی اجرا می‌شود که دستور اول با موفقیت (کد خروج 0) تمام شده باشد","خروجی اولی را حذف می‌کند"],2,"مثلاً در sudo apt update && sudo apt upgrade، ارتقا فقط زمانی اجرا می‌شود که update بدون خطا تمام شود.","What does chaining two commands with && (cmd1 && cmd2) do?",["Runs only cmd2","Runs both regardless of errors","Runs cmd2 only if cmd1 succeeds (exit status 0)","Discards output of cmd1"],"&& runs the second command only when the first exits with status 0 (success)."],["تفاوت سمی‌کالن (;) با && بین دو دستور (cmd1 ; cmd2) چیست؟",["تفاوتی ندارند","سمی‌کالن یک کامنت است","در ; دستور دوم در هر صورت اجرا می‌شود، حتی اگر دستور اول با خطا شکست بخورد","در ; فقط دستور اول اجرا می‌شود"],2,"عملگر ; دستورات را صرفاً پشت سر هم اجرا می‌کند و به کد خروج دستور قبلی کاری ندارد.","How does ; differ from && in 'cmd1 ; cmd2'?",["They behave identically","; starts a comment","With ; cmd2 runs unconditionally even if cmd1 fails","With ; only cmd1 runs"],"A semicolon runs commands sequentially regardless of whether the first succeeded or failed."],["کد خروج (Exit Status) برابر با 0 در لینوکس به چه معناست و با کدام متغیر نمایش داده می‌شود؟",["شماره کاربر؛ با $UID","موفقیت دستور؛ با متغیر $? قابل مشاهده است","خاموشی سیستم؛ با $0","خطای بحرانی؛ با متغیر $!"],1,"در لینوکس کد خروج 0 نشانه موفقیت و هر عدد غیرصفر (1 تا 255) نشانه خطا است که در $? ذخیره می‌شود.","What does exit status 0 mean in Linux, and which variable holds the last command's exit status?",["User ID; stored in $UID","Success; stored in $?","Shutdown; stored in $0","Critical error; stored in $!"],"Exit code 0 means success (non-zero indicates an error), accessible via $?."],["در خط فرمان لینوکس، آیا نام دستورات و فایل‌ها به حروف بزرگ و کوچک حساس (Case-Sensitive) هستند؟",["فقط در Zsh حساسند","فقط دستورات حساسند نه فایل‌ها","خیر؛ دقیقاً مثل ویندوز حساس نیستند","بله؛ فایل Report.txt و report.txt دو فایل متفاوت‌اند و دستور LS با ls فرق دارد"],3,"لینوکس کاملاً Case-Sensitive است؛ ls معتبر است ولی LS معمولاً یافت نمی‌شود.","Are commands and filenames case-sensitive in Linux?",["Only in Zsh","Only commands are case-sensitive","No, they are case-insensitive","Yes; Report.txt and report.txt are distinct files, and LS differs from ls"],"Linux commands and standard filesystems are strictly case-sensitive."],["فایل تنظیمات شخصی پوسته Bash که هر بار با باز کردن یک ترمینال تعاملی جدید اجرا می‌شود کدام است؟",["~/.bashrc","~/.bash_error","/etc/hosts","/var/log/bash"],0,"در فایل ~/.bashrc می‌توانید aliasها، ظاهر پرامپت و متغیرهای محیطی شخصی خود را تنظیم کنید (در Zsh فایل ~/.zshrc است).","Which per-user configuration file is loaded each time an interactive Bash terminal starts?",["~/.bashrc","~/.bash_error","/etc/hosts","/var/log/bash"],"~/.bashrc stores personal aliases, prompt settings, and environment configurations for Bash."],["تفاوت گزینه کوتاه (مثل ls -a) و گزینه بلند (مثل ls --all) در دستورات لینوکس چیست؟",["گزینه بلند فقط برای روت است","گزینه کوتاه یک خط تیره و یک حرف دارد (قابل ترکیب مثل -la)، اما گزینه بلند دو خط تیره و نام خواناتر دارد","گزینه کوتاه کار نمی‌کند","گزینه بلند سرعت را کم می‌کند"],1,"بسیاری از دستورات GNU هر دو فرم کوتاه و بلند را برای راحتی تایپ و خوانایی اسکریپت‌ها پشتیبانی می‌کنند.","What is the difference between short options (-a) and long options (--all) in Linux commands?",["Long options are root-only","Short options use a single dash and letter (combinable like -la), while long options use double dashes with descriptive names","Short options are deprecated","Long options run slower"],"Short flags (-a) are compact and combinable (-la); long flags (--all) improve readability in scripts."],["کدام دستور نشان می‌دهد در حال حاضر از کدام شل (Shell) استفاده می‌کنید؟",["echo $SHELL","cat /shell","mkdir $SHELL","ping shell"],0,"متغیر محیطی $SHELL مسیر شل پیش‌فرض شما (مثلاً /bin/bash یا /bin/zsh) را نمایش می‌دهد (و echo $0 شل جاری را).","Which command shows your default login shell?",["echo $SHELL","cat /shell","mkdir $SHELL","ping shell"],"echo $SHELL prints the path to your default shell, such as /bin/bash or /bin/zsh."],["در Bash، نماد # در ابتدای یک خط (یا بعد از فاصله) به چه معناست؟",["خروجی را چاپ می‌کند","فایل را حذف می‌کند","توضیح یا کامنت (Comment) است و توسط شل اجرا نمی‌شود","دستور را با دسترسی root اجرا می‌کند"],2,"هر متنی که بعد از # بیاید به عنوان یادداشت نادیده گرفته می‌شود و در اسکریپت‌نویسی و فایل‌های کانفیگ کاربرد فراوان دارد.","What does the # character mean at the beginning of a line in a Bash script or config file?",["Prints output","Deletes a file","A comment ignored by the shell","Runs the line as root"],"Lines starting with # are comments and are ignored during execution."]],"4":[["در استاندارد سلسله‌مراتب فایل‌سیستم لینوکس (FHS)، بالاترین سطح درخت دایرکتوری چیست؟",["/root","C:\\","/home","/ (دایرکتوری ریشه / Root Directory)"],3,"تمام فایل‌ها، پوشه‌ها و حتی دیسک‌های متصل‌شده در لینوکس زیر دایرکتوری واحد / قرار می‌گیرند.","In the Linux Filesystem Hierarchy Standard (FHS), what is the very top of the directory tree?",["/root","C:\\","/home","/ (the root directory)"],"Every file, directory, and mounted device in Linux resides beneath the root directory '/'."],["فایل‌های پیکربندی و تنظیمات سیستمی لینوکس و سرویس‌ها (مانند شبکه، SSH و کاربران) در کدام پوشه ذخیره می‌شوند؟",["/etc","/tmp","/bin","/media"],0,"پوشه /etc محل استاندارد فایل‌های پیکربندی سیستم و برنامه‌هاست (مثل /etc/passwd، /etc/hosts، /etc/ssh/sshd_config).","Where are system-wide and service configuration files stored in Linux?",["/etc","/tmp","/bin","/media"],"/etc holds host-specific system and service configuration files."],["پوشه شخصی فایل‌ها و تنظیمات کاربران عادی سیستم در کجا قرار دارد؟",["/root","/var","/sbin","/home"],3,"هر کاربر عادی پوشه اختصاصی خود را داخل /home (مثلاً /home/ali) دارد.","Where are regular users' personal home directories located?",["/root","/var","/sbin","/home"],"Standard users get personal directories under /home (e.g., /home/username)."],["تفاوت / (دایرکتوری ریشه) با /root چیست؟",["/ ریشه کل فایل‌سیستم است، اما /root پوشه خانگی (Home Directory) اختصاصی کاربر مدیر کل (root) است","/root مخصوص کاربران عادی است","هر دو دقیقاً یک پوشه هستند","/ فقط برای فایل‌های موقت است"],0,"برخلاف کاربران عادی که پوشه‌شان در /home است، پوشه خانگی کاربر root مستقیماً /root است.","What is the difference between / and /root?",["/ is the root of the entire filesystem, while /root is the home directory of the root superuser","/root is for regular users","They are the exact same directory","/ is only for temporary files"],"/ is the top-level filesystem root; /root is specifically the superuser's home folder."],["فایل‌های متغیر سیستم مانند فایل‌های لاگ (/var/log)، صف ایمیل، کش و دیتابیس‌ها در کدام پوشه نگهداری می‌شوند؟",["/boot","/etc","/var","/bin"],2,"/var مخفف Variable Data است و فایل‌هایی را نگه می‌دارد که حجم آن‌ها حین کار سیستم مدام تغییر می‌کند (به‌ویژه لاگ‌ها در /var/log).","Which directory holds variable data such as system logs (/var/log), caches, spools, and databases?",["/boot","/etc","/var","/bin"],"/var (variable) stores growing/changing data like logs, caches, mail spools, and databases."],["پوشه /tmp چه کاربردی دارد؟",["ذخیره دائمی بکاپ‌های حساس","ذخیره هسته لینوکس","ذخیره فایل‌های موقت برنامه‌ها و کاربران که معمولاً پس از ریستارت پاک می‌شوند","ذخیره رمز کاربران"],2,"تمام کاربران به /tmp دسترسی نوشتن دارند (با Sticky Bit) و فایل‌های آن موقتی هستند.","What is the /tmp directory used for?",["Permanent sensitive backups","Storing the Linux kernel","Temporary files created by programs and users, usually cleared on reboot","Storing user passwords"],"/tmp holds temporary files accessible to all users and is typically wiped on reboot."],["فایل‌های مربوط به بوت سیستم، هسته لینوکس (vmlinuz) و تنظیمات بوت‌لودر GRUB در کدام پوشه قرار دارند؟",["/tmp","/boot","/home","/opt"],1,"پوشه /boot فایل‌های ضروری برای بالا آمدن سیستم‌عامل پیش از اجرای کامل سیستم را نگه می‌دارد.","Where are the Linux kernel (vmlinuz), initramfs, and GRUB bootloader files stored?",["/tmp","/boot","/home","/opt"],"/boot contains the static files needed to boot the operating system."],["در لینوکس عبارت «Everything is a file» به چه معناست و فایل‌های سخت‌افزارها (مثل دیسک /dev/sda) در کدام پوشه هستند؟",["فقط فایل‌های متنی وجود دارند در /txt","دستگاه‌ها در /home/devices هستند","سخت‌افزارها در /tmp هستند","سخت‌افزارها نیز مانند فایل در پوشه /dev نمایش داده می‌شوند"],3,"پوشه /dev (Devices) شامل فایل‌های خاص سخت‌افزاری و مجازی مانند /dev/sda، /dev/null و /dev/tty است.","Where are hardware device files (like /dev/sda and /dev/null) located in Linux?",["In /txt","In /home/devices","In /tmp","In /dev, reflecting the 'everything is a file' design"],"/dev contains special device nodes representing disks, terminals, and virtual devices."],["پوشه مجازی /proc چه اطلاعاتی را ارائه می‌دهد؟",["اطلاعات زنده و لحظه‌ای از هسته و پروسه‌های در حال اجرا (مانند /proc/cpuinfo و /proc/meminfo) در حافظه RAM","فونت‌های سیستم","بکاپ فایل‌های پاک‌شده","فایل‌های نصبی بازی‌ها"],0,"/proc یک فایل‌سیستم مجازی (procfs) در رم است که وضعیت زنده هسته و هر پروسه (با شماره PID) را در دسترس قرار می‌دهد.","What does the virtual /proc directory expose?",["Live kernel and running process information from RAM (e.g., /proc/cpuinfo, /proc/meminfo)","System fonts","Deleted file backups","Game installers"],"/proc is an in-memory virtual filesystem exposing kernel parameters and active process data."],["پوشه‌های /bin و /sbin (یا /usr/bin و /usr/sbin) چه نوع فایل‌هایی را نگهداری می‌کنند؟",["فقط تصاویر پس‌زمینه","فایل‌های سطل زباله","فایل‌های لاگ وب‌سرور","فایل‌های اجرایی دستورات ضروری سیستم (bin برای همه کاربران و sbin عمدتاً برای ابزارهای مدیریتی سیستم)"],3,"دستوراتی مثل ls، cp، bash در /bin (یا /usr/bin) و ابزارهای ادمین مثل fdisk و iptables در /sbin قرار دارند.","What do /bin and /sbin (and /usr/bin, /usr/sbin) store?",["Desktop wallpapers","Recycle bin files","Web server logs","Essential executable command binaries (general commands in bin, system admin tools in sbin)"],"/bin holds user command binaries; /sbin holds system administration binaries."],["پوشه /usr در لینوکس مدرن شامل چه چیزهایی است؟",["فقط فایل‌های شخصی کاربران","برنامه‌ها، کتابخانه‌ها، مستندات و فایل‌های اشتراکی فقط‌خواندنی نرم‌افزارهای نصب‌شده (Unix System Resources)","رمزهای روت","فایل‌های موقت ساعتی"],1,"/usr مخفف Unix System Resources است و بخش عمده برنامه‌ها و کتابخانه‌های سیستم‌عامل را در خود جای می‌دهد.","What does the /usr directory contain in modern Linux?",["Users' personal documents only","Installed user-space programs, libraries, and documentation (Unix System Resources)","Root passwords","Hourly temporary files"],"/usr (Unix System Resources) houses the majority of installed applications, libraries, and docs."],["پوشه /opt معمولاً برای نصب چه نوع نرم‌افزارهایی استفاده می‌شود؟",["بسته‌های نرم‌افزاری اختیاری و شخص ثالث (Third-Party) که مستقل از ساختار استاندارد مخزن نصب می‌شوند","فقط هسته لینوکس","فایل‌های لاگ کرنل","تنظیمات کارت شبکه"],0,"نرم‌افزارهای تجاری یا بسته‌های مستقل (مثل برخی IDEها یا برنامه‌های دستی) اغلب در /opt نصب می‌شوند.","What is the /opt directory conventionally used for?",["Optional third-party add-on software packages installed self-contained","The Linux kernel","Kernel logs","Network configs"],"/opt is reserved for optional, self-contained third-party software packages."],["تفاوت معمول پوشه‌های /mnt و /media در چیست؟",["هر دو برای حذف فایل‌اند","/mnt فقط برای صداست","/media فقط برای فایل‌های متنی است","/media معمولاً برای مانت خودکار حافظه‌های قابل‌حمل (مثل فلش USB) و /mnt برای مانت دستی/موقتی فایل‌سیستم‌ها توسط مدیر سیستم است"],3,"سیستم‌های دسکتاپ فلش‌های USB را زیر /media مانت می‌کنند و ادمین‌ها برای مانت موقتی دیسک یا NFS از /mnt استفاده می‌کنند.","What is the typical distinction between /media and /mnt?",["Both are trash directories","/mnt is for audio files","/media is only for text files","/media is for auto-mounted removable media (USBs), while /mnt is for temporary manual mounts by admins"],"/media hosts auto-mounted removable drives; /mnt is used for manual temporary mounts."],["فایل‌های کتابخانه اشتراکی (Shared Libraries معادل DLL در ویندوز، با پسوند .so) در کدام پوشه‌ها قرار دارند؟",["/var/dll","/home/libs","/lib و /lib64 (و /usr/lib)","/tmp/dll"],2,"کتابخانه‌های ضروری که برنامه‌های داخل /bin و /sbin به آن‌ها وابسته‌اند در /lib و /usr/lib ذخیره می‌شوند.","Where are shared system libraries (.so files, analogous to Windows DLLs) stored?",["/var/dll","/home/libs","/lib and /lib64 (and /usr/lib)","/tmp/dll"],"/lib, /lib64, and /usr/lib hold shared libraries required by executables."],["فایل خاص /dev/null در لینوکس چه رفتاری دارد؟",["سرعت دیسک را زیاد می‌کند","سیستم را خاموش می‌کند","مانند یک «سیاه‌چاله» است؛ هر داده‌ای به آن نوشته شود بی‌صدا دور ریخته می‌شود","تمام لاگ‌های مهم را چاپ می‌کند"],2,"برای حذف خروجی یا خطاهای ناخواسته یک دستور، آن را به /dev/null هدایت می‌کنند (مثلاً 2>/dev/null).","How does the special device file /dev/null behave in Linux?",["It speeds up disks","It shuts down the system","Like a black hole—any data written to it is silently discarded","It prints all important logs"],"/dev/null discards everything written to it, useful for silencing unwanted output."],["کدام پوشه در /var محل اصلی ذخیره فایل‌های لاگ سیستم و سرویس‌ها (مثل syslog یا auth.log) است؟",["/var/bin","/var/log","/var/boot","/var/home"],1,"هنگام عیب‌یابی سرویس‌ها در لینوکس، بررسی /var/log (در کنار journalctl) یکی از اولین قدم‌هاست.","Which subdirectory under /var stores system and service log files?",["/var/bin","/var/log","/var/boot","/var/home"],"/var/log is the central directory for system and application log files."],["پوشه /srv معمولاً برای نگهداری چه نوع داده‌هایی در نظر گرفته شده است؟",["تنظیمات کارت گرافیک","داده‌های سرویس‌های ارائه‌شده توسط سرور (مانند فایل‌های وب‌سایت یا FTP)","فایل‌های بوت GRUB","تاریخچه دستورات Bash"],1,"/srv (Service Data) برای داده‌های مخصوص سرویس‌هایی که سیستم به دیگران ارائه می‌دهد تعریف شده است.","What is the /srv directory intended to hold?",["GPU drivers","Site-specific data served by this system (e.g., web or FTP data)","GRUB boot files","Bash history"],"/srv stores data for services provided by the server."],["پوشه /run (و قبلاً /var/run) چه نوع اطلاعاتی را نگه می‌دارد؟",["کد منبع کرنل","بکاپ سالانه","اطلاعات زمان اجرا (Runtime Data) از آخرین بوت سیستم مانند فایل‌های PID و سوکت‌ها در حافظه موقت","فایل‌های موزیک کاربر"],2,"/run یک فایل‌سیستم tmpfs در حافظه رم است که داده‌های زمان اجرای سرویس‌ها را تا زمان ریستارت نگه می‌دارد.","What does the /run directory store?",["Kernel source code","Annual backups","Volatile runtime data since the last boot (PID files, sockets) stored in memory (tmpfs)","User music files"],"/run holds volatile runtime state like PID files and Unix sockets in RAM."],["پوشه مجازی /sys (sysfs) چه نقشی دارد؟",["نگهداری ایمیل کاربران","ارائه ساختار سلسله‌مراتبی از دستگاه‌های سخت‌افزاری، درایورها و زیرسیستم‌های کرنل","نصب مرورگرها","ذخیره رمزهای وای‌فای"],1,"/sys رابطی از هسته به فضای کاربری برای مشاهده و تنظیم ویژگی‌های سخت‌افزار و درایورهاست.","What is the role of the virtual /sys (sysfs) directory?",["Holding user emails","Exposing a structured view of hardware devices, drivers, and kernel subsystems","Installing browsers","Storing Wi-Fi passwords"],"/sys provides a kernel interface for inspecting and configuring devices and drivers."],["در لینوکس اگر بخواهید فهرست پوشه‌های سطح اول ریشه را ببینید، کدام دستور را اجرا می‌کنید؟",["ls /","cd home","rm /","cat /"],0,"دستور ls / محتویات دایرکتوری ریشه (bin، etc، home، var، usr و...) را نمایش می‌دهد.","Which command lists the top-level directories under root?",["ls /","cd home","rm /","cat /"],"ls / lists the contents of the root directory."]],"5":[["دستور pwd در ترمینال لینوکس چه کاری انجام می‌دهد؟",["رمز عبور کاربر را تغییر می‌دهد","سیستم را خاموش می‌کند","فایل‌های پنهان را حذف می‌کند","مسیر کامل دایرکتوری فعلی شما (Print Working Directory) را نمایش می‌دهد"],3,"pwd مخفف Print Working Directory است و نشان می‌دهد الان دقیقاً در کدام مسیر هستید.","What does the 'pwd' command do in Linux?",["Changes your password","Shuts down the system","Deletes hidden files","Prints the full path of your current working directory"],"pwd (Print Working Directory) outputs the absolute path of your current folder."],["تفاوت مسیر مطلق (Absolute Path) و مسیر نسبی (Relative Path) چیست؟",["مسیر مطلق فقط برای کاربر root است","هیچ تفاوتی ندارند","مسیر نسبی همیشه با / شروع می‌شود","مسیر مطلق همیشه از ریشه / شروع می‌شود (مثل /etc/ssh)، اما مسیر نسبی نسبت به پوشه فعلی است (مثل docs/file.txt)"],3,"مسیر مطلق بدون وابستگی به مکان فعلی شما همیشه به یک نقطه ثابت اشاره می‌کند.","What is the difference between an Absolute Path and a Relative Path?",["Absolute paths are root-only","There is no difference","A relative path always starts with '/'","An absolute path starts from root '/' (e.g., /etc/ssh), while a relative path is relative to your current directory"],"Absolute paths begin at '/', whereas relative paths resolve from the current working directory."],["نماد ~ (تیلدا) در مسیرهای لینوکس به چه جایی اشاره دارد؟",["پوشه والد","دایرکتوری ریشه /","پوشه خانگی (Home Directory) کاربر فعلی (مثلاً /home/user)","پوشه /tmp"],2,"اجرای cd ~ (یا صرفاً cd بدون آرگومان) شما را مستقیماً به پوشه خانگی خودتان می‌برد.","What does the tilde (~) symbol represent in Linux paths?",["The parent directory","The root directory /","The current user's home directory (e.g., /home/user)","The /tmp folder"],"~ expands to the current user's home directory."],["نماد .. (دو نقطه) در دستور cd .. به چه معناست؟",["رفتن یک سطح به بالا (دایرکتوری والد / Parent Directory)","ماندن در همین پوشه","رفتن به پوشه ریشه","حذف پوشه فعلی"],0,"در لینوکس تک‌نقطه (.) نشان‌دهنده پوشه فعلی و دو نقطه (..) نشان‌دهنده پوشه والد است.","What does '..' mean in 'cd ..'?",["Move up one level to the parent directory","Stay in the current folder","Jump to root","Delete the current directory"],"'.' means the current directory and '..' means the parent directory."],["دستور cd - (با خط تیره) چه کاری انجام می‌دهد؟",["از ترمینال خارج می‌شود","صفحه را پاک می‌کند","یک پوشه به نام - می‌سازد","شما را به آخرین دایرکتوری قبلی که در آن بودید برمی‌گرداند"],3,"cd - برای جابجایی سریع رفت‌وبرگشتی بین دو مسیر دور از هم بسیار کاربردی است.","What does 'cd -' do?",["Exits the terminal","Clears the screen","Creates a folder named '-'","Switches back to the previous working directory"],"cd - toggles back to your previous working directory."],["فایل‌های مخفی (Hidden Files) در لینوکس چگونه مشخص می‌شوند؟",["پسوند .hid دارند","نام آن‌ها با عدد شروع می‌شود","نام آن‌ها با یک نقطه (.) شروع می‌شود (مانند .bashrc یا .env)","با حروف بزرگ نوشته می‌شوند"],2,"هر فایل یا پوشه‌ای که نامش با . آغاز شود (Dotfile) در خروجی عادی ls نمایش داده نمی‌شود.","How are hidden files and directories designated in Linux?",["They end with .hid","They start with a number","Their names start with a dot '.' (e.g., .bashrc or .env)","They are ALL CAPS"],"Any file or folder whose name begins with a dot (.) is hidden from standard 'ls' output."],["کدام گزینه از دستور ls تمام فایل‌ها از جمله فایل‌های مخفی را همراه با جزئیات کامل (مجوزها، مالک، حجم و تاریخ) نمایش می‌دهد؟",["ls -x","ls -p","ls -la","ls -q"],2,"گزینه -l فرمت لیست طولانی (جزئیات) و -a نمایش همه فایل‌ها (All از جمله فایل‌های نقطه‌دار) را فعال می‌کند.","Which 'ls' command lists all files (including hidden ones) in long detailed format?",["ls -x","ls -p","ls -la","ls -q"],"-l enables long format (permissions, owner, size, date) and -a includes hidden dotfiles."],["گزینه -h در دستور ls -lh چه تغییری در خروجی ایجاد می‌کند؟",["فایل‌ها را مخفی می‌کند","حجم فایل‌ها را به شکل خوانا برای انسان (KB، MB، GB) نمایش می‌دهد","راهنما را باز می‌کند","فقط پوشه /home را نشان می‌دهد"],1,"گزینه -h (Human-Readable) به‌جای نمایش بایت‌های طولانی، حجم را مثل 4.2M یا 12K نشان می‌دهد.","What does the '-h' flag do in 'ls -lh'?",["Hides files","Displays file sizes in human-readable units (K, M, G)","Opens help","Shows only /home"],"-h formats byte sizes into human-readable units like KB, MB, and GB."],["اگر در پوشه /var/log باشید و دستور cd بدون هیچ آرگومانی را اجرا کنید، به کجا می‌روید؟",["به / (ریشه)","به پوشه خانگی خودتان (~)","به /var","هیچ اتفاقی نمی‌افتد"],1,"دستور cd به تنهایی همیشه شما را به پوشه خانگی کاربر فعلی ($HOME) برمی‌گرداند.","If you are in /var/log and run 'cd' with no arguments, where do you end up?",["In / (root)","In your home directory (~)","In /var","Nowhere"],"Running 'cd' without arguments always takes you to your home directory."],["نماد تک‌نقطه (.) در لینوکس (مثلاً در ./script.sh یا cp /tmp/a.txt .) به چه معناست؟",["پوشه ریشه","فایل مخفی","همه فایل‌های سیستم","پوشه فعلی (Current Working Directory)"],3,"تک‌نقطه اشاره به همین دایرکتوری فعلی دارد؛ مثلاً برای کپی یک فایل به مسیر جاری یا اجرای اسکریپت محلی.","What does a single dot '.' signify in './script.sh' or 'cp /tmp/a.txt .'?",["The root directory","A hidden file","All files on the disk","The current working directory"],"A single dot '.' represents the current working directory."],["کدام دستور محتویات یک دایرکتوری را به‌صورت درختی و تو در تو نمایش می‌دهد؟",["echo *","tree","cd --all","pwd -r"],1,"ابزار tree ساختار زیرپوشه‌ها و فایل‌ها را به‌شکل بصری درختی نشان می‌دهد (و با tree -L 2 می‌توان عمق آن را محدود کرد).","Which command displays directory contents visually as an indented tree?",["echo *","tree","cd --all","pwd -r"],"The 'tree' utility prints a recursive, tree-like diagram of directories and files."],["کدام گزینه دستور ls فایل‌ها را بر اساس زمان آخرین تغییر (جدیدترین‌ها در بالا) مرتب می‌کند؟",["ls -lt","ls -la","ls -ld","ls -lS"],0,"گزینه -t بر اساس زمان (Time) مرتب می‌کند و با ترکیب -ltr قدیمی‌ترین‌ها بالا و جدیدترین فایل‌ها در پایین خروجی (نزدیک پرامپت) نمایش داده می‌شوند.","Which 'ls' option sorts files by modification time (newest first)?",["ls -lt","ls -la","ls -ld","ls -lS"],"-t sorts by modification time; combining with -r (-ltr) puts the newest files at the bottom."],["در خروجی دستور ls -l، کاراکتر اول هر خط (مثل d در drwxr-xr-x یا - در -rw-r--r--) چه چیزی را نشان می‌دهد؟",["نام کاربر","روز هفته","نوع فایل: d یعنی دایرکتوری، - یعنی فایل معمولی، l یعنی لینک نمادین (Symlink)","حجم فایل"],2,"کاراکتر اول نوع ورودی را نشان می‌دهد (d=directory، -=regular file، l=symbolic link).","In 'ls -l' output, what does the very first character (e.g., 'd', '-', or 'l') indicate?",["Username","Day of the week","File type: 'd' for directory, '-' for regular file, 'l' for symbolic link","File size"],"The leading character identifies the file type: d (directory), - (regular file), l (symlink)."],["برای رفتن به پوشه‌ای که در نام آن فاصله (Space) وجود دارد (مثلاً My Folder)، کدام دستور درست است؟",["cd (My Folder)","cd \"My Folder\" یا cd My\\ Folder","cd My-Folder","cd My Folder"],1,"فاصله در شل جداکننده آرگومان‌هاست؛ بنابراین باید نام را داخل کوتیشن گذاشت یا فاصله را با بک‌اسلش (\\) Escape کرد.","How do you 'cd' into a folder with a space in its name, like 'My Folder'?",["cd (My Folder)","cd \"My Folder\" or cd My\\ Folder","cd My-Folder","cd My Folder"],"Quotes or a backslash escape prevent the shell from splitting the folder name into two arguments."],["کدام گزینه دستور ls فایل‌ها را بر اساس حجم از بزرگ‌ترین به کوچک‌ترین مرتب می‌کند؟",["ls -lR","ls -lt","ls -lS","ls -la"],2,"گزینه -S (با S بزرگ) فایل‌ها را بر اساس Size از بزرگ به کوچک مرتب می‌کند.","Which 'ls' flag sorts files by file size (largest first)?",["ls -lR","ls -lt","ls -lS","ls -la"],"Uppercase -S sorts entries by size from largest to smallest."],["اگر بخواهید مشخصات خود یک دایرکتوری (مثل /etc) را با ls -l ببینید و نه لیست فایل‌های داخل آن را، از کدام گزینه استفاده می‌کنید؟",["ls -ld /etc","ls -lR /etc","ls -la /etc","ls -lh /etc"],0,"گزینه -d به ls می‌گوید اطلاعات خود دایرکتوری را نشان دهد نه محتویات درون آن را.","Which option makes 'ls -l' show details about a directory itself rather than its contents?",["ls -ld /etc","ls -lR /etc","ls -la /etc","ls -lh /etc"],"The -d flag lists the directory entry itself instead of listing what is inside it."],["کاراکتر جایگزین (Wildcard) * در دستور ls *.log چه فایل‌هایی را نمایش می‌دهد؟",["همه فایل‌هایی که پسوند آن‌ها به .log ختم می‌شود","فقط فایلی که نام دقیقش *.log است","همه فایل‌های مخفی سیستم","فایل‌هایی که دقیقاً یک کاراکتر قبل از .log دارند"],0,"ستاره (*) با صفر یا چند کاراکتر دلخواه مطابقت می‌کند (در حالی که ? دقیقاً با یک کاراکتر مطابقت دارد).","What does the wildcard '*' match in 'ls *.log'?",["All files ending with .log","Only a file literally named *.log","All hidden files","Files with exactly one character before .log"],"* matches zero or more characters, so *.log lists every file ending in .log."],["دستور cd ../.. شما را به کجا می‌برد؟",["به آخرین پوشه بازدیدشده","دو سطح بالاتر در درخت دایرکتوری (والدِ والد)","دو سطح پایین‌تر","به پوشه خانگی"],1,"هر .. یک سطح بالا می‌رود، بنابراین ../.. دو سطح به سمت ریشه بالا می‌رود.","Where does 'cd ../..' take you?",["To your previous directory","Two levels up the directory tree (grandparent directory)","Two levels deeper","To your home directory"],"Each '..' moves up one directory level, so '../..' moves up two levels."],["گزینه -R در دستور ls -R چه کاری انجام می‌دهد؟",["محتویات پوشه فعلی و تمام زیرپوشه‌های آن را به‌صورت بازگشتی (Recursive) فهرست می‌کند","خروجی را برعکس می‌کند","فایل‌ها را حذف می‌کند","فقط فایل‌های root را نشان می‌دهد"],0,"گزینه -R (با R بزرگ) برای نمایش بازگشتی همه زیرشاخه‌ها به کار می‌رود (برخلاف -r کوچک که ترتیب را برعکس می‌کند).","What does uppercase '-R' do in 'ls -R'?",["Lists the directory and all subdirectories recursively","Reverses sort order","Removes files","Shows only root's files"],"-R recursively traverses subdirectories, whereas lowercase -r reverses sort order."],["اگر در /home/ali/projects باشید و دستور cd /etc را بزنید، از چه نوع مسیری استفاده کرده‌اید؟",["مسیر شبکه‌ای","مسیر نسبی (Relative Path)","مسیر نامعتبر","مسیر مطلق (Absolute Path)"],3,"چون مسیر با / شروع شده، یک مسیر مطلق است و مستقیماً از ریشه سیستم‌عامل به /etc می‌رود.","If you are in /home/ali/projects and run 'cd /etc', what type of path did you use?",["A Network Path","A Relative Path","An Invalid Path","An Absolute Path"],"Because '/etc' begins with '/', it is an absolute path from the filesystem root."]],"6":[["دستور touch file.txt در لینوکس چه کاری انجام می‌دهد؟",["محتوای فایل را در ترمینال چاپ می‌کند","فایل را به پوشه /tmp منتقل می‌کند","اگر فایل وجود نداشته باشد آن را خالی می‌سازد و اگر وجود داشته باشد زمان تغییر آن را به‌روزرسانی می‌کند","فایل را به‌صورت کامل حذف می‌کند"],2,"دستور touch برای ساخت فایل خالی جدید یا به‌روزرسانی timestamp (زمان دسترسی و تغییر) یک فایل موجود کاربرد دارد.","What does the command `touch file.txt` do in Linux?",["Prints the file contents to the terminal","Moves the file to /tmp","Creates an empty file if it doesn't exist, or updates its timestamps if it does","Permanently deletes the file"],"`touch` creates a new empty file if absent, or updates the access and modification timestamps of an existing file."],["برای ساخت هم‌زمان پوشه‌های تودرتو مانند a/b/c بدون خطا (حتی اگر پوشه‌های والد وجود نداشته باشند) از کدام دستور استفاده می‌شود؟",["touch -p a/b/c","mkfile a/b/c","mkdir -p a/b/c","mkdir -r a/b/c"],2,"گزینه -p (parents) در mkdir باعث می‌شود پوشه‌های والد در صورت نبودن خودکار ساخته شوند و در صورت وجود قبلی هم خطا ندهد.","Which command creates nested directories like `a/b/c` at once even if parent directories don't exist?",["touch -p a/b/c","mkfile a/b/c","mkdir -p a/b/c","mkdir -r a/b/c"],"The `-p` (parents) flag tells `mkdir` to create any missing parent directories and not error if they already exist."],["برای کپی کردن یک پوشه همراه با تمام فایل‌ها و زیرپوشه‌های داخل آن کدام دستور صحیح است؟",["cp -r dir1 dir2","cp dir1 dir2","mv -r dir1 dir2","cp -f dir1 dir2"],0,"دستور cp به صورت پیش‌فرض پوشه‌ها را کپی نمی‌کند؛ برای کپی بازگشتی (Recursive) پوشه و محتویات آن باید از گزینه -r یا -R استفاده کرد.","Which command copies a directory along with all its files and subdirectories?",["cp -r dir1 dir2","cp dir1 dir2","mv -r dir1 dir2","cp -f dir1 dir2"],"`cp` skips directories by default; the `-r` (or `-R`) flag enables recursive copying of directories and their contents."],["دستور mv old.txt new.txt در همان پوشه چه عملی انجام می‌دهد؟",["فایل old.txt را حذف می‌کند","یک کپی از old.txt با نام new.txt می‌سازد","فایل old.txt را فشرده می‌کند","نام فایل old.txt را به new.txt تغییر می‌دهد"],3,"در لینوکس دستور مجزایی برای تغییر نام ساده فایل وجود ندارد و از mv برای هم جابجایی و هم تغییر نام (Rename) استفاده می‌شود.","What does `mv old.txt new.txt` do within the same directory?",["Deletes old.txt","Creates a copy of old.txt named new.txt","Compresses old.txt","Renames old.txt to new.txt"],"In Linux, `mv` is used both to move files between directories and to rename files or directories."],["تفاوت اصلی rmdir و rm -r چیست؟",["rmdir فقط پوشه‌های کاملاً خالی را حذف می‌کند اما rm -r پوشه و تمام محتویاتش را حذف می‌کند","هیچ تفاوتی ندارند","rm -r فقط پوشه‌های خالی را حذف می‌کند","rmdir فقط فایل‌های متنی را حذف می‌کند"],0,"دستور rmdir به‌عنوان یک گزینه ایمن تنها زمانی پوشه را حذف می‌کند که هیچ فایل یا زیرپوشه‌ای درون آن نباشد.","What is the main difference between `rmdir` and `rm -r`?",["`rmdir` only removes empty directories, while `rm -r` removes directories and all their contents","There is no difference","`rm -r` only removes empty directories","`rmdir` only deletes text files"],"`rmdir` safely deletes only empty directories, whereas `rm -r` recursively deletes a directory and everything inside it."],["گزینه -i در دستورات rm، cp و mv چه نقشی دارد؟",["سرعت کپی را دو برابر می‌کند","فایل‌ها را بدون بررسی نادیده می‌گیرد","فایل‌های مخفی را حذف می‌کند","پیش از حذف یا رونویسی فایل، از کاربر تأییدیه (Interactive) می‌پرسد"],3,"گزینه -i (interactive) قبل از حذف یا جایگزینی فایل موجود پیام تأیید نمایش می‌دهد و از خطاهای ناخواسته جلوگیری می‌کند.","What does the `-i` option do in `rm`, `cp`, and `mv`?",["Doubles copy speed","Ignores errors silently","Deletes hidden files only","Prompts the user for confirmation before deleting or overwriting"],"The `-i` (interactive) flag asks for confirmation before removing or overwriting an existing file."],["گزینه -v در دستوراتی مثل cp، mv و rm چه کاری انجام می‌دهد؟",["جزئیات هر عملیاتی که انجام می‌شود را در ترمینال چاپ می‌کند (Verbose)","فایل‌ها را به سطل زباله می‌برد","فایل را فقط خواندنی می‌کند","نسخه برنامه را نمایش می‌دهد"],0,"گزینه -v (verbose) گزارش دقیق فایل‌های کپی‌شده، منتقل‌شده یا حذف‌شده را نمایش می‌دهد.","What does the `-v` option do in commands like `cp`, `mv`, and `rm`?",["Prints details of each action being performed (verbose)","Moves files to Trash","Makes files read-only","Shows the command version"],"The `-v` (verbose) flag prints a message describing each file copied, moved, or removed."],["چرا دستور rm -rf در لینوکس بسیار خطرناک است و نیاز به دقت بالا دارد؟",["چون سرعت اینترنت را کاهش می‌دهد","چون فایل‌ها و پوشه‌ها را بدون پرسش و بدون انتقال به سطل زباله به‌صورت بازگشتی و اجباری حذف می‌کند","چون فقط روی فایل‌های ویندوزی کار می‌کند","چون سیستم را ریستارت می‌کند"],1,"در خط فرمان لینوکس rm فایل‌ها را به سطل زباله نمی‌برد و ترکیب -r (بازگشتی) و -f (اجباری بدون تأیید) می‌تواند داده‌ها را غیرقابل بازگشت پاک کند.","Why is `rm -rf` considered very dangerous in Linux?",["Because it slows down the network","Because it recursively and forcefully deletes files/directories without confirmation or Trash","Because it only works on Windows files","Because it reboots the system"],"`rm -rf` permanently removes directories and files without prompting or sending them to a Trash bin."],["کاراکتر وایلدکارد * در دستور rm *.log به چه معناست؟",["تمام فایل‌هایی که پسوند .log دارند در پوشه فعلی","فقط فایلی که نام دقیق آن *.log است","فایل‌هایی که دقیقاً یک کاراکتر قبل از .log دارند","تمام پوشه‌های کل سیستم"],0,"علامت ستاره (*) با صفر یا چند کاراکتر دلخواه مطابقت دارد؛ بنابراین *.log شامل تمام فایل‌های با پسوند .log در دایرکتوری جاری می‌شود.","What does the `*` wildcard mean in `rm *.log`?",["All files ending with `.log` in the current directory","Only a file literally named `*.log`","Files with exactly one character before `.log`","All directories on the entire system"],"The `*` wildcard matches zero or more characters, so `*.log` matches every `.log` file in the current directory."],["تفاوت کاراکتر وایلدکارد ? با * در الگوی نام فایل چیست؟",["? فقط برای پوشه‌هاست","? فقط با اعداد مطابقت دارد","? دقیقاً با یک کاراکتر دلخواه مطابقت دارد، اما * با صفر یا چند کاراکتر","هر دو دقیقاً یک کار انجام می‌دهند"],2,"وایلدکارد ? دقیقاً جایگزین یک کاراکتر می‌شود (مثلاً file?.txt با file1.txt و fileA.txt مطابقت دارد ولی با file10.txt نه).","How does the `?` wildcard differ from `*` in filename matching?",["`?` only applies to directories","`?` only matches digits","`?` matches exactly one character, whereas `*` matches zero or more characters","They behave identically"],"`?` matches any single character (e.g., `file?.txt` matches `file1.txt` but not `file10.txt`), while `*` matches any number of characters."],["دستور cp -a src/ dest/ چه مزیتی نسبت به cp -r دارد؟",["فایل مبدأ را بعد از کپی پاک می‌کند","فایل‌ها را فشرده می‌کند","فقط فایل‌های بالای ۱ مگابایت را کپی می‌کند","علاوه بر کپی بازگشتی، مجوزها، مالکیت، زمان‌ها و لینک‌های نمادین را حفظ می‌کند (Archive)"],3,"گزینه -a (archive) در cp معادل کپی بازگشتی همراه با حفظ ساختار لینک‌ها، مجوزها و timestampهاست که برای بکاپ بسیار مناسب است.","What advantage does `cp -a src/ dest/` have over `cp -r`?",["It deletes the source after copying","It compresses the files","It only copies files larger than 1 MB","It copies recursively while preserving permissions, ownership, timestamps, and symlinks (archive mode)"],"`cp -a` (archive) preserves file attributes, permissions, timestamps, and symbolic links in addition to copying recursively."],["برای ساخت هم‌زمان سه فایل با نام‌های app1.txt، app2.txt و app3.txt با Brace Expansion کدام دستور صحیح است؟",["touch app[1-3].txt","mkdir app{1..3}.txt","touch app(1..3).txt","touch app{1..3}.txt"],3,"در Bash، آکولاد {1..3} (Brace Expansion) پیش از اجرای دستور بسط داده می‌شود و سه نام app1.txt، app2.txt و app3.txt تولید می‌کند.","Which command uses brace expansion to create `app1.txt`, `app2.txt`, and `app3.txt` at once?",["touch app[1-3].txt","mkdir app{1..3}.txt","touch app(1..3).txt","touch app{1..3}.txt"],"Bash brace expansion `{1..3}` expands into `app1.txt app2.txt app3.txt` before `touch` runs."],["اگر بخواهیم فایل report.txt را به پوشه backups منتقل کنیم بدون اینکه نام آن تغییر کند، کدام دستور درست است؟",["ln report.txt backups/","mv report.txt backups/","cp report.txt backups/","rm report.txt backups/"],1,"وقتی مقصد دستور mv یک پوشه موجود باشد، فایل با همان نام اصلی به داخل آن پوشه منتقل می‌شود.","Which command moves `report.txt` into the existing `backups` directory without renaming it?",["ln report.txt backups/","mv report.txt backups/","cp report.txt backups/","rm report.txt backups/"],"When the destination of `mv` is an existing directory, the file is moved inside it keeping its original name."],["برای جلوگیری از رونویسی تصادفی فایل‌های موجود هنگام اجرای cp یا mv کدام گزینه استفاده می‌شود؟",["-n","-r","-a","-f"],0,"گزینه -n (no-clobber) باعث می‌شود اگر فایل مقصد از قبل وجود داشته باشد، روی آن رونویسی نشود.","Which option prevents `cp` or `mv` from accidentally overwriting an existing destination file?",["-n","-r","-a","-f"],"The `-n` (`--no-clobber`) flag skips overwriting any existing destination file."],["برای ساخت یک لینک نمادین (Symbolic Link / Symlink) از target.txt با نام link.txt کدام دستور به کار می‌رود؟",["mv -l target.txt link.txt","ln target.txt link.txt","ln -s target.txt link.txt","cp -s target.txt link.txt فقط در مک"],2,"دستور ln -s لینک نمادین (میانبر) می‌سازد که به مسیر فایل یا پوشه هدف اشاره می‌کند.","Which command creates a symbolic link named `link.txt` pointing to `target.txt`?",["mv -l target.txt link.txt","ln target.txt link.txt","ln -s target.txt link.txt","link -h target.txt link.txt"],"`ln -s <target> <link_name>` creates a symbolic link (symlink) pointing to the target path."],["تفاوت اصلی Hard Link و Symbolic Link (Symlink) چیست؟",["هیچ تفاوتی ندارند","Hard Link مستقیماً به همان inode اشاره می‌کند و با حذف فایل اصلی هم داده باقی می‌ماند، اما Symlink به مسیر اشاره دارد و با حذف هدف می‌شکند","Symlink نمی‌تواند به پوشه اشاره کند","Hard Link می‌تواند به فایل‌های روی پارتیشن‌های مختلف اشاره کند"],1,"لینک سخت (Hard Link) نام دیگری برای همان inode است، در حالی که Symlink مثل میانبر به مسیر فایل هدف اشاره می‌کند و روی پارتیشن‌های مختلف و پوشه‌ها نیز کار می‌کند.","What is the key difference between a hard link and a symbolic link?",["There is no difference","A hard link points directly to the same inode (data survives deleting the original name), while a symlink points to a path and breaks if the target is removed","Symlinks cannot point to directories","Hard links can span across different filesystems"],"Hard links share the same inode, whereas symlinks store a path reference and become dangling if the target is deleted."],["برای کار با فایلی که در نام آن فاصله (Space) وجود دارد مثل my notes.txt کدام روش صحیح است؟",["لینوکس اجازه وجود فاصله در نام فایل را نمی‌دهد","استفاده از علامت * به جای فاصله","قرار دادن نام داخل گیومه \"my notes.txt\" یا استفاده از بک‌اسلش my\\ notes.txt","نوشتن my notes.txt بدون هیچ علامتی"],2,"شل فاصله را جداکننده آرگومان‌ها می‌داند؛ پس برای نام‌های فاصله‌دار باید از نقل‌قول (\"...\" یا '...') یا escape کردن با \\ استفاده کرد.","How should you reference a filename containing spaces like `my notes.txt` in the shell?",["Linux forbids spaces in filenames","Always replace the space with `*`","Wrap it in quotes `\"my notes.txt\"` or escape the space as `my\\ notes.txt`","Type `my notes.txt` with no quotes"],"The shell splits arguments on whitespace, so filenames with spaces must be quoted or escaped with a backslash."],["دستور cp file1.txt file2.txt backup/ چه کاری انجام می‌دهد؟",["پوشه backup را حذف می‌کند","هر دو فایل file1.txt و file2.txt را داخل پوشه backup کپی می‌کند","فایل file1.txt را به file2.txt کپی می‌کند","خطا می‌دهد چون cp فقط یک فایل قبول می‌کند"],1,"وقتی بیش از دو آرگومان به cp (یا mv) بدهید و آخرین آرگومان یک پوشه موجود باشد، همه فایل‌های قبلی به داخل آن پوشه کپی/منتقل می‌شوند.","What does `cp file1.txt file2.txt backup/` do?",["Deletes the `backup/` directory","Copies both `file1.txt` and `file2.txt` into the `backup/` directory","Copies file1.txt onto file2.txt","Fails because `cp` only accepts one source file"],"When multiple sources are given and the final argument is an existing directory, `cp` copies all of them into that directory."],["اگر بخواهیم فایلی را که نامش با خط تیره شروع می‌شود (مثلاً -test.txt) با rm حذف کنیم، کدام دستور ایمن و درست است؟",["rm '-test.txt'","rm -test.txt","rmdir -test.txt","rm -- -test.txt یا rm ./-test.txt"],3,"خط تیره ابتدای نام باعث می‌شود rm آن را به‌عنوان گزینه (option) تفسیر کند؛ استفاده از -- (پایان گزینه‌ها) یا مسیر ./ مشکل را حل می‌کند.","How do you safely delete a file whose name starts with a hyphen, such as `-test.txt`?",["rm '-test.txt'","rm -test.txt","rmdir -test.txt","rm -- -test.txt or rm ./-test.txt"],"Using `--` tells `rm` that no more options follow, and `./-test.txt` prevents the leading dash from being parsed as a flag."],["گزینه -u در دستور cp (مانند cp -u src.txt dst.txt) چه کاری انجام می‌دهد؟",["فایل را از حالت فشرده خارج می‌کند","فقط زمانی کپی می‌کند که فایل مبدأ جدیدتر از مقصد باشد یا مقصد وجود نداشته باشد","فایل را به حروف بزرگ تبدیل می‌کند","دسترسی کاربر را حذف می‌کند"],1,"گزینه -u (update) از کپی‌های غیرضروری جلوگیری می‌کند و فقط فایل‌های جدیدتر یا ناموجود در مقصد را منتقل می‌نماید.","What does the `-u` option do in `cp -u src.txt dst.txt`?",["Uncompresses the file","Copies only when the source is newer than the destination or the destination is missing","Converts text to uppercase","Removes user permissions"],"`cp -u` (update) avoids redundant copies by transferring only newer or missing files."]],"7":[["دستور cat file.txt چه کاربردی دارد؟",["فقط ۱۰ خط اول فایل را چاپ می‌کند","فایل را ویرایش می‌کند","تمام محتوای فایل را یک‌جا در خروجی استاندارد (ترمینال) نمایش می‌دهد","حجم فایل را به مگابایت نشان می‌دهد"],2,"دستور cat (concatenate) محتوای یک یا چند فایل را پشت‌سرهم خوانده و در ترمینال چاپ می‌کند و برای فایل‌های کوتاه عالی است.","What is the primary use of `cat file.txt`?",["Prints only the first 10 lines","Opens the file for editing","Displays the entire contents of the file to standard output","Displays file size in megabytes"],"`cat` (concatenate) reads and outputs entire files sequentially, making it ideal for short files or combining files."],["چرا برای خواندن یک فایل لاگ بسیار بزرگ (مثلاً ۵۰۰ مگابایت) دستور less بسیار بهتر از cat است؟",["چون cat فقط فایل‌های انگلیسی را می‌خواند","چون cat روی فایل‌های .log کار نمی‌کند","چون less فایل را به PDF تبدیل می‌کند","چون less فایل را صفحه‌به‌صفحه و بدون بارگذاری کل فایل در حافظه نمایش می‌دهد و امکان اسکرول و جستجو دارد"],3,"دستور less یک pager هوشمند است که کل فایل را یک‌باره در RAM بارگذاری نمی‌کند و اجازه پیمایش بالا/پایین و جستجو با / را می‌دهد.","Why is `less` much better than `cat` for reading a very large log file (e.g., 500 MB)?",["Because `cat` only reads English text","Because `cat` cannot read `.log` files","Because `less` converts logs to PDF","Because `less` paginates output without loading the entire file into memory and supports scrolling and searching"],"`less` is a pager that reads chunks on demand, allowing smooth forward/backward navigation and searching without flooding the terminal."],["در محیط less برای جستجوی یک کلمه به سمت پایین و برای خروج از less به ترتیب کدام کلیدها استفاده می‌شوند؟",["کلید / برای جستجو و q برای خروج","کلید Ctrl+F برای جستجو و Ctrl+Q برای خروج","کلید f برای جستجو و x برای خروج","کلید s برای جستجو و e برای خروج"],0,"در less (مشابه vim) با / عبارت را جستجو می‌کنیم، با n به نتیجه بعدی می‌رویم و با q از برنامه خارج می‌شویم.","Inside `less`, which keys search forward for text and quit the viewer, respectively?",["`/` to search and `q` to quit","`Ctrl+F` to search and `Ctrl+Q` to exit","`f` to search and `x` to quit","`s` to search and `e` to exit"],"In `less`, `/` searches forward (`n`/`N` jump between matches) and `q` exits back to the shell."],["دستور head file.txt بدون هیچ گزینه‌ای به‌صورت پیش‌فرض چند خط از ابتدای فایل را نمایش می‌دهد؟",["۵ خط","۱۰ خط","۱ خط","۲۰ خط"],1,"هر دو دستور head و tail به‌صورت پیش‌فرض ۱۰ خط (ابتدا یا انتهای فایل) را نمایش می‌دهند.","By default (without options), how many lines from the start of a file does `head file.txt` display?",["5 lines","10 lines","1 line","20 lines"],"Both `head` and `tail` output 10 lines by default unless specified otherwise with `-n`."],["برای نمایش ۲۵ خط آخر فایل /var/log/syslog کدام دستور صحیح است؟",["tail -n 25 /var/log/syslog","head -n 25 /var/log/syslog","wc -l 25 /var/log/syslog","cat -25 /var/log/syslog"],0,"گزینه -n در tail تعداد خطوطی را که از انتهای فایل خوانده می‌شود مشخص می‌کند (همچنین شکل کوتاه tail -25 نیز کار می‌کند).","Which command displays the last 25 lines of `/var/log/syslog`?",["tail -n 25 /var/log/syslog","head -n 25 /var/log/syslog","wc -l 25 /var/log/syslog","cat -25 /var/log/syslog"],"`tail -n 25` prints the final 25 lines of the specified file."],["دستور tail -f /var/log/nginx/access.log چه کاربرد مهمی دارد؟",["فایل لاگ را خالی می‌کند","فقط خطاهای بحرانی را حذف می‌کند","فایل لاگ را فشرده می‌کند","انتهای فایل را نمایش می‌دهد و به‌صورت زنده (Real-time) هر خط جدیدی که اضافه شود چاپ می‌کند"],3,"گزینه -f (follow) در tail فایل را باز نگه می‌دارد و به محض ثبت لاگ‌های جدید، آن‌ها را زنده در ترمینال نشان می‌دهد.","What is the key use of `tail -f /var/log/nginx/access.log`?",["Empties the log file","Deletes critical errors","Compresses the log file","Displays the end of the file and streams new lines appended to it in real time"],"The `-f` (follow) flag continuously monitors the file and prints new lines as they are written."],["دستور wc -l data.csv چه عددی را چاپ می‌کند؟",["تعداد ستون‌های فایل","تعداد کلمات فایل","تعداد خطوط فایل","تعداد کاراکترهای فایل"],2,"دستور wc (word count) با گزینه -l تعداد خطوط (lines)، با -w تعداد کلمات و با -c تعداد بایت‌ها را می‌شمارد.","What does `wc -l data.csv` output?",["Number of CSV columns","Number of words","Number of lines in the file","Number of characters"],"`wc -l` counts lines, `-w` counts words, and `-c` counts bytes."],["دستور wc file.txt بدون هیچ گزینه‌ای چه سه عددی را به ترتیب نمایش می‌دهد؟",["بایت‌ها، کلمات، خطوط","خطوط، کلمات و بایت‌ها","کلمات، خطوط، حجم کیلوبایت","کاراکترها، پاراگراف‌ها، صفحات"],1,"خروجی پیش‌فرض wc به ترتیب شامل تعداد خطوط (lines)، تعداد کلمات (words) و تعداد بایت‌ها (bytes) است.","What three numbers does `wc file.txt` print by default, in order?",["Bytes, words, lines","Lines, words, and bytes","Words, lines, kilobytes","Characters, paragraphs, pages"],"By default, `wc` outputs line count, word count, and byte count in that exact order."],["دستور cat -n script.sh چه تفاوتی با cat script.sh دارد؟",["کنار تمام خطوط فایل شماره خط نمایش می‌دهد","فایل را برعکس چاپ می‌کند","فقط خطوط خالی را حذف می‌کند","فایل را بدون خط جدید چاپ می‌کند"],0,"گزینه -n (number) در cat برای تمام خروجی‌ها شماره خط از ۱ به بالا اضافه می‌کند.","How does `cat -n script.sh` differ from `cat script.sh`?",["It prefixes every output line with a line number","It prints the file in reverse","It strips all blank lines","It removes all newlines"],"`cat -n` numbers all output lines starting from 1."],["دستور tac file.txt چه کاری انجام می‌دهد؟",["فقط خطوط تکراری را نشان می‌دهد","خطاهای املایی فایل را اصلاح می‌کند","خطوط فایل را به‌صورت برعکس (از آخرین خط به اولین خط) نمایش می‌دهد","محتوای فایل را رمزنگاری می‌کند"],2,"نام tac برعکس cat است و دقیقاً خطوط فایل را از انتها به ابتدا چاپ می‌کند.","What does the command `tac file.txt` do?",["Shows only duplicate lines","Fixes spelling errors in the file","Prints the lines of the file in reverse order (last line first)","Encrypts the file contents"],"`tac` (literally `cat` spelled backwards) outputs a file line-by-line from bottom to top."],["تفاوت اصلی less با more چیست؟",["هیچ تفاوتی ندارند","در less می‌توان هم به جلو و هم به عقب اسکرول کرد و کل فایل یکجا خوانده نمی‌شود، اما more محدودتر است","less فقط فایل‌های زیر ۱ کیلوبایت را باز می‌کند","more سریع‌تر است و جستجوی پیشرفته‌تری دارد"],1,"اصطلاح معروف «less is more» از همین جا می‌آید: less امکان حرکت به عقب و جلو، جستجو و باز کردن سریع فایل‌های حجیم را دارد.","What is the main difference between `less` and `more`?",["They are identical","`less` allows smooth forward and backward scrolling without reading the whole file first, whereas `more` is more limited","`less` only opens files under 1 KB","`more` has more advanced search features"],"`less` improves on `more` with full bidirectional navigation, searching, and fast loading on large files."],["برای مشاهده محتوای یک فایل متنی فشرده‌شده با gzip (مثل app.log.gz) بدون استخراج دستی آن از چه دستوری می‌توان استفاده کرد؟",["unzip -p app.log.gz","zcat app.log.gz یا zless app.log.gz","tar -v app.log.gz","cat app.log.gz"],1,"ابزارهای zcat و zless فایل‌های .gz را در لحظه در حافظه باز کرده و محتوای متنی آن‌ها را نمایش می‌دهند بدون اینکه فایل اصلی تغییر کند.","Which command lets you view a gzip-compressed text file (`app.log.gz`) without manually decompressing it to disk?",["unzip -p app.log.gz","zcat app.log.gz or zless app.log.gz","tar -v app.log.gz","cat app.log.gz"],"`zcat` and `zless` decompress gzip streams on the fly so you can read compressed logs directly."],["دستور head -c 50 file.txt چه چیزی نمایش می‌دهد؟",["۵۰ کلمه اول فایل را","۵۰ خط اول فایل را","۵۰ درصد فایل را","۵۰ بایت اول فایل را"],3,"گزینه -c (bytes) در head و tail تعداد بایت‌ها را به جای تعداد خطوط مشخص می‌کند.","What does `head -c 50 file.txt` display?",["The first 50 words of the file","The first 50 lines of the file","The first 50% of the file","The first 50 bytes of the file"],"The `-c` flag specifies a byte count instead of a line count."],["اگر در دستور cat نام دو فایل بدهیم (cat a.txt b.txt) چه اتفاقی می‌افتد؟",["دو فایل مقایسه می‌شوند و تفاوتشان نشان داده می‌شود","محتوای a.txt و بلافاصله پس از آن محتوای b.txt در خروجی چاپ می‌شود","فقط فایل اول چاپ می‌شود","خطا رخ می‌دهد"],1,"کار اصلی cat به هم چسباندن (concatenate) محتوای چند فایل و ارسال آن‌ها به خروجی استاندارد است.","What happens when you run `cat a.txt b.txt`?",["A diff of the two files is shown","The contents of `a.txt` followed immediately by `b.txt` are printed to stdout","Only `a.txt` is printed","An error occurs"],"`cat` concatenates multiple files in order and writes their combined contents to standard output."],["دستور nl file.txt چه کاربردی دارد؟",["نام فایل را تغییر می‌دهد","فایل جدید ایجاد می‌کند","خطوط خالی را به فایل اضافه می‌کند","محتوای فایل را همراه با شماره‌گذاری خطوط غیرخالی نمایش می‌دهد"],3,"دستور nl (number lines) به‌صورت پیش‌فرض خطوط غیرخالی فایل را شماره‌گذاری و چاپ می‌کند.","What is the purpose of `nl file.txt`?",["Renames the file","Creates a new file","Inserts blank lines into the file","Displays the file with line numbers on non-empty lines"],"`nl` (number lines) prints file contents with line numbers, numbering non-blank lines by default."],["در محیط less، برای پرش سریع به ابتدای فایل و انتهای فایل به ترتیب چه کلیدهایی می‌زنیم؟",["g و G","Home و Del","1 و 0","a و z"],0,"در less، کلید g کوچک شما را به اولین خط فایل و کلید G بزرگ (Shift+G) به آخرین خط فایل می‌برد.","In `less`, which keys jump to the very beginning and very end of the file, respectively?",["`g` and `G`","`Home` and `Del`","`1` and `0`","`a` and `z`"],"In `less`, `g` jumps to the top of the file and `G` jumps to the bottom."],["دستور file unknown_data چه کمکی قبل از باز کردن یک فایل ناشناخته با cat می‌کند؟",["نوع واقعی فایل (متنی، باینری، تصویر، آرشیو و...) را با بررسی محتوای آن تشخیص می‌دهد","پسوند فایل را عوض می‌کند","فایل را ویرایش می‌کند","تعداد خطوط فایل را می‌شمارد"],0,"چاپ کردن فایل‌های باینری با cat می‌تواند ترمینال را به‌هم بریزد؛ دستور file با بررسی magic bytes نوع واقعی فایل را نشان می‌دهد.","How does running `file unknown_data` help before viewing an unknown file with `cat`?",["It identifies the actual file type (text, binary, image, archive, etc.) by inspecting its contents","It changes the file extension","It opens the file for editing","It counts the file's lines"],"`file` inspects file headers/magic bytes to tell you whether a file is readable text or binary before you print it."],["دستور tail -F /var/log/app.log چه برتری نسبت به tail -f هنگام Log Rotation دارد؟",["رنگ خروجی را سبز می‌کند","فقط خطاها را نشان می‌دهد","اگر فایل لاگ چرخش (rotate) و دوباره با همان نام ساخته شود، همچنان آن را دنبال می‌کند","حافظه کمتری مصرف می‌کند"],2,"گزینه -F (بزرگ) فایل را بر اساس نام آن دنبال می‌کند و حتی اگر سرویس لاگ فایل را rotate و جایگزین کند، پایش قطع نمی‌شود.","What advantage does `tail -F /var/log/app.log` have over `tail -f` during log rotation?",["It colorizes the output","It only displays errors","It keeps following the filename even if the log file is rotated and recreated","It uses less RAM"],"`tail -F` follows by filename and retries if the file is replaced during log rotation, unlike `-f` which follows the old file descriptor."],["دستور tail -n +2 data.csv چه خروجی تولید می‌کند؟",["فقط ۲ خط آخر فایل","فقط خط دوم فایل","تمام فایل از خط دوم تا انتها (مثلاً برای رد کردن سطر عنوان یا Header)","دو خط خالی به فایل اضافه می‌کند"],2,"علامت + در tail -n +N باعث می‌شود خواندن از خط Nام تا پایان فایل انجام شود که برای حذف سطر Header فایل‌های CSV بسیار پرکاربرد است.","What does `tail -n +2 data.csv` output?",["Only the last 2 lines","Only line 2","The entire file starting from line 2 to the end (great for skipping a header row)","Adds two blank lines"],"Using `+2` with `tail -n` outputs everything from line 2 onward, commonly used to skip CSV headers."],["دستور diff file1.txt file2.txt چه کاری انجام می‌دهد؟",["دو فایل را ادغام می‌کند","محتوای دو فایل را پشت‌سرهم چاپ می‌کند","فایل کوچک‌تر را حذف می‌کند","تفاوت‌های خط‌به‌خط بین دو فایل متنی را نمایش می‌دهد"],3,"دستور diff تفاوت‌های بین دو فایل متنی را مقایسه و گزارش می‌کند و گزینه -u خروجی خواناتری (Unified Diff) می‌دهد.","What does `diff file1.txt file2.txt` do?",["Merges the two files","Concatenates both files","Deletes the smaller file","Shows line-by-line differences between the two text files"],"`diff` compares two text files line by line and reports what needs to change to make them identical."]],"8":[["در ویرایشگر nano، میانبر ذخیره‌سازی فایل (Write Out) کدام است؟",["Alt + W","Ctrl + S و سپس Q","Esc + W","Ctrl + O"],3,"در nano راهنمای کلیدها پایین صفحه نمایش داده می‌شود که ^ نماد Ctrl است؛ ^O (Ctrl+O) فایل را ذخیره و ^X (Ctrl+X) از nano خارج می‌شود.","In the `nano` editor, which shortcut saves (writes out) the file?",["Alt + W","Ctrl + S then Q","Esc + W","Ctrl + O"],"In `nano`, `^` represents `Ctrl`: `Ctrl+O` writes out (saves) the file and `Ctrl+X` exits."],["در ویرایشگر nano، برای خروج از ویرایشگر کدام کلید ترکیبی استفاده می‌شود؟",["Ctrl + Q","Ctrl + X","Ctrl + E",":q"],1,"در nano ترکیب Ctrl + X دستور Exit است و اگر تغییراتی ذخیره نشده باشد، از شما می‌پرسد آیا می‌خواهید ذخیره کنید یا خیر.","In `nano`, which keyboard shortcut exits the editor?",["Ctrl + Q","Ctrl + X","Ctrl + E",":q"],"`Ctrl+X` exits `nano`, prompting to save if there are unsaved changes."],["وقتی یک فایل را با vim باز می‌کنید، به‌صورت پیش‌فرض وارد کدام حالت (Mode) می‌شوید؟",["Visual Mode","Insert Mode","Replace Mode","Normal Mode"],3,"Vim همیشه در حالت Normal Mode باز می‌شود تا بتوانید سریع حرکت کنید و دستورات ویرایشی اجرا نمایید؛ برای تایپ متن باید وارد Insert Mode شوید.","Which mode does `vim` start in by default when you open a file?",["Visual Mode","Insert Mode","Replace Mode","Normal Mode"],"`vim` always opens in Normal Mode for navigation and commands; you switch to Insert Mode to type text."],["در vim، برای رفتن از حالت Normal به حالت Insert (شروع تایپ قبل از مکان‌نما) کدام کلید فشرده می‌شود؟",["i","t","w","c"],0,"کلید i (insert) شما را وارد حالت درج متن می‌کند. کلیدهای a (بعد از مکان‌نما) و o (خط جدید زیر مکان‌نما) نیز وارد Insert Mode می‌شوند.","In `vim`, which key switches from Normal Mode to Insert Mode before the cursor?",["i","t","w","c"],"Pressing `i` enters Insert Mode before the cursor (`a` appends after the cursor, `o` opens a new line below)."],["برای بازگشت از Insert Mode یا Visual Mode به حالت Normal در vim چه کلیدی استفاده می‌شود؟",["Enter","Tab","Shift + N","Esc"],3,"کلید Esc (یا Ctrl+[) شما را از هر حالتی به Normal Mode برمی‌گرداند.","Which key returns you from Insert Mode or Visual Mode back to Normal Mode in `vim`?",["Enter","Tab","Shift + N","Esc"],"Pressing `Esc` (or `Ctrl+[`) returns `vim` to Normal Mode."],["در vim (حالت Command-Line)، دستور ذخیره کردن فایل و خروج هم‌زمان کدام است؟",[":s",":q!",":wq",":e!"],2,"دستور :wq (یا :x یا کلید ZZ در حالت Normal) تغییرات را ذخیره کرده و از vim خارج می‌شود.","In `vim` command-line mode, which command saves the file and quits?",[":s",":q!",":wq",":e!"],"`:wq` writes (saves) the buffer and quits `vim`."],["اگر در vim فایل را به اشتباه تغییر داده‌اید و می‌خواهید بدون ذخیره تغییرات خارج شوید، کدام دستور را اجرا می‌کنید؟",[":x!",":wq",":w!",":q!"],3,"علامت تعجب (!) در :q! خروج اجباری بدون ذخیره تغییرات را انجام می‌دهد.","In `vim`, how do you quit immediately without saving your changes?",[":x!",":wq",":w!",":q!"],"`:q!` forces `vim` to quit and discard all unsaved modifications."],["در Normal Mode ویرایشگر vim، زدن دو بار کلید d (یعنی dd) چه کاری انجام می‌دهد؟",["کل خط فعلی را حذف (و در حافظه برش) می‌کند","یک خط جدید اضافه می‌کند","فقط یک کاراکتر را پاک می‌کند","فایل را ذخیره می‌کند"],0,"دستور dd کل خط جاری را حذف کرده و در رجیستر (کلیپ‌بورد داخلی vim) ذخیره می‌کند تا در صورت نیاز با p جای‌گذاری شود.","In `vim` Normal Mode, what does pressing `dd` do?",["Deletes (cuts) the entire current line","Inserts a blank line","Deletes a single character","Saves the file"],"`dd` cuts the entire current line into the default register, where it can be pasted with `p`."],["در Normal Mode ویرایشگر vim، کلیدهای yy و p به ترتیب چه کاری انجام می‌دهند؟",["بله گفتن و چاپ کردن","بازگشت به عقب و جلو","کپی کردن خط فعلی (Yank) و چسباندن آن (Paste)","حذف فایل و خروج"],2,"در vim دستور yy کل خط جاری را کپی (Yank) می‌کند و p آن را زیر خط فعلی جای‌گذاری (Paste) می‌نماید.","In `vim` Normal Mode, what do `yy` and `p` do respectively?",["Confirm and print","Undo and redo","Copy (yank) the current line and paste it","Delete and quit"],"`yy` yanks (copies) the current line, and `p` pastes it after the cursor or below the current line."],["در Normal Mode ویرایشگر vim، برای بازگرداندن آخرین تغییر (Undo) از کدام کلید استفاده می‌شود؟",["u","z","Ctrl + Z","b"],0,"کلید u در Normal Mode عمل Undo و کلید Ctrl + R عمل Redo را انجام می‌دهد.","In `vim` Normal Mode, which key performs Undo?",["u","z","Ctrl + Z","b"],"`u` undoes the last change, while `Ctrl+R` redoes an undone change."],["در nano، کلید ترکیبی Ctrl + W چه کاربردی دارد؟",["حذف کل خط","جستجوی متن (Where Is)","بستن پنجره","ذخیره فایل"],1,"در nano، کلید ^W (Where Is) کادر جستجو را باز می‌کند تا عبارت مورد نظر را داخل فایل پیدا کنید.","In `nano`, what does `Ctrl + W` do?",["Cuts the entire line","Searches for text (Where Is)","Closes the window","Writes the file"],"`Ctrl+W` opens the search prompt ('Where Is') in `nano`."],["در nano، برای برش یک خط (Cut) و چسباندن آن (Uncut/Paste) به ترتیب کدام میانبرها به کار می‌روند؟",["Ctrl + K و Ctrl + U","Alt + K و Alt + P","Ctrl + C و Ctrl + V","Ctrl + X و Ctrl + P"],0,"در nano، کلید Ctrl+K کل خط فعلی را برش می‌دهد (Cut) و Ctrl+U آن را در محل مکان‌نما جای‌گذاری (Uncut) می‌کند.","In `nano`, which shortcuts cut the current line and paste (uncut) it, respectively?",["Ctrl + K and Ctrl + U","Alt + K and Alt + P","Ctrl + C and Ctrl + V","Ctrl + X and Ctrl + P"],"`Ctrl+K` cuts the current line and `Ctrl+U` pastes (uncuts) it at the cursor position."],["در vim، برای نمایش شماره خطوط در کنار متن از کدام دستور در Command-Line Mode استفاده می‌شود؟",[":num",":line on",":set number (یا :set nu)",":show lines"],2,"دستور :set number شماره خطوط را در vim فعال می‌کند و :set nonumber آن را غیرفعال می‌نماید.","Which command displays line numbers in `vim`?",[":num",":line on",":set number (or :set nu)",":show lines"],"`:set number` (short form `:set nu`) turns on line numbering in `vim`."],["در Normal Mode ویرایشگر vim، کلیدهای حرکتی استاندارد بدون نیاز به کلیدهای جهت‌نما کدام‌اند؟",["h (چپ)، j (پایین)، k (بالا)، l (راست)","w، a، s، d","u، d، l، r","i، j، k، l"],0,"در vim کلیدهای h، j، k، l روی ردیف اصلی کیبورد قرار دارند تا بدون برداشتن دست از روی حروف حرکت کنید.","Which keys provide standard cursor movement in `vim` Normal Mode without arrow keys?",["h (left), j (down), k (up), l (right)","w, a, s, d","u, d, l, r","i, j, k, l"],"`h`, `j`, `k`, `l` move left, down, up, and right while keeping your fingers on the home row."],["در vim، برای جستجوی کلمه error در فایل و رفتن به نتیجه بعدی چه کاری انجام می‌دهیم؟",[":find error","?q error","تایپ /error و Enter، سپس زدن n برای نتیجه بعدی","Ctrl+F و سپس Enter"],2,"در Normal Mode با تایپ /error و Enter جستجو به سمت پایین انجام می‌شود؛ کلید n به نتیجه بعدی و N به نتیجه قبلی می‌رود.","In `vim`, how do you search forward for `error` and jump to the next match?",["Run `:find error`","Type `?q error`","Type `/error` + Enter, then press `n` for the next match","Press Ctrl+F then Enter"],"`/pattern` searches forward in `vim`, and `n` / `N` cycle through matches."],["در vim، کلیدهای gg و G در Normal Mode چه کاری انجام می‌دهند؟",["جستجو را شروع می‌کنند","متن را بزرگ و کوچک می‌کنند","فایل را ذخیره و می‌بندند","gg به اولین خط فایل و G به آخرین خط فایل می‌رود"],3,"زدن gg مکان‌نما را به خط ۱ فایل و G به انتهای فایل منتقل می‌کند.","What do `gg` and `G` do in `vim` Normal Mode?",["Start a search","Toggle uppercase and lowercase","Save and close the file","`gg` jumps to the first line and `G` jumps to the last line of the file"],"`gg` moves to line 1 and `G` jumps to the last line of the file."],["در vim، کلید v در Normal Mode چه حالتی را فعال می‌کند؟",["Read-only Mode","Visual Mode برای انتخاب بخش‌هایی از متن","Paste Mode","Command Mode"],1,"کلید v حالت Visual (انتخاب کاراکتری) و V حالت Visual Line (انتخاب خطی) را فعال می‌کند تا بتوانید بخش انتخابی را کپی یا حذف کنید.","What mode does pressing `v` activate in `vim` Normal Mode?",["Read-only Mode","Visual Mode for selecting text","Paste Mode","Command Mode"],"`v` enters character-wise Visual Mode (`V` enters line-wise Visual Mode) for selecting text ranges."],["در vim، کلید o (کوچک) در Normal Mode چه تفاوتی با کلید i دارد؟",["کل خط را حذف می‌کند","فایل جدیدی باز می‌کند","یک خط جدید زیر خط فعلی باز می‌کند و بلافاصله وارد Insert Mode می‌شود","از vim خارج می‌شود"],2,"کلید o یک خط خالی زیر خط جاری ایجاد کرده و وارد حالت تایپ می‌شود (و O بزرگ بالای خط جاری این کار را انجام می‌دهد).","How does `o` differ from `i` in `vim` Normal Mode?",["It deletes the current line","It opens a new file","It inserts a new blank line below the current line and enters Insert Mode","It exits `vim`"],"`o` opens a new line below the cursor and enters Insert Mode (`O` does the same above)."],["اگر بخواهید فایل سیستمی /etc/hosts را با nano ویرایش و ذخیره کنید، معمولاً چرا باید دستور sudo nano /etc/hosts را اجرا کنید؟",["چون فایل‌های داخل /etc فشرده هستند","چون فایل‌های پیکربندی در /etc متعلق به root هستند و کاربر عادی مجوز نوشتن روی آن‌ها را ندارد","چون nano بدون sudo کار نمی‌کند","چون فقط با sudo رنگ متن فعال می‌شود"],1,"بیشتر فایل‌های تنظیمات در /etc فقط توسط کاربر root قابل نوشتن هستند؛ بنابراین برای ذخیره تغییرات نیاز به sudo دارید.","Why do you usually run `sudo nano /etc/hosts` when editing `/etc/hosts`?",["Because files in `/etc` are compressed","Because system config files in `/etc` are owned by root and normal users lack write permission","Because `nano` never runs without `sudo`","Because syntax highlighting requires `sudo`"],"System configuration files under `/etc` are root-owned; opening them without `sudo` prevents saving edits."],["در vim، دستور :%s/old/new/g چه عملی روی فایل انجام می‌دهد؟",["فقط اولین کلمه old در کل فایل را تغییر می‌دهد","تمام رخدادهای old را در کل خطوط فایل با new جایگزین می‌کند","فایل را ذخیره می‌کند","کلمات old را به انتهای فایل منتقل می‌کند"],1,"در این دستور % یعنی کل فایل، s یعنی جایگزینی (substitute) و g (global) یعنی تمام رخدادهای هر خط تغییر کنند.","What does `:%s/old/new/g` do in `vim`?",["Replaces only the first `old` in the entire file","Replaces every occurrence of `old` with `new` across all lines of the file","Saves the file","Moves `old` to the bottom of the file"],"`%` targets all lines, `s` substitutes, and `g` replaces all matches on each line."]],"9":[["تفاوت اصلی کاربرد دستور find و دستور grep چیست؟",["find فایل‌ها و پوشه‌ها را بر اساس نام و ویژگی‌ها جستجو می‌کند، اما grep متن و الگو را داخل محتوای فایل‌ها جستجو می‌کند","grep فقط فایل‌های حذف‌شده را پیدا می‌کند","هیچ تفاوتی ندارند","find فقط در اینترنت جستجو می‌کند"],0,"دستور find در درخت دایرکتوری به دنبال فایل/پوشه می‌گردد، در حالی که grep درون خطوط متن فایل‌ها یا خروجی دستورات جستجو می‌کند.","What is the core difference between `find` and `grep`?",["`find` searches for files/directories by metadata (name, type, size), while `grep` searches for text patterns inside file contents","`grep` only finds deleted files","They do the exact same thing","`find` searches the internet"],"`find` locates files in the filesystem hierarchy, whereas `grep` searches text content for matching lines."],["دستور grep -i \"error\" app.log چه کاری انجام می‌دهد؟",["فقط تعداد خطاها را چاپ می‌کند","کلمه error را بدون حساسیت به بزرگی و کوچکی حروف (Case-Insensitive) جستجو می‌کند","خطوط حاوی error را حذف می‌کند","فقط خط‌هایی که دقیقاً error با حروف کوچک دارند نشان می‌دهد"],1,"گزینه -i (ignore-case) در grep باعث می‌شود Error، ERROR و error همگی پیدا شوند.","What does `grep -i \"error\" app.log` do?",["Prints only the line count","Searches for `error` case-insensitively","Deletes lines containing `error`","Matches only lowercase `error`"],"The `-i` flag makes `grep` ignore case differences (`error`, `Error`, `ERROR`)."],["برای جستجوی بازگشتی (Recursive) یک عبارت در تمام فایل‌های یک پوشه و زیرپوشه‌های آن با grep کدام گزینه لازم است؟",["-l","-v","-r (یا -R)","-f"],2,"گزینه -r به grep می‌گوید تمام فایل‌های داخل پوشه و زیرپوشه‌های آن را بررسی کند (مثلاً grep -rn \"TODO\" ./src).","Which `grep` option searches recursively through all files in a directory and its subdirectories?",["-l","-v","-r (or -R)","-f"],"`grep -r` recursively scans all files under the target directory."],["گزینه -n در دستور grep چه اطلاعاتی به خروجی اضافه می‌کند؟",["تاریخ تغییر فایل","حجم فایل","شماره خط هر تطابق پیدا شده در فایل","نام کاربر مالک فایل"],2,"گزینه -n (line-number) شماره خط هر سطر منطبق را چاپ می‌کند تا دقیقاً بدانید عبارت در کدام خط فایل است.","What information does the `-n` option add to `grep` output?",["The file modification date","The file size","The line number of each matching line","The file owner's username"],"`grep -n` prefixes each matching line with its line number in the file."],["گزینه -v در دستور grep (مانند grep -v \"^#\" config.conf) چه کاری انجام می‌دهد؟",["نتیجه جستجو را معکوس می‌کند و خطوطی را نشان می‌دهد که با الگو مطابقت ندارند","نسخه grep را نشان می‌دهد","جستجو را با جزئیات بیشتر چاپ می‌کند","فقط خطوط کامنت را چاپ می‌کند"],0,"گزینه -v (invert-match) برای فیلتر کردن و حذف خطوط ناخواسته (مثل حذف کامنت‌هایی که با # شروع می‌شوند) بسیار پرکاربرد است.","What does `grep -v \"^#\" config.conf` do?",["Inverts the match, showing only lines that do NOT start with `#`","Displays the `grep` version","Enables verbose mode","Shows only comment lines"],"`grep -v` inverts matching, printing every line that does not match the pattern (great for hiding comments)."],["دستور grep -c \"404\" access.log چه خروجی تولید می‌کند؟",["فایل access.log را کپی می‌کند","فقط تعداد خطوطی که حاوی 404 هستند را به‌صورت یک عدد نشان می‌دهد","404 خط اول فایل را چاپ می‌کند","خطوط حاوی 404 را رنگی می‌کند"],1,"گزینه -c (count) به جای چاپ خود خطوط، تعداد کل خطوط منطبق را می‌شمارد و نمایش می‌دهد.","What does `grep -c \"404\" access.log` output?",["Copies `access.log`","Only the count of lines containing `404`","Prints the first 404 lines","Colorizes lines containing `404`"],"`grep -c` outputs only the total number of matching lines."],["دستور find /var/log -name \"*.log\" چه کاری انجام می‌دهد؟",["کلمه *.log را داخل فایل‌ها می‌گردد","فایل‌های .log را حذف می‌کند","فقط پوشه جاری را بررسی می‌کند","تمام فایل‌ها و پوشه‌هایی را در /var/log و زیرپوشه‌های آن پیدا می‌کند که نامشان به .log ختم می‌شود"],3,"دستور find از مسیر داده شده (/var/log) به صورت بازگشتی جستجو می‌کند و با -name نام فایل‌ها را با الگوی داده‌شده تطبیق می‌دهد.","What does `find /var/log -name \"*.log\"` do?",["Searches for the text `*.log` inside files","Deletes all `.log` files","Only searches the current directory","Finds all files/directories under `/var/log` whose names end in `.log`"],"`find` recursively traverses `/var/log` and matches filenames against the `-name` pattern."],["تفاوت گزینه -iname با -name در دستور find چیست؟",["-iname جستجوی نام را بدون حساسیت به حروف بزرگ و کوچک انجام می‌دهد","-iname بر اساس inode می‌گردد","-iname فایل‌های مخفی را نادیده می‌گیرد","-iname فقط پوشه‌ها را پیدا می‌کند"],0,"اگر فایل README.md یا readme.md باشد، find . -iname \"readme*\" هر دو را پیدا می‌کند.","How does `-iname` differ from `-name` in `find`?",["`-iname` performs case-insensitive filename matching","`-iname` searches by inode","`-iname` skips hidden files","`-iname` only matches directories"],"`-iname` matches filenames regardless of uppercase/lowercase letters."],["در دستور find، برای پیدا کردن فقط پوشه‌ها (و نه فایل‌های معمولی) از کدام گزینه استفاده می‌شود؟",["-type f","-dir only","-folder","-type d"],3,"گزینه -type d فقط دایرکتوری‌ها، -type f فقط فایل‌های معمولی و -type l فقط لینک‌های نمادین را برمی‌گرداند.","In `find`, which option restricts results to directories only?",["-type f","-dir only","-folder","-type d"],"`-type d` matches directories, `-type f` matches regular files, and `-type l` matches symlinks."],["دستور find / -size +100M چه فایل‌هایی را پیدا می‌کند؟",["فایل‌های دقیقاً ۱۰۰ کیلوبایت","فایل‌های بزرگ‌تر از ۱۰۰ مگابایت","۱۰۰ فایل آخر ساخته‌شده","فایل‌های کوچک‌تر از ۱۰۰ مگابایت"],1,"در find گزینه -size با علامت + به معنای «بزرگ‌تر از» و با - به معنای «کوچک‌تر از» است.","Which files does `find / -size +100M` locate?",["Files of exactly 100 KB","Files larger than 100 MB","The 100 most recently created files","Files smaller than 100 MB"],"With `-size`, `+` means strictly greater than, `-` means less than, and `M` denotes megabytes."],["دستور find . -maxdepth 1 -type f چه محدودیتی اعمال می‌کند؟",["حداکثر ۱ ثانیه جستجو می‌کند","فقط ۱ فایل نشان می‌دهد","فایل‌های ۱ مگابایتی را نشان می‌دهد","جستجو را فقط به پوشه فعلی محدود می‌کند و وارد زیرپوشه‌ها نمی‌شود"],3,"گزینه -maxdepth 1 عمق پیمایش find را به سطح فعلی محدود می‌کند.","What limitation does `find . -maxdepth 1 -type f` enforce?",["Stops searching after 1 second","Returns only 1 file","Matches only 1 MB files","Limits the search to the current directory without descending into subdirectories"],"`-maxdepth 1` prevents `find` from recursing into subdirectories."],["دستور find /tmp -name \"*.tmp\" -mtime +7 چه فایل‌هایی را می‌یابد؟",["فایل‌های .tmp که بیش از ۷ روز از آخرین تغییر محتوایشان گذشته است","۷ فایل اول در /tmp","فایل‌هایی که دقیقاً ۷ بایت حجم دارند","فایل‌هایی که ۷ دقیقه پیش ساخته شده‌اند"],0,"گزینه -mtime زمان تغییر فایل را بر حسب روز بررسی می‌کند و +7 یعنی بیش از ۷ روز پیش.","What does `find /tmp -name \"*.tmp\" -mtime +7` match?",["`.tmp` files last modified more than 7 days ago","The first 7 `.tmp` files","Files that are 7 bytes large","Files created 7 minutes ago"],"`-mtime +7` matches files whose modification time is older than 7 days."],["چرا دستور locate معمولاً خیلی سریع‌تر از find فایل‌ها را پیدا می‌کند و چه محدودیتی دارد؟",["چون فقط فایل‌های متنی را می‌بیند","چون از اینترنت استفاده می‌کند","چون فقط در /home می‌گردد","چون از یک پایگاه داده فهرست‌شده (index) استفاده می‌کند، بنابراین ممکن است فایل‌های بسیار تازه‌ساخته‌شده را تا پیش از اجرای updatedb نبیند"],3,"دستور locate به جای اسکن زنده دیسک، در دیتابیس از پیش ساخته‌شده جستجو می‌کند که بسیار سریع است؛ برای به‌روزرسانی آن از sudo updatedb استفاده می‌شود.","Why is `locate` usually much faster than `find`, and what is its trade-off?",["It only indexes text files","It uses an online search engine","It only searches `/home`","It queries a prebuilt index database, so newly created files may not appear until `updatedb` runs"],"`locate` reads a cached filename database rather than scanning the filesystem live; running `updatedb` refreshes that database."],["دستور which python3 چه چیزی به شما نشان می‌دهد؟",["مسیر کامل فایل اجرایی python3 که در متغیر PATH پیدا و اجرا می‌شود","تمام فایل‌های پایتون روی دیسک","راهنمای دستور python3","نسخه پایتون نصب‌شده"],0,"دستور which دایرکتوری‌های موجود در متغیر PATH را می‌گردد و مسیر دقیق اولین فایل اجرایی هم‌نام را چاپ می‌کند.","What does `which python3` show?",["The full path of the `python3` executable resolved via `PATH`","All Python files on the disk","The manual page for `python3`","The installed Python version"],"`which` searches directories in `PATH` and prints the full path of the executable that will run."],["تفاوت whereis با which در چیست؟",["whereis فقط در ویندوز کار می‌کند","whereis محتوای فایل را می‌خواند","whereis علاوه بر فایل باینری، مسیر فایل‌های سورس و صفحات راهنما (man pages) را نیز نشان می‌دهد","which سریع‌تر نیست"],2,"دستور whereis مکان باینری، سورس و مستندات man یک دستور را در مسیرهای استاندارد سیستم جستجو می‌کند.","How does `whereis` differ from `which`?",["`whereis` only works on Windows","`whereis` deletes duplicate binaries","`whereis` locates not only the binary, but also its source and man page files","`whereis` searches inside file contents"],"`whereis` searches standard system locations for a command's binary, source files, and manual pages."],["در grep، گزینه -E (یا egrep) برای چه کاری استفاده می‌شود؟",["حذف خطوط خطا","خروج سریع از grep","جستجوی فایل‌های خالی","فعال‌سازی عبارات باقاعده توسعه‌یافته (Extended Regex) مثل عملگر OR (|)، + و ?"],3,"با grep -E می‌توان الگوهای پیشرفته Regex مانند grep -E \"error|warning\" app.log را بدون نیاز به بک‌اسلش اضافه نوشت.","What does the `-E` option enable in `grep`?",["Error suppression","Early exit","Empty file matching","Extended Regular Expressions (such as `|`, `+`, and `?` without escaping)"],"`grep -E` enables Extended Regex so patterns like `grep -E \"error|warn\" app.log` work cleanly."],["در عبارات باقاعده (Regex) داخل grep، نمادهای ^ و $ به ترتیب به چه معنا هستند؟",["فایل و پوشه","توان و دلار","ابتدای خط و انتهای خط","اعداد و حروف"],2,"کاراکتر ^ (Anchor شروع) تطابق در ابتدای خط و $ (Anchor پایان) تطابق در انتهای خط را مشخص می‌کند.","In `grep` regular expressions, what do `^` and `$` match respectively?",["Files and directories","Exponent and currency","Start of a line and end of a line","Digits and letters"],"`^` anchors a pattern to the beginning of a line, and `$` anchors it to the end of a line."],["گزینه -l (حرف L کوچک) در دستور grep -rl \"password\" /etc چه خروجی می‌دهد؟",["طول هر خط","فقط لینک‌های نمادین","فقط نام فایل‌هایی که حداقل یک بار شامل عبارت password هستند (بدون چاپ متن خطوط)","تعداد خطوط"],2,"گزینه -l (files-with-matches) فقط مسیر فایل‌های حاوی الگو را لیست می‌کند تا خروجی شلوغ نشود.","What does `grep -rl \"password\" /etc` output?",["The length of each line","Only symbolic links","Only the names of files containing at least one match (without printing matching lines)","Line counts"],"`grep -l` prints only the filenames that contain a match."],["در دستور find، چگونه می‌توان یک دستور (مثلاً حذف یا تغییر دسترسی) را روی تمام فایل‌های پیدا شده اجرا کرد؟",["find چنین امکانی ندارد","با گزینه -exec (مثلاً -exec rm {} \\;)","با گزینه -cmd","با گزینه -run"],1,"در -exec، علامت {} جایگزین نام هر فایل پیدا شده می‌شود و \\; پایان دستور را مشخص می‌کند.","How can `find` execute a command on every matched file?",["`find` cannot execute commands","With `-exec` (e.g., `-exec rm {} \\;`)","With `-cmd`","With `-run`"],"`-exec` runs the specified command for each match, replacing `{}` with the filepath and terminating with `\\;` (or `+`)."],["گزینه -w در دستور grep -w \"cat\" file.txt چه تأثیری دارد؟",["خروجی را در فایل می‌نویسد","فقط زمانی تطابق می‌دهد که cat یک کلمه کامل باشد (نه بخشی از کلماتی مثل category یا scatter)","فقط خطوط سفید را نشان می‌دهد","تعداد کلمات را می‌شمارد"],1,"گزینه -w (word-regexp) از تطابق‌های جزئی داخل کلمات بزرگ‌تر جلوگیری می‌کند.","What does the `-w` flag do in `grep -w \"cat\" file.txt`?",["Writes output to a file","Matches `cat` only as a whole word (ignoring `category` or `scatter`)","Matches whitespace lines","Counts words"],"`grep -w` enforces word boundaries so partial matches inside larger words are excluded."]],"10":[["سه جریان استاندارد (Standard Streams) در لینوکس و شماره‌های توصیف‌گر (File Descriptor) آن‌ها کدام‌اند؟",["input (0)، output (1) و log (2)","read (0)، write (1) و exec (2)","stdin (0)، stdout (1) و stderr (2)","stdin (1)، stdout (2) و stderr (3)"],2,"در لینوکس هر پروسه به‌طور پیش‌فرض با سه جریان باز می‌شود: 0 برای ورودی استاندارد (stdin)، 1 برای خروجی استاندارد (stdout) و 2 برای خروجی خطا (stderr).","What are the three standard streams in Linux and their file descriptor numbers?",["input (0), output (1), and log (2)","read (0), write (1), and exec (2)","stdin (0), stdout (1), and stderr (2)","stdin (1), stdout (2), and stderr (3)"],"Every Linux process starts with file descriptors `0` (stdin), `1` (stdout), and `2` (stderr)."],["تفاوت اصلی عملگر > با >> در هدایت خروجی (Redirection) چیست؟",["> محتوای قبلی فایل مقصد را پاک و رونویسی می‌کند، اما >> خروجی جدید را به انتهای فایل اضافه می‌کند",">> فایل را حذف می‌کند","> فقط برای پیام‌های خطاست","هیچ تفاوتی ندارند"],0,"عملگر > فایل مقصد را بازنویسی (Overwrite) می‌کند، در حالی که >> (Append) خروجی را بدون پاک کردن داده‌های قبلی به انتهای فایل می‌افزاید.","What is the main difference between `>` and `>>` in output redirection?",["`>` overwrites the target file, whereas `>>` appends to the end of it","`>>` deletes the file","`>` only redirects errors","There is no difference"],"`>` truncates and overwrites the destination file, while `>>` appends new output to the end."],["عملگر پایپ (|) در دستور ls -la | grep \".txt\" چه کاری انجام می‌دهد؟",["خروجی فایل دوم را به اول می‌دهد","دو فایل را به هم می‌چسباند","هر دو دستور را به‌طور مستقل اجرا می‌کند","خروجی استاندارد (stdout) دستور سمت چپ را به ورودی استاندارد (stdin) دستور سمت راست می‌فرستد"],3,"پایپ (|) پل ارتباطی بین دستورات لینوکس است و خروجی یک دستور را مستقیماً به ورودی دستور بعدی هدایت می‌کند.","What does the pipe operator (`|`) do in `ls -la | grep \".txt\"`?",["Sends output of the right command to the left","Merges two files","Runs both commands independently","Passes stdout of the left command as stdin to the right command"],"The pipe `|` connects the standard output of the left command directly to the standard input of the right command."],["برای هدایت فقط پیام‌های خطا (stderr) یک دستور به فایل errors.log از کدام عملگر استفاده می‌شود؟",[">> errors.log","2> errors.log","< errors.log","1> errors.log"],1,"عدد 2 توصیف‌گر stderr است؛ بنابراین 2> فقط پیام‌های خطا را به فایل هدایت می‌کند و خروجی عادی همچنان در ترمینال نمایش داده می‌شود.","Which operator redirects only error messages (`stderr`) to `errors.log`?",[">> errors.log","2> errors.log","< errors.log","1> errors.log"],"File descriptor `2` represents `stderr`, so `2> errors.log` redirects only error output."],["هدایت خروجی به /dev/null (مثلاً command 2> /dev/null) چه معنایی دارد؟",["دور ریختن و بی‌صدا کردن کامل آن خروجی (سیاه‌چاله سیستم)","ذخیره خروجی در حافظه رم","ارسال خروجی به ایمیل مدیر سیستم","چاپ خروجی با رنگ قرمز"],0,"فایل ویژه /dev/null هر داده‌ای که به آن نوشته شود را بی‌درنگ دور می‌ریزد و برای مخفی کردن پیام‌های خطای مزاحم (مثل Permission denied در find) عالی است.","What does redirecting output to `/dev/null` (e.g., `command 2> /dev/null`) accomplish?",["Discards and silences that output completely (the system 'black hole')","Saves the output in RAM","Emails the output to root","Prints output in red"],"`/dev/null` discards all data written to it, commonly used to suppress unwanted errors or noise."],["دستور command > out.txt 2>&1 (یا &> out.txt در Bash) چه کاری انجام می‌دهد؟",["خروجی را به دو ترمینال مختلف می‌فرستد","هم خروجی عادی (stdout) و هم خروجی خطا (stderr) را به فایل out.txt هدایت می‌کند","فقط خطاها را ذخیره می‌کند","فایل out.txt را دو بار کپی می‌کند"],1,"عبارت 2>&1 یعنی جریان خطا (2) به همان جایی برود که خروجی عادی (1) هدایت شده است؛ در نتیجه هر دو در out.txt ذخیره می‌شوند.","What does `command > out.txt 2>&1` (or `&> out.txt` in Bash) do?",["Sends output to two terminals","Redirects both standard output (`stdout`) and standard error (`stderr`) into `out.txt`","Saves only errors","Copies `out.txt` twice"],"`2>&1` redirects stderr (2) to the same destination as stdout (1), capturing both in `out.txt`."],["دستور tee در عبارتی مانند ls -la | tee list.txt چه نقشی دارد؟",["خروجی را هم‌زمان هم در ترمینال نمایش می‌دهد و هم در فایل list.txt ذخیره می‌کند","فقط ۱۰ خط اول را نگه می‌دارد","زمان اجرای دستور را اندازه می‌گیرد","فایل را حذف می‌کند"],0,"دستور tee مثل سه‌راهی لوله آب عمل می‌کند: جریان ورودی را هم به stdout (صفحه‌نمایش) و هم به یک یا چند فایل می‌فرستد.","What is the role of `tee` in `ls -la | tee list.txt`?",["Writes output to `list.txt` while simultaneously displaying it in the terminal","Keeps only the first 10 lines","Measures execution time","Deletes the file"],"`tee` splits a stream like a T-junction, writing to a file while also passing output to stdout."],["برای اینکه دستور tee به جای پاک کردن فایل قبلی، خروجی را به انتهای آن اضافه کند از کدام گزینه استفاده می‌شود؟",["tee -a","tee -r","tee -n","tee -f"],0,"گزینه -a (append) در tee دقیقاً مانند عملگر >> عمل کرده و داده‌های جدید را به انتهای فایل اضافه می‌کند.","Which option tells `tee` to append to an existing file instead of overwriting it?",["tee -a","tee -r","tee -n","tee -f"],"`tee -a` appends to the target file instead of truncating it."],["عملگر < در دستور sort < names.txt چه کاری انجام می‌دهد؟",["فایل names.txt را مقایسه می‌کند","فایل names.txt را حذف می‌کند","محتوای فایل names.txt را به‌عنوان ورودی استاندارد (stdin) به دستور sort می‌دهد","خروجی sort را در names.txt ذخیره می‌کند"],2,"عملگر < هدایت ورودی (Input Redirection) است و به جای کیبورد، فایل را به‌عنوان stdin به دستور تحویل می‌دهد.","What does the `<` operator do in `sort < names.txt`?",["Compares `names.txt`","Deletes `names.txt`","Feeds the contents of `names.txt` as standard input (`stdin`) to `sort`","Writes `sort` output into `names.txt`"],"`<` redirects a file into a command's standard input (`stdin`)."],["چرا معمولاً پیش از استفاده از uniq برای حذف خطوط تکراری، خروجی را از sort عبور می‌دهند (sort file.txt | uniq)؟",["چون uniq بدون sort اجرا نمی‌شود","چون uniq فقط روی اعداد کار می‌کند","چون sort فایل را فشرده می‌کند","چون uniq فقط خطوط تکراری مجاور (پشت‌سرهم) را تشخیص می‌دهد و حذف می‌کند"],3,"دستور uniq تنها تکراری‌های متوالی را حذف می‌کند؛ بنابراین ابتدا با sort خطوط مشابه را کنار هم می‌آورند.","Why is `sort` usually piped into `uniq` (`sort file.txt | uniq`) to remove duplicates?",["Because `uniq` throws an error without `sort`","Because `uniq` only works on numbers","Because `sort` compresses the file","Because `uniq` only detects and removes adjacent duplicate lines"],"`uniq` only collapses consecutive identical lines, so sorting first groups all duplicates together."],["دستور cat /etc/passwd | wc -l چه نتیجه‌ای می‌دهد؟",["نام کاربر فعلی را چاپ می‌کند","حجم فایل /etc/passwd را نشان می‌دهد","تعداد کل خطوط (حساب‌های ثبت‌شده) در فایل /etc/passwd را می‌شمارد","فایل را ویرایش می‌کند"],2,"خروجی cat از طریق پایپ به wc -l ارسال می‌شود و تعداد خطوط آن شمرده می‌شود.","What does `cat /etc/passwd | wc -l` compute?",["The current username","The size of `/etc/passwd`","The total number of lines (registered accounts) in `/etc/passwd`","Edits `/etc/passwd`"],"Piping the file into `wc -l` counts the total number of lines."],["دستور xargs در ترکیب پایپ (مثل find . -name \"*.tmp\" | xargs rm) چه کاری انجام می‌دهد؟",["فایل‌ها را مرتب می‌کند","ورودی استاندارد (stdin) را به آرگومان‌های خط فرمان برای دستور بعدی تبدیل می‌کند","فایل‌ها را زیپ می‌کند","خروجی خطا را مخفی می‌کند"],1,"برخی دستورات مثل rm ورودی را از stdin نمی‌گیرند و فقط آرگومان قبول می‌کنند؛ xargs خطوط ورودی را تبدیل به آرگومان برای دستور بعدی می‌کند.","What does `xargs` do in a pipeline like `find . -name \"*.tmp\" | xargs rm`?",["Sorts the files","Converts items from standard input (`stdin`) into command-line arguments for the next command","Zips the files","Hides errors"],"Commands like `rm` expect arguments rather than stdin; `xargs` builds and executes commands using stdin items as arguments."],["دستور cut -d: -f1 /etc/passwd چه چیزی را استخراج می‌کند؟",["یک کاراکتر از هر خط","ستون آخر هر خط","ستون اول هر خط (نام کاربری‌ها) با جداکننده دو نقطه (:)","فایل /etc/passwd را حذف می‌کند"],2,"در دستور cut، گزینه -d جداکننده (delimiter) و گزینه -f شماره فیلد/ستون مورد نظر را تعیین می‌کند.","What does `cut -d: -f1 /etc/passwd` extract?",["The first character only","The last column of each line","The first column (usernames) of each line using `:` as the delimiter","Deletes `/etc/passwd`"],"`-d:` sets the delimiter to `:` and `-f1` selects the first field."],["عملگر && بین دو دستور (cmd1 && cmd2) چه رفتاری دارد؟",["هر دو دستور را هم‌زمان در پس‌زمینه اجرا می‌کند","دستور دوم را فقط هنگام خطای دستور اول اجرا می‌کند","خروجی اول را به دوم پایپ می‌کند","دستور دوم را فقط در صورتی اجرا می‌کند که دستور اول با موفقیت (کد خروج 0) تمام شده باشد"],3,"عملگر && (AND منطقی) اجرای شرطی ایجاد می‌کند؛ مثلاً sudo apt update && sudo apt upgrade فقط در صورت موفقیت مرحله اول ادامه می‌دهد.","How does `cmd1 && cmd2` behave?",["Runs both commands in parallel","Runs `cmd2` only if `cmd1` fails","Pipes `cmd1` output to `cmd2`","Runs `cmd2` only if `cmd1` succeeds (exit status 0)"],"`&&` executes the second command only when the first command exits with status 0 (success)."],["عملگر || بین دو دستور (cmd1 || cmd2) چه زمانی دستور دوم را اجرا می‌کند؟",["هیچ‌وقت","همیشه پس از دستور اول","فقط وقتی دستور اول موفق باشد","فقط وقتی دستور اول با خطا (کد خروج غیرصفر) مواجه شود"],3,"عملگر || (OR منطقی) به‌عنوان Fallback کاربرد دارد؛ یعنی اگر دستور اول شکست خورد، دستور دوم اجرا می‌شود.","When does `cmd1 || cmd2` execute `cmd2`?",["Never","Always after `cmd1`","Only when `cmd1` succeeds","Only when `cmd1` fails (non-zero exit status)"],"`||` runs the second command as a fallback only if the first command returns a non-zero exit code."],["تفاوت نقطه ویرگول (;) با && بین دو دستور (cmd1 ; cmd2) چیست؟",["نقطه ویرگول فقط روی فایل‌ها کار می‌کند","&& دستورات را برعکس اجرا می‌کند","با نقطه ویرگول، cmd2 در هر صورت (چه cmd1 موفق شود و چه شکست بخورد) اجرا می‌شود","هیچ تفاوتی ندارند"],2,"عملگر ; دستورات را به‌ترتیب و بدون توجه به نتیجه موفقیت یا شکست دستور قبلی اجرا می‌کند.","How does `;` differ from `&&` in `cmd1 ; cmd2`?",["`;` only works on files","`&&` runs commands in reverse","With `;`, `cmd2` runs unconditionally regardless of whether `cmd1` succeeded or failed","There is no difference"],"`;` separates sequential commands without checking the exit status of the previous command."],["ساختار Here Document با <<EOF (مثلاً cat <<EOF > file.txt) چه کاربردی دارد؟",["پایان دادن به نشست ترمینال","فشرده‌سازی فایل","مقایسه دو فایل","ارسال مستقیم یک بلوک متن چندخطی به‌عنوان ورودی (stdin) به یک دستور تا رسیدن به کلمه پایانی EOF"],3,"Here Document امکان نوشتن متن چندخطی مستقیم در اسکریپت یا ترمینال و ارسال آن به ورودی دستورات را فراهم می‌کند.","What is a Here Document (`<<EOF`, e.g., `cat <<EOF > file.txt`) used for?",["Closing the terminal session","Compressing a file","Comparing two files","Passing a multi-line block of text directly as `stdin` until the delimiter `EOF` is reached"],"A Here Document feeds multi-line inline input to a command until the chosen delimiter line appears."],["دستور echo \"hello\" | tr 'a-z' 'A-Z' چه خروجی تولید می‌کند؟",["hello","HELLO","خطا می‌دهد","hELLO"],1,"دستور tr (translate) کاراکترهای ورودی را ترجمه یا حذف می‌کند و در اینجا حروف کوچک را به بزرگ تبدیل می‌کند.","What does `echo \"hello\" | tr 'a-z' 'A-Z'` output?",["hello","HELLO","An error","hELLO"],"`tr` translates characters from the first set to the second, converting lowercase to uppercase here."],["اگر بخواهیم خروجی ls -la را بدون رد شدن از صفحه، صفحه‌به‌صفحه بخوانیم، کدام ترکیب پایپ رایج است؟",["ls -la && less","ls -la | less","ls -la > less","less | ls -la"],1,"پایپ کردن خروجی هر دستور طولانی به less یکی از پرکاربردترین الگوهای روزمره در ترمینال لینوکس است.","Which pipeline lets you view a long `ls -la` output one page at a time?",["ls -la && less","ls -la | less","ls -la > less","less | ls -la"],"Piping long command output into `less` (`cmd | less`) lets you scroll and search cleanly."],["در دستور sort file.txt | uniq -c | sort -nr خروجی نهایی چیست؟",["فراوانی (تعداد تکرار) هر خط منحصربه‌فرد، مرتب‌شده از بیشترین به کمترین","تعداد کاراکترهای هر خط","خطوط فایل به ترتیب الفبا بدون تکرار","فقط خطوط خالی فایل"],0,"ابتدا sort خطوط مشابه را کنار هم می‌آورد، uniq -c تعداد تکرار هر خط را می‌شمارد و sort -nr بر اساس عدد (-n) به صورت نزولی (-r) مرتب می‌کند.","What does the pipeline `sort file.txt | uniq -c | sort -nr` produce?",["Frequency count of each unique line, sorted numerically from highest to lowest","Character count per line","Alphabetical unique lines","Only blank lines"],"`sort` groups identical lines, `uniq -c` counts each group, and `sort -nr` sorts numerically in descending order."]],"11":[["کاربر root در سیستم‌های لینوکس چه UID (شناسه کاربری) ثابتی دارد؟",["999","1","0","1000"],2,"کاربر ابرکاربر (Superuser) یعنی root همیشه دارای UID برابر با 0 است و دسترسی نامحدود به کل سیستم دارد.","What fixed User ID (UID) does the `root` user always have in Linux?",["999","1","0","1000"],"The superuser (`root`) always has UID `0`, granting unrestricted administrative privileges."],["دستور whoami چه چیزی نمایش می‌دهد؟",["تاریخ نصب سیستم‌عامل","لیست تمام کاربران سیستم","نام کاربری مؤثر (Effective Username) که الان با آن در ترمینال فعالیت می‌کنید","آدرس IP سیستم"],2,"دستور whoami نام کاربر فعلی را چاپ می‌کند و پس از اجرای su یا sudo whoami بسیار مفید است.","What does the `whoami` command display?",["The OS installation date","A list of all users on the system","The effective username you are currently operating as","The system IP address"],"`whoami` prints the effective username of the current session."],["دستور id چه اطلاعاتی درباره کاربر نمایش می‌دهد؟",["فقط مسیر پوشه خانگی","شناسه کاربر (UID)، گروه اصلی (GID) و تمام گروه‌هایی که کاربر عضو آن‌هاست","فقط تاریخ آخرین ورود","فقط رمز عبور کاربر"],1,"دستور id جزئیات کامل UID، GID و لیست گروه‌های فرعی (مثل sudo یا docker) یک کاربر را نشان می‌دهد.","What information does the `id` command display?",["Only the home directory path","The user's UID, primary GID, and all groups they belong to","Only the last login date","Only the user's password"],"`id` shows the user's UID, primary GID, and supplementary group memberships."],["تفاوت اصلی بین su و sudo چیست؟",["su نشست شما را به کاربر دیگر (معمولاً root با رمز root) تغییر می‌دهد، اما sudo یک دستور را موقتاً با دسترسی مدیر و با رمز خود کاربر مجاز اجرا می‌کند","sudo فقط روی فایل‌های متنی کار می‌کند","هیچ تفاوتی ندارند","su نیازی به رمز ندارد"],0,"استفاده از sudo امن‌تر است چون نیاز به اشتراک‌گذاری رمز root ندارد، دسترسی‌ها قابل محدودسازی در /etc/sudoers است و تمام دستورات لاگ می‌شوند.","What is the main difference between `su` and `sudo`?",["`su` switches your session to another user (using that user's password), while `sudo` runs a command with elevated privileges using your own password if authorized","`sudo` only works on text files","They are identical","`su` never requires a password"],"`sudo` grants temporary, auditable privileges without sharing the root password."],["اطلاعات حساب‌های کاربری (نام کاربری، UID، GID، پوشه خانگی و شل پیش‌فرض) در کدام فایل ذخیره می‌شوند؟",["/home/accounts","/etc/passwd","/var/passwd","/etc/users"],1,"فایل /etc/passwd فهرست کاربران و مشخصات آن‌ها را نگه می‌دارد و برای همه کاربران قابل خواندن است (اما هش رمزها اینجا نیست).","Which file stores user account details (username, UID, GID, home directory, default shell)?",["/home/accounts","/etc/passwd","/var/passwd","/etc/users"],"`/etc/passwd` holds user account metadata and is world-readable, while password hashes are stored separately."],["هش رمزهای عبور کاربران به‌صورت امن در کدام فایل ذخیره می‌شود؟",["/etc/passwd","/etc/group","/etc/secrets","/etc/shadow"],3,"فایل /etc/shadow شامل رمزهای هش‌شده و سیاست‌های انقضای رمز است و فقط توسط root قابل خواندن است.","Where are users' hashed passwords securely stored in Linux?",["/etc/passwd","/etc/group","/etc/secrets","/etc/shadow"],"`/etc/shadow` stores salted password hashes and aging info, readable only by root (and the shadow group)."],["کدام فایل فهرست گروه‌های سیستم و اعضای آن‌ها را نگهداری می‌کند؟",["/etc/group","/etc/sudoers","/etc/hosts","/etc/passwd"],0,"فایل /etc/group نام گروه‌ها، GID آن‌ها و فهرست کاربران عضو هر گروه را ذخیره می‌کند.","Which file stores the list of system groups and their members?",["/etc/group","/etc/sudoers","/etc/hosts","/etc/passwd"],"`/etc/group` defines group names, GIDs, and supplementary members."],["برای ویرایش ایمن فایل /etc/sudoers کدام دستور توصیه می‌شود و چرا؟",["nano /etc/sudoers چون سریع‌تر است","chmod 777 /etc/sudoers","cat > /etc/sudoers","sudo visudo، چون پیش از ذخیره، نحو (Syntax) فایل را بررسی می‌کند تا دسترسی sudo قفل نشود"],3,"خطای تایپی در /etc/sudoers می‌تواند دسترسی sudo کل سیستم را از کار بیندازد؛ visudo قبل از ذخیره فایل را اعتبارسنجی و قفل هم‌زمانی ایجاد می‌کند.","Which command should you use to edit `/etc/sudoers` safely, and why?",["`nano /etc/sudoers` because it's faster","`chmod 777 /etc/sudoers`","`cat > /etc/sudoers`","`sudo visudo`, because it validates syntax before saving so you don't break `sudo`"],"`visudo` locks the file and performs syntax checking before committing changes to `/etc/sudoers`."],["برای اضافه کردن کاربر ali به گروه docker بدون اینکه عضویت او در گروه‌های قبلی پاک شود، کدام دستور صحیح است؟",["sudo useradd docker ali","sudo usermod -aG docker ali","sudo passwd -g docker ali","sudo usermod -G docker ali"],1,"گزینه -a (append) همراه با -G بسیار حیاتی است؛ بدون -a، کاربر از تمام گروه‌های فرعی قبلی (حتی گروه sudo!) حذف می‌شود.","Which command adds user `ali` to the `docker` group without removing them from their existing groups?",["sudo useradd docker ali","sudo usermod -aG docker ali","sudo passwd -g docker ali","sudo usermod -G docker ali"],"The `-a` (append) flag with `-G` preserves existing supplementary groups; omitting `-a` overwrites them."],["برای تغییر رمز عبور کاربر فعلی یا یک کاربر مشخص (توسط مدیر) از چه دستوری استفاده می‌شود؟",["passwd","setpass","userpass","chpass"],0,"اجرای passwd بدون آرگومان رمز خود کاربر را عوض می‌کند و sudo passwd username رمز کاربر مشخصی را تغییر می‌دهد.","Which command changes the current user's password or another user's password (as root)?",["passwd","setpass","userpass","chpass"],"`passwd` updates your own password, while `sudo passwd <user>` sets or resets another user's password."],["گزینه -m در دستور sudo useradd -m sara چه کاری انجام می‌دهد؟",["پوشه خانگی (/home/sara) را همراه با فایل‌های اولیه (/etc/skel) برای کاربر می‌سازد","کاربر را به گروه mail اضافه می‌کند","کاربر را مدیر سیستم می‌کند","رمز عبور تصادفی می‌سازد"],0,"دستور سطح پایین useradd به‌صورت پیش‌فرض در برخی توزیع‌ها پوشه /home را نمی‌سازد مگر گزینه -m (--create-home) داده شود.","What does the `-m` option do in `sudo useradd -m sara`?",["Creates the user's home directory (`/home/sara`) populated from `/etc/skel`","Adds the user to the mail group","Makes the user an admin","Generates a random password"],"`useradd -m` creates the new user's home directory and copies skeleton config files into it."],["تفاوت su - root با su root چیست؟",["su - نیاز به رمز ندارد","su - سریع‌تر است","su - یک Login Shell کامل باز می‌کند و متغیرهای محیطی (مثل HOME و PATH) و پوشه جاری را به کاربر مقصد تغییر می‌دهد","هیچ تفاوتی ندارند"],2,"خط تیره (-) یا -l محیط کاربر جدید را کامل بارگذاری می‌کند تا تنظیمات محیطی کاربر قبلی تداخل ایجاد نکند.","How does `su - root` differ from `su root`?",["`su -` skips the password","`su -` is faster","`su -` starts a full login shell, loading the target user's environment variables (`HOME`, `PATH`) and directory","There is no difference"],"The `-` flag simulates a fresh login for the target user, resetting environment variables cleanly."],["دستور sudo -i چه کاری انجام می‌دهد؟",["اطلاعات کارت شبکه را نشان می‌دهد","یک بسته نصب می‌کند","شناسه کاربر را چاپ می‌کند","یک نشست شل تعاملی (Interactive Login Shell) به‌عنوان کاربر root باز می‌کند"],3,"وقتی نیاز به اجرای چندین دستور مدیریتی پشت‌سرهم دارید، sudo -i شما را با محیط کامل root وارد شل می‌کند.","What does `sudo -i` do?",["Displays network interface info","Installs a package","Prints the user ID","Starts an interactive login shell as the `root` user"],"`sudo -i` opens a root login shell with root's environment."],["دستور sudo -l چه چیزی به کاربر نمایش می‌دهد؟",["لاگ سیستم را نشان می‌دهد","فهرست فایل‌های پوشه جاری","فهرست دستوراتی که کاربر فعلی اجازه دارد با sudo اجرا کند","فهرست کاربران متصل"],2,"گزینه -l (list) مجوزهای sudo اختصاص‌یافته به کاربر جاری را گزارش می‌کند.","What does `sudo -l` show?",["System logs","Files in the current directory","The list of commands the current user is permitted to run via `sudo`","Logged-in users"],"`sudo -l` lists your allowed (and forbidden) `sudo` privileges on the host."],["برای حذف یک حساب کاربری همراه با پوشه خانگی او از کدام دستور استفاده می‌شود؟",["rm -rf /home/user","passwd -d username","delgroup username","userdel -r username"],3,"گزینه -r در userdel علاوه بر حذف حساب کاربری، پوشه /home و فایل ایمیل او را نیز پاک می‌کند.","Which command deletes a user account along with their home directory?",["rm -rf /home/user","passwd -d username","delgroup username","userdel -r username"],"`userdel -r` removes the user account as well as their home directory and mail spool."],["در اوبونتو/دبیان، عضویت یک کاربر در کدام گروه به او اجازه اجرای دستورات با sudo را می‌دهد؟",["adm","sudo (و در Fedora/RHEL گروه wheel)","www-data","users"],1,"در Debian/Ubuntu گروه sudo و در RedHat/Fedora/Arch معمولاً گروه wheel دسترسی مدیر از طریق sudo دارند.","In Ubuntu/Debian, membership in which group grants a user `sudo` privileges?",["adm","sudo (and `wheel` on Fedora/RHEL)","www-data","users"],"Debian/Ubuntu uses the `sudo` group, whereas RHEL/Fedora/Arch typically uses `wheel`."],["دستور who یا w چه اطلاعاتی را نشان می‌دهد؟",["کاربرانی که در حال حاضر به سیستم لاگین کرده‌اند (و در w کاری که انجام می‌دهند)","پورت‌های باز شبکه","توزیع لینوکس","حجم فضای دیسک"],0,"دستور who لیست نشست‌های فعال را نمایش می‌دهد و دستور w علاوه بر آن uptime، load average و دستور در حال اجرای هر کاربر را گزارش می‌کند.","What information do `who` and `w` display?",["Users currently logged into the system (and with `w`, what they are running)","Open network ports","Linux distribution name","Disk space usage"],"`who` lists active login sessions, and `w` adds system uptime, load average, and each user's current activity."],["برای ساخت یک گروه جدید به نام developers کدام دستور به کار می‌رود؟",["newgroup developers","mkdir developers","sudo groupadd developers","adduser -g developers"],2,"دستور groupadd یک گروه جدید ایجاد کرده و آن را در /etc/group ثبت می‌کند.","Which command creates a new group named `developers`?",["newgroup developers","mkdir developers","sudo groupadd developers","adduser -g developers"],"`sudo groupadd developers` creates a new group entry in `/etc/group`."],["فایل‌های الگوی اولیه که هنگام ساخت کاربر جدید به‌طور خودکار در پوشه خانگی او کپی می‌شوند (مثل .bashrc) در کدام پوشه قرار دارند؟",["/usr/default","/etc/home","/var/users","/etc/skel"],3,"پوشه /etc/skel (skeleton) حاوی فایل‌های پیش‌فرض پروفایل است که هنگام اجرای useradd -m به /home/username کپی می‌شوند.","Which directory holds the default template files (like `.bashrc`) automatically copied into a new user's home directory?",["/usr/default","/etc/home","/var/users","/etc/skel"],"`/etc/skel` contains skeleton configuration files copied to every newly created home directory."],["برای قفل کردن موقت رمز عبور یک کاربر (بدون حذف حساب او) از کدام دستور استفاده می‌شود؟",["sudo chmod 000 username","sudo passwd -l username","userdel username","sudo kill username"],1,"گزینه -l (lock) در passwd با افزودن علامت ! به ابتدای هش در /etc/shadow ورود با رمز را قفل می‌کند (و -u آن را باز می‌کند).","Which command temporarily locks a user's password without deleting their account?",["sudo chmod 000 username","sudo passwd -l username","userdel username","sudo kill username"],"`passwd -l` locks password authentication (`passwd -u` unlocks it) without removing the account."]],"12":[["در خروجی ls -l، رشته دسترسی -rwxr-xr-- به چه معناست؟",["لینک نمادین: فقط مالک حق خواندن دارد","پوشه: همه دسترسی کامل دارند","فایل اجرایی برای همه با حق نوشتن","فایل معمولی: مالک rwx، گروه r-x و سایرین فقط خواندن (r--)"],3,"کاراکتر اول (-) نوع فایل (معمولی) است؛ سه کاراکتر بعدی (rwx) برای مالک، سه تای بعدی (r-x) برای گروه و سه تای آخر (r--) برای سایرین است.","In `ls -l` output, what does `-rwxr-xr--` mean?",["Symlink: only owner can read","Directory: everyone has full access","Executable and writable by everyone","Regular file: owner has rwx, group has r-x, others have read-only (r--)"],"The leading `-` denotes a regular file, followed by owner (`rwx`), group (`r-x`), and others (`r--`)."],["مقادیر عددی (Octal) مجوزهای خواندن (r)، نوشتن (w) و اجرا (x) به ترتیب کدام‌اند؟",["r=1، w=2، x=4","r=4، w=3، x=2","r=4، w=2، x=1","r=3، w=2، x=1"],2,"در سیستم عددی دسترسی‌ها r=4، w=2 و x=1 است؛ مثلاً rwx = 4+2+1 = 7 و r-x = 4+0+1 = 5.","What are the octal numeric values for read (`r`), write (`w`), and execute (`x`) respectively?",["r=1, w=2, x=4","r=4, w=3, x=2","r=4, w=2, x=1","r=3, w=2, x=1"],"Read is `4`, write is `2`, and execute is `1`; summing them produces each digit (`rwx` = 7, `r-x` = 5, `rw-` = 6)."],["دستور chmod 755 script.sh چه مجوزهایی تنظیم می‌کند؟",["rwxr-xr-x (مالک کامل، گروه و سایرین خواندن و اجرا)","rw-r--r-- (مالک خواندن/نوشتن)","rwx------ (فقط مالک)","rwxrwxrwx برای همه"],0,"7 = rwx (مالک)، 5 = r-x (گروه) و 5 = r-x (سایرین). این مجوز استاندارد برای اسکریپت‌های اجرایی و پوشه‌هاست.","What permissions does `chmod 755 script.sh` set?",["rwxr-xr-x (owner full; group and others read & execute)","rw-r--r--","rwx------ (owner only)","rwxrwxrwx for everyone"],"`7` = `rwx`, `5` = `r-x`, `5` = `r-x` — the standard permission mode for executable scripts and public directories."],["دستور chmod 600 ~/.ssh/id_rsa چه مجوزی می‌دهد و چرا برای کلید خصوصی SSH الزامی است؟",["دسترسی کامل به همه","خواندن برای همه و نوشتن برای مالک","فقط اجرا برای مالک","خواندن و نوشتن فقط برای مالک (rw-------) تا هیچ کاربر دیگری نتواند کلید خصوصی را بخواند"],3,"عدد 600 یعنی 6=rw- برای مالک و 0=--- برای گروه و سایرین. کلاینت SSH اگر کلید خصوصی برای دیگران قابل خواندن باشد آن را رد می‌کند.","What does `chmod 600 ~/.ssh/id_rsa` set, and why does SSH require it?",["Full access for everyone","Read for all, write for owner","Execute-only for owner","Read/write for owner only (`rw-------`) so no other user can read the private key"],"`600` restricts access strictly to the owner (`rw-------`); SSH refuses private keys accessible by group or others."],["معادل عددی دسترسی rw-r--r-- (استاندارد فایل‌های متنی معمولی) چیست؟",["444","664","755","644"],3,"rw- برابر 4+2=6 و r-- برابر 4 است؛ بنابراین rw-r--r-- معادل 644 می‌شود.","What is the numeric (octal) equivalent of `rw-r--r--` (standard for regular files)?",["444","664","755","644"],"`rw-` is `6` and `r--` is `4`, giving `644`."],["در روش نمادین (Symbolic)، دستور chmod +x deploy.sh چه کاری انجام می‌دهد؟",["حق اجرا را حذف می‌کند","مجوز اجرا (x) را به فایل اضافه می‌کند تا قابل اجرا شود","فایل را مخفی می‌کند","فایل را به مالکیت root درمی‌آورد"],1,"دستور chmod +x مجوز اجرا را اضافه می‌کند تا بتوان اسکریپت را با ./deploy.sh اجرا کرد.","In symbolic mode, what does `chmod +x deploy.sh` do?",["Removes execute permission","Adds execute (`x`) permission so the script can be run","Hides the file","Changes ownership to root"],"`chmod +x` grants execute permission, allowing you to run `./deploy.sh`."],["دستور chmod g-w,o-rwx secret.txt چه تغییری ایجاد می‌کند؟",["حق نوشتن را از گروه حذف می‌کند و تمام دسترسی‌ها را از سایرین (others) می‌گیرد","به گروه حق نوشتن می‌دهد","فقط مالک را تغییر می‌دهد","همه دسترسی‌ها را به همه می‌دهد"],0,"در حالت نمادین u=مالک، g=گروه، o=سایرین، a=همه؛ علامت - مجوز را حذف و + اضافه می‌کند.","What does `chmod g-w,o-rwx secret.txt` do?",["Removes write permission from group and removes all permissions from others","Grants write access to group","Changes the file owner","Gives full access to everyone"],"`g-w` removes group write, and `o-rwx` strips read, write, and execute from others."],["مجوز اجرا (x) روی یک پوشه (Directory) به چه معناست؟",["اجازه حذف کل سیستم","اجرای پوشه به‌عنوان یک برنامه","نمایش حجم پوشه","اجازه ورود به پوشه (cd) و دسترسی به فایل‌های داخل آن"],3,"روی پوشه‌ها، r اجازه لیست کردن نام فایل‌ها (ls)، w اجازه ساخت/حذف فایل داخل پوشه و x اجازه عبور و ورود به پوشه (cd) را می‌دهد.","What does the execute (`x`) permission mean on a directory?",["Allows wiping the disk","Runs the directory as a program","Displays directory size","Allows traversing into the directory (`cd`) and accessing items inside it"],"On directories, `x` grants traversal (`cd` and accessing files inside), `r` lists filenames, and `w` creates/deletes entries."],["دستور sudo chown ali:developers project/ چه کاری انجام می‌دهد؟",["پوشه project را به /home/ali منتقل می‌کند","کاربر ali را حذف می‌کند","مالک پوشه project را به ali و گروه مالک آن را به developers تغییر می‌دهد","مجوز پوشه را 777 می‌کند"],2,"ساختار chown user:group هم‌زمان مالک (Owner) و گروه (Group) یک فایل یا پوشه را تغییر می‌دهد.","What does `sudo chown ali:developers project/` do?",["Moves `project/` to `/home/ali`","Deletes user `ali`","Changes the owner of `project/` to `ali` and its group to `developers`","Sets permissions to 777"],"`chown user:group` updates both the owning user and owning group of a file or directory."],["برای اعمال تغییر مالکیت یا مجوز به‌صورت بازگشتی روی یک پوشه و تمام فایل‌ها و زیرپوشه‌های آن از کدام گزینه استفاده می‌شود؟",["-a","-r (کوچک)","-p","-R (بزرگ)"],3,"برخلاف cp و rm که -r کوچک می‌پذیرند، در chmod و chown گزینه بازگشتی -R (بزرگ) است.","Which flag applies `chmod` or `chown` recursively to a directory and all its contents?",["-a","-r (lowercase)","-p","-R (uppercase)"],"Both `chmod` and `chown` use uppercase `-R` (`--recursive`)."],["دستور chgrp www-data index.html چه کاری انجام می‌دهد؟",["فایل را به کاربر www-data ایمیل می‌کند","فقط گروه مالک فایل index.html را به www-data تغییر می‌دهد","گروه www-data را حذف می‌کند","مالک فایل را تغییر می‌دهد"],1,"دستور chgrp (change group) مخصوص تغییر گروه مالک فایل است (معادل chown :www-data index.html).","What does `chgrp www-data index.html` do?",["Emails the file to `www-data`","Changes only the group ownership of `index.html` to `www-data`","Deletes the `www-data` group","Changes the file owner"],"`chgrp` modifies only the group owner of a file or directory (equivalent to `chown :group`)."],["چرا تنظیم مجوز chmod 777 روی فایل‌ها و پوشه‌های سرور به‌عنوان راه‌حل خطاها یک بدعادت خطرناک امنیتی است؟",["چون باعث کند شدن CPU می‌شود","چون فقط در اوبونتو کار می‌کند","چون به هر کاربر و سرویس محلی اجازه خواندن، تغییر و اجرای فایل را می‌دهد","چون فایل را حذف می‌کند"],2,"دسترسی 777 اصل کمترین دسترسی (Least Privilege) را نقض می‌کند و می‌تواند به دستکاری کد یا نفوذ محلی منجر شود.","Why is setting `chmod 777` to fix permission issues a dangerous security anti-pattern?",["It slows down the CPU","It only works on Ubuntu","It grants every local user and process full read, write, and execute access","It deletes the file"],"`777` violates the principle of least privilege, allowing any user or compromised service to modify or execute files."],["در خروجی ls -l، کاراکتر اول d و l در ابتدای رشته مجوزها (مانند drwxr-xr-x و lrwxrwxrwx) به ترتیب نشان‌دهنده چه هستند؟",["دایرکتوری (d) و لینک نمادین (l)","دیسک (d) و لاگ (l)","فایل حذف‌شده (d) و فایل قفل‌شده (l)","داده (d) و کتابخانه (l)"],0,"کاراکتر اول نوع فایل را نشان می‌دهد: `-` فایل معمولی، `d` پوشه (directory) و `l` لینک نمادین (symlink).","In `ls -l`, what do a leading `d` (`drwxr-xr-x`) and `l` (`lrwxrwxrwx`) indicate?",["Directory (`d`) and symbolic link (`l`)","Disk and log","Deleted file and locked file","Data and library"],"The first character identifies file type: `-` regular file, `d` directory, `l` symlink."],["نقش umask در لینوکس چیست؟",["تغییر رمز کاربر","مخفی کردن آدرس IP","تعیین مجوزهای پیش‌فرض فایل‌ها و پوشه‌های تازه ساخته‌شده با کم کردن بیت‌های ماسک از حداکثر مجوز","رمزگذاری پوشه خانگی"],2,"مثلاً با umask معمول 0022، فایل‌های جدید مجوز 644 (666-022) و پوشه‌های جدید مجوز 755 (777-022) دریافت می‌کنند.","What is the purpose of `umask` in Linux?",["Changes user passwords","Hides your IP address","Determines default permissions for newly created files and directories by masking out bits","Encrypts the home directory"],"With a typical `umask` of `022`, new files default to `644` (`666 - 022`) and new directories to `755` (`777 - 022`)."],["بیت ویژه Sticky Bit (نمایش داده‌شده با t در پوشه‌ای مثل /tmp با دسترسی drwxrwxrwt) چه کارکردی دارد؟",["فایل‌ها خودکار بعد از ۱ دقیقه پاک می‌شوند","هیچ‌کس نمی‌تواند در /tmp فایل بسازد","با وجود دسترسی نوشتن برای همه، هر کاربر فقط می‌تواند فایل‌های متعلق به خودش را حذف یا تغییر نام دهد","فایل‌ها به دیسک می‌چسبند و کپی نمی‌شوند"],2,"Sticky Bit (عدد پیشوند 1 مثل 1777) در پوشه‌های اشتراکی مثل /tmp مانع از آن می‌شود که کاربران فایل‌های یکدیگر را پاک کنند.","What does the Sticky Bit (`t` on `/tmp`, shown as `drwxrwxrwt`) enforce?",["Files auto-delete after 1 minute","Nobody can create files in `/tmp`","Even though everyone can write in the directory, users can only delete or rename their own files","Files cannot be copied"],"The sticky bit (`1777`) on shared directories like `/tmp` prevents users from deleting or renaming files owned by others."],["بیت ویژه SUID (Set User ID، نمایش با s در بخش مالک مثل -rwsr-xr-x روی /usr/bin/passwd) چه تأثیری دارد؟",["فایل را فقط خواندنی می‌کند","فایل هنگام اجرا به جای مجوز کاربر اجراکننده، با مجوز مالک فایل (معمولاً root) اجرا می‌شود","اجازه اجرا را فقط به root می‌دهد","فایل را مخفی می‌کند"],1,"به‌همین دلیل کاربر عادی می‌تواند با اجرای passwd رمز خود را در /etc/shadow (که متعلق به root است) تغییر دهد.","What does the SUID bit (`s` in owner permissions, e.g., `-rwsr-xr-x` on `/usr/bin/passwd`) do?",["Makes the file read-only","Runs the executable with the privileges of the file's owner (often root) instead of the invoking user","Restricts execution to root only","Hides the file"],"SUID lets normal users run programs like `passwd` temporarily with root privileges to safely update `/etc/shadow`."],["اگر فایلی مجوز 444 داشته باشد (r--r--r--) چه کسی می‌تواند محتوای آن را بخواند و چه کسی می‌تواند ویرایش کند؟",["فقط مالک می‌تواند ویرایش کند","همه می‌توانند بخوانند، اما هیچ کاربر عادی اجازه نوشتن ندارد (مگر root یا پس از تغییر مجوز)","هیچ‌کس نمی‌تواند بخواند","همه می‌توانند اجرا کنند"],1,"444 یعنی خواندن برای مالک، گروه و سایرین بدون بیت نوشتن یا اجرا (البته کاربر root معمولاً می‌تواند محدودیت‌های مجوز را دور بزند).","If a file has permissions `444` (`r--r--r--`), who can read and write it?",["Only the owner can edit it","Everyone can read it, and no regular user can write to it (except root or after changing permissions)","Nobody can read it","Everyone can execute it"],"`444` grants read-only access to owner, group, and others."],["برای حذف مجوز نوشتن از «سایرین» بدون دست زدن به مجوزهای مالک و گروه، کدام دستور دقیق‌تر است؟",["chmod o-w file.txt","chmod -w file.txt","chmod 600 file.txt","chmod a-w file.txt"],0,"دستور chmod o-w فقط بیت نوشتن (w) بخش others (o) را برمی‌دارد و بقیه بیت‌ها را حفظ می‌کند.","Which command removes write permission from 'others' without altering owner or group permissions?",["chmod o-w file.txt","chmod -w file.txt","chmod 600 file.txt","chmod a-w file.txt"],"`chmod o-w` specifically clears the write bit for others while leaving all other bits intact."],["کدام دستور می‌تواند وضعیت دقیق مجوزها (هم عددی و هم نمادین)، مالک، گروه و زمان‌های فایل را یکجا نمایش دهد؟",["cat -p file.txt","stat file.txt","who file.txt","pwd file.txt"],1,"دستور stat اطلاعات کامل متادیتای فایل از جمله Access به هر دو شکل عددی (مثلاً 0644) و نمادین (-rw-r--r--) و inode را نشان می‌دهد.","Which command displays detailed metadata for a file, including both octal and symbolic permissions, owner, and timestamps?",["cat -p file.txt","stat file.txt","who file.txt","pwd file.txt"],"`stat` prints full inode metadata, including both numeric and symbolic permissions, UID/GID, and timestamps."],["اگر کاربری بدون دسترسی root بخواهد مالکیت فایل خودش را به کاربر دیگری با chown بدهد، چه اتفاقی می‌افتد؟",["با خطای Operation not permitted مواجه می‌شود؛ تغییر مالکیت نیازمند دسترسی root/sudo است","فایل حذف می‌شود","مجوز فایل 777 می‌شود","بلافاصله انجام می‌شود"],0,"در لینوکس برای حفظ امنیت و سهمیه دیسک، کاربران عادی اجازه ندارند مالکیت فایل‌ها را به کاربران دیگر منتقل کنند و نیاز به sudo دارند.","What happens if a non-root user tries to use `chown` to give ownership of their file to another user?",["It fails with `Operation not permitted`; changing file ownership requires root/`sudo`","The file is deleted","Permissions become 777","It succeeds immediately"],"Linux restricts `chown` to `root` (`sudo`) to prevent quota bypasses and security issues."]],"13":[["تفاوت اصلی بین sudo apt update و sudo apt upgrade در اوبونتو و دبیان چیست؟",["هر دو دقیقاً یک کار انجام می‌دهند","apt upgrade فقط فهرست را دانلود می‌کند","apt update فقط فهرست بسته‌ها و نسخه‌های جدید را از مخازن به‌روزرسانی می‌کند، اما apt upgrade خود بسته‌های نصب‌شده را ارتقا می‌دهد","apt update بسته‌ها را حذف می‌کند"],2,"همیشه ابتدا باید apt update اجرا شود تا کش محلی مخازن به‌روز شود، سپس apt upgrade یا apt install نسخه‌های جدید را دریافت می‌کند.","What is the main difference between `sudo apt update` and `sudo apt upgrade` on Ubuntu/Debian?",["They do the exact same thing","`apt upgrade` only downloads the list","`apt update` refreshes the local package index from repositories, while `apt upgrade` actually installs newer versions of installed packages","`apt update` removes packages"],"`apt update` fetches updated package metadata; `apt upgrade` upgrades the installed packages based on that index."],["برای نصب نرم‌افزار nginx در اوبونتو یا دبیان کدام دستور استاندارد استفاده می‌شود؟",["sudo apt install nginx","apt get-install nginx","sudo dpkg install nginx","sudo dnf install nginx"],0,"دستور sudo apt install <package> بسته و تمام پیش‌نیازهای (Dependencies) آن را از مخازن رسمی دانلود و نصب می‌کند.","Which standard command installs `nginx` on Ubuntu or Debian?",["sudo apt install nginx","apt get-install nginx","sudo dpkg install nginx","sudo dnf install nginx"],"`sudo apt install nginx` downloads and installs the package along with its dependencies."],["تفاوت sudo apt remove pkg و sudo apt purge pkg چیست؟",["purge بسته را نصب مجدد می‌کند","remove سریع‌تر نیست و همه چیز را پاک می‌کند","purge فقط فایل‌های موقت را پاک می‌کند","remove بسته را حذف می‌کند اما فایل‌های تنظیمات را نگه می‌دارد، در حالی که purge فایل‌های پیکربندی را هم حذف می‌کند"],3,"اگر قصد نصب مجدد با تنظیمات قبلی را دارید remove کافیست؛ برای پاک‌سازی کامل همراه با فایل‌های کانفیگ از purge استفاده کنید.","How does `sudo apt purge pkg` differ from `sudo apt remove pkg`?",["`purge` reinstalls the package","`remove` deletes everything including configs","`purge` only clears temp files","`remove` uninstalls the package while keeping config files, whereas `purge` removes config files too"],"`apt remove` leaves system configuration files behind, while `apt purge` removes both the package and its config files."],["دستور sudo apt autoremove چه کاری انجام می‌دهد؟",["پیش‌نیازها (Dependencies) و کتابخانه‌هایی را که دیگر هیچ بسته نصب‌شده‌ای به آن‌ها نیاز ندارد پاک می‌کند","بسته‌های خراب را تعمیر می‌کند","سیستم را ریستارت می‌کند","تمام نرم‌افزارهای سیستم را حذف می‌کند"],0,"پس از حذف یک برنامه، وابستگی‌هایی که همراه آن نصب شده بودند ممکن است بی‌استفاده بمانند؛ autoremove آن‌ها را تمیز می‌کند.","What does `sudo apt autoremove` do?",["Removes orphaned dependencies that are no longer needed by any installed package","Repairs broken packages","Reboots the system","Uninstalls all software"],"`apt autoremove` cleans up automatically installed dependencies that are no longer required."],["پسوند فایل بسته‌های نرم‌افزاری در خانواده Debian/Ubuntu و خانواده Fedora/RHEL به ترتیب چیست؟",[".deb و .rpm",".pkg و .apk",".tar و .zip",".exe و .dmg"],0,"توزیع‌های مبتنی بر دبیان از بسته‌های .deb (با dpkg/apt) و توزیع‌های مبتنی بر Red Hat از .rpm (با rpm/dnf) استفاده می‌کنند.","What are the package file extensions for Debian/Ubuntu and Fedora/RHEL families respectively?",[".deb and .rpm",".pkg and .apk",".tar and .zip",".exe and .dmg"],"Debian-based distros use `.deb` packages (`dpkg`/`apt`), while Red Hat-based distros use `.rpm` packages (`rpm`/`dnf`)."],["مدیر بسته اصلی در توزیع‌های Fedora، RHEL 9 و Rocky Linux کدام است؟",["apt","pacman","apk","dnf"],3,"دستور dnf جایگزین مدرن yum در خانواده Red Hat و Fedora است.","Which is the primary package manager on Fedora, RHEL 9, and Rocky Linux?",["apt","pacman","apk","dnf"],"`dnf` is the modern successor to `yum` on Fedora and RHEL-derived distributions."],["مدیر بسته اصلی در توزیع Arch Linux (و Manjaro) و دستور به‌روزرسانی کامل آن کدام است؟",["pacman / sudo pacman -Syu","dnf / dnf update","zypper / zypper up","apt / apt upgrade"],0,"در Arch Linux ابزار pacman با پرچم‌های -S (sync)، -y (refresh) و -u (sysupgrade) کل سیستم را همگام و به‌روزرسانی می‌کند.","What is the primary package manager on Arch Linux and its full system upgrade command?",["pacman / sudo pacman -Syu","dnf / dnf update","zypper / zypper up","apt / apt upgrade"],"`pacman -Syu` refreshes package databases and upgrades all packages on Arch Linux."],["برای جستجوی نام یک بسته در مخازن apt (مثلاً ابزارهای مرتبط با monitoring) کدام دستور استفاده می‌شود؟",["apt locate monitoring","apt search monitoring","apt grep monitoring","apt find monitoring"],1,"دستور apt search نام و توضیحات بسته‌های موجود در مخازن را جستجو می‌کند و حتی نیازی به sudo ندارد.","Which command searches available `apt` repositories for packages matching `monitoring`?",["apt locate monitoring","apt search monitoring","apt grep monitoring","apt find monitoring"],"`apt search` queries package names and descriptions in the local repository cache without needing `sudo`."],["دستور apt show htop چه اطلاعاتی نمایش می‌دهد؟",["فایل‌های داخل htop را حذف می‌کند","کد منبع htop را باز می‌کند","برنامه htop را اجرا می‌کند","جزئیات کامل بسته شامل نسخه، حجم، توضیحات، وابستگی‌ها و مخزن آن"],3,"دستور apt show پیش از نصب، اطلاعات دقیق بسته مانند نسخه، سایز دانلود و پیش‌نیازها را نمایش می‌دهد.","What does `apt show htop` display?",["Deletes `htop` files","Opens the source code of `htop`","Launches `htop`","Detailed package metadata including version, size, description, dependencies, and repository"],"`apt show` prints detailed metadata about a package before or after installation."],["اگر یک فایل محلی با پسوند .deb (مثل app.deb) دانلود کرده باشید، بهترین دستور برای نصب آن همراه با رفع خودکار وابستگی‌ها در اوبونتو جدید چیست؟",["tar -xvf app.deb","cp app.deb /usr/bin/","sudo apt install ./app.deb","chmod +x app.deb && ./app.deb"],2,"برخلاف dpkg -i که ممکن است خطای وابستگی بدهد، sudo apt install ./app.deb بسته محلی را نصب و وابستگی‌های آن را خودکار از مخازن دانلود می‌کند.","What is the best command on modern Ubuntu/Debian to install a local `.deb` file (`app.deb`) while automatically resolving its dependencies?",["tar -xvf app.deb","cp app.deb /usr/bin/","sudo apt install ./app.deb","chmod +x app.deb && ./app.deb"],"`sudo apt install ./app.deb` installs the local `.deb` and automatically fetches any missing dependencies from repositories."],["فهرست مخازن (Repositories) در سیستم‌های مبتنی بر Debian/Ubuntu در کدام مسیر نگهداری می‌شود؟",["/usr/apt/list","/etc/apt/sources.list و پوشه /etc/apt/sources.list.d/","/home/.apt","/var/repos.conf"],1,"آدرس مخازن رسمی و شخص ثالث در /etc/apt/sources.list و فایل‌های داخل /etc/apt/sources.list.d/ تعریف می‌شوند.","Where are software repository URLs configured on Debian/Ubuntu systems?",["/usr/apt/list","`/etc/apt/sources.list` and `/etc/apt/sources.list.d/`","/home/.apt","/var/repos.conf"],"APT reads repository definitions from `/etc/apt/sources.list` and files inside `/etc/apt/sources.list.d/`."],["منظور از «وابستگی» (Dependency) در مدیریت بسته‌های لینوکس چیست؟",["سرعت اینترنت مورد نیاز","کتابخانه‌ها یا بسته‌های دیگری که یک نرم‌افزار برای اجرا به وجود آن‌ها نیاز دارد","میزان فضای خالی هارد","رمز عبور مدیر سیستم"],1,"مزیت اصلی مدیر بسته‌ها (مثل apt و dnf) مدیریت خودکار Dependencyهاست تا کاربر مجبور به نصب دستی ده‌ها کتابخانه نباشد.","What is a 'dependency' in Linux package management?",["Required internet speed","Other libraries or packages that a software package requires to function","Free disk space","The root password"],"Package managers automatically track and install dependencies so software works out of the box."],["اگر بعد از نصب یک بسته با dpkg -i با خطای وابستگی‌های ناقص مواجه شدید، کدام دستور مشکل را خودکار تعمیر می‌کند؟",["sudo apt remove all","sudo dpkg --delete","sudo apt --fix-broken install (یا apt -f install)","sudo reboot"],2,"دستور sudo apt --fix-broken install وابستگی‌های گمشده بسته‌های نیمه‌نصب‌شده را دانلود و نصب می‌کند.","If `dpkg -i` leaves broken/missing dependencies, which command automatically resolves them?",["sudo apt remove all","sudo dpkg --delete","sudo apt --fix-broken install (or `apt -f install`)","sudo reboot"],"`sudo apt --fix-broken install` downloads and installs missing dependencies to fix broken package states."],["گزینه -y در دستوراتی مثل sudo apt install -y git چه کاری انجام می‌دهد؟",["نسخه آزمایشی نصب می‌کند","فقط بسته‌های سال جاری را نصب می‌کند","بسته را بدون نصب دانلود می‌کند","به تمام پرسش‌های تأیید (Yes/No) به‌طور خودکار پاسخ بله می‌دهد"],3,"گزینه -y برای اتوماسیون و اسکریپت‌ها بسیار کاربردی است چون از توقف دستور برای پرسش [Y/n] جلوگیری می‌کند.","What does the `-y` flag do in `sudo apt install -y git`?",["Installs a beta version","Installs packages from this year only","Downloads without installing","Automatically answers 'Yes' to confirmation prompts"],"`-y` (`--yes`) accepts prompts automatically, making it essential for scripts and automation."],["دستور apt list --installed چه چیزی نمایش می‌دهد؟",["فهرست مخازن فعال","فهرست تمام بسته‌هایی که هم‌اکنون روی سیستم نصب هستند","فقط بسته‌های قابل ارتقا","بسته‌های حذف‌شده"],1,"دستور apt list --installed (یا dpkg -l) لیست تمام بسته‌های نصب‌شده را برمی‌گرداند و می‌توانید آن را به grep پایپ کنید.","What does `apt list --installed` display?",["Active repositories","A list of all packages currently installed on the system","Only upgradable packages","Removed packages"],"`apt list --installed` lists every installed package on the system."],["فرمت‌های بسته‌بندی مانند Snap و Flatpak چه ویژگی مشترکی دارند؟",["نیاز به کامپایل دستی کد C دارند","فقط روی ویندوز اجرا می‌شوند","بسته‌های مستقل (Universal) هستند که بسیاری از وابستگی‌های خود را همراه دارند و روی توزیع‌های مختلف اجرا می‌شوند","فقط در ترمینال کار می‌کنند"],2,"Snap و Flatpak برنامه‌ها را به‌صورت ایزوله‌تر همراه با کتابخانه‌های مورد نیازشان بسته‌بندی می‌کنند تا روی توزیع‌های گوناگون بدون تداخل وابستگی اجرا شوند.","What do packaging formats like Snap and Flatpak have in common?",["They require manual C compilation","They only run on Windows","They are universal/sandboxed packages bundling their own dependencies to run across multiple distros","They only work for CLI tools"],"Snap and Flatpak bundle dependencies and run across distributions with isolation."],["تفاوت sudo apt full-upgrade با sudo apt upgrade چیست؟",["تفاوتی ندارند","full-upgrade در صورت نیاز برای ارتقای بسته‌ها، اجازه نصب بسته‌های جدید یا حذف بسته‌های متعارض را هم دارد","full-upgrade فقط کرنل را پاک می‌کند","upgrade کل سیستم‌عامل را فرمت می‌کند"],1,"دستور apt upgrade هرگز بسته‌های موجود را حذف نمی‌کند، اما full-upgrade (یا dist-upgrade) می‌تواند وابستگی‌های متعارض را برای ارتقاهای بزرگ مدیریت کند.","How does `sudo apt full-upgrade` differ from `sudo apt upgrade`?",["There is no difference","`full-upgrade` can also install new dependencies or remove conflicting packages if needed to complete an upgrade","`full-upgrade` deletes the kernel","`upgrade` formats the disk"],"`apt upgrade` never removes existing packages, whereas `full-upgrade` resolves complex dependency changes by removing/adding packages when needed."],["کدام مدیر بسته سبک و بسیار سریع در توزیع Alpine Linux (بسیار محبوب در ایمیج‌های Docker) استفاده می‌شود؟",["apt","dnf","apk","pacman"],2,"توزیع Alpine Linux از ابزار apk (مثلاً apk add curl) استفاده می‌کند و به دلیل حجم بسیار کم در کانتینرها محبوب است.","Which lightweight package manager is used in Alpine Linux (popular in Docker images)?",["apt","dnf","apk","pacman"],"Alpine Linux uses `apk` (`apk add <pkg>`), prized for its tiny footprint in containers."],["مخزن رسمی (Official Repository) چه مزیتی نسبت به دانلود فایل نصب از سایت‌های متفرقه دارد؟",["بسته‌ها امضای دیجیتال (GPG) و بررسی امنیتی دارند و به‌روزرسانی‌های امنیتی آن‌ها خودکار دریافت می‌شود","حجم بیشتر فایل‌ها","فقط ظاهر زیباتر","نیازی به اینترنت ندارد"],0,"مخازن رسمی توسط نگهداری‌کنندگان توزیع با کلیدهای GPG امضا می‌شوند و امنیت، سازگاری و آپدیت یکپارچه را تضمین می‌کنند.","What is the main advantage of installing from official repositories over random websites?",["Packages are cryptographically signed (GPG), vetted for compatibility, and receive automatic security updates","Larger file sizes","Better icons","It works without internet"],"Official repositories verify package integrity via GPG signatures and deliver unified security updates."],["دستور sudo apt clean چه کاری انجام می‌دهد؟",["بسته‌های نصب‌شده را حذف می‌کند","تنظیمات سیستم را ریست می‌کند","فایل‌های شخصی کاربر را پاک می‌کند","فایل‌های کش‌شده .deb دانلودشده در /var/cache/apt/archives را برای آزادسازی فضای دیسک پاک می‌کند"],3,"دستور apt clean کش بسته‌های دانلودشده قبلی را پاک می‌کند بدون اینکه هیچ برنامه نصب‌شده‌ای حذف شود.","What does `sudo apt clean` do?",["Uninstalls installed packages","Resets system configs","Deletes user personal files","Clears cached `.deb` files from `/var/cache/apt/archives` to free disk space"],"`apt clean` clears the local cache of downloaded `.deb` files without uninstalling anything."]],"14":[["تفاوت مفهومی آرشیو کردن (Archiving) و فشرده‌سازی (Compression) در لینوکس چیست؟",["آرشیو کردن همیشه حجم فایل را نصف می‌کند","هر دو دقیقاً یک کار هستند","فشرده‌سازی فقط روی پوشه کار می‌کند","آرشیو کردن چند فایل/پوشه را در یک فایل واحد (مثل .tar) جمع می‌کند و فشرده‌سازی حجم داده را کاهش می‌دهد (مثل gzip)"],3,"ابزار tar به تنهایی فایل‌ها را در یک بسته کنار هم قرار می‌دهد (بدون کاهش حجم) و ابزارهایی مثل gzip، bzip2 یا xz حجم آن را کم می‌کنند.","What is the conceptual difference between archiving and compression in Linux?",["Archiving always cuts file size in half","They are identical operations","Compression only works on directories","Archiving bundles multiple files/directories into one file (e.g., `.tar`), while compression reduces data size (e.g., `gzip`)"],"`tar` bundles files together into one archive without shrinking them; compressors like `gzip`, `bzip2`, or `xz` shrink the size."],["برای ساخت یک آرشیو فشرده‌شده با gzip از پوشه project/ با نام backup.tar.gz کدام دستور صحیح است؟",["tar -czvf backup.tar.gz project/","tar -tf backup.tar.gz project/","tar -xzvf backup.tar.gz project/","gzip backup.tar.gz project/"],0,"در tar: گزینه -c ساخت (create)، گزینه -z فشرده‌سازی با gzip، گزینه -v نمایش جزئیات (verbose) و -f نام فایل آرشیو است.","Which command creates a gzip-compressed archive `backup.tar.gz` from the `project/` directory?",["tar -czvf backup.tar.gz project/","tar -tf backup.tar.gz project/","tar -xzvf backup.tar.gz project/","gzip backup.tar.gz project/"],"`-c` creates, `-z` uses gzip compression, `-v` lists progress, and `-f` specifies the output filename."],["برای استخراج (Extract) فایل آرشیو فشرده backup.tar.gz کدام دستور استفاده می‌شود؟",["unzip backup.tar.gz","tar -xzvf backup.tar.gz","tar -czvf backup.tar.gz","tar -tf backup.tar.gz"],1,"گزینه -x (extract) در tar فایل‌های داخل آرشیو را استخراج می‌کند؛ با -z فایل gzip را باز می‌کند (نسخه‌های مدرن tar حتی بدون -z هم نوع فشرده‌سازی را تشخیص می‌دهند).","Which command extracts the contents of `backup.tar.gz`?",["unzip backup.tar.gz","tar -xzvf backup.tar.gz","tar -czvf backup.tar.gz","tar -tf backup.tar.gz"],"`tar -xzvf` extracts (`-x`) a gzip-compressed (`-z`) tar archive verbosely (`-v`) from the given file (`-f`)."],["برای مشاهده فهرست فایل‌های داخل یک آرشیو tar (مانند backup.tar.gz) بدون استخراج آن از کدام دستور استفاده می‌شود؟",["tar -xvf backup.tar.gz","tar -cvf backup.tar.gz","ls backup.tar.gz","tar -tvf backup.tar.gz (یا tar -tf)"],3,"گزینه -t (list) محتویات داخل فایل آرشیو را نمایش می‌دهد بدون اینکه چیزی روی دیسک استخراج شود.","Which command lists the files inside `backup.tar.gz` without extracting them?",["tar -xvf backup.tar.gz","tar -cvf backup.tar.gz","ls backup.tar.gz","tar -tvf backup.tar.gz (or `tar -tf`)"],"The `-t` flag lists the contents of a tar archive safely without extracting anything."],["برای استخراج یک فایل tar.gz داخل یک پوشه مشخص مثل /opt/app از کدام گزینه استفاده می‌شود؟",["tar -xzvf archive.tar.gz -d /opt/app","tar -xzvf archive.tar.gz -o /opt/app","tar -xzvf archive.tar.gz -C /opt/app","tar -xzvf archive.tar.gz > /opt/app"],2,"گزینه -C (بزرگ) در tar پیش از استخراج، مسیر کاری را به پوشه مقصد تغییر می‌دهد.","Which option extracts a `.tar.gz` archive into a specific target directory such as `/opt/app`?",["tar -xzvf archive.tar.gz -d /opt/app","tar -xzvf archive.tar.gz -o /opt/app","tar -xzvf archive.tar.gz -C /opt/app","tar -xzvf archive.tar.gz > /opt/app"],"`-C <dir>` tells `tar` to change to the specified directory before extracting."],["وقتی دستور gzip report.txt را اجرا می‌کنیم چه اتفاقی برای فایل report.txt می‌افتد؟",["هم report.txt و هم report.txt.gz باقی می‌مانند","پوشه‌ای به نام report.gz ساخته می‌شود","فایل report.txt فشرده شده و با report.txt.gz جایگزین می‌شود (مگر گزینه -k بدهید)","فایل حذف می‌شود و چیزی نمی‌ماند"],2,"دستور gzip به‌صورت پیش‌فرض پس از فشرده‌سازی، فایل اصلی را حذف و فایل .gz را نگه می‌دارد؛ برای حفظ فایل اصلی باید از gzip -k (keep) استفاده کرد.","What happens to `report.txt` by default when you run `gzip report.txt`?",["Both `report.txt` and `report.txt.gz` remain","A folder named `report.gz` is created","`report.txt` is compressed and replaced by `report.txt.gz` (unless `-k` is used)","Both files are deleted"],"By default `gzip` replaces the original file with the `.gz` version; pass `-k` (`--keep`) to retain the original."],["برای باز کردن (Decompress) یک فایل فشرده‌شده با پسوند .gz از کدام دستور استفاده می‌شود؟",["unzip file.gz","gunzip file.gz (یا gzip -d file.gz)","cat file.gz","tar -czf file.gz"],1,"دستور gunzip (معادل gzip -d) فایل .gz را از حالت فشرده خارج کرده و به حالت اصلی برمی‌گرداند.","Which command decompresses a `.gz` file?",["unzip file.gz","gunzip file.gz (or `gzip -d file.gz`)","cat file.gz","tar -czf file.gz"],"`gunzip` (equivalent to `gzip -d`) decompresses `.gz` files."],["در دستور tar، گزینه‌های -z، -j و -J به ترتیب مربوط به کدام الگوریتم‌های فشرده‌سازی هستند؟",["xz، gzip و bzip2","bzip2، xz و gzip","gzip (.gz)، bzip2 (.bz2) و xz (.xz)","zip، rar و 7z"],2,"-z برای gzip (سریع و رایج)، -j برای bzip2 (فشرده‌سازی بهتر) و -J برای xz (بالاترین نسبت فشرده‌سازی) به کار می‌رود.","In `tar`, which compression algorithms correspond to `-z`, `-j`, and `-J` respectively?",["xz, gzip, and bzip2","bzip2, xz, and gzip","gzip (`.gz`), bzip2 (`.bz2`), and xz (`.xz`)","zip, rar, and 7z"],"`-z` uses `gzip`, `-j` uses `bzip2`, and `-J` uses `xz`."],["برای فشرده‌سازی یک پوشه کامل به همراه تمام زیرپوشه‌های آن در قالب .zip کدام دستور صحیح است؟",["zip archive.zip myfolder/","unzip -c archive.zip myfolder/","gzip -r archive.zip myfolder/","zip -r archive.zip myfolder/"],3,"بدون گزینه -r (recursive)، دستور zip فقط خود پوشه خالی را آرشیو می‌کند و فایل‌های داخل آن را جا می‌گذارد.","Which command compresses a directory and all its subdirectories into `archive.zip`?",["zip archive.zip myfolder/","unzip -c archive.zip myfolder/","gzip -r archive.zip myfolder/","zip -r archive.zip myfolder/"],"The `-r` flag makes `zip` traverse directories recursively."],["برای استخراج فایل archive.zip به داخل پوشه مشخص output/ از کدام دستور استفاده می‌شود؟",["unzip archive.zip -d output/","gunzip archive.zip output/","zip -x archive.zip output/","unzip archive.zip -C output/"],0,"در دستور unzip، گزینه -d (destination directory) پوشه مقصد استخراج را تعیین می‌کند.","Which command extracts `archive.zip` into the `output/` directory?",["unzip archive.zip -d output/","gunzip archive.zip output/","zip -x archive.zip output/","unzip archive.zip -C output/"],"`unzip -d <dir>` specifies the destination folder for extracted files."],["دستور unzip -l archive.zip چه کاری انجام می‌دهد؟",["فایل zip را قفل می‌کند","محتویات داخل archive.zip را بدون استخراج فهرست می‌کند","فایل‌ها را با حروف کوچک استخراج می‌کند","آخرین فایل داخل آرشیو را حذف می‌کند"],1,"گزینه -l (list) در unzip لیست فایل‌ها، حجم و تاریخ آن‌ها را پیش از استخراج نمایش می‌دهد.","What does `unzip -l archive.zip` do?",["Locks the zip archive","Lists the contents of `archive.zip` without extracting","Extracts filenames in lowercase","Deletes the last file in the archive"],"`unzip -l` previews the files inside a zip archive without extracting them."],["چرا در ساختار tar -czvf backup.tar.gz folder/، گزینه f باید دقیقاً قبل از نام فایل backup.tar.gz قرار گیرد؟",["اجباری نیست و هر جا باشد کار می‌کند","چون گزینه -f بلافاصله آرگومان بعدی را به‌عنوان نام فایل آرشیو می‌خواند","زیبایی ظاهری دستور","چون tar به ترتیب حروف الفبا کار می‌کند"],1,"اگر به اشتباه tar -cfzv backup.tar.gz بنویسید، tar حرف z را نام فایل آرشیو تصور می‌کند! پس f باید آخرین پرچم پیش از نام فایل باشد.","Why must the `f` flag be placed right before the filename in `tar -czvf backup.tar.gz folder/`?",["It doesn't matter where `f` goes","Because `-f` expects the very next argument to be the archive filename","Purely for style","Because `tar` requires alphabetical flags"],"`-f` takes the immediately following token as the archive filename; putting letters after `f` causes `tar` to treat them as the filename."],["فایل با پسوند .tgz معادل کدام فرمت است؟",[".zip",".tar.xz",".tar.gz",".tar.bz2"],2,"پسوند .tgz شکل کوتاه‌شده و رایج .tar.gz است و دقیقاً با همان دستور tar -xzvf استخراج می‌شود.","A `.tgz` file extension is shorthand for which format?",[".zip",".tar.xz",".tar.gz",".tar.bz2"],"`.tgz` is simply a shorter extension for `.tar.gz`."],["اگر بخواهیم هنگام ساخت بکاپ با tar، پوشه سنگین node_modules را در آرشیو قرار ندهیم، کدام گزینه مناسب است؟",["--ignore=node_modules","--no-dir=node_modules","--skip=node_modules","--exclude=node_modules"],3,"گزینه --exclude در tar فایل‌ها یا پوشه‌های منطبق با الگو را از آرشیو نهایی حذف می‌کند (مثلاً tar --exclude='node_modules' -czvf app.tar.gz .).","Which `tar` option skips the `node_modules` directory while creating a backup archive?",["--ignore=node_modules","--no-dir=node_modules","--skip=node_modules","--exclude=node_modules"],"`--exclude=<pattern>` excludes matching files or directories from the archive."],["در مقایسه سرعت و میزان فشرده‌سازی بین gzip و xz، کدام جمله صحیح‌تر است؟",["gzip سریع‌تر و کم‌مصرف‌تر است، اما xz نسبت فشرده‌سازی بالاتر (حجم خروجی کوچک‌تر) با زمان و CPU بیشتر می‌دهد","gzip همیشه حجم فایل را کمتر از xz می‌کند","xz همیشه سریع‌تر از gzip است","هر دو الگوریتم یکسانی دارند"],0,"gzip برای بکاپ‌های سریع و روزمره عالی است؛ xz برای توزیع فایل‌ها و صرفه‌جویی حداکثری در فضا و پهنای باند انتخاب می‌شود.","Comparing `gzip` and `xz`, which statement is accurate?",["`gzip` is faster with lower CPU usage, while `xz` achieves stronger compression (smaller files) at the cost of more time/CPU","`gzip` always achieves smaller files than `xz`","`xz` is always faster than `gzip`","Both use the exact same algorithm"],"`gzip` favors speed, whereas `xz` favors higher compression ratios."],["دستور tar -cvf archive.tar file1.txt file2.txt چه نوع فایلی می‌سازد؟",["یک فایل زیپ رمزدار","یک فایل آرشیو ساده tar بدون فشرده‌سازی","یک فایل فشرده با xz","یک لینک نمادین"],1,"چون هیچ پرچم فشرده‌سازی (-z، -j یا -J) داده نشده، فقط فایل‌ها داخل یک آرشیو tar خام جمع می‌شوند.","What type of file does `tar -cvf archive.tar file1.txt file2.txt` create?",["An encrypted zip file","An uncompressed `.tar` archive","An xz-compressed archive","A symbolic link"],"Without `-z`, `-j`, or `-J`, `tar` creates an uncompressed archive."],["چرا دستور gzip به تنهایی نمی‌تواند چند فایل را در یک فایل فشرده واحد ترکیب کند؟",["چون gzip فقط ابزار فشرده‌سازی جریان/تک‌فایل است و برای ترکیب چند فایل باید ابتدا با tar آرشیو شوند","چون لینوکس اجازه ترکیب فایل‌ها را نمی‌دهد","چون gzip فقط روی ویندوز کار می‌کند","چون gzip فقط فایل‌های صوتی را فشرده می‌کند"],0,"طبق فلسفه یونیکس «هر ابزار یک کار را به‌خوبی انجام دهد»، tar کار آرشیو و gzip کار فشرده‌سازی را بر عهده دارد.","Why can't `gzip` alone bundle multiple files into a single compressed file?",["Because `gzip` is strictly a single-file/stream compressor, so `tar` is used alongside it to archive multiple files","Because Linux forbids combining files","Because `gzip` only works on Windows","Because `gzip` only compresses audio"],"Following the Unix philosophy, `tar` archives multiple files while `gzip` compresses a single stream."],["برای حفظ ساختار مجوزها (Permissions) هنگام استخراج آرشیو tar (به‌ویژه در بکاپ‌های سیستمی) از کدام گزینه استفاده می‌شود؟",["-p (--preserve-permissions)","-m","-k","-u"],0,"گزینه -p مجوزهای دقیق فایل‌ها را مطابق آنچه در آرشیو ذخیره شده بازگردانی می‌کند.","Which `tar` option preserves original file permissions during extraction?",["-p (--preserve-permissions)","-m","-k","-u"],"`-p` (`--preserve-permissions`) restores exact file permission bits from the archive."],["گزینه -9 در دستور gzip -9 big.log چه معنایی دارد؟",["۹ نسخه کپی می‌سازد","۹ خط آخر را حذف می‌کند","فایل را به ۹ بخش تقسیم می‌کند","بالاترین سطح فشرده‌سازی (حداقل حجم ولی کندتر) را اعمال می‌کند"],3,"در gzip سطوح فشرده‌سازی از -1 (سریع‌ترین) تا -9 (بیشترین فشرده‌سازی) متغیر هستند و پیش‌فرض معمولاً -6 است.","What does `-9` mean in `gzip -9 big.log`?",["Creates 9 copies","Drops the last 9 lines","Splits the file into 9 chunks","Uses the maximum compression level (smallest output, slowest speed)"],"`gzip` supports compression levels `-1` (fastest) through `-9` (best compression)."],["برای ساخت یک فایل zip رمزگذاری‌شده با پسورد در ترمینال از کدام گزینه zip استفاده می‌شود؟",["zip -l","zip -p","zip -e (encrypt)","zip -s"],2,"گزینه -e در zip از شما می‌خواهد رمز عبور وارد کنید و آرشیو را با رمز محافظت می‌کند (برای امنیت بالاتر ابزارهایی مثل gpg یا age توصیه می‌شوند).","Which option prompts for a password to encrypt a zip archive?",["zip -l","zip -p","zip -e (encrypt)","zip -s"],"`zip -e` interactively prompts for a password to encrypt the archive."]],"15":[["مفهوم PID و PPID در مدیریت پروسه‌های لینوکس چیست؟",["PID نام کاربر و PPID رمز عبور است","PID پورت شبکه و PPID آدرس IP است","PID شناسه منحصربه‌فرد خود پروسه و PPID شناسه پروسه والد (Parent) آن است","PID حجم حافظه و PPID سرعت CPU است"],2,"هر برنامه در حال اجرا یک Process ID (PID) یکتا دارد و توسط پروسه والدی با شناسه Parent PID (PPID) ایجاد شده است.","What do `PID` and `PPID` stand for in Linux process management?",["`PID` is username and `PPID` is password","`PID` is network port and `PPID` is IP address","`PID` is the unique Process ID of the process, and `PPID` is the Process ID of its Parent process","`PID` is memory size and `PPID` is CPU speed"],"Every running process has a unique `PID` and a `PPID` pointing to the parent process that spawned it."],["دستور ps aux چه چیزی نمایش می‌دهد؟",["فقط پروسه‌های کاربر فعلی در همین ترمینال","عکس لحظه‌ای (Snapshot) از تمام پروسه‌های در حال اجرای سیستم برای همه کاربران همراه با مصرف CPU و RAM","فهرست فایل‌های باز دیسک","نمودار زنده و مداوم CPU"],1,"دستور ps aux خروجی لحظه‌ای تمام پروسه‌ها (a همه کاربران، u فرمت با جزئیات کاربری و مصرف منابع، x شامل سرویس‌های بدون ترمینال) را چاپ می‌کند.","What does `ps aux` display?",["Only processes in the current terminal","A static snapshot of all running processes across all users, including CPU and memory usage","Open disk files only","A continuously updating live graph"],"`ps aux` prints a snapshot of every process on the system with user, PID, CPU%, MEM%, and command details."],["تفاوت اصلی ابزارهای top و htop با دستور ps چیست؟",["top و htop مصرف CPU، RAM و لیست پروسه‌ها را به‌صورت زنده (Real-time) و پیوسته به‌روزرسانی می‌کنند و htop رابط تعاملی رنگی و ساده‌تری دارد","top فقط فایل‌های متنی را می‌خواند","هیچ تفاوتی ندارند","ps زنده است ولی top ایستا"],0,"برخلاف ps که یک گزارش لحظه‌ای می‌دهد، top و نسخه پیشرفته‌تر آن htop پایش زنده و امکان مرتب‌سازی و kill کردن تعاملی پروسه‌ها را فراهم می‌کنند.","How do `top` and `htop` differ from `ps`?",["`top` and `htop` continuously monitor processes and resources in real time, with `htop` offering a colorful interactive UI","`top` only reads text files","They are identical","`ps` is real-time while `top` is static"],"`ps` outputs a one-time snapshot, whereas `top` and `htop` provide live, interactive system monitoring."],["تفاوت حیاتی سیگنال پیش‌فرض kill (SIGTERM / 15) با kill -9 (SIGKILL / 9) چیست؟",["SIGTERM کل سیستم را خاموش می‌کند","SIGKILL به برنامه اجازه ذخیره فایل می‌دهد","هیچ تفاوتی ندارند","SIGTERM محترمانه از پروسه می‌خواهد خودش را تمیز ببندد، اما SIGKILL پروسه را فوری توسط کرنل می‌کشد بدون اجازه پاک‌سازی"],3,"همیشه ابتدا kill PID (سیگنال 15) را امتحان کنید تا برنامه فرصت ذخیره داده و بستن فایل‌ها را داشته باشد؛ فقط در صورت هنگ کامل از kill -9 استفاده کنید.","What is the critical difference between default `kill` (`SIGTERM` / 15) and `kill -9` (`SIGKILL` / 9)?",["`SIGTERM` shuts down the whole PC","`SIGKILL` lets the app save its work","There is no difference","`SIGTERM` politely asks the process to clean up and exit, whereas `SIGKILL` immediately terminates it via the kernel with no cleanup"],"Always try `SIGTERM` (15) first for graceful shutdown; reserve `SIGKILL` (9) for frozen processes that ignore `SIGTERM`."],["تفاوت دستور pkill یا killall با دستور kill چیست؟",["pkill و killall پروسه‌ها را بر اساس نام برنامه متوقف می‌کنند، اما kill نیاز به شماره PID دارد","هیچ تفاوتی ندارند","pkill فقط روی پایتون کار می‌کند","killall تمام فایل‌های دیسک را پاک می‌کند"],0,"مثلاً pkill firefox یا killall nginx بدون نیاز به پیدا کردن دستی PID، سیگنال توقف را به پروسه‌های هم‌نام می‌فرستند.","How do `pkill` and `killall` differ from `kill`?",["`pkill` and `killall` target processes by name, whereas `kill` requires a numeric PID","There is no difference","`pkill` only works on Python","`killall` wipes the disk"],"`kill` takes PIDs, while `pkill` and `killall` match processes by command name."],["قرار دادن علامت & در انتهای یک دستور (مانند sleep 60 &) چه کاری انجام می‌دهد؟",["خروجی را حذف می‌کند","دستور را دو بار اجرا می‌کند","دستور را متوقف می‌کند","دستور را در پس‌زمینه (Background) اجرا می‌کند تا ترمینال فوراً برای دستورات بعدی آزاد شود"],3,"علامت & در انتهای خط فرمان، کار (Job) را در پس‌زمینه اجرا کرده و شماره Job و PID آن را برمی‌گرداند.","What does appending `&` to a command (e.g., `sleep 60 &`) do?",["Deletes its output","Runs the command twice","Terminates the command","Starts the command in the background so your shell prompt returns immediately"],"A trailing `&` launches the command as a background job, freeing the terminal immediately."],["کلید ترکیبی Ctrl + Z هنگام اجرای یک برنامه در ترمینال چه تفاوتی با Ctrl + C دارد؟",["Ctrl + Z متن را Undo می‌کند","Ctrl + C برنامه را خاتمه می‌دهد (SIGINT)، اما Ctrl + Z برنامه را موقتاً معلق (Suspend / SIGTSTP) می‌کند تا بتوان با fg یا bg ادامه داد","Ctrl + C برنامه را موقت متوقف می‌کند","هر دو برنامه را کامل می‌بندند"],1,"پس از زدن Ctrl+Z می‌توانید با دستور jobs لیست کارهای معلق را ببینید، با bg آن را در پس‌زمینه ادامه دهید یا با fg به پیش‌زمینه برگردانید.","How does `Ctrl + Z` differ from `Ctrl + C` while a foreground program is running?",["`Ctrl + Z` performs Undo","`Ctrl + C` terminates the process (`SIGINT`), while `Ctrl + Z` suspends/pauses it (`SIGTSTP`) so you can resume with `fg` or `bg`","`Ctrl + C` pauses the program","Both permanently terminate the program"],"`Ctrl+C` sends `SIGINT` to interrupt/terminate; `Ctrl+Z` sends `SIGTSTP` to pause the job."],["دستور df -h چه چیزی را گزارش می‌دهد؟",["میزان فضای کل، مصرف‌شده و آزاد تمام پارتیشن‌ها و فایل‌سیستم‌های متصل‌شده به شکل خوانا (GB/MB)","سرعت خواندن CPU","میزان مصرف RAM","حجم تک‌تک فایل‌های پوشه جاری"],0,"دستور df (disk free) فضای آزاد فایل‌سیستم‌ها را نشان می‌دهد و گزینه -h (human-readable) اعداد را به مگابایت و گیگابایت خوانا نمایش می‌دهد.","What does `df -h` report?",["Total, used, and available disk space on mounted filesystems in human-readable units (MB/GB)","CPU clock speed","RAM utilization","Size of individual files in the current directory"],"`df -h` (disk free, human-readable) displays filesystem capacity and free space in readable units."],["دستور du -sh /var/log چه اطلاعاتی به شما می‌دهد؟",["فضای خالی کل هارد دیسک","خلاصه حجم کل اشغال‌شده توسط پوشه /var/log و محتویاتش به شکل خوانا","دمای CPU","تعداد کاربران سیستم"],1,"در du (disk usage)، گزینه -s (summarize) فقط مجموع کل پوشه را نشان می‌دهد و -h آن را خوانا (مثل 420M) چاپ می‌کند.","What does `du -sh /var/log` show?",["Free space on the entire hard drive","A human-readable summary of total disk space used by `/var/log` and its contents","CPU temperature","Number of logged-in users"],"`du -sh` summarizes (`-s`) the total disk usage of a directory in human-readable format (`-h`)."],["دستور free -h برای بررسی کدام منبع سیستم استفاده می‌شود؟",["تعداد هسته‌های CPU","پهنای باند اینترنت","فضای دیسک سخت","میزان حافظه RAM و فضای Swap (کل، مصرف‌شده، کش/بافر و در دسترس)"],3,"دستور free -h وضعیت RAM و Swap را نشان می‌دهد؛ ستون available بهترین شاخص برای میزان رم واقعاً قابل استفاده برای برنامه‌های جدید است.","Which system resource does `free -h` inspect?",["Number of CPU cores","Network bandwidth","Hard disk storage","RAM and Swap memory usage (total, used, buff/cache, available)"],"`free -h` shows RAM and Swap statistics; the `available` column reflects memory ready for new applications."],["در خروجی دستور uptime، سه عدد Load Average (مثلاً 0.45, 0.62, 0.58) نشان‌دهنده میانگین بار سیستم در چه بازه‌های زمانی هستند؟",["۱ روز، ۵ روز و ۱۵ روز گذشته","۱ ثانیه، ۵ ثانیه و ۱۵ ثانیه گذشته","۱ دقیقه، ۵ دقیقه و ۱۵ دقیقه گذشته","۱ ساعت، ۵ ساعت و ۱۵ ساعت گذشته"],2,"اعداد Load Average میانگین تعداد پروسه‌های در حال اجرا یا منتظر CPU/I/O در بازه‌های ۱، ۵ و ۱۵ دقیقه اخیر را نشان می‌دهند.","In `uptime` output, what time intervals do the three Load Average numbers represent?",["Past 1, 5, and 15 days","Past 1, 5, and 15 seconds","Past 1, 5, and 15 minutes","Past 1, 5, and 15 hours"],"The three load average figures cover the last 1 minute, 5 minutes, and 15 minutes."],["پروسه «زامبی» (Zombie Process با وضعیت Z در ps) چیست؟",["پروسه‌ای که هنوز شروع نشده","پروسه‌ای که اجراش تمام شده ولی هنوز ورودی آن در جدول پروسه‌ها باقی مانده تا والدش کد خروج آن را بخواند","یک ویروس اینترنتی","پروسه‌ای که ۱۰۰٪ رم را مصرف کرده"],1,"پروسه زامبی دیگر CPU یا حافظه مصرف نمی‌کند و فقط یک رکورد کوچک در جدول پروسه‌ها دارد تا والد (PPID) وضعیت خروج آن را جمع‌آوری کند.","What is a Zombie process (state `Z` in `ps`)?",["A process that hasn't started yet","A finished process whose entry remains in the process table waiting for its parent to read its exit status","A computer virus","A process consuming 100% RAM"],"A zombie has already terminated and uses no CPU/memory, merely awaiting its parent process to reap its exit code."],["دستور nohup ./backup.sh & چه مزیتی هنگام اجرای یک کار طولانی روی سرور از طریق SSH دارد؟",["اگر اتصال ترمینال/SSH قطع شود، پروسه با سیگنال SIGHUP متوقف نمی‌شود و به اجرای خود ادامه می‌دهد","سرعت اسکریپت را ۱۰ برابر می‌کند","رمز SSH را ذخیره می‌کند","خروجی را پاک می‌کند"],0,"دستور nohup (no hangup) باعث می‌شود پروسه سیگنال SIGHUP را هنگام بسته شدن ترمینال نادیده بگیرد و خروجی آن معمولاً در nohup.out ذخیره شود.","Why is `nohup ./backup.sh &` useful for long-running tasks over SSH?",["The process ignores `SIGHUP` and keeps running even if your SSH session disconnects","It makes the script 10x faster","It saves your SSH password","It deletes all script output"],"`nohup` shields a process from `SIGHUP` when the terminal closes, writing output to `nohup.out` by default."],["برای پیدا کردن سریع PID یک برنامه خاص مثل nginx بدون نیاز به پایپ ps | grep از کدام دستور استفاده می‌شود؟",["ls -p nginx","pgrep nginx","find nginx","which nginx"],1,"دستور pgrep (و pgrep -a برای نمایش خط فرمان کامل) مستقیماً PID پروسه‌های منطبق با نام را برمی‌گرداند.","Which command quickly finds the PID(s) of a running program like `nginx` without piping `ps | grep`?",["ls -p nginx","pgrep nginx","find nginx","which nginx"],"`pgrep` searches running processes by name and prints their PIDs directly."],["در لینوکس، مقادیر اولویت (Nice Value) یک پروسه در چه بازه‌ای هستند و کدام عدد اولویت بالاتری برای CPU دارد؟",["از 0 تا 100؛ عدد 100 بالاترین اولویت","از -20 تا +19؛ عدد +19 بالاترین اولویت","از -20 تا +19؛ عدد -20 بالاترین اولویت (کمترین مهربانی) و +19 پایین‌ترین اولویت است","از 1 تا 10؛ عدد 10 بالاترین اولویت"],2,"هرچه پروسه «مهربان‌تر» (nicer / عدد بزرگ‌تر تا +19) باشد، اولویت کمتری می‌گیرد؛ عدد -20 بیشترین اولویت زمان‌بندی CPU را دارد.","What is the range of Linux `nice` values, and which value gives the highest CPU priority?",["0 to 100; 100 is highest","-20 to +19; +19 is highest","-20 to +19; -20 is highest priority and +19 is lowest priority","1 to 10; 10 is highest"],"Lower nice values mean higher CPU priority (`-20` highest, `+19` lowest; default is `0`)."],["دستور jobs در ترمینال چه چیزی را نشان می‌دهد؟",["تعداد هسته‌های CPU","کرون‌جاب‌های سیستم","لیست سرویس‌های systemd","کارهایی که در نشست شل فعلی در پس‌زمینه (Background) یا حالت معلق (Stopped) هستند"],3,"دستور jobs کارهای متعلق به همین ترمینال را با شماره [1]، [2] نمایش می‌دهد تا بتوانید با fg %1 یا bg %1 مدیریتشان کنید.","What does the `jobs` command display?",["Number of CPU cores","Scheduled cron jobs","All systemd services","Background and suspended jobs belonging to the current shell session"],"`jobs` lists stopped and background jobs managed by your current shell session."],["برای دیدن تعداد هسته‌ها و مشخصات دقیق پردازنده (CPU) در لینوکس از کدام دستور استفاده می‌شود؟",["df -h","lsblk","lscpu (یا nproc برای تعداد هسته)","free -h"],2,"دستور lscpu معماری، مدل و تعداد هسته‌های CPU را نشان می‌دهد و nproc عدد دقیق واحدهای پردازشی در دسترس را چاپ می‌کند.","Which command displays detailed CPU architecture and core count in Linux?",["df -h","lsblk","`lscpu` (or `nproc` for core count)","free -h"],"`lscpu` outputs CPU model, architecture, and core topology, while `nproc` prints available processing units."],["دستور lsblk چه اطلاعاتی نمایش می‌دهد؟",["فهرست کاربران مسدودشده","تعداد بلوک‌های حافظه RAM","درخت دیسک‌ها، پارتیشن‌ها و نقاط اتصال (Mount Points) دستگاه‌های بلوکی","فهرست پورت‌های مسدودشده فایروال"],2,"دستور lsblk (list block devices) ساختار دیسک‌های متصل‌شده (مثل sda، nvme0n1) و پارتیشن‌های آن‌ها را بسیار خوانا نشان می‌دهد.","What does `lsblk` display?",["Blocked users","RAM blocks","A tree of block devices (disks, partitions, sizes, and mount points)","Blocked firewall ports"],"`lsblk` lists all storage block devices, their partitions, sizes, and mount points."],["در محیط top، برای مرتب‌سازی پروسه‌ها بر اساس بیشترین مصرف حافظه RAM (Memory) و خروج از top به ترتیب چه کلیدهایی فشرده می‌شوند؟",["کلید Shift+M (یا M) برای مرتب‌سازی RAM و کلید q برای خروج","کلید C و کلید E","کلید P و کلید Esc","کلید R و کلید X"],0,"در top، کلید M بر اساس حافظه (MEM%)، کلید P بر اساس CPU% مرتب می‌کند و q خارج می‌شود.","Inside `top`, which keys sort by memory usage and quit the program, respectively?",["`M` (`Shift+M`) to sort by memory and `q` to quit","`C` and `E`","`P` and `Esc`","`R` and `X`"],"In `top`, `M` sorts by memory usage, `P` sorts by CPU usage, and `q` exits."],["سیستم‌فایل مجازی /proc در لینوکس چه نقشی دارد؟",["محل نگهداری فایل‌های لاگ دائمی","محل نصب برنامه‌های کاربری","سطل زباله سیستم","فایل‌سیستم مجازی در حافظه (RAM) که اطلاعات زنده کرنل و هر پروسه در حال اجرا را در قالب فایل نمایش می‌دهد"],3,"ابزارهایی مثل ps، top و free اطلاعات خود را مستقیماً از فایل‌های مجازی داخل /proc (مثل /proc/cpuinfo و /proc/<PID>) می‌خوانند.","What is the role of the `/proc` virtual filesystem in Linux?",["Stores permanent log files","Stores installed user apps","Acts as the system Trash","An in-memory virtual filesystem exposing live kernel and per-process runtime information as files"],"Tools like `ps`, `top`, and `free` read live kernel and process statistics directly from `/proc`."]],"16":[["نقش اصلی systemd در توزیع‌های مدرن لینوکس چیست و چه PIDی دارد؟",["اولین پروسه سیستم (PID 1) و مدیر سیستم و سرویس‌ها (Init System) که بوت شدن و سرویس‌های پس‌زمینه را مدیریت می‌کند","فقط یک فایروال شبکه با PID 0","مرورگر فایل گرافیکی","فقط یک ویرایشگر متن با PID 100"],0,"systemd به عنوان Init System با PID 1 پس از بارگذاری کرنل اجرا شده و راه‌اندازی، نظارت و توقف سرویس‌ها (Daemons) را بر عهده دارد.","What is `systemd` in modern Linux distributions, and what is its PID?",["The init system and service manager (PID 1) responsible for booting the system and managing background services","A firewall with PID 0","A graphical file manager","A text editor with PID 100"],"`systemd` runs as PID 1 right after the kernel boots and manages system initialization and daemons."],["برای بررسی وضعیت فعلی یک سرویس (مثلاً nginx) و دیدن چند خط آخر لاگ آن کدام دستور استفاده می‌شود؟",["systemctl check nginx","systemctl info nginx","service -l nginx","systemctl status nginx"],3,"دستور systemctl status <service> نشان می‌دهد سرویس active است یا خیر، PID آن چیست، در بوت فعال است یا نه و چند خط آخر لاگ آن را چاپ می‌کند.","Which command checks the current status and recent logs of the `nginx` service?",["systemctl check nginx","systemctl info nginx","service -l nginx","systemctl status nginx"],"`systemctl status <service>` reports whether the unit is active, enabled, its PID, and recent journal entries."],["تفاوت systemctl start nginx با systemctl enable nginx چیست؟",["هیچ تفاوتی ندارند","start سرویس را نصب می‌کند","enable سرویس را همین الان اجرا می‌کند ولی در بوت بعدی خاموش است","start سرویس را همین الان اجرا می‌کند (موقت تا ریستارت بعدی)، اما enable تنظیم می‌کند که سرویس هنگام بوت شدن سیستم به‌طور خودکار اجرا شود"],3,"یک اشتباه رایج مبتدی‌ها این است که فکر می‌کنند enable سرویس را فوراً روشن می‌کند؛ برای هر دو کار هم‌زمان می‌توان از sudo systemctl enable --now nginx استفاده کرد.","What is the difference between `systemctl start nginx` and `systemctl enable nginx`?",["There is no difference","`start` installs the service","`enable` starts it now but not on boot","`start` runs the service right now, while `enable` configures it to start automatically at system boot"],"`start` launches the service immediately; `enable` creates boot symlinks so it starts automatically on reboot."],["کدام دستور یک سرویس را هم‌زمان هم در بوت فعال می‌کند و هم فوراً اجرا می‌نماید؟",["sudo systemctl boot nginx","sudo systemctl enable --now nginx","sudo systemctl auto nginx","sudo systemctl start --boot nginx"],1,"گزینه --now همراه با enable (یا disable) باعث می‌شود عملیات هم روی بوت و هم به‌صورت فوری (start/stop) اعمال شود.","Which command both enables a service at boot AND starts it immediately?",["sudo systemctl boot nginx","sudo systemctl enable --now nginx","sudo systemctl auto nginx","sudo systemctl start --boot nginx"],"`systemctl enable --now <service>` enables auto-start on boot and starts the unit right away."],["تفاوت systemctl reload nginx با systemctl restart nginx چیست؟",["reload فایل‌های تنظیمات جدید را بدون قطع کردن سرویس و اتصالات فعلی بارگذاری مجدد می‌کند، اما restart سرویس را کامل متوقف و دوباره راه‌اندازی می‌کند","reload سیستم را ریستارت می‌کند","هیچ تفاوتی ندارند","restart تنظیمات را نمی‌خواند"],0,"برای وب‌سرورهایی مثل Nginx در محیط تولید (Production)، reload بسیار بهتر است چون بدون Downtime تنظیمات جدید را اعمال می‌کند.","How does `systemctl reload nginx` differ from `systemctl restart nginx`?",["`reload` re-reads configuration files without dropping active connections, while `restart` stops and starts the service completely","`reload` reboots the host","They are identical","`restart` ignores config changes"],"`reload` applies new configs gracefully with zero downtime (when supported by the service), whereas `restart` stops and restarts the process."],["پس از ویرایش یا ساخت یک فایل Unit در /etc/systemd/system/، کدام دستور را باید اجرا کنید تا systemd تغییرات فایل را شناسایی کند؟",["sudo systemctl reboot","sudo systemctl refresh","sudo systemctl daemon-reload","sudo systemctl update"],2,"systemd فایل‌های یونیت را در حافظه کش می‌کند؛ پس از تغییر فایل‌های .service باید sudo systemctl daemon-reload اجرا شود.","After creating or editing a unit file in `/etc/systemd/system/`, which command tells `systemd` to pick up the changes?",["sudo systemctl reboot","sudo systemctl refresh","sudo systemctl daemon-reload","sudo systemctl update"],"`sudo systemctl daemon-reload` reloads unit file definitions into `systemd`."],["برای مشاهده لاگ‌های اختصاصی سرویس ssh از طریق ابزار ژورنال systemd کدام دستور استفاده می‌شود؟",["cat /etc/systemd/ssh.log","journalctl -u ssh","journalctl -s ssh","systemctl logs ssh"],1,"در journalctl گزینه -u (--unit) لاگ‌ها را دقیقاً برای یک یونیت/سرویس مشخص فیلتر می‌کند.","Which command views logs specifically for the `ssh` service using `systemd`'s journal?",["cat /etc/systemd/ssh.log","journalctl -u ssh","journalctl -s ssh","systemctl logs ssh"],"`journalctl -u <unit>` filters journal logs to show entries from that specific systemd unit."],["برای پایش زنده (مشابه tail -f) لاگ‌های سرویس nginx در journalctl از کدام گزینه استفاده می‌شود؟",["journalctl -u nginx -b","journalctl -u nginx -r","journalctl -u nginx -f","journalctl -u nginx -l"],2,"گزینه -f (follow) در journalctl لاگ‌های جدید را به محض ثبت شدن به‌صورت زنده در ترمینال چاپ می‌کند.","Which flag streams live logs for `nginx` in `journalctl` (similar to `tail -f`)?",["journalctl -u nginx -b","journalctl -u nginx -r","journalctl -u nginx -f","journalctl -u nginx -l"],"`-f` (`--follow`) continuously streams new log entries as they arrive."],["دستور journalctl -b چه لاگ‌هایی را نمایش می‌دهد؟",["فقط لاگ‌های باینری","فقط لاگ‌های مربوط به بوت فعلی سیستم (از آخرین روشن شدن)","فقط لاگ‌های بکاپ","لاگ‌های ۱۰ سال گذشته"],1,"گزینه -b (boot) لاگ‌ها را به بوت جاری محدود می‌کند (و -b -1 لاگ‌های بوت قبلی را نشان می‌دهد که برای بررسی علت کرش عالی است).","What logs does `journalctl -b` display?",["Only binary logs","Only logs from the current system boot","Only backup logs","Logs from the past 10 years"],"`-b` limits output to the current boot (`-b -1` inspects the previous boot)."],["دستور systemctl list-units --type=service --state=running چه چیزی نمایش می‌دهد؟",["فقط سرویس‌های متوقف‌شده","فهرست تمام سرویس‌های فعالی که در حال حاضر در وضعیت running هستند","تمام فایل‌های داخل /etc","فایل‌های کانفیگ خالی"],1,"با ترکیب --type=service و --state=running می‌توانید سریع ببینید چه سرویس‌هایی هم‌اکنون روی سرور فعال هستند.","What does `systemctl list-units --type=service --state=running` show?",["Only stopped services","All currently active services in the `running` state","All files in `/etc`","Empty config files"],"This filters active systemd units to show only currently running services."],["دستور sudo systemctl stop docker چه کاری انجام می‌دهد و آیا مانع اجرای آن در بوت بعدی می‌شود؟",["داکر را ریستارت می‌کند","سرویس را متوقف و از بوت هم حذف می‌کند","سرویس را همین الان متوقف می‌کند، اما اگر قبلاً enable شده باشد در بوت بعدی دوباره اجرا می‌شود","سرویس را حذف کامل (Uninstall) می‌کند"],2,"stop فقط اجرای فعلی را متوقف می‌کند؛ برای جلوگیری از اجرا در بوت بعدی باید از sudo systemctl disable docker (یا disable --now) استفاده کرد.","What does `sudo systemctl stop docker` do, and does it prevent startup on the next boot?",["Restarts Docker","Stops and disables it from boot","Stops it now, but if it is enabled it will still start on the next reboot","Uninstalls Docker"],"`stop` halts the running service temporarily; use `disable` (or `disable --now`) to prevent auto-start on boot."],["فایل‌های سرویس سفارشی که مدیر سیستم خودش می‌سازد یا تغییر می‌دهد بهتر است در کدام پوشه قرار گیرند؟",["/tmp/services/","/var/log/systemd/","/usr/bin/","/etc/systemd/system/"],3,"فایل‌های پیش‌فرض بسته‌ها در /lib/systemd/system یا /usr/lib/systemd/system هستند، ولی تنظیمات دستی مدیر در /etc/systemd/system/ قرار می‌گیرند تا با آپدیت بسته‌ها پاک نشوند.","Where should system administrators place custom or overridden systemd unit files?",["/tmp/services/","/var/log/systemd/","/usr/bin/","/etc/systemd/system/"],"`/etc/systemd/system/` takes precedence over vendor unit files in `/usr/lib/systemd/system/` and survives package updates."],["کدام بخش در یک فایل .service مشخص می‌کند چه دستوری هنگام شروع سرویس باید اجرا شود؟",["Main در بخش [Start]","BootStart در بخش [Install]","RunCmd در بخش [Unit]","ExecStart در بخش [Service]"],3,"یک فایل یونیت سرویس معمولاً سه بخش دارد: [Unit] (توضیحات و وابستگی)، [Service] (شامل ExecStart و Restart) و [Install] (مثل WantedBy=multi-user.target).","Which directive in a `.service` unit file specifies the command to run when starting the service?",["`Main` under `[Start]`","`BootStart` under `[Install]`","`RunCmd` under `[Unit]`","`ExecStart` under `[Service]`"],"`ExecStart=` inside the `[Service]` section defines the executable and arguments systemd launches."],["دستور systemctl --failed چه کاربردی در عیب‌یابی سرور دارد؟",["فهرست تمام سرویس‌ها و یونیت‌هایی که با خطا (Failed) متوقف شده‌اند را نشان می‌دهد","فقط پورت‌های بسته را نشان می‌دهد","سرویس‌های خراب را پاک می‌کند","سیستم را خاموش می‌کند"],0,"اجرای systemctl --failed سریع‌ترین راه برای دیدن این است که آیا هیچ سرویسی روی سرور دچار خطا شده یا نه.","How does `systemctl --failed` help with server troubleshooting?",["Lists all systemd units currently in a `failed` state","Shows closed ports","Deletes broken services","Shuts down the server"],"`systemctl --failed` immediately highlights any units that failed to start or crashed."],["تفاوت systemctl mask service با systemctl disable service چیست؟",["disable سرویس را پاک می‌کند","هیچ تفاوتی ندارند","disable فقط اجرای خودکار در بوت را قطع می‌کند، اما mask با لینک کردن به /dev/null حتی اجرای دستی یا غیرمستقیم سرویس را هم کاملاً مسدود می‌کند","mask فقط نام سرویس را مخفی می‌کند"],2,"سرویس disableشده هنوز می‌تواند به‌صورت دستی (start) یا توسط سرویس دیگری اجرا شود، اما سرویس maskشده تا زمان unmask کاملاً غیرقابل اجراست.","How does `systemctl mask` differ from `systemctl disable`?",["`disable` uninstalls the service","There is no difference","`disable` prevents automatic boot startup, whereas `mask` links the unit to `/dev/null` so it cannot be started even manually or by dependencies","`mask` only hides the service name"],"`mask` completely blocks a unit from being started manually or automatically until `unmask` is run."],["دستور journalctl --since \"1 hour ago\" چه کاری انجام می‌دهد؟",["فقط خطاهای کرنل را چاپ می‌کند","لاگ‌های ۱ ساعت قبل را پاک می‌کند","فقط لاگ‌هایی را که از ۱ ساعت پیش تا الان ثبت شده‌اند نمایش می‌دهد","زمان سیستم را ۱ ساعت عقب می‌برد"],2,"گزینه‌های --since و --until در journalctl فیلتر زمانی بسیار دقیق و خوانا (مثل \"today\"، \"yesterday\"، \"2026-01-01 10:00\") فراهم می‌کنند.","What does `journalctl --since \"1 hour ago\"` do?",["Prints only kernel messages","Deletes logs from the past hour","Displays only journal entries logged within the last hour","Sets the clock back 1 hour"],"`--since` (and `--until`) filter journal logs by human-friendly or ISO timestamps."],["دستور systemctl is-active nginx و systemctl is-enabled nginx بیشتر در چه جاهایی به کار می‌روند؟",["برای نصب nginx","در اسکریپت‌ها و مانیتورینگ، چون خروجی کوتاه (active/inactive) و کد خروج (Exit Code) استاندارد برمی‌گردانند","برای نمایش لاگ‌های کامل","برای ویرایش فایل تنظیمات"],1,"این دو دستور پاسخ تک‌کلمه‌ای و کد خروج 0 (در صورت فعال بودن) می‌دهند که برای شرط‌های اسکریپت‌نویسی ایده‌آل است.","Where are `systemctl is-active` and `systemctl is-enabled` most commonly used?",["To install nginx","In scripts and health checks, because they return a concise one-word status and standard exit code","To display full logs","To edit config files"],"They return simple status text and exit code `0` when active/enabled, making them ideal for automation scripts."],["در systemd، مفهوم Target (مانند multi-user.target و graphical.target) جایگزین چه مفهومی در سیستم قدیمی SysVinit شده است؟",["Runlevelها (سطوح اجرایی سیستم مثل محیط متنی سرور یا محیط گرافیکی)","پارتیشن‌ها","کارت‌های شبکه","حساب‌های کاربری"],0,"در سیستم‌های قدیمی از Runlevel 3 (متنی) و Runlevel 5 (گرافیکی) استفاده می‌شد که در systemd به ترتیب معادل multi-user.target و graphical.target هستند.","What older SysVinit concept do systemd Targets (like `multi-user.target` and `graphical.target`) replace?",["Runlevels (system operating modes such as CLI multi-user vs. graphical desktop)","Disk partitions","Network interfaces","User accounts"],"`multi-user.target` corresponds to runlevel 3 (CLI) and `graphical.target` corresponds to runlevel 5 (GUI)."],["برای دیدن فقط پیام‌های با اولویت خطا (Error) و بالاتر در لاگ‌های journalctl از کدام گزینه استفاده می‌شود؟",["journalctl -e","journalctl --only-bad","journalctl -u error","journalctl -p err"],3,"گزینه -p (--priority) سطح اهمیت لاگ را فیلتر می‌کند (از emerg تا debug) و -p err خطاها و سطوح بحرانی‌تر را نشان می‌دهد.","Which option filters `journalctl` to show only error-level messages and higher severity?",["journalctl -e","journalctl --only-bad","journalctl -u error","journalctl -p err"],"`-p err` (`--priority=err`) filters logs to priority `err` and more severe levels (`crit`, `alert`, `emerg`)."],["دستورات استاندارد systemd برای ریستارت کردن و خاموش کردن کامل سیستم کدام‌اند؟",["sudo systemctl reboot و sudo systemctl poweroff","systemctl stop all و systemctl kill all","systemctl exit و systemctl close","systemctl down و systemctl up"],0,"در توزیع‌های مبتنی بر systemd، دستورات reboot و poweroff نیز به systemctl متصل هستند.","What are the standard `systemd` commands to reboot and power off the machine?",["`sudo systemctl reboot` and `sudo systemctl poweroff`","`systemctl stop all` and `systemctl kill all`","`systemctl exit` and `systemctl close`","`systemctl down` and `systemctl up`"],"`systemctl reboot` restarts the machine and `systemctl poweroff` shuts it down cleanly."]],"17":[["دستور مدرن ip a (مخفف ip addr show) در لینوکس چه اطلاعاتی نمایش می‌دهد؟",["فهرست کارت‌های شبکه، وضعیت UP/DOWN آن‌ها، آدرس‌های MAC و آدرس‌های IPv4/IPv6","قوانین فایروال","سرعت دانلود اینترنت","لیست سایت‌های بازدیدشده"],0,"بسته iproute2 (دستور ip) جایگزین مدرن ifconfig است و ip a اطلاعات کامل اینترفیس‌ها و آدرس‌های IP را نمایش می‌دهد.","What does the modern Linux command `ip a` (short for `ip addr show`) display?",["Network interfaces, their UP/DOWN state, MAC addresses, and IPv4/IPv6 addresses","Firewall rules","Internet download speed","Browser history"],"`ip a` (part of `iproute2`, replacing `ifconfig`) lists all network interfaces along with their MAC and IP addresses."],["دستور ip r (یا ip route) چه چیزی را نشان می‌دهد؟",["آدرس سرورهای DNS","تعداد پورت‌های باز","جدول مسیریابی (Routing Table) و آدرس Default Gateway سیستم","وضعیت بلوتوث"],2,"خط اول خروجی ip r معمولاً default via <IP> dev <interface> است که دروازه پیش‌فرض (Gateway) سیستم را مشخص می‌کند.","What does `ip r` (`ip route`) display?",["DNS server addresses","Open TCP ports","The system's routing table and default gateway","Bluetooth status"],"`ip r` prints the kernel routing table, including the default gateway (`default via ...`)."],["چرا در لینوکس هنگام اجرای ping بهتر است از گزینه -c استفاده کنیم (مانند ping -c 4 8.8.8.8)؟",["چون ping در لینوکس به‌صورت پیش‌فرض تا بی‌نهایت ادامه می‌یابد (برخلاف ویندوز)، و -c 4 آن را پس از ۴ بسته متوقف می‌کند","چون -c سرعت پینگ را بالا می‌برد","چون بدون -c کار نمی‌کند","چون رنگ خروجی را عوض می‌کند"],0,"در ویندوز ping پیش‌فرض ۴ بار اجرا می‌شود ولی در لینوکس تا زدن Ctrl+C ادامه دارد؛ گزینه -c (count) تعداد بسته‌ها را محدود می‌کند.","Why is `-c` commonly used with `ping` in Linux (e.g., `ping -c 4 8.8.8.8`)?",["Because Linux `ping` runs indefinitely by default (unlike Windows), so `-c 4` stops after 4 packets","To increase packet speed","Because `ping` fails without `-c`","To colorize the output"],"Linux `ping` sends ICMP echo requests until interrupted unless limited with `-c <count>`."],["دستور ss -tulnp چه اطلاعاتی به مدیر سیستم می‌دهد؟",["تاریخچه اتصالات SSH","حجم ترافیک ماهانه","فهرست پورت‌های باز در حالت شنود (Listening) برای TCP و UDP به‌صورت عددی همراه با نام پروسه/PID","جدول ARP شبکه"],2,"در ss (جایگزین مدرن netstat): -t برای TCP، -u برای UDP، -l برای Listening، -n برای نمایش عددی پورت‌ها و -p برای نمایش پروسه (با sudo کامل‌تر است).","What does `ss -tulnp` display?",["SSH login history","Monthly bandwidth usage","Listening TCP and UDP sockets with numeric ports and owning process/PID info","The ARP table"],"`ss -tulnp` shows TCP (`-t`) and UDP (`-u`) listening (`-l`) sockets with numeric ports (`-n`) and processes (`-p`)."],["برای اتصال امن به سرور راه دور با آدرس 192.168.1.50 و نام کاربری ali از طریق SSH کدام دستور صحیح است؟",["ping ali@192.168.1.50","ssh ali@192.168.1.50","telnet ali@192.168.1.50","connect 192.168.1.50 ali"],1,"ساختار پایه SSH به شکل ssh user@host است و به صورت پیش‌فرض از پورت 22 TCP و ارتباط رمزنگاری‌شده استفاده می‌کند.","Which command opens a secure shell connection as user `ali` to host `192.168.1.50`?",["ping ali@192.168.1.50","ssh ali@192.168.1.50","telnet ali@192.168.1.50","connect 192.168.1.50 ali"],"`ssh user@host` initiates an encrypted SSH session (defaulting to TCP port 22)."],["اگر سرویس SSH روی یک سرور به جای پورت پیش‌فرض 22 روی پورت 2222 اجرا شود، چگونه به آن متصل می‌شویم؟",["ssh --port:2222 user@host","ssh -P 2222 user@host","ssh user@host/2222","ssh -p 2222 user@host"],3,"در دستور ssh برای تعیین پورت از -p (کوچک) استفاده می‌شود (دقت کنید که در دستور scp پرچم پورت -P بزرگ است!).","How do you connect via SSH when the remote server listens on port `2222` instead of `22`?",["ssh --port:2222 user@host","ssh -P 2222 user@host","ssh user@host/2222","ssh -p 2222 user@host"],"`ssh` uses lowercase `-p <port>` (note: `scp` uses uppercase `-P`)."],["دستور scp report.pdf ali@192.168.1.50:/home/ali/ چه کاری انجام می‌دهد؟",["فایل report.pdf را به‌صورت امن (روی بستر SSH) از سیستم محلی به پوشه /home/ali/ روی سرور کپی می‌کند","فایل را فشرده می‌کند","فایل report.pdf را حذف می‌کند","فایل report.pdf را از سرور دانلود می‌کند"],0,"دستور scp (Secure Copy) فایل‌ها را روی بستر رمزنگاری‌شده SSH بین سیستم محلی و سرور راه دور جابه‌جا می‌کند (و برای پوشه گزینه -r می‌گیرد).","What does `scp report.pdf ali@192.168.1.50:/home/ali/` do?",["Securely copies local `report.pdf` over SSH to `/home/ali/` on the remote server","Compresses the file","Deletes `report.pdf`","Downloads `report.pdf` from the server"],"`scp` (Secure Copy) transfers files over SSH from source to destination (add `-r` for directories)."],["تفاوت اصلی curl و wget چیست؟",["هیچ تفاوتی ندارند","curl فقط روی مک کار می‌کند","curl خروجی را پیش‌فرض در ترمینال چاپ می‌کند و برای تست APIها و پروتکل‌های متعدد عالی است، اما wget پیش‌فرض فایل را مستقیم روی دیسک ذخیره می‌کند و برای دانلود بازگشتی عالی است","wget نمی‌تواند فایل دانلود کند"],2,"با curl -O URL می‌توان فایل را ذخیره کرد و با curl -I URL فقط هدرهای HTTP را دید؛ wget برای دانلود ساده و ادامه دانلود ناقص (wget -c) بسیار محبوب است.","What is the main practical difference between `curl` and `wget`?",["There is no difference","`curl` only runs on macOS","`curl` outputs to stdout by default and excels at API/HTTP testing across many protocols, while `wget` saves files directly to disk by default and supports recursive downloads","`wget` cannot download files"],"`curl` prints responses to stdout by default (great for APIs), whereas `wget` downloads directly to files and supports resuming (`-c`)."],["دستور curl -I https://example.com چه چیزی برمی‌گرداند؟",["رمز SSL سایت","فقط هدرهای پاسخ HTTP (مثل کد وضعیت 200 OK، نوع سرور و Content-Type) بدون دانلود بدنه صفحه","آدرس MAC سرور","کل کد HTML صفحه"],1,"گزینه -I (HEAD request) فقط هدرهای HTTP را دریافت می‌کند که برای بررسی سریع کد وضعیت (200، 301، 404، 502) و کش بسیار کاربردی است.","What does `curl -I https://example.com` return?",["The SSL private key","Only the HTTP response headers (status code, Server, Content-Type, etc.) without the body","The server's MAC address","The entire HTML body"],"`curl -I` sends an HTTP `HEAD` request to inspect response headers and status codes."],["برای اتصال به سرور SSH با استفاده از فایل کلید خصوصی (مثلاً mykey.pem) از کدام گزینه استفاده می‌شود؟",["ssh -f mykey.pem user@host","ssh -p mykey.pem user@host","ssh -k mykey.pem user@host","ssh -i mykey.pem user@host"],3,"گزینه -i (identity file) مسیر کلید خصوصی احراز هویت کلید عمومی (Key-based Authentication) را مشخص می‌کند.","Which option specifies a private key file (e.g., `mykey.pem`) when connecting via `ssh`?",["ssh -f mykey.pem user@host","ssh -p mykey.pem user@host","ssh -k mykey.pem user@host","ssh -i mykey.pem user@host"],"`ssh -i <key_path>` selects the identity (private key) file for public-key authentication."],["فایل /etc/hosts در لینوکس چه کاربردی دارد؟",["ذخیره فایل‌های وب‌سایت","نگاشت محلی و دستی نام دامنه‌ها/هاست‌ها به آدرس‌های IP پیش از پرس‌وجو از DNS","ذخیره رمزهای Wi-Fi","لیست سرویس‌های در حال اجرا"],1,"سیستم معمولاً ابتدا /etc/hosts را بررسی می‌کند؛ برای تعریف نام‌های محلی مثل 127.0.0.1 myapp.local بسیار پرکاربرد است.","What is the purpose of `/etc/hosts` in Linux?",["Stores website HTML files","Maps hostnames/domains to IP addresses locally before querying DNS","Stores Wi-Fi passwords","Lists running services"],"`/etc/hosts` provides static local hostname-to-IP mappings checked prior to external DNS queries."],["کدام فایل آدرس سرورهای DNS (nameserver) که سیستم برای تبدیل دامنه به IP استفاده می‌کند را نگهداری می‌کند؟",["/etc/dns.cfg","/var/dns/servers","/etc/hosts","/etc/resolv.conf"],3,"خطوط nameserver داخل /etc/resolv.conf مشخص می‌کنند سیستم درخواست‌های DNS خود را به کدام سرور بفرستد.","Which file specifies the DNS nameservers used by the Linux system for name resolution?",["/etc/dns.cfg","/var/dns/servers","/etc/hosts","/etc/resolv.conf"],"`/etc/resolv.conf` lists `nameserver` entries used by the system resolver."],["کدام دو ابزار خط فرمان در لینوکس برای بررسی رکوردهای DNS یک دامنه (مثل A، MX، NS و TXT) استفاده می‌شوند؟",["ls و cat","dig و nslookup","scp و ftp","ping و arp"],1,"دستور dig (بسیار دقیق و محبوب در لینوکس) و nslookup برای تست و عیب‌یابی DNS به کار می‌روند.","Which two CLI tools are commonly used in Linux to query DNS records (A, MX, NS, TXT)?",["`ls` and `cat`","`dig` and `nslookup`","`scp` and `ftp`","`ping` and `arp`"],"`dig` and `nslookup` query DNS servers directly to troubleshoot domain resolution."],["آدرس Loopback در رابط شبکه lo چیست و به کجا اشاره می‌کند؟",["0.0.0.0 — سرور گوگل","192.168.1.1 — روتر خانگی","8.8.8.8 — دی‌ان‌اس عمومی","127.0.0.1 (و ::1 در IPv6) — اشاره به خود همین دستگاه محلی (localhost)"],3,"رابط lo (Loopback) با آدرس 127.0.0.1 برای ارتباطات داخلی سرویس‌ها روی خود دستگاه بدون خروج ترافیک از کارت شبکه فیزیکی استفاده می‌شود.","What is the loopback address on the `lo` interface, and what does it point to?",["`0.0.0.0` — Google server","`192.168.1.1` — home router","`8.8.8.8` — public DNS","`127.0.0.1` (and `::1` in IPv6) — the local machine itself (`localhost`)"],"The `lo` loopback interface (`127.0.0.1` / `localhost`) routes traffic internally within the host itself."],["اگر دستور ping 8.8.8.8 موفق باشد اما ping google.com خطای Temporary failure in name resolution بدهد، مشکل به احتمال زیاد از کجاست؟",["کارت شبکه سوخته است","دیسک پر شده است","اتصال اینترنت/مسیریابی برقرار است اما تنظیمات DNS (تبدیل نام به IP) مشکل دارد","کابل شبکه قطع است"],2,"وقتی پینگ به IP مستقیم کار می‌کند ولی به نام دامنه نه، مشکل دقیقاً در لایه DNS (/etc/resolv.conf یا سرویس DNS) است.","If `ping 8.8.8.8` succeeds but `ping google.com` fails with `Temporary failure in name resolution`, what is the likely issue?",["The NIC is broken","The disk is full","IP connectivity works, but DNS name resolution is misconfigured or unreachable","The Ethernet cable is unplugged"],"Reaching an IP while failing on domain names isolates the fault to DNS resolution."],["دستور wget -c https://example.com/big.iso چه قابلیتی دارد؟",["در صورت قطع شدن دانلود قبلی، ادامه فایل را از همان جا که قطع شده ادامه می‌دهد (Continue/Resume)","فایل را فشرده می‌کند","فایل را به دو سرور می‌فرستد","فایل را در پس‌زمینه پاک می‌کند"],0,"گزینه -c (--continue) در wget برای ادامه دانلود فایل‌های حجیم پس از قطعی اینترنت بسیار کاربردی است.","What feature does `wget -c https://example.com/big.iso` enable?",["Resumes a partially downloaded file from where it left off (`--continue`)","Compresses the file","Mirrors to two servers","Deletes the file in the background"],"`wget -c` continues an interrupted download instead of starting over."],["دستور ssh-keygen در لینوکس چه کاری انجام می‌دهد؟",["یک جفت کلید رمزنگاری (عمومی و خصوصی) برای ورود امن و بدون رمز به سرورهای SSH تولید می‌کند","رمز کاربر root را نمایش می‌دهد","تمام اتصالات SSH را می‌بندد","پورت SSH را تغییر می‌دهد"],0,"با ssh-keygen (مثلاً ssh-keygen -t ed25519) کلیدها در ~/.ssh/ ساخته می‌شوند و کلید عمومی با ssh-copy-id روی سرور قرار می‌گیرد.","What does `ssh-keygen` do in Linux?",["Generates a public/private cryptographic key pair for secure key-based SSH authentication","Displays the root password","Closes all SSH connections","Changes the SSH port"],"`ssh-keygen` creates an SSH key pair (such as Ed25519) stored in `~/.ssh/` for passwordless, stronger authentication."],["دستور hostname (و hostnamectl) چه کاربردی دارد؟",["کارت شبکه را غیرفعال می‌کند","نام میزبان (Hostname) سیستم را نمایش می‌دهد یا تغییر می‌دهد","آدرس MAC را عوض می‌کند","پورت‌های باز را می‌بندد"],1,"دستور hostname نام فعلی سیستم را چاپ می‌کند و sudo hostnamectl set-hostname web-server-01 آن را به‌طور دائمی تغییر می‌دهد.","What are `hostname` and `hostnamectl` used for?",["Disabling the NIC","Viewing or setting the system's hostname","Changing the MAC address","Closing open ports"],"`hostname` prints the current host name, and `hostnamectl set-hostname <name>` updates it persistently."],["در دستور curl -L https://example.com گزینه -L چه کاری انجام می‌دهد؟",["حجم فایل را محدود می‌کند","فقط در شبکه محلی کار می‌کند","در صورت وجود ریدایرکت HTTP (مثل 301 یا 302 از HTTP به HTTPS)، به‌طور خودکار مسیر جدید را دنبال می‌کند","خروجی را با حروف کوچک چاپ می‌کند"],2,"بسیاری از سایت‌ها HTTP را به HTTPS ریدایرکت می‌کنند؛ بدون -L (location)، دستور curl روی همان پاسخ 301/302 متوقف می‌شود.","What does the `-L` flag do in `curl -L https://example.com`?",["Limits bandwidth","Restricts requests to localhost","Automatically follows HTTP redirects (such as 301/302)","Converts output to lowercase"],"`curl -L` (`--location`) follows HTTP redirect responses to the final destination."],["برای بررسی مسیر بسته‌ها و هاپ‌های شبکه تا یک مقصد در لینوکس معمولاً از کدام دستورات استفاده می‌شود؟",["ls و pwd","tar و gzip","chmod و chown","traceroute یا tracepath یا mtr"],3,"ابزارهای traceroute، tracepath و mtr مسیر روترهای میانی تا مقصد و زمان تأخیر هر هاپ را نمایش می‌دهند.","Which Linux commands trace the network hops packets take to reach a destination?",["`ls` and `pwd`","`tar` and `gzip`","`chmod` and `chown`","`traceroute`, `tracepath`, or `mtr`"],"`traceroute`, `tracepath`, and `mtr` show each router hop and latency along the path to a destination."]],"18":[["دستور man ls در لینوکس چه چیزی باز می‌کند؟",["لیست فایل‌های دستی","صفحه راهنمای رسمی و کامل (Manual Page) دستور ls شامل توضیحات و همه گزینه‌ها","تنظیمات زبان سیستم","پوشه مدیر سیستم"],1,"صفحات man مستندات آفلاین و جامع لینوکس هستند که با پیمایشگر شبیه less باز می‌شوند (جستجو با / و خروج با q).","What does `man ls` open in Linux?",["A manual file list","The official manual page for `ls`, detailing its usage and all options","System language settings","The manager's folder"],"`man` opens offline reference manuals using a pager like `less` (`/` searches, `q` quits)."],["تفاوت رایج استفاده از command --help با man command چیست؟",["هیچ تفاوتی ندارند","--help نیاز به اینترنت دارد","--help یک خلاصه کوتاه و سریع از گزینه‌ها را مستقیم در ترمینال چاپ می‌کند، در حالی که man مستندات کامل و مفصل را در یک صفحه جدا باز می‌کند","man فقط برای روت است"],2,"برای یادآوری سریع یک پرچم، ls --help سریع‌تر است؛ برای درک عمیق و مثال‌ها man ls بهترین مرجع است.","How does `command --help` typically differ from `man command`?",["They are identical","`--help` requires internet access","`--help` prints a quick summary of options directly to the terminal, while `man` opens comprehensive documentation in a pager","`man` is root-only"],"`--help` offers a quick cheat sheet inline; `man` provides full reference documentation."],["اگر نام دقیق یک دستور را نمی‌دانید ولی موضوع آن را می‌دانید (مثلاً compress)، کدام دستور در توضیحات تمام صفحات man جستجو می‌کند؟",["help compress","man -x compress","man -k compress (یا apropos compress)","echo compress"],2,"دستور apropos (معادل man -k) کلمه کلیدی شما را در عناوین و توضیحات کوتاه تمام صفحات راهنما جستجو می‌کند.","If you don't know a command's exact name, which command searches all man page descriptions for a keyword like `compress`?",["help compress","man -x compress","`man -k compress` (or `apropos compress`)","echo compress"],"`man -k <keyword>` (equivalent to `apropos <keyword>`) searches man page short descriptions."],["دستور whatis tar چه خروجی می‌دهد؟",["یک توضیح کوتاه تک‌خطی از کارکرد دستور tar نمایش می‌دهد","کل صفحه راهنمای tar را چاپ می‌کند","تاریخچه اجرای tar را چاپ می‌کند","حجم فایل باینری tar را نشان می‌دهد"],0,"دستور whatis خلاصه تک‌خطی بخش NAME صفحه man را نمایش می‌دهد تا خیلی سریع بفهمید یک دستور چیست.","What does `whatis tar` output?",["A concise one-line summary of what `tar` does","The entire `tar` manual page","Execution history of `tar`","The binary size of `tar`"],"`whatis` prints the single-line summary description from a command's manual page."],["نقش متغیر محیطی PATH در لینوکس چیست؟",["آدرس IP سرور","فهرست پوشه‌هایی (جداشده با :) که شل هنگام تایپ نام یک دستور، به ترتیب در آن‌ها به دنبال فایل اجرایی می‌گردد","فهرست فایل‌های اخیر","مسیر پوشه خانگی کاربر"],1,"وقتی تایپ می‌کنید ls، شل دایرکتوری‌های موجود در $PATH (مثل /usr/local/bin:/usr/bin:/bin) را می‌گردد تا فایل اجرایی ls را پیدا و اجرا کند.","What is the role of the `PATH` environment variable in Linux?",["The server IP address","A colon-separated list of directories the shell searches in order to find executable commands","A list of recent files","The user's home directory"],"When you type a command without a path, the shell searches each directory listed in `PATH` to locate the executable."],["برای چاپ مقدار متغیر محیطی PATH در ترمینال کدام دستور صحیح است؟",["print PATH","echo $PATH","echo PATH","cat PATH"],1,"در شل برای خواندن مقدار یک متغیر باید علامت $ را قبل از نام متغیر قرار دهید (echo $PATH).","Which command prints the value of the `PATH` environment variable?",["print PATH","echo $PATH","echo PATH","cat PATH"],"Prefixing a variable name with `$` (`echo $PATH`) expands its value in the shell."],["تفاوت تعریف متغیر MY_VAR=123 با export MY_VAR=123 چیست؟",["export متغیر را دائمی در کل سیستم ذخیره می‌کند","هیچ تفاوتی ندارند","export متغیر را حذف می‌کند","MY_VAR=123 فقط یک متغیر محلی در شل فعلی است، اما export آن را به متغیر محیطی تبدیل می‌کند تا به پروسه‌های فرزند (Child Processes) نیز منتقل شود"],3,"پروسه‌هایی که از شل شما اجرا می‌شوند (مثل اسکریپت‌های پایتون یا Node.js) فقط متغیرهایی را می‌بینند که export شده باشند.","What is the difference between `MY_VAR=123` and `export MY_VAR=123`?",["`export` writes it permanently to `/etc`","There is no difference","`export` deletes the variable","`MY_VAR=123` is local to the current shell only, whereas `export` promotes it to an environment variable inherited by child processes"],"Only exported variables are passed into the environment of child processes spawned by the shell."],["کدام دو دستور تمام متغیرهای محیطی فعلی نشست شما را نمایش می‌دهند؟",["env و printenv","man و info","cat و head","ls و pwd"],0,"دستورات env و printenv لیست تمام متغیرهای محیطی فعال (مثل HOME، USER، SHELL، PATH) را چاپ می‌کنند.","Which two commands list all active environment variables in your current session?",["`env` and `printenv`","`man` and `info`","`cat` and `head`","`ls` and `pwd`"],"`env` and `printenv` output all exported environment variables in the current session."],["برای ساخت یک میانبر (Alias) برای دستور ls -la با نام کوتاه ll در نشست فعلی کدام نحو (Syntax) صحیح است؟",["alias ll = 'ls -la' (با فاصله اطراف مساوی)","set ll='ls -la'","shortcut ll 'ls -la'","alias ll='ls -la'"],3,"در Bash در تعریف alias و متغیرها نباید اطراف علامت = فاصله بگذارید؛ alias ll='ls -la' کاملاً صحیح است.","Which syntax correctly creates a shell alias `ll` for `ls -la`?",["`alias ll = 'ls -la'` (spaces around `=`)","`set ll='ls -la'`","`shortcut ll 'ls -la'`","`alias ll='ls -la'`"],"Shell assignments and aliases must not have spaces around `=`: `alias ll='ls -la'`."],["چگونه می‌توان یک alias یا متغیر exportشده را دائمی کرد تا با بستن و باز کردن دوباره ترمینال Bash همچنان وجود داشته باشد؟",["اجرای دستور save","نیازی به کاری نیست، خودکار دائمی است","اضافه کردن آن به فایل ~/.bashrc (یا ~/.zshrc در Zsh)","قرار دادن آن در /tmp"],2,"تغییرات مستقیم در ترمینال فقط تا پایان همان نشست معتبرند؛ برای دائمی شدن باید به فایل پیکربندی شل کاربر (~/.bashrc) اضافه شوند.","How do you make an `alias` or `export` persistent across new Bash terminal sessions?",["Run `save`","It is automatically permanent","Add it to `~/.bashrc` (or `~/.zshrc` for Zsh)","Put it in `/tmp`"],"Interactive definitions last only for the current session; adding them to `~/.bashrc` loads them every time a new shell opens."],["پس از ویرایش فایل ~/.bashrc، کدام دستور تغییرات را بلافاصله در همین ترمینال بدون نیاز به بستن و باز کردن مجدد اعمال می‌کند؟",["source ~/.bashrc (یا . ~/.bashrc)","bash --reload","chmod +x ~/.bashrc","cat ~/.bashrc"],0,"دستور source (یا شکل کوتاه نقطه `.`) فایل را در همان شل فعلی اجرا می‌کند تا متغیرها و aliasهای جدید فوراً فعال شوند.","After editing `~/.bashrc`, which command applies the changes immediately in the current terminal without restarting it?",["`source ~/.bashrc` (or `. ~/.bashrc`)","bash --reload","chmod +x ~/.bashrc","cat ~/.bashrc"],"`source ~/.bashrc` executes the file inside the current shell context so updates take effect right away."],["برای حذف یک alias تعریف‌شده مانند ll در نشست فعلی از کدام دستور استفاده می‌شود؟",["unset -a ll","rm alias ll","delete ll","unalias ll"],3,"دستور unalias نام میانبر را از نشست جاری حذف می‌کند (و برای حذف یک متغیر از unset VAR_NAME استفاده می‌شود).","Which command removes an active alias named `ll` in the current session?",["unset -a ll","rm alias ll","delete ll","unalias ll"],"`unalias ll` removes the alias (while `unset` removes shell/environment variables)."],["متغیر ویژه $? در Bash چه مقداری را نگه می‌دارد؟",["کد خروج (Exit Status) آخرین دستور اجراشده (0 یعنی موفق و غیرصفر یعنی خطا)","تعداد فایل‌های پوشه جاری","نام کاربر فعلی","PID ترمینال فعلی"],0,"بررسی echo $? یکی از مهم‌ترین ابزارها در دیباگ و اسکریپت‌نویسی لینوکس است: 0 به معنای موفقیت و 1 تا 255 نشان‌دهنده خطاست.","What does the special variable `$?` hold in Bash?",["The exit status of the last executed command (`0` for success, non-zero for failure)","File count in the current directory","The current username","The current terminal PID"],"`$?` stores the exit code of the most recently completed command (`0` = success, non-zero = error)."],["متغیرهای محیطی استاندارد $HOME، $USER و $SHELL به ترتیب چه مقادیری دارند؟",["پورت SSH، آدرس IP و نام توزیع","نام سیستم، رمز کاربر و مسیر دیسک","مسیر ریشه، نام گروه و نسخه کرنل","مسیر پوشه خانگی کاربر، نام کاربری فعلی و مسیر شل پیش‌فرض کاربر"],3,"این متغیرها در تقریباً تمام سیستم‌های لینوکسی تعریف شده‌اند و در اسکریپت‌ها برای نوشتن کدهای مستقل از نام کاربر استفاده می‌شوند.","What do the standard environment variables `$HOME`, `$USER`, and `$SHELL` contain respectively?",["SSH port, IP address, and distro name","Hostname, password, and disk path","Root path, group name, and kernel version","The user's home directory path, current username, and default shell path"],"`$HOME` is your home directory, `$USER` is your username, and `$SHELL` is your default login shell."],["برای اضافه کردن پوشه سفارشی ~/bin به متغیر PATH بدون پاک کردن مسیرهای قبلی، کدام دستور صحیح است؟",["export PATH=~/bin","add PATH ~/bin","export PATH=\"$HOME/bin:$PATH\"","export PATH+=~/bin بدون دو نقطه"],2,"اگر به اشتباه بنویسید export PATH=~/bin، تمام مسیرهای استاندارد مثل /usr/bin پاک شده و حتی دستور ls دیگر کار نمی‌کند! همیشه باید $PATH قبلی را با جداکننده : نگه دارید.","How do you safely add `$HOME/bin` to `PATH` without wiping out existing system paths?",["export PATH=~/bin","add PATH ~/bin","`export PATH=\"$HOME/bin:$PATH\"`","export PATH+=~/bin (missing colon)"],"Always preserve the existing `$PATH` separated by `:`; overwriting `PATH` breaks basic commands like `ls`."],["در دستور echo '$USER' و echo \"$USER\" چه تفاوتی بین تک‌نقل‌قول (') و جفت‌نقل‌قول (\") وجود دارد؟",["تک‌نقل‌قول فقط برای اعداد است","جفت‌نقل‌قول متغیر را بسط نمی‌دهد","هیچ تفاوتی ندارند","در تک‌نقل‌قول متن دقیقاً همان‌طور که هست چاپ می‌شود ($USER)، اما در جفت‌نقل‌قول مقدار متغیر جایگزین می‌شود"],3,"تک‌نقل‌قول (Strong Quoting) همه چیز را عیناً نگه می‌دارد، اما جفت‌نقل‌قول (Weak Quoting) اجازه بسط متغیرها ($VAR) و جایگزینی دستور ($(...)) را می‌دهد.","What is the difference between `echo '$USER'` and `echo \"$USER\"`?",["Single quotes only work on numbers","Double quotes prevent variable expansion","There is no difference","Single quotes print `$USER` literally, whereas double quotes expand `$USER` to its value"],"Single quotes preserve every character literally; double quotes expand variables (`$VAR`) and command substitutions."],["دستور type ls در Bash چه اطلاعاتی می‌دهد که از which جامع‌تر است؟",["مشخص می‌کند دستور یک alias، تابع شل، دستور داخلی (builtin) یا فایل اجرایی خارجی است و تعریف دقیق آن را نشان می‌دهد","کیبورد را تست می‌کند","فقط در ویندوز کار می‌کند","نوع فایل‌های پوشه جاری را چاپ می‌کند"],0,"مثلاً type cd می‌گوید cd یک shell builtin است (چیزی که which پیدا نمی‌کند) و type ls نشان می‌دهد آیا alias روی آن تنظیم شده یا نه.","What does `type ls` tell you in Bash that `which` often misses?",["Whether the command is an alias, shell function, builtin, or external executable, along with its exact definition","Tests keyboard layout","Only works on Windows","File types in the current directory"],"`type` is a shell builtin that reveals aliases, functions, builtins (like `cd`), and binary paths."],["چرا برای اجرای یک اسکریپت در پوشه فعلی باید ./script.sh بنویسیم و صرفاً تایپ script.sh معمولاً کار نمی‌کند؟",["چون فایل خراب است","چون به دلایل امنیتی پوشه فعلی (.) در متغیر PATH قرار ندارد، بنابراین باید مسیر نسبی ./ را صریحاً مشخص کنید","چون فقط root می‌تواند بدون ./ اجرا کند","چون لینوکس پسوند .sh را نمی‌شناسد"],1,"قرار ندادن پوشه جاری (.) در PATH جلوی اجرای ناخواسته فایل‌های مخرب هم‌نام دستورات سیستم (مثل یک فایل جعلی به نام ls) را می‌گیرد.","Why do you usually have to run `./script.sh` instead of just `script.sh` for a script in the current directory?",["Because the file is corrupted","Because for security reasons the current directory (`.`) is not in `PATH`, so you must specify `./` explicitly","Because only root can omit `./`","Because Linux doesn't recognize `.sh`"],"Excluding `.` from `PATH` prevents accidentally running malicious scripts named after common commands like `ls`."],["دستور unset API_KEY در ترمینال چه کاری انجام می‌دهد؟",["کلید SSH را حذف می‌کند","مقدار API_KEY را صفر می‌کند ولی متغیر باقی می‌ماند","متغیر API_KEY را به‌طور کامل از محیط شل فعلی حذف می‌کند","فایل ~/.bashrc را پاک می‌کند"],2,"دستور unset متغیر محلی یا محیطی را از نشست جاری پاک می‌کند.","What does `unset API_KEY` do in the shell?",["Deletes your SSH key","Sets `API_KEY` to 0 while keeping it","Completely removes the `API_KEY` variable from the current shell environment","Deletes `~/.bashrc`"],"`unset` deletes the specified shell or environment variable from the current session."],["دستور info در لینوکس چه ارتباطی با man دارد؟",["آدرس IP سیستم را نمایش می‌دهد","یک سیستم مستندات جایگزین (به‌ویژه برای ابزارهای GNU) است که اغلب راهنمای مفصل‌تر و دارای لینک‌های داخلی (Hypertext) نسبت به man ارائه می‌دهد","اطلاعات سخت‌افزاری سیستم را نشان می‌دهد","فقط در ابزارهای شبکه کاربرد دارد"],1,"برای بسیاری از ابزارهای GNU مثل coreutils، bash و tar دستور info (مثلاً info tar) مستندات ساختاری و عمیق‌تری نسبت به man دارد.","How does the `info` command relate to `man` in Linux?",["Shows the system IP address","It is an alternative documentation viewer (especially for GNU tools) offering structured, hyperlinked manuals often deeper than `man`","Displays hardware specs","Only applies to networking"],"`info` reads GNU Texinfo manuals, providing multi-node hyperlinked documentation for many core Linux utilities."]]}};

    const ROADMAP_CONFIG = {
      "network-basic": {
        topics: NET_BASIC_TOPICS,
        storageKey: "net_basics_roadmap_v1",
        parentView: "network",
        parentLabelKey: "netShort",
        tabViews: { basic: "network-basic", inter: "network-intermediate", adv: "network-advanced" },
        heroPillKey: "basicHeroPill",
        heroTitleKey: "basicHeroTitle",
        heroSubKey: "basicHeroSub",
        completeTitleKey: "completeTitle",
        completeSubKey: "completeSub",
        summaryTitleKey: "basicsSummaryTitle",
        summaryTextKey: "basicsSummaryText"
      },
      "linux-basic": {
        topics: LINUX_BASIC_TOPICS,
        storageKey: "linux_basics_roadmap_v1",
        parentView: "linux",
        parentLabelKey: "linuxShort",
        tabViews: { basic: "linux-basic", inter: "linux-intermediate", adv: "linux-advanced" },
        heroPillKey: "linuxHeroPill",
        heroTitleKey: "linuxHeroTitle",
        heroSubKey: "linuxHeroSub",
        completeTitleKey: "linuxCompleteTitle",
        completeSubKey: "linuxCompleteSub",
        summaryTitleKey: "linuxSummaryTitle",
        summaryTextKey: "linuxSummaryText"
      }
    };

    let activeRoadmap = "network-basic";
    let TOPICS = ROADMAP_CONFIG[activeRoadmap].topics;
    const LANG_STORAGE_KEY = "roadmap_lang_v1";
    let currentLang = localStorage.getItem(LANG_STORAGE_KEY) === "en" ? "en" : "fa";
    const states = {
      "network-basic": loadStateForKey(ROADMAP_CONFIG["network-basic"].storageKey, "network-basic"),
      "linux-basic": loadStateForKey(ROADMAP_CONFIG["linux-basic"].storageKey, "linux-basic")
    };
    let state = states[activeRoadmap];
    let activeFilter = "all";

    const I18N = {
      fa: {
        docTitle: "نقشه راه یادگیری | شبکه و لینوکس",
        settings: "تنظیمات",
        language: "زبان",
        homePill: "نقشه راه یادگیری",
        homeTitle: "انتخاب موضوع",
        homeSub: "موضوع مورد نظرت را انتخاب کن تا وارد مسیر یادگیری و چک‌لیست آن شوی.",
        homeNetBadge: "۳ سطح • ۱۳ سرفصل",
        homeLinuxBadge: "۳ سطح • ۱۸ سرفصل",
        topicNetwork: "شبکه (Networking)",
        topicNetworkDesc: "مسیر یادگیری شبکه در سه سطح پایه، متوسط و پیشرفته.",
        enterNetwork: "ورود به بخش شبکه",
        emptyBadge: "خالی",
        topicLinux: "لینوکس (Linux)",
        topicLinuxDesc: "مسیر یادگیری لینوکس در سه سطح پایه، متوسط و پیشرفته.",
        enterLinux: "ورود به بخش لینوکس",
        linuxHubPill: "مسیر یادگیری لینوکس",
        linuxHubTitle: "انتخاب سطح لینوکس",
        linuxHubSub: "سطح مورد نظرت را انتخاب کن.",
        linuxBasicTitle: "لینوکس پایه",
        linuxBasicDesc: "چک‌لیست تعاملی ۱۸ سرفصل کلیدی از نصب و ترمینال تا مدیریت فایل‌ها، دسترسی‌ها و سرویس‌ها.",
        linuxInterTitle: "لینوکس متوسط",
        linuxAdvTitle: "لینوکس پیشرفته",
        enterLinuxInter: "ورود به صفحه لینوکس متوسط",
        enterLinuxAdv: "ورود به صفحه لینوکس پیشرفته",
        backLinuxLevels: "بازگشت به سطوح لینوکس",
        linuxHeroPill: "مسیر یادگیری لینوکس • سطح پایه",
        linuxHeroTitle: "چک‌لیست تعاملی لینوکس پایه",
        linuxHeroSub: "از نصب لینوکس و کار با ترمینال تا جابجایی بین مسیرها، مدیریت فایل‌ها، دسترسی‌ها، پروسه‌ها و سرویس‌ها.",
        linuxCompleteTitle: "تبریک! تمام ۱۸ سرفصل لینوکس پایه رو با موفقیت تموم کردی!",
        linuxCompleteSub: "الان تسلط پایه‌ای عالی روی ترمینال و سیستم‌عامل لینوکس داری و آماده‌ای برای سطح متوسط و DevOps.",
        linuxSummaryTitle: "در لینوکس پایه چه چیزهایی یاد می‌گیریم؟",
        linuxSummaryText: "در این سطح از انتخاب توزیع و نصب لینوکس (VM و WSL) شروع می‌کنید، با ترمینال، ساختار فایل‌سیستم، جابجایی و مدیریت فایل‌ها، ویرایشگرهای Nano و Vim، جستجو با grep و find، پایپ‌ها، کاربران و مجوزها (chmod/chown)، مدیریت بسته‌ها، پروسه‌ها، systemd و دستورات پایه شبکه آشنا می‌شوید.",
        backHome: "→ صفحه اصلی",
        backHomePlain: "بازگشت به صفحه اصلی",
        back: "→ بازگشت",
        homeCrumb: "صفحه اصلی",
        netShort: "شبکه",
        linuxShort: "لینوکس",
        netHubPill: "مسیر یادگیری شبکه",
        netHubTitle: "انتخاب سطح شبکه",
        netHubSub: "سطح مورد نظرت را انتخاب کن.",
        levelBasicTitle: "شبکه پایه",
        levelBasicDesc: "چک‌لیست تعاملی ۱۳ سرفصل کلیدی شبکه پایه.",
        enterBasic: "ورود به چک‌لیست تعاملی",
        levelInterTitle: "شبکه متوسط",
        levelAdvTitle: "شبکه پیشرفته",
        emptyShortDesc: "فعلاً بدون سرفصل.",
        enterInter: "ورود به صفحه شبکه متوسط",
        enterAdv: "ورود به صفحه شبکه پیشرفته",
        tabBasic: "پایه",
        tabInter: "متوسط",
        tabAdv: "پیشرفته",
        basicHeroPill: "مسیر یادگیری شبکه • سطح پایه",
        basicHeroTitle: "چک‌لیست تعاملی شبکه پایه",
        basicHeroSub: "آشنایی با مفاهیم پایه‌ای شبکه و نحوه ارتباط دستگاه‌ها و داده‌ها برای ساخت زیربنای محکم در مسیر IT و DevOps.",
        completeTitle: "تبریک! تمام ۱۳ سرفصل شبکه پایه رو با موفقیت تموم کردی!",
        completeSub: "الان پایه شبکه‌ت کاملاً آماده‌ست برای قدم بعدی: شبکه متوسط، لینوکس و ورود به دنیای DevOps و Cloud.",
        reset: "ریست",
        basicsSummaryTitle: "در شبکه پایه چه چیزهایی یاد می‌گیریم؟",
        basicsSummaryText: "در این سطح با مفاهیم پایه‌ای شبکه، مدل‌های OSI و TCP/IP، آدرس‌دهی IPv4/IPv6 و Subnetting، پروتکل‌های کلیدی مثل DNS، DHCP و HTTP، تجهیزات شبکه (سوئیچ و روتر)، امنیت مقدماتی و ابزارهای عیب‌یابی مانند Ping و Traceroute آشنا می‌شوید.",
        footerText: "پیشرفت و یادداشت‌های شما به‌صورت خودکار در مرورگر ذخیره می‌شوند (LocalStorage).",
        emptyInterMsg: "این صفحه در حال حاضر خالی است و هنوز سرفصلی به آن اضافه نشده.",
        emptyAdvMsg: "این صفحه در حال حاضر خالی است و هنوز سرفصلی به آن اضافه نشده.",
        emptyLinuxMsg: "این صفحه در حال حاضر خالی است و هنوز سرفصلی برای لینوکس اضافه نشده.",
        backNetLevels: "بازگشت به سطوح شبکه",
        layoutTimeline: "نمای مسیر خطی",
        layoutGrid: "نمای کارت‌ها",
        layoutTooltip: "تغییر نمایش شبکه‌ای / خطی",
        resetTooltip: "پاک کردن وضعیت تیک‌ها",
        filterAll: (n) => `همه (${toPersianDigits(n)})`,
        filterTodo: (n) => `باقی‌مانده (${toPersianDigits(n)})`,
        filterDone: (n) => `تکمیل‌شده (${toPersianDigits(n)})`,
        filterTime: (n) => `زمان مطالعه (${toPersianDigits(n)})`,
        progressCount: (d, t) => `${toPersianDigits(d)} از ${toPersianDigits(t)} مبحث`,
        levelBasicBadge: (d, t) => `${toPersianDigits(d)} از ${toPersianDigits(t)} تکمیل`,
        msg0: "آماده برای شروع اولین قدم!",
        msg1: "شروع عالی! همین ریتم رو نگه دار",
        msg2: "نصف مسیر رو رد کردی، عالی پیش می‌ری!",
        msg3: "فقط چند قدم تا تسلط به شبکه پایه!",
        msg4: "فوق‌العاده! تمام مباحث تکمیل شد",
        emptyFilter: "مبحثی با این فیلتر پیدا نشد.",
        emptyTimeFilter: "هنوز برای هیچ سرفصلی زمان مطالعه انتخاب نشده است.",
        markUndone: "علامت‌گذاری به‌عنوان انجام‌نشده",
        markDone: "تکمیل این مبحث",
        copyTitle: "کپی عبارت انگلیسی برای سرچ",
        searchTitle: "جستجو مستقیم در گوگل",
        notePlaceholder: "یادداشت شخصی، لینک آموزش یا دستورات مهم این مبحث را اینجا بنویس...",
        statusDone: "● تکمیل شد",
        statusTodo: "○ در انتظار یادگیری",
        viewNote: "مشاهده یادداشت",
        addNote: "یادداشت",
        studyTimeLabel: "زمان مطالعه انجام شده",
        studyChartTitle: "نمودار مقایسه زمان مطالعه",
        studyTimeOptions: [
          { key: "5m", label: "۵ دقیقه" },
          { key: "15m", label: "یک ربع" },
          { key: "1h", label: "۱ ساعت" },
          { key: "3h", label: "۳ ساعت" },
          { key: "6h", label: "۶ ساعت" },
          { key: "12h", label: "۱۲ ساعت" },
          { key: "24h", label: "۲۴ ساعت" },
          { key: "2d", label: "۲ روز" },
          { key: "4d", label: "۴ روز" },
          { key: "1w", label: "۱ هفته" }
        ],
        toastDone: (title) => `عالی! مبحث «${title}» تیک خورد.`,
        toastCopied: "عبارت انگلیسی کپی شد!",
        toastNoDone: "هنوز مبحثی تیک نخورده است.",
        confirmReset: "آیا مطمئن هستید که می‌خواهید تیک همه مباحث را پاک کنید؟ (یادداشت‌ها حفظ می‌شوند)",
        toastReset: "تیک مباحث ریست شد.",
        backupLabel: "پشتیبان‌گیری و انتقال",
        exportBackup: "خروجی گرفتن (JSON)",
        importBackup: "وارد کردن خروجی",
        toastExported: "فایل پشتیبان با موفقیت دانلود شد!",
        toastImported: "اطلاعات از فایل پشتیبان با موفقیت وارد شد!",
        toastImportError: "فایل انتخاب‌شده معتبر نیست یا ساختار درستی ندارد.",
        filterQuiz: (done, total) => done > 0 ? `آزمون تستی (${toPersianDigits(done)}/${toPersianDigits(total)})` : "آزمون تستی",
        quizCenterHint: "روی یک اسلایس کلیک کنید تا آزمون شروع شود",
        quizCenterDone: (done, total) => `${toPersianDigits(done)}/${toPersianDigits(total)} تکمیل`,
        quizCenterAvg: (pct) => `میانگین ${toPersianDigits(pct)}٪`,
        quizOverviewTitle: "آزمون‌های تستی سرفصل‌ها (۲۰ سؤال برای هر سرفصل)",
        quizStatCompleted: (d, total) => `تکمیل‌شده: ${toPersianDigits(d)} از ${toPersianDigits(total)}`,
        quizStatAvg: (pct) => `میانگین نمره: ${toPersianDigits(pct)}٪`,
        quizStartLabel: "شروع",
        quizQuestionCounter: (cur, total) => `سؤال ${toPersianDigits(cur)} از ${toPersianDigits(total)}`,
        quizScorePill: (ok, ans) => `درست: ${toPersianDigits(ok)} از ${toPersianDigits(ans)}`,
        quizOptionLetters: ["الف", "ب", "ج", "د"],
        quizCorrectTag: "✓ پاسخ درست",
        quizWrongTag: "✕ پاسخ نادرست",
        quizExplanationTitle: "توضیح پاسخ:",
        quizPrev: "→ قبلی",
        quizNext: "بعدی ←",
        quizViewResults: "مشاهده کارنامه",
        quizRestart: "آزمون مجدد",
        quizClose: "بستن",
        quizConfirmRestart: "آیا می‌خواهید آزمون این سرفصل را از ابتدا شروع کنید؟ (بهترین نمره شما حفظ می‌شود)",
        toastQuizRestarted: "آزمون این سرفصل از نو شروع شد.",
        quizResultTitleHigh: "فوق‌العاده! تسلط عالی بر این سرفصل",
        quizResultSubHigh: "عملکرد شما بسیار قوی بود و آمادگی کامل برای سرفصل بعدی دارید.",
        quizResultTitlePass: "آفرین! آزمون را با موفقیت قبول شدید",
        quizResultSubPass: "نتیجه خیلی خوبی گرفتید؛ با مرور چند سؤال اشتباه تسلط شما کامل‌تر می‌شود.",
        quizResultTitleMid: "شروع خوب! کمی مرور بیشتر لازم است",
        quizResultSubMid: "توصیه می‌شود پاسخ‌های اشتباه و توضیحات آن‌ها را مرور کرده و دوباره امتحان کنید.",
        quizResultTitleLow: "نیاز به مطالعه بیشتر این سرفصل",
        quizResultSubLow: "نگران نباشید؛ توضیحات سؤالات را بخوانید و بعد از مرور سرفصل دوباره آزمون بدهید.",
        quizStatCorrectLabel: "پاسخ درست",
        quizStatWrongLabel: "پاسخ غلط",
        quizStatBestLabel: "بهترین نمره",
        quizReviewAll: "مرور سؤالات",
        quizReviewMistakes: "مرور اشتباه‌ها",
        quizMarkDoneBtn: "ثبت تکمیل در چک‌لیست",
        quizNextTopicBtn: "سرفصل بعدی ←",
        quizNoQuestions: "سؤالی برای این سرفصل ثبت نشده است.",
        topicQuizLabel: "آزمون این سرفصل",
        topicQuizCount: (total) => `${toPersianDigits(total)} سؤال تستی`,
        topicQuizInProgress: (ans, total) => `در حال انجام: ${toPersianDigits(ans)} از ${toPersianDigits(total)}`,
        topicQuizCompleted: (ok, total, pct) => `نمره: ${toPersianDigits(ok)}/${toPersianDigits(total)} (${toPersianDigits(pct)}٪)`,
        topicQuizStartBtn: "شروع آزمون",
        topicQuizContinueBtn: "ادامه آزمون",
        topicQuizReviewBtn: "مشاهده نتیجه",
        quizBackToTopic: "بازگشت به سرفصل"
      },
      en: {
        docTitle: "Learning Roadmap | Networking & Linux",
        settings: "Settings",
        language: "Language",
        homePill: "Learning Roadmap",
        homeTitle: "Choose a Topic",
        homeSub: "Select a topic to open its learning roadmap and interactive checklist.",
        homeNetBadge: "3 Levels • 13 Topics",
        homeLinuxBadge: "3 Levels • 18 Topics",
        topicNetwork: "Networking",
        topicNetworkDesc: "Structured networking roadmap across Basic, Intermediate, and Advanced levels.",
        enterNetwork: "Open Networking",
        emptyBadge: "Empty",
        topicLinux: "Linux",
        topicLinuxDesc: "Structured Linux roadmap across Basic, Intermediate, and Advanced levels.",
        enterLinux: "Open Linux",
        linuxHubPill: "Linux Roadmap",
        linuxHubTitle: "Choose Linux Level",
        linuxHubSub: "Select your level to get started.",
        linuxBasicTitle: "Basic Linux",
        linuxBasicDesc: "Interactive checklist covering 18 essential topics from installation and terminal navigation to permissions and services.",
        linuxInterTitle: "Intermediate Linux",
        linuxAdvTitle: "Advanced Linux",
        enterLinuxInter: "Open Intermediate Page",
        enterLinuxAdv: "Open Advanced Page",
        backLinuxLevels: "Back to Linux Levels",
        linuxHeroPill: "Linux Roadmap • Basic Level",
        linuxHeroTitle: "Basic Linux Checklist",
        linuxHeroSub: "Go from installing Linux and mastering terminal navigation to managing files, permissions, packages, processes, and services.",
        linuxCompleteTitle: "Congratulations! You completed all 18 Basic Linux topics!",
        linuxCompleteSub: "Your Linux CLI foundation is ready for Intermediate Linux, shell scripting, and DevOps.",
        linuxSummaryTitle: "What You'll Learn in Basic Linux",
        linuxSummaryText: "In this level, you'll learn Linux distributions and installation (VM/WSL), terminal & shell basics, filesystem hierarchy, navigation, file management, Nano/Vim editors, find/grep, pipes & redirection, users & permissions, package management, archives, processes, systemd, and basic networking commands.",
        backHome: "← Home",
        backHomePlain: "Back to Home",
        back: "← Back",
        homeCrumb: "Home",
        netShort: "Networking",
        linuxShort: "Linux",
        netHubPill: "Networking Roadmap",
        netHubTitle: "Choose Networking Level",
        netHubSub: "Select your level to get started.",
        levelBasicTitle: "Basic Networking",
        levelBasicDesc: "Interactive checklist covering 13 essential networking fundamentals.",
        enterBasic: "Open Interactive Checklist",
        levelInterTitle: "Intermediate Networking",
        levelAdvTitle: "Advanced Networking",
        emptyShortDesc: "No topics added yet.",
        enterInter: "Open Intermediate Page",
        enterAdv: "Open Advanced Page",
        tabBasic: "Basic",
        tabInter: "Intermediate",
        tabAdv: "Advanced",
        basicHeroPill: "Networking Roadmap • Basic Level",
        basicHeroTitle: "Basic Networking Checklist",
        basicHeroSub: "Learn the core fundamentals of how devices and data communicate across networks to build a solid foundation for IT and DevOps.",
        completeTitle: "Congratulations! You completed all 13 Basic Networking topics!",
        completeSub: "Your networking foundation is ready for the next step: Intermediate Networking, Linux, and DevOps & Cloud.",
        reset: "Reset",
        basicsSummaryTitle: "What You'll Learn in Basic Networking",
        basicsSummaryText: "In this level, you'll learn core networking concepts, OSI & TCP/IP models, IPv4/IPv6 addressing and subnetting, essential protocols (DNS, DHCP, HTTP), switches and routers, basic security, and troubleshooting tools like Ping and Traceroute.",
        footerText: "Your progress and notes are automatically saved in your browser (LocalStorage).",
        emptyInterMsg: "This page is currently empty. No topics have been added yet.",
        emptyAdvMsg: "This page is currently empty. No topics have been added yet.",
        emptyLinuxMsg: "This page is currently empty. No Linux topics have been added yet.",
        backNetLevels: "Back to Networking Levels",
        layoutTimeline: "Linear Path",
        layoutGrid: "Grid View",
        layoutTooltip: "Toggle Grid / Linear View",
        resetTooltip: "Reset completed checkboxes",
        filterAll: (n) => `All (${n})`,
        filterTodo: (n) => `Remaining (${n})`,
        filterDone: (n) => `Completed (${n})`,
        filterTime: (n) => `Study Time (${n})`,
        progressCount: (d, t) => `${d} of ${t} topics`,
        levelBasicBadge: (d, t) => `${d} / ${t} done`,
        msg0: "Ready to take the first step!",
        msg1: "Great start! Keep up the momentum",
        msg2: "Halfway there, awesome progress!",
        msg3: "Just a few steps left to master the basics!",
        msg4: "Awesome! All topics completed",
        emptyFilter: "No topics match this filter.",
        emptyTimeFilter: "No study time has been recorded for any topic yet.",
        markUndone: "Mark as incomplete",
        markDone: "Mark as completed",
        copyTitle: "Copy topic title",
        searchTitle: "Search on Google",
        notePlaceholder: "Write personal notes, study links, or key commands for this topic...",
        statusDone: "● Completed",
        statusTodo: "○ Pending",
        viewNote: "View Note",
        addNote: "Note",
        studyTimeLabel: "Study time spent",
        studyChartTitle: "Study Time Comparison Chart",
        studyTimeOptions: [
          { key: "5m", label: "5 min" },
          { key: "15m", label: "15 min" },
          { key: "1h", label: "1 hr" },
          { key: "3h", label: "3 hrs" },
          { key: "6h", label: "6 hrs" },
          { key: "12h", label: "12 hrs" },
          { key: "24h", label: "24 hrs" },
          { key: "2d", label: "2 days" },
          { key: "4d", label: "4 days" },
          { key: "1w", label: "1 week" }
        ],
        toastDone: (title) => `Nice! "${title}" marked as done.`,
        toastCopied: "Topic copied to clipboard!",
        toastNoDone: "No topics are checked yet.",
        confirmReset: "Are you sure you want to clear all completed checkboxes? (Your notes will be kept)",
        toastReset: "Progress has been reset.",
        backupLabel: "Backup & Transfer",
        exportBackup: "Export Backup (JSON)",
        importBackup: "Import Backup",
        toastExported: "Backup file downloaded successfully!",
        toastImported: "Backup data imported successfully!",
        toastImportError: "Invalid backup file format.",
        filterQuiz: (done, total) => done > 0 ? `Quiz (${done}/${total})` : "Quiz",
        quizCenterHint: "Click a slice to start its quiz",
        quizCenterDone: (done, total) => `${done}/${total} completed`,
        quizCenterAvg: (pct) => `Avg ${pct}%`,
        quizOverviewTitle: "Topic Quizzes (20 questions per topic)",
        quizStatCompleted: (d, total) => `Completed: ${d} / ${total}`,
        quizStatAvg: (pct) => `Avg Score: ${pct}%`,
        quizStartLabel: "Start",
        quizQuestionCounter: (cur, total) => `Question ${cur} of ${total}`,
        quizScorePill: (ok, ans) => `Correct: ${ok}/${ans}`,
        quizOptionLetters: ["A", "B", "C", "D"],
        quizCorrectTag: "✓ Correct",
        quizWrongTag: "✕ Incorrect",
        quizExplanationTitle: "Explanation:",
        quizPrev: "← Previous",
        quizNext: "Next →",
        quizViewResults: "View Scoreboard",
        quizRestart: "Retake Quiz",
        quizClose: "Close",
        quizConfirmRestart: "Restart this topic's quiz from scratch? (Your best score will be kept)",
        toastQuizRestarted: "Quiz restarted for this topic.",
        quizResultTitleHigh: "Outstanding! You mastered this topic",
        quizResultSubHigh: "Excellent accuracy — you are well prepared to move on to the next topic.",
        quizResultTitlePass: "Great job! You passed the quiz",
        quizResultSubPass: "Solid result! Reviewing the few missed explanations will sharpen your mastery.",
        quizResultTitleMid: "Good progress! A quick review will help",
        quizResultSubMid: "Review your incorrect answers and explanations, then try the quiz again.",
        quizResultTitleLow: "Needs more review on this topic",
        quizResultSubLow: "Read through the question explanations, review the topic, and retake the quiz.",
        quizStatCorrectLabel: "Correct",
        quizStatWrongLabel: "Incorrect",
        quizStatBestLabel: "Best Score",
        quizReviewAll: "Review Questions",
        quizReviewMistakes: "Review Mistakes",
        quizMarkDoneBtn: "Mark Topic Complete",
        quizNextTopicBtn: "Next Topic →",
        quizNoQuestions: "No quiz questions available for this topic.",
        topicQuizLabel: "Topic Quiz",
        topicQuizCount: (total) => `${total} multiple-choice questions`,
        topicQuizInProgress: (ans, total) => `In progress: ${ans}/${total}`,
        topicQuizCompleted: (ok, total, pct) => `Score: ${ok}/${total} (${pct}%)`,
        topicQuizStartBtn: "Start Quiz",
        topicQuizContinueBtn: "Continue Quiz",
        topicQuizReviewBtn: "View Results",
        quizBackToTopic: "Back to Topic"
      }
    };

    function t(key) {
      return I18N[currentLang][key];
    }

    const roadmapGrid = document.getElementById("roadmapGrid");
    const completeBanner = document.getElementById("completeBanner");
    const resetBtn = document.getElementById("resetBtn");
    const toastEl = document.getElementById("toast");
    const allFilterBtn = document.querySelector('[data-filter="all"]');
    const timeFilterBtn = document.querySelector('[data-filter="time"]');
    const quizFilterBtn = document.querySelector('[data-filter="quiz"]');
    const filterBtns = document.querySelectorAll(".filter-btn");
    const levelBasicBadge = document.getElementById("levelBasicBadge");
    const linuxBasicBadge = document.getElementById("linuxBasicBadge");
    const summaryBox = document.getElementById("basicsSummaryBox");
    const viewPages = document.querySelectorAll(".view-page");
    const i18nNodes = document.querySelectorAll("[data-i18n]");
    const dirArrows = document.querySelectorAll(".dir-arrow");
    const langOptBtns = document.querySelectorAll(".lang-opt-btn");
    const roadmapChromeEls = {
      backBtn: document.getElementById("roadmapBackBtn"),
      crumbParent: document.getElementById("roadmapCrumbParent"),
      tabBasic: document.getElementById("roadmapTabBasic"),
      tabInter: document.getElementById("roadmapTabInter"),
      tabAdv: document.getElementById("roadmapTabAdv"),
      heroPill: document.getElementById("roadmapHeroPill"),
      heroTitle: document.getElementById("roadmapHeroTitle"),
      completeTitle: document.getElementById("roadmapCompleteTitle"),
      completeSub: document.getElementById("roadmapCompleteSub"),
      summaryTitle: document.getElementById("roadmapSummaryTitle"),
      summaryText: document.getElementById("roadmapSummaryText")
    };

    function getQuizQuestions(roadmapKey, topicId) {
      const group = QUIZ_DATA[roadmapKey];
      if (!group) return [];
      return group[String(topicId)] || group[topicId] || [];
    }

    const quizSessionOrders = {};

    function secureRandomFloat() {
      if (window.crypto && window.crypto.getRandomValues) {
        const arr = new Uint32Array(1);
        window.crypto.getRandomValues(arr);
        return arr[0] / 4294967296;
      }
      return Math.random();
    }

    function shuffleArray(arr) {
      const copy = arr.slice();
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(secureRandomFloat() * (i + 1));
        const tmp = copy[i];
        copy[i] = copy[j];
        copy[j] = tmp;
      }
      return copy;
    }

    function isValidOptionPermutation(perm) {
      if (!Array.isArray(perm) || perm.length !== 4) return false;
      let mask = 0;
      for (let i = 0; i < 4; i++) {
        const v = perm[i];
        if (!Number.isInteger(v) || v < 0 || v > 3) return false;
        mask |= (1 << v);
      }
      return mask === 15;
    }

    function normalizeOptionOrders(rawOrders, totalQuestions) {
      if (totalQuestions <= 0 || !Array.isArray(rawOrders) || rawOrders.length !== totalQuestions) {
        return null;
      }
      const clean = [];
      for (let i = 0; i < totalQuestions; i++) {
        if (!isValidOptionPermutation(rawOrders[i])) return null;
        clean.push([rawOrders[i][0], rawOrders[i][1], rawOrders[i][2], rawOrders[i][3]]);
      }
      return clean;
    }

    function generateBalancedOptionOrders(qs) {
      const total = Array.isArray(qs) ? qs.length : 0;
      if (!total) return [];

      const baseSlots = [];
      const fullSets = Math.floor(total / 4);
      for (let k = 0; k < fullSets; k++) {
        baseSlots.push(0, 1, 2, 3);
      }
      const rem = total % 4;
      if (rem > 0) {
        baseSlots.push(...shuffleArray([0, 1, 2, 3]).slice(0, rem));
      }

      let targetSlots = shuffleArray(baseSlots);
      for (let attempt = 0; attempt < 12; attempt++) {
        let hasLongStreak = false;
        for (let i = 2; i < targetSlots.length; i++) {
          if (targetSlots[i] === targetSlots[i - 1] && targetSlots[i] === targetSlots[i - 2]) {
            hasLongStreak = true;
            break;
          }
        }
        if (!hasLongStreak) break;
        targetSlots = shuffleArray(baseSlots);
      }

      return qs.map((q, idx) => {
        const correctIdx = q[2];
        const targetSlot = targetSlots[idx];
        const distractors = shuffleArray([0, 1, 2, 3].filter(i => i !== correctIdx));
        const perm = new Array(4);
        let dPos = 0;
        for (let slot = 0; slot < 4; slot++) {
          perm[slot] = (slot === targetSlot) ? correctIdx : distractors[dPos++];
        }
        return perm;
      });
    }

    function getOrCreateOptionOrders(roadmapKey, topicId, entry) {
      const qs = getQuizQuestions(roadmapKey, topicId);
      if (!qs.length) return [];
      const cacheKey = `${roadmapKey}:${topicId}`;
      const validEntryOrders = entry ? normalizeOptionOrders(entry.optionOrders, qs.length) : null;
      if (validEntryOrders) {
        quizSessionOrders[cacheKey] = validEntryOrders;
        return validEntryOrders;
      }
      const cached = normalizeOptionOrders(quizSessionOrders[cacheKey], qs.length);
      if (cached) {
        return cached;
      }
      const fresh = generateBalancedOptionOrders(qs);
      quizSessionOrders[cacheKey] = fresh;
      return fresh;
    }

    function normalizeQuizEntry(rawEntry, totalQuestions) {
      const normalized = {
        answers: {},
        currentIndex: 0,
        showSummary: false,
        bestScore: null,
        attempts: 0,
        optionOrders: null
      };
      if (!rawEntry || typeof rawEntry !== "object") return normalized;
      const maxQ = Math.max(0, totalQuestions);
      if (rawEntry.answers && typeof rawEntry.answers === "object") {
        Object.entries(rawEntry.answers).forEach(([qIdxStr, optVal]) => {
          const qIdx = Number(qIdxStr);
          const opt = Number(optVal);
          if (Number.isInteger(qIdx) && qIdx >= 0 && qIdx < maxQ && Number.isInteger(opt) && opt >= 0 && opt <= 3) {
            normalized.answers[qIdx] = opt;
          }
        });
      }
      if (Number.isInteger(rawEntry.currentIndex) && maxQ > 0) {
        normalized.currentIndex = Math.max(0, Math.min(maxQ - 1, rawEntry.currentIndex));
      }
      normalized.showSummary = Boolean(rawEntry.showSummary);
      if (Number.isInteger(rawEntry.bestScore) && rawEntry.bestScore >= 0 && rawEntry.bestScore <= maxQ) {
        normalized.bestScore = rawEntry.bestScore;
      }
      if (Number.isInteger(rawEntry.attempts) && rawEntry.attempts >= 0) {
        normalized.attempts = rawEntry.attempts;
      }
      const validOrders = normalizeOptionOrders(rawEntry.optionOrders, maxQ);
      if (validOrders) {
        normalized.optionOrders = validOrders;
      }
      return normalized;
    }

    function normalizeQuizzesMap(rawQuizzes, roadmapKey) {
      const result = {};
      if (!rawQuizzes || typeof rawQuizzes !== "object") return result;
      const cfg = ROADMAP_CONFIG[roadmapKey];
      const validIds = cfg ? new Set(cfg.topics.map(item => item.id)) : null;

      if (Array.isArray(rawQuizzes)) {
        rawQuizzes.forEach(entry => {
          if (!entry || typeof entry !== "object") return;
          const id = Number(entry.id);
          if (!Number.isInteger(id) || (validIds && !validIds.has(id))) return;
          const qs = getQuizQuestions(roadmapKey, id);
          if (!qs.length) return;
          const norm = normalizeQuizEntry(entry, qs.length);
          if (Object.keys(norm.answers).length > 0 || norm.bestScore !== null || norm.attempts > 0) {
            result[id] = norm;
          }
        });
      } else {
        Object.entries(rawQuizzes).forEach(([idStr, entry]) => {
          const id = Number(idStr);
          if (!Number.isInteger(id) || (validIds && !validIds.has(id))) return;
          const qs = getQuizQuestions(roadmapKey, id);
          if (!qs.length) return;
          const norm = normalizeQuizEntry(entry, qs.length);
          if (Object.keys(norm.answers).length > 0 || norm.bestScore !== null || norm.attempts > 0) {
            result[id] = norm;
          }
        });
      }
      return result;
    }

    function getTopicQuizStats(roadmapKey, topicId, rawEntry) {
      const qs = getQuizQuestions(roadmapKey, topicId);
      const total = qs.length;
      const entry = normalizeQuizEntry(rawEntry, total);
      let answeredCount = 0;
      let correctCount = 0;
      for (let i = 0; i < total; i++) {
        if (entry.answers[i] !== undefined) {
          answeredCount++;
          if (entry.answers[i] === qs[i][2]) {
            correctCount++;
          }
        }
      }
      const wrongCount = answeredCount - correctCount;
      const isCompleted = total > 0 && answeredCount === total;
      const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
      const passed = isCompleted && pct >= 70;
      const bestScore = entry.bestScore !== null
        ? Math.max(entry.bestScore, isCompleted ? correctCount : 0)
        : (isCompleted ? correctCount : null);
      return {
        entry,
        total,
        answeredCount,
        correctCount,
        wrongCount,
        isCompleted,
        pct,
        passed,
        bestScore,
        attempts: entry.attempts
      };
    }

    function formatNum(n) {
      return currentLang === "en" ? String(n) : toPersianDigits(n);
    }

    function loadStateForKey(storageKey, roadmapKey) {
      try {
        const raw = localStorage.getItem(storageKey);
        if (raw) {
          const parsed = JSON.parse(raw);
          return {
            done: Array.isArray(parsed.done) ? parsed.done : [],
            notes: parsed.notes && typeof parsed.notes === "object" ? parsed.notes : {},
            studyTimes: parsed.studyTimes && typeof parsed.studyTimes === "object" ? parsed.studyTimes : {},
            quizzes: roadmapKey ? normalizeQuizzesMap(parsed.quizzes, roadmapKey) : {}
          };
        }
      } catch (e) {}
      return { done: [], notes: {}, studyTimes: {}, quizzes: {} };
    }

    function saveState() {
      try {
        localStorage.setItem(ROADMAP_CONFIG[activeRoadmap].storageKey, JSON.stringify(state));
      } catch (e) {}
    }

    function toPersianDigits(str) {
      return String(str).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]);
    }

    let toastTimer;
    function showToast(msg) {
      toastEl.textContent = msg;
      toastEl.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2300);
    }

    const HTML_ESCAPE_MAP = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };

    function escapeHtml(text) {
      return String(text).replace(/[&<>"']/g, ch => HTML_ESCAPE_MAP[ch]);
    }

    function updateProgressHUD() {
      const total = TOPICS.length;
      const doneCount = state.done.length;

      completeBanner.classList.toggle("show", doneCount === total);

      // Update Filter counts
      const timeCount = TOPICS.filter(topic => getStudyMinutes(topic.id) > 0).length;
      const quizDoneCount = TOPICS.filter(topic => {
        const st = state.quizzes && state.quizzes[topic.id];
        return getTopicQuizStats(activeRoadmap, topic.id, st).isCompleted;
      }).length;
      if (allFilterBtn) allFilterBtn.textContent = t("filterAll")(total);
      if (timeFilterBtn) timeFilterBtn.textContent = t("filterTime")(timeCount);
      if (quizFilterBtn) quizFilterBtn.textContent = t("filterQuiz")(quizDoneCount, total);

      if (levelBasicBadge) {
        levelBasicBadge.textContent = t("levelBasicBadge")(states["network-basic"].done.length, NET_BASIC_TOPICS.length);
      }

      if (linuxBasicBadge) {
        linuxBasicBadge.textContent = t("levelBasicBadge")(states["linux-basic"].done.length, LINUX_BASIC_TOPICS.length);
      }
    }

    const STUDY_TIME_MINUTES = {
      "5m": 5,
      "15m": 15,
      "1h": 60,
      "3h": 180,
      "6h": 360,
      "12h": 720,
      "24h": 1440,
      "2d": 2880,
      "4d": 5760,
      "1w": 10080
    };

    function getStudyMinutes(id) {
      const key = state.studyTimes && state.studyTimes[id];
      return STUDY_TIME_MINUTES[key] || 0;
    }

    function getStudyLabel(id) {
      const key = state.studyTimes && state.studyTimes[id];
      if (!key) return "";
      const opt = t("studyTimeOptions").find(o => o.key === key);
      return opt ? opt.label : "";
    }

    function formatTotalStudyTime(totalMinutes) {
      const isEn = currentLang === "en";
      const days = Math.floor(totalMinutes / 1440);
      const remAfterDays = totalMinutes % 1440;
      const hours = Math.floor(remAfterDays / 60);
      const mins = remAfterDays % 60;
      const parts = [];

      if (days > 0) parts.push(isEn ? `${days}d` : `${toPersianDigits(days)} روز`);
      if (hours > 0) parts.push(isEn ? `${hours}h` : `${toPersianDigits(hours)} ساعت`);
      if (mins > 0 || parts.length === 0) parts.push(isEn ? `${mins}m` : `${toPersianDigits(mins)} دقیقه`);

      return parts.join(isEn ? " " : " و ");
    }

    function getFilteredTopics() {
      return TOPICS.filter(t => {
        if (activeFilter === "time" && getStudyMinutes(t.id) <= 0) return false;
        return true;
      });
    }

    let selectedTopicId = null;
    let inlineQuizTopicId = null;

    function polarToCartesian(cx, cy, r, angleDeg) {
      const rad = ((angleDeg - 90) * Math.PI) / 180;
      return {
        x: cx + r * Math.cos(rad),
        y: cy + r * Math.sin(rad)
      };
    }

    function describeDonutSlice(cx, cy, innerR, outerR, startAngle, endAngle) {
      if (endAngle - startAngle >= 359.5) {
        const mid = startAngle + 180;
        const o1 = polarToCartesian(cx, cy, outerR, startAngle);
        const o2 = polarToCartesian(cx, cy, outerR, mid);
        const i1 = polarToCartesian(cx, cy, innerR, startAngle);
        const i2 = polarToCartesian(cx, cy, innerR, mid);
        return [
          `M ${o1.x} ${o1.y}`,
          `A ${outerR} ${outerR} 0 1 1 ${o2.x} ${o2.y}`,
          `A ${outerR} ${outerR} 0 1 1 ${o1.x} ${o1.y}`,
          `M ${i1.x} ${i1.y}`,
          `A ${innerR} ${innerR} 0 1 0 ${i2.x} ${i2.y}`,
          `A ${innerR} ${innerR} 0 1 0 ${i1.x} ${i1.y}`,
          "Z"
        ].join(" ");
      }
      const outerStart = polarToCartesian(cx, cy, outerR, endAngle);
      const outerEnd = polarToCartesian(cx, cy, outerR, startAngle);
      const innerStart = polarToCartesian(cx, cy, innerR, endAngle);
      const innerEnd = polarToCartesian(cx, cy, innerR, startAngle);
      const largeArc = endAngle - startAngle <= 180 ? "0" : "1";
      return [
        `M ${outerStart.x} ${outerStart.y}`,
        `A ${outerR} ${outerR} 0 ${largeArc} 0 ${outerEnd.x} ${outerEnd.y}`,
        `L ${innerEnd.x} ${innerEnd.y}`,
        `A ${innerR} ${innerR} 0 ${largeArc} 1 ${innerStart.x} ${innerStart.y}`,
        "Z"
      ].join(" ");
    }

    function renderQuizPanel(topic) {
      const isEn = currentLang === "en";
      const qs = getQuizQuestions(activeRoadmap, topic.id);
      const cardTitle = isEn ? topic.enTopic : topic.faTitle;

      if (!qs.length) {
        return `
          <article class="quiz-card" style="--glow: ${topic.color}">
            <div class="empty-state">${escapeHtml(t("quizNoQuestions"))}</div>
          </article>
        `;
      }

      const rawEntry = state.quizzes && state.quizzes[topic.id];
      const stats = getTopicQuizStats(activeRoadmap, topic.id, rawEntry);
      const { entry, total, answeredCount, correctCount, wrongCount, isCompleted, pct, passed, bestScore } = stats;
      const curIdx = Math.max(0, Math.min(total - 1, entry.currentIndex));
      const progressPct = Math.round((answeredCount / total) * 100);

      const dotsHtml = qs.map((q, idx) => {
        const chosen = entry.answers[idx];
        let cls = "";
        if (chosen !== undefined) {
          cls = chosen === q[2] ? "correct" : "wrong";
        }
        const isCurrent = !entry.showSummary && idx === curIdx;
        return `
          <button
            type="button"
            class="quiz-dot ${cls} ${isCurrent ? "current" : ""}"
            onclick="quizGoTo(${topic.id}, ${idx})"
            aria-label="${escapeHtml(t("quizQuestionCounter")(idx + 1, total))}"
          >${formatNum(idx + 1)}</button>
        `;
      }).join("");

      const topicIdx = TOPICS.findIndex(item => item.id === topic.id);
      const nextTopic = topicIdx >= 0 && topicIdx + 1 < TOPICS.length ? TOPICS[topicIdx + 1] : null;

      let bodyHtml = "";
      if (entry.showSummary && isCompleted) {
        const ringClass = pct >= 70 ? "" : (pct >= 50 ? "mid" : "low");
        let resTitle = t("quizResultTitleLow");
        let resSub = t("quizResultSubLow");
        if (pct >= 90) {
          resTitle = t("quizResultTitleHigh");
          resSub = t("quizResultSubHigh");
        } else if (pct >= 70) {
          resTitle = t("quizResultTitlePass");
          resSub = t("quizResultSubPass");
        } else if (pct >= 50) {
          resTitle = t("quizResultTitleMid");
          resSub = t("quizResultSubMid");
        }

        const isTopicDone = state.done.includes(topic.id);
        const bestText = bestScore !== null ? `${formatNum(bestScore)}/${formatNum(total)}` : `${formatNum(correctCount)}/${formatNum(total)}`;

        bodyHtml = `
          <div class="quiz-result-panel" id="quizResultPanel">
            <div class="quiz-score-ring ${ringClass}">
              <div class="quiz-score-num">${formatNum(correctCount)}/${formatNum(total)}</div>
              <div class="quiz-score-pct">${formatNum(pct)}${isEn ? "%" : "٪"}</div>
            </div>
            <div class="quiz-result-title">${escapeHtml(resTitle)}</div>
            <div class="quiz-result-sub">${escapeHtml(resSub)}</div>
            <div class="quiz-result-stats">
              <div class="quiz-result-stat correct">
                <strong>${formatNum(correctCount)}</strong>
                <span>${escapeHtml(t("quizStatCorrectLabel"))}</span>
              </div>
              <div class="quiz-result-stat wrong">
                <strong>${formatNum(wrongCount)}</strong>
                <span>${escapeHtml(t("quizStatWrongLabel"))}</span>
              </div>
              <div class="quiz-result-stat best">
                <strong>${bestText}</strong>
                <span>${escapeHtml(t("quizStatBestLabel"))}</span>
              </div>
            </div>
            <div class="quiz-result-actions">
              <button type="button" class="quiz-nav-btn" onclick="quizShowSummary(${topic.id}, false)">
                ${escapeHtml(t("quizReviewAll"))}
              </button>
              ${wrongCount > 0 ? `
                <button type="button" class="quiz-nav-btn" onclick="quizReviewMistakes(${topic.id})">
                  ${escapeHtml(t("quizReviewMistakes"))} (${formatNum(wrongCount)})
                </button>
              ` : ""}
              <button type="button" class="quiz-nav-btn primary" onclick="restartTopicQuiz(${topic.id}, true)">
                ${escapeHtml(t("quizRestart"))}
              </button>
              ${passed && !isTopicDone ? `
                <button type="button" class="quiz-nav-btn success" onclick="quizMarkTopicDone(${topic.id})">
                  ✓ ${escapeHtml(t("quizMarkDoneBtn"))}
                </button>
              ` : ""}
              ${nextTopic ? `
                <button type="button" class="quiz-nav-btn" onclick="quizNextTopic(${topic.id})">
                  ${escapeHtml(t("quizNextTopicBtn"))}
                </button>
              ` : ""}
            </div>
          </div>
        `;
      } else {
        const rawQ = qs[curIdx];
        const qText = isEn ? rawQ[4] : rawQ[0];
        const qOpts = isEn ? rawQ[5] : rawQ[1];
        const correctIdx = rawQ[2];
        const qExp = isEn ? rawQ[6] : rawQ[3];
        const chosenIdx = entry.answers[curIdx];
        const isAnswered = chosenIdx !== undefined;
        const isUserCorrect = isAnswered && chosenIdx === correctIdx;
        const letters = t("quizOptionLetters");
        const optionOrders = getOrCreateOptionOrders(activeRoadmap, topic.id, entry);
        const perm = optionOrders[curIdx] || [0, 1, 2, 3];

        const optionsHtml = perm.map((origIdx, displayIdx) => {
          const optText = qOpts[origIdx];
          let cls = "";
          let mark = "";
          if (isAnswered) {
            if (origIdx === correctIdx) {
              cls = "is-correct";
              mark = "✓";
            } else if (origIdx === chosenIdx) {
              cls = "is-wrong";
              mark = "✕";
            } else {
              cls = "is-dimmed";
            }
          }
          return `
            <button
              type="button"
              class="quiz-option-btn ${cls}"
              data-opt="${origIdx}"
              data-slot="${displayIdx}"
              ${isAnswered ? "disabled" : `onclick="selectQuizOption(${topic.id}, ${curIdx}, ${origIdx})"`}
            >
              <span class="quiz-opt-letter">${escapeHtml(letters[displayIdx] || String(displayIdx + 1))}</span>
              <span class="quiz-opt-text">${escapeHtml(optText)}</span>
              ${mark ? `<span class="quiz-opt-mark" aria-hidden="true">${mark}</span>` : ""}
            </button>
          `;
        }).join("");

        const explanationHtml = isAnswered ? `
          <div class="quiz-explanation ${isUserCorrect ? "is-correct" : "is-wrong"}" id="quizExplanation">
            <div class="quiz-exp-title">${escapeHtml(t("quizExplanationTitle"))}</div>
            <div class="quiz-exp-text">${escapeHtml(qExp)}</div>
          </div>
        ` : "";

        const isLastQ = curIdx === total - 1;

        bodyHtml = `
          <div class="quiz-question-box">
            <div class="quiz-q-head">
              <span class="quiz-q-badge">${escapeHtml(t("quizQuestionCounter")(curIdx + 1, total))}</span>
              ${isAnswered ? `
                <span class="quiz-q-status ${isUserCorrect ? "correct" : "wrong"}">
                  ${escapeHtml(isUserCorrect ? t("quizCorrectTag") : t("quizWrongTag"))}
                </span>
              ` : ""}
            </div>
            <div class="quiz-question-text">${escapeHtml(qText)}</div>
          </div>

          <div class="quiz-options" role="group" aria-label="${escapeHtml(t("quizQuestionCounter")(curIdx + 1, total))}">
            ${optionsHtml}
          </div>

          ${explanationHtml}

          <div class="quiz-nav-footer">
            <div class="quiz-nav-group">
              <button
                type="button"
                class="quiz-nav-btn"
                id="quizPrevBtn"
                ${curIdx === 0 ? "disabled" : `onclick="quizStep(${topic.id}, -1)"`}
              >${escapeHtml(t("quizPrev"))}</button>
            </div>
            <div class="quiz-nav-group">
              ${isCompleted ? `
                <button
                  type="button"
                  class="quiz-nav-btn success"
                  id="quizSummaryBtn"
                  onclick="quizShowSummary(${topic.id}, true)"
                >${escapeHtml(t("quizViewResults"))}</button>
              ` : ""}
              ${!isLastQ ? `
                <button
                  type="button"
                  class="quiz-nav-btn primary"
                  id="quizNextBtn"
                  onclick="quizStep(${topic.id}, 1)"
                >${escapeHtml(t("quizNext"))}</button>
              ` : (!isCompleted ? `
                <button
                  type="button"
                  class="quiz-nav-btn primary"
                  id="quizNextBtn"
                  disabled
                >${escapeHtml(t("quizViewResults"))}</button>
              ` : "")}
            </div>
          </div>
        `;
      }

      return `
        <article class="quiz-card" id="quiz-topic-${topic.id}" style="--glow: ${topic.color}">
          <div class="quiz-header">
            <div class="quiz-title-wrap">
              <div class="neon-orb-badge">${topic.num}</div>
              <h2 class="fa-title">${escapeHtml(cardTitle)}</h2>
            </div>
            <div class="quiz-meta-bar">
              <span class="quiz-pill">${escapeHtml(t("quizQuestionCounter")(curIdx + 1, total))}</span>
              <span class="quiz-pill score">${escapeHtml(t("quizScorePill")(correctCount, answeredCount))}</span>
              ${answeredCount > 0 ? `
                <button type="button" class="quiz-icon-btn danger" onclick="restartTopicQuiz(${topic.id}, false)" title="${escapeHtml(t("quizRestart"))}">
                  ↻ ${escapeHtml(t("quizRestart"))}
                </button>
              ` : ""}
              <button type="button" class="quiz-icon-btn" onclick="closeQuizPanel()" title="${escapeHtml(activeFilter !== "quiz" && inlineQuizTopicId === topic.id ? t("quizBackToTopic") : t("quizClose"))}" aria-label="${escapeHtml(activeFilter !== "quiz" && inlineQuizTopicId === topic.id ? t("quizBackToTopic") : t("quizClose"))}">✕</button>
            </div>
          </div>

          <div class="quiz-progress-track" aria-hidden="true">
            <div class="quiz-progress-fill" style="width: ${progressPct}%"></div>
          </div>

          <div class="quiz-dots-row" aria-label="Questions">
            ${dotsHtml}
          </div>

          ${bodyHtml}
        </article>
      `;
    }

    function renderQuizOverview(list) {
      const isEn = currentLang === "en";
      let completedCount = 0;
      let pctSum = 0;

      const chipsHtml = list.map(topic => {
        const stats = getTopicQuizStats(activeRoadmap, topic.id, state.quizzes && state.quizzes[topic.id]);
        if (stats.isCompleted) {
          completedCount++;
          pctSum += stats.pct;
        }
        const labelTitle = isEn ? topic.enTopic : topic.faTitle;
        let stateClass = "";
        let badgeText = t("quizStartLabel");
        if (stats.isCompleted) {
          stateClass = stats.passed ? "passed" : "review";
          badgeText = `${formatNum(stats.correctCount)}/${formatNum(stats.total)}`;
        } else if (stats.answeredCount > 0) {
          stateClass = "in-progress";
          badgeText = `${formatNum(stats.answeredCount)}/${formatNum(stats.total)}`;
        }

        return `
          <button
            type="button"
            class="quiz-topic-chip ${stateClass}"
            style="--glow: ${topic.color}"
            onclick="selectSlice(${topic.id})"
          >
            <span class="quiz-chip-left">
              <span class="quiz-chip-num">${topic.num}</span>
              <span class="quiz-chip-title">${escapeHtml(labelTitle)}</span>
            </span>
            <span class="quiz-chip-badge">${escapeHtml(badgeText)}</span>
          </button>
        `;
      }).join("");

      const avgPct = completedCount > 0 ? Math.round(pctSum / completedCount) : null;

      return `
        <section class="quiz-overview-card" id="quizOverviewCard">
          <div class="quiz-overview-header">
            <div class="quiz-overview-title">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9 11l3 3L22 4"></path>
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
              </svg>
              ${escapeHtml(t("quizOverviewTitle"))}
            </div>
            <div class="quiz-overview-stats">
              <span class="quiz-stat-pill">${escapeHtml(t("quizStatCompleted")(completedCount, list.length))}</span>
              ${avgPct !== null ? `<span class="quiz-stat-pill success">${escapeHtml(t("quizStatAvg")(avgPct))}</span>` : ""}
            </div>
          </div>
          <div class="quiz-topic-grid">
            ${chipsHtml}
          </div>
        </section>
      `;
    }

    function renderCards() {
      const list = getFilteredTopics();
      const isTimeMode = activeFilter === "time";
      const isQuizMode = activeFilter === "quiz";

      if (list.length === 0) {
        roadmapGrid.innerHTML = `
          <div class="empty-state">
            ${escapeHtml(isTimeMode ? t("emptyTimeFilter") : t("emptyFilter"))}
          </div>
        `;
        if (summaryBox) {
          summaryBox.style.display = isTimeMode ? "none" : "";
        }
        return;
      }

      if (selectedTopicId !== null && !list.some(item => item.id === selectedTopicId)) {
        selectedTopicId = null;
        inlineQuizTopicId = null;
      }
      if (inlineQuizTopicId !== null && inlineQuizTopicId !== selectedTopicId) {
        inlineQuizTopicId = null;
      }

      const isEn = currentLang === "en";
      const cx = 210, cy = 210, innerR = 86, outerR = 188, labelR = 140;
      const totalMinutes = isTimeMode
        ? list.reduce((sum, item) => sum + getStudyMinutes(item.id), 0)
        : 0;
      const step = 360 / list.length;
      const gap = list.length > 1 ? 2.2 : 0;
      const minTimeSweep = list.length > 1 ? Math.min(12, 360 / list.length) : 360;
      const remainingSweep = Math.max(0, 360 - minTimeSweep * list.length);
      let currentAngle = 0;

      const formatSharePct = (mins) => {
        if (!totalMinutes) return isEn ? "0%" : "۰٪";
        const raw = (mins / totalMinutes) * 100;
        if (raw > 0 && raw < 1) return isEn ? "<1%" : "کمتر از ۱٪";
        const rounded = Math.round(raw);
        return isEn ? `${rounded}%` : `${toPersianDigits(rounded)}٪`;
      };

      let quizCompletedTopics = 0;
      let quizPctSum = 0;

      const slicesSvg = list.map((topic, idx) => {
        const isDone = state.done.includes(topic.id);
        const isSelected = selectedTopicId === topic.id;
        let startAngle, endAngle, sweep;

        if (isTimeMode && totalMinutes > 0) {
          const mins = getStudyMinutes(topic.id);
          sweep = minTimeSweep + (mins / totalMinutes) * remainingSweep;
          const sliceGap = list.length > 1 ? Math.min(2.2, sweep * 0.22) : 0;
          startAngle = currentAngle + sliceGap / 2;
          endAngle = currentAngle + sweep - sliceGap / 2;
          currentAngle += sweep;
        } else {
          sweep = step;
          startAngle = idx * step + gap / 2;
          endAngle = (idx + 1) * step - gap / 2;
        }

        const midAngle = (startAngle + endAngle) / 2;
        const pathD = describeDonutSlice(cx, cy, innerR, outerR, startAngle, endAngle);
        const labelTitle = isEn ? topic.enTopic : topic.faTitle;

        let sliceExtraClass = isDone ? "completed" : "";
        let extraDesc = isTimeMode
          ? ` (${getStudyLabel(topic.id)} • ${formatSharePct(getStudyMinutes(topic.id))})`
          : "";
        let subLabelText = "";

        if (isQuizMode) {
          const qStats = getTopicQuizStats(activeRoadmap, topic.id, state.quizzes && state.quizzes[topic.id]);
          sliceExtraClass = "";
          if (qStats.isCompleted) {
            quizCompletedTopics++;
            quizPctSum += qStats.pct;
            sliceExtraClass = qStats.passed ? "quiz-passed" : "quiz-review";
            subLabelText = `${qStats.correctCount}/${qStats.total}`;
            extraDesc = ` (${qStats.correctCount}/${qStats.total} • ${qStats.pct}%)`;
          } else if (qStats.answeredCount > 0) {
            sliceExtraClass = "quiz-progress";
            subLabelText = `${qStats.answeredCount}/${qStats.total}`;
            extraDesc = ` (${qStats.answeredCount}/${qStats.total})`;
          }
        }

        const hasSubLabel = isQuizMode && subLabelText && sweep >= 16;
        const labelPos = polarToCartesian(cx, cy, hasSubLabel ? 152 : labelR, midAngle);
        const subPos = hasSubLabel ? polarToCartesian(cx, cy, 121, midAngle) : null;

        return `
          <g
            class="wheel-slice ${sliceExtraClass} ${!isTimeMode && isSelected ? "selected" : ""}"
            data-id="${topic.id}"
            style="--glow: ${topic.color}${isTimeMode ? "; cursor: default" : ""}"
            ${isTimeMode ? "" : `onclick="selectSlice(${topic.id})" role="button" tabindex="0"`}
            aria-label="${topic.num} - ${escapeHtml(labelTitle)}${escapeHtml(extraDesc)}"
          >
            <title>${topic.num} - ${escapeHtml(labelTitle)}${escapeHtml(extraDesc)}</title>
            <path class="slice-path" d="${pathD}"></path>
            ${sweep >= 10 ? `<text class="slice-num" x="${labelPos.x.toFixed(1)}" y="${labelPos.y.toFixed(1)}">${topic.num}</text>` : ""}
            ${hasSubLabel ? `<text class="slice-sub" x="${subPos.x.toFixed(1)}" y="${subPos.y.toFixed(1)}">${subLabelText}</text>` : ""}
          </g>
        `;
      }).join("");

      const selectedTopic = isTimeMode ? null : (list.find(item => item.id === selectedTopicId) || null);

      const selectedTimeSub = (selectedTopic && isTimeMode && totalMinutes > 0)
        ? `<div class="wheel-center-hint">${escapeHtml(getStudyLabel(selectedTopic.id))} • ${escapeHtml(formatSharePct(getStudyMinutes(selectedTopic.id)))}</div>`
        : "";

      const isInlineQuizActive = Boolean(selectedTopic && !isQuizMode && inlineQuizTopicId === selectedTopic.id);
      let selectedQuizSub = "";
      if (selectedTopic && (isQuizMode || isInlineQuizActive)) {
        const selStats = getTopicQuizStats(activeRoadmap, selectedTopic.id, state.quizzes && state.quizzes[selectedTopic.id]);
        selectedQuizSub = selStats.isCompleted
          ? `<div class="wheel-center-sub">${formatNum(selStats.correctCount)}/${formatNum(selStats.total)} (${formatNum(selStats.pct)}${isEn ? "%" : "٪"})</div>`
          : `<div class="wheel-center-sub">${formatNum(selStats.answeredCount)}/${formatNum(selStats.total)}</div>`;
      }

      const quizAvgCenter = quizCompletedTopics > 0
        ? `<div class="wheel-center-sub">${escapeHtml(t("quizCenterAvg")(Math.round(quizPctSum / quizCompletedTopics)))}</div>`
        : "";

      const centerHtml = selectedTopic
        ? `
            <div class="wheel-center" style="--center-glow: ${selectedTopic.color}">
              <div class="wheel-center-num">${selectedTopic.num}</div>
              <div class="wheel-center-title">${escapeHtml(isEn ? selectedTopic.enTopic : selectedTopic.faTitle)}</div>
              ${selectedTimeSub}${selectedQuizSub}
            </div>
          `
        : isTimeMode
          ? `
              <div class="wheel-center">
                <div class="wheel-center-num" style="font-size: 1.05rem; line-height: 1.4;">${escapeHtml(formatTotalStudyTime(totalMinutes))}</div>
                <div class="wheel-center-hint">${isEn ? "Total study time" : "مجموع زمان مطالعه"}</div>
              </div>
            `
          : isQuizMode
            ? `
                <div class="wheel-center">
                  <div class="wheel-center-num">${formatNum(quizCompletedTopics)}/${formatNum(TOPICS.length)}</div>
                  ${quizAvgCenter}
                  <div class="wheel-center-hint">${escapeHtml(t("quizCenterHint"))}</div>
                </div>
              `
            : `
                <div class="wheel-center">
                  <div class="wheel-center-num">${state.done.length}/${TOPICS.length}</div>
                  <div class="wheel-center-hint">${isEn ? "Click a slice" : "روی یک اسلایس کلیک کنید"}</div>
                </div>
              `;

      let detailHtml = "";

      if (selectedTopic && (isQuizMode || isInlineQuizActive)) {
        detailHtml = renderQuizPanel(selectedTopic);
      } else if (selectedTopic) {
        const topic = selectedTopic;
        const isDone = state.done.includes(topic.id);
        const noteVal = state.notes[topic.id] || "";
        const hasNote = noteVal.trim().length > 0;
        const googleUrl = `https://www.google.com/search?q=${encodeURIComponent(topic.enTopic)}`;
        const cardTitle = isEn ? topic.enTopic : topic.faTitle;
        const cardDesc = isEn ? topic.enSummary : topic.faDesc;
        const qStats = getTopicQuizStats(activeRoadmap, topic.id, state.quizzes && state.quizzes[topic.id]);
        let topicQuizHtml = "";
        if (qStats.total > 0) {
          let qStateClass = "";
          let qStatusText = t("topicQuizCount")(qStats.total);
          let qBtnLabel = t("topicQuizStartBtn");
          if (qStats.isCompleted) {
            qStateClass = qStats.passed ? "passed" : "review";
            qStatusText = t("topicQuizCompleted")(qStats.correctCount, qStats.total, qStats.pct);
            qBtnLabel = t("topicQuizReviewBtn");
          } else if (qStats.answeredCount > 0) {
            qStateClass = "in-progress";
            qStatusText = t("topicQuizInProgress")(qStats.answeredCount, qStats.total);
            qBtnLabel = t("topicQuizContinueBtn");
          }
          topicQuizHtml = `
              <div class="topic-quiz-section ${qStateClass}" id="topic-quiz-${topic.id}">
                <div class="topic-quiz-info">
                  <span class="topic-quiz-label">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M9 11l3 3L22 4"></path>
                      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                    </svg>
                    ${escapeHtml(t("topicQuizLabel"))}
                  </span>
                  <span class="topic-quiz-status ${qStateClass}">${escapeHtml(qStatusText)}</span>
                </div>
                <button
                  type="button"
                  class="topic-quiz-btn"
                  onclick="openTopicQuiz(${topic.id})"
                >
                  <span>${escapeHtml(qBtnLabel)}</span>
                  <span aria-hidden="true">${isEn ? "→" : "←"}</span>
                </button>
              </div>`;
        }

        const enActionsHtml = `
                <div class="en-actions">
                  <button
                    class="mini-action"
                    onclick="copyTopic('${topic.enTopic.replace(/'/g, "\\'")}')"
                    title="${escapeHtml(t("copyTitle"))}"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <rect x="9" y="9" width="13" height="13" rx="2"></rect>
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                    </svg>
                  </button>
                  <a
                    class="mini-action"
                    href="${googleUrl}"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="${escapeHtml(t("searchTitle"))}"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="11" cy="11" r="8"></circle>
                      <path d="m21 21-4.35-4.35"></path>
                    </svg>
                  </a>
                </div>`;

        const secondaryPanel = isEn
          ? `
              <div class="en-actions-bar">
                <span class="en-actions-label">${escapeHtml(topic.enTopic)}</span>
                ${enActionsHtml}
              </div>
            `
          : `
              <div class="en-panel">
                <div class="en-top-row">
                  <div class="en-topic">${escapeHtml(topic.enTopic)}</div>
                  ${enActionsHtml}
                </div>
                <div class="en-summary">${escapeHtml(topic.enSummary)}</div>
              </div>
            `;

        detailHtml = `
          <article
            class="topic-card ${isDone ? "completed" : ""} expanded"
            id="topic-${topic.id}"
            style="--glow: ${topic.color}"
            onmousemove="handleCardMouse(event, this)"
          >
            <div class="card-header" style="cursor: default">
              <div class="title-area">
                <div class="neon-orb-badge">${topic.num}</div>
                <h2 class="fa-title">${escapeHtml(cardTitle)}</h2>
              </div>

              <div class="header-controls">
                <button
                  class="check-btn"
                  onclick="event.stopPropagation(); toggleTopic(${topic.id})"
                  title="${escapeHtml(isDone ? t("markUndone") : t("markDone"))}"
                  aria-pressed="${isDone}"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </button>
              </div>
            </div>

            <div class="card-details">
              <p class="fa-desc">${escapeHtml(cardDesc)}</p>

              ${secondaryPanel}

              <div class="note-drawer open" id="note-drawer-${topic.id}">
                <textarea
                  placeholder="${escapeHtml(t("notePlaceholder"))}"
                  oninput="saveNote(${topic.id}, this.value)"
                >${escapeHtml(noteVal)}</textarea>
              </div>
              ${topicQuizHtml}
              <div class="study-time-section" id="study-time-${topic.id}">
                <div class="study-time-header">
                  <span class="study-time-label">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <circle cx="12" cy="12" r="10"></circle>
                      <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                    ${escapeHtml(t("studyTimeLabel"))}
                  </span>
                </div>
                <div class="study-time-options">
                  ${t("studyTimeOptions").map(opt => `
                    <button
                      type="button"
                      class="study-time-btn ${state.studyTimes[topic.id] === opt.key ? "active" : ""}"
                      data-time="${opt.key}"
                      onclick="setStudyTime(${topic.id}, '${opt.key}')"
                    >${escapeHtml(opt.label)}</button>
                  `).join("")}
                </div>
              </div>

              <div class="card-footer">
                <span class="status-label">
                  ${isDone ? t("statusDone") : t("statusTodo")}
                </span>
                <button
                  class="note-toggle ${hasNote ? "has-note" : ""}"
                  id="note-btn-${topic.id}"
                  onclick="toggleNote(${topic.id})"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 20h9"></path>
                    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
                  </svg>
                  ${hasNote ? t("viewNote") : t("addNote")}
                </button>
              </div>
            </div>
          </article>
        `;
      }

      let studyChartHtml = "";
      if (isTimeMode && totalMinutes > 0) {
        const sortedByTime = [...list].sort((a, b) => getStudyMinutes(b.id) - getStudyMinutes(a.id));
        const maxMinutes = getStudyMinutes(sortedByTime[0].id) || 1;
        studyChartHtml = `
          <section class="study-chart-card">
            <div class="study-chart-header">
              <div class="study-chart-title">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="18" y1="20" x2="18" y2="10"></line>
                  <line x1="12" y1="20" x2="12" y2="4"></line>
                  <line x1="6" y1="20" x2="6" y2="14"></line>
                </svg>
                ${escapeHtml(t("studyChartTitle"))}
              </div>
              <span class="study-chart-total">${escapeHtml(formatTotalStudyTime(totalMinutes))}</span>
            </div>
            <div class="study-chart-list">
              ${sortedByTime.map(topic => {
                const mins = getStudyMinutes(topic.id);
                const barWidth = Math.max(4, Math.round((mins / maxMinutes) * 100));
                const isSelected = selectedTopicId === topic.id;
                const labelTitle = isEn ? topic.enTopic : topic.faTitle;
                return `
                  <div
                    class="study-chart-row"
                    style="--glow: ${topic.color}; cursor: default"
                  >
                    <div class="study-chart-row-top">
                      <div class="study-chart-topic">
                        <span class="study-chart-num">${topic.num}</span>
                        <span class="study-chart-name">${escapeHtml(labelTitle)}</span>
                      </div>
                      <span class="study-chart-meta">${escapeHtml(getStudyLabel(topic.id))} • ${escapeHtml(formatSharePct(mins))}</span>
                    </div>
                    <div class="study-chart-track">
                      <div class="study-chart-fill" style="width: ${barWidth}%"></div>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          </section>
        `;
      }

      const quizOverviewHtml = (isQuizMode && !selectedTopic) ? renderQuizOverview(list) : "";
      const wheelAria = activeRoadmap === "linux-basic"
        ? (isEn ? "Basic Linux Wheel" : "دایره سرفصل‌های لینوکس پایه")
        : (isEn ? "Basic Networking Wheel" : "دایره سرفصل‌های شبکه پایه");

      roadmapGrid.innerHTML = `
        <div class="wheel-stage">
          <svg class="wheel-svg" viewBox="0 0 420 420" role="img" aria-label="${wheelAria}">
            ${slicesSvg}
          </svg>
          ${centerHtml}
        </div>
        ${detailHtml ? `<div class="slice-detail-wrap" id="sliceDetailWrap">${detailHtml}</div>` : ""}
        ${studyChartHtml}
        ${quizOverviewHtml}
      `;

      if (summaryBox) {
        summaryBox.style.display = (selectedTopic || isTimeMode || isQuizMode) ? "none" : "";
      }
    }

    function ensureTopicQuizState(topicId) {
      if (!state.quizzes || typeof state.quizzes !== "object") {
        state.quizzes = {};
      }
      const qs = getQuizQuestions(activeRoadmap, topicId);
      const normalized = normalizeQuizEntry(state.quizzes[topicId], qs.length);
      if (qs.length > 0 && !normalized.optionOrders) {
        normalized.optionOrders = getOrCreateOptionOrders(activeRoadmap, topicId, normalized);
      }
      state.quizzes[topicId] = normalized;
      return { entry: normalized, qs };
    }

    window.selectQuizOption = function(topicId, qIdx, optIdx) {
      const { entry, qs } = ensureTopicQuizState(topicId);
      if (qIdx < 0 || qIdx >= qs.length || optIdx < 0 || optIdx > 3) return;
      if (entry.answers[qIdx] !== undefined) return;

      entry.answers[qIdx] = optIdx;
      entry.currentIndex = qIdx;

      const stats = getTopicQuizStats(activeRoadmap, topicId, entry);
      if (stats.isCompleted) {
        entry.attempts = (entry.attempts || 0) + 1;
        entry.bestScore = entry.bestScore !== null
          ? Math.max(entry.bestScore, stats.correctCount)
          : stats.correctCount;
      }

      saveState();
      updateProgressHUD();
      renderCards();
    };

    window.quizStep = function(topicId, delta) {
      const { entry, qs } = ensureTopicQuizState(topicId);
      if (!qs.length) return;
      entry.currentIndex = Math.max(0, Math.min(qs.length - 1, entry.currentIndex + delta));
      entry.showSummary = false;
      saveState();
      renderCards();
    };

    window.quizGoTo = function(topicId, idx) {
      const { entry, qs } = ensureTopicQuizState(topicId);
      if (!qs.length) return;
      entry.currentIndex = Math.max(0, Math.min(qs.length - 1, idx));
      entry.showSummary = false;
      saveState();
      renderCards();
    };

    window.quizShowSummary = function(topicId, show) {
      const { entry, qs } = ensureTopicQuizState(topicId);
      if (!qs.length) return;
      entry.showSummary = Boolean(show);
      saveState();
      renderCards();
    };

    window.quizReviewMistakes = function(topicId) {
      const { entry, qs } = ensureTopicQuizState(topicId);
      if (!qs.length) return;
      const firstWrong = qs.findIndex((q, idx) => entry.answers[idx] !== undefined && entry.answers[idx] !== q[2]);
      entry.currentIndex = firstWrong >= 0 ? firstWrong : 0;
      entry.showSummary = false;
      saveState();
      renderCards();
    };

    window.restartTopicQuiz = function(topicId, skipConfirm = false) {
      const { entry, qs } = ensureTopicQuizState(topicId);
      if (!qs.length) return;
      const hasProgress = Object.keys(entry.answers).length > 0;
      if (!skipConfirm && hasProgress && !confirm(t("quizConfirmRestart"))) {
        return;
      }
      const prevBest = entry.bestScore;
      const prevAttempts = entry.attempts || 0;
      const cacheKey = `${activeRoadmap}:${topicId}`;
      const prevOrders = entry.optionOrders || quizSessionOrders[cacheKey] || null;
      let freshOrders = generateBalancedOptionOrders(qs);
      if (prevOrders && prevOrders.length > 0 && freshOrders.length > 0) {
        for (let retry = 0; retry < 6; retry++) {
          const sameFirst = freshOrders[0].every((val, i) => val === prevOrders[0][i]);
          if (!sameFirst) break;
          freshOrders = generateBalancedOptionOrders(qs);
        }
      }
      quizSessionOrders[cacheKey] = freshOrders;
      state.quizzes[topicId] = {
        answers: {},
        currentIndex: 0,
        showSummary: false,
        bestScore: prevBest,
        attempts: prevAttempts,
        optionOrders: freshOrders
      };
      saveState();
      updateProgressHUD();
      renderCards();
      showToast(t("toastQuizRestarted"));
    };

    window.quizMarkTopicDone = function(topicId) {
      if (!state.done.includes(topicId)) {
        state.done.push(topicId);
        const topic = TOPICS.find(item => item.id === topicId);
        if (topic) {
          showToast(t("toastDone")(currentLang === "en" ? topic.enTopic : topic.faTitle));
        }
        saveState();
        updateProgressHUD();
        renderCards();
      }
    };

    window.openTopicQuiz = function(topicId) {
      selectedTopicId = topicId;
      inlineQuizTopicId = activeFilter === "quiz" ? null : topicId;
      renderCards();
    };

    window.quizNextTopic = function(currentId) {
      const idx = TOPICS.findIndex(item => item.id === currentId);
      if (idx >= 0 && idx + 1 < TOPICS.length) {
        const nextId = TOPICS[idx + 1].id;
        selectedTopicId = nextId;
        if (inlineQuizTopicId !== null) {
          inlineQuizTopicId = nextId;
        }
        renderCards();
      }
    };

    window.closeQuizPanel = function() {
      if (activeFilter !== "quiz" && inlineQuizTopicId !== null) {
        inlineQuizTopicId = null;
        renderCards();
        return;
      }
      selectedTopicId = null;
      inlineQuizTopicId = null;
      renderCards();
    };

    window.selectSlice = function(id) {
      if (activeFilter === "time") return;
      inlineQuizTopicId = null;
      selectedTopicId = (selectedTopicId === id) ? null : id;
      renderCards();
    };

    let cardMouseRaf = 0;
    let pendingCardMouse = null;
    window.handleCardMouse = function(e, card) {
      pendingCardMouse = { card, x: e.clientX, y: e.clientY };
      if (cardMouseRaf) return;
      cardMouseRaf = requestAnimationFrame(() => {
        cardMouseRaf = 0;
        if (!pendingCardMouse) return;
        const { card: targetCard, x, y } = pendingCardMouse;
        pendingCardMouse = null;
        const rect = targetCard.getBoundingClientRect();
        targetCard.style.setProperty("--mx", (x - rect.left) + "px");
        targetCard.style.setProperty("--my", (y - rect.top) + "px");
      });
    };

    window.toggleTopic = function(id) {
      const idx = state.done.indexOf(id);
      if (idx > -1) {
        state.done.splice(idx, 1);
      } else {
        state.done.push(id);
        const topic = TOPICS.find(item => item.id === id);
        showToast(t("toastDone")(currentLang === "en" ? topic.enTopic : topic.faTitle));
      }
      saveState();
      updateProgressHUD();
      renderCards();
    };

    window.copyTopic = function(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          showToast(t("toastCopied"));
        }).catch(() => fallbackCopy(text));
      } else {
        fallbackCopy(text);
      }
    };

    function fallbackCopy(text) {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(t("toastCopied"));
    }

    window.toggleNote = function(id) {
      const drawer = document.getElementById(`note-drawer-${id}`);
      if (drawer) {
        drawer.classList.toggle("open");
        if (drawer.classList.contains("open")) {
          drawer.querySelector("textarea").focus();
        }
      }
    };

    window.saveNote = function(id, value) {
      state.notes[id] = value;
      saveState();
      const btn = document.getElementById(`note-btn-${id}`);
      if (btn) {
        const hasNote = value.trim().length > 0;
        if (btn.classList.contains("has-note") !== hasNote) {
          btn.classList.toggle("has-note", hasNote);
          btn.lastChild.textContent = " " + (hasNote ? t("viewNote") : t("addNote"));
        }
      }
    };

    window.setStudyTime = function(id, key) {
      if (!state.studyTimes) state.studyTimes = {};
      if (state.studyTimes[id] === key) {
        delete state.studyTimes[id];
      } else {
        state.studyTimes[id] = key;
      }
      saveState();
      updateProgressHUD();
      if (activeFilter === "time") {
        renderCards();
        return;
      }
      const container = document.getElementById(`study-time-${id}`);
      if (container) {
        container.querySelectorAll(".study-time-btn").forEach(btn => {
          btn.classList.toggle("active", btn.dataset.time === state.studyTimes[id]);
        });
      }
    };

    // Filters
    filterBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        const nextFilter = btn.dataset.filter;
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        if (activeFilter !== nextFilter) {
          selectedTopicId = null;
          inlineQuizTopicId = null;
        } else if (nextFilter === "quiz") {
          inlineQuizTopicId = null;
        }
        activeFilter = nextFilter;
        renderCards();
      });
    });

    // Reset Progress
    resetBtn.addEventListener("click", () => {
      if (state.done.length === 0) {
        showToast(t("toastNoDone"));
        return;
      }
      if (confirm(t("confirmReset"))) {
        state.done = [];
        saveState();
        updateProgressHUD();
        renderCards();
        showToast(t("toastReset"));
      }
    });

    // Interactive Network Mesh Background
    let activeThemeAccentRgb = "0, 245, 255";
    function syncThemeAccentRgb() {
      const rgb = getComputedStyle(document.body).getPropertyValue("--theme-accent-rgb").trim();
      if (rgb) activeThemeAccentRgb = rgb;
    }

    (function initNetworkCanvas() {
      const canvas = document.getElementById("netCanvas");
      const ctx = canvas.getContext("2d");
      let w, h, nodes = [];
      let rafId = 0;
      let resizeTimer = 0;
      const mouse = { x: -9999, y: -9999 };
      const palette = ["#00f5ff", "#6366f1", "#a855f7", "#ec4899", "#10b981", "#f59e0b"];
      const LINK_DIST = 145;
      const LINK_DIST_SQ = LINK_DIST * LINK_DIST;
      const MOUSE_DIST = 160;
      const MOUSE_DIST_SQ = MOUSE_DIST * MOUSE_DIST;

      function resize() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
        const count = Math.min(54, Math.floor((w * h) / 26000));
        nodes = Array.from({ length: count }, (_, i) => ({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.38,
          vy: (Math.random() - 0.5) * 0.38,
          r: Math.random() * 1.8 + 1,
          color: palette[i % palette.length]
        }));
      }

      window.addEventListener("resize", () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(resize, 120);
      });
      window.addEventListener("mousemove", e => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      });

      function draw() {
        if (document.hidden) {
          rafId = 0;
          return;
        }
        ctx.clearRect(0, 0, w, h);

        // Update positions and draw links
        ctx.lineWidth = 0.8;
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0 || n.y > h) n.vy *= -1;

          for (let j = i + 1; j < nodes.length; j++) {
            const m = nodes[j];
            const dx = n.x - m.x;
            const dy = n.y - m.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < LINK_DIST_SQ) {
              const dist = Math.sqrt(distSq);
              ctx.beginPath();
              ctx.strokeStyle = `rgba(148, 163, 184, ${(1 - dist / LINK_DIST) * 0.14})`;
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(m.x, m.y);
              ctx.stroke();
            }
          }

          // Subtle mouse link
          const mdx = n.x - mouse.x;
          const mdy = n.y - mouse.y;
          const mdSq = mdx * mdx + mdy * mdy;
          if (mdSq < MOUSE_DIST_SQ) {
            const md = Math.sqrt(mdSq);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${activeThemeAccentRgb}, ${(1 - md / MOUSE_DIST) * 0.28})`;
            ctx.lineWidth = 1;
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
            ctx.lineWidth = 0.8;
          }
        }

        // Draw glowing nodes in a single shadowBlur pass
        ctx.shadowBlur = 10;
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fillStyle = n.color;
          ctx.shadowColor = n.color;
          ctx.fill();
        }
        ctx.shadowBlur = 0;

        rafId = requestAnimationFrame(draw);
      }

      document.addEventListener("visibilitychange", () => {
        if (!document.hidden && !rafId) {
          rafId = requestAnimationFrame(draw);
        }
      });

      resize();
      draw();
    })();

    // Multi-page Router
    const VALID_VIEWS = [
      "home",
      "network", "network-basic", "network-intermediate", "network-advanced",
      "linux", "linux-basic", "linux-intermediate", "linux-advanced"
    ];

    function syncRoadmapChrome() {
      const cfg = ROADMAP_CONFIG[activeRoadmap];
      const {
        backBtn, crumbParent, tabBasic, tabInter, tabAdv,
        heroPill, heroTitle, completeTitle, completeSub, summaryTitle, summaryText
      } = roadmapChromeEls;

      if (backBtn) backBtn.setAttribute("onclick", `navigateTo('${cfg.parentView}')`);
      if (crumbParent) {
        crumbParent.setAttribute("onclick", `navigateTo('${cfg.parentView}')`);
        crumbParent.textContent = t(cfg.parentLabelKey);
      }
      if (tabBasic) tabBasic.setAttribute("onclick", `navigateTo('${cfg.tabViews.basic}')`);
      if (tabInter) tabInter.setAttribute("onclick", `navigateTo('${cfg.tabViews.inter}')`);
      if (tabAdv) tabAdv.setAttribute("onclick", `navigateTo('${cfg.tabViews.adv}')`);
      if (heroPill) heroPill.textContent = t(cfg.heroPillKey);
      if (heroTitle) heroTitle.textContent = t(cfg.heroTitleKey);
      if (completeTitle) completeTitle.textContent = t(cfg.completeTitleKey);
      if (completeSub) completeSub.textContent = t(cfg.completeSubKey);
      if (summaryTitle) summaryTitle.textContent = t(cfg.summaryTitleKey);
      if (summaryText) summaryText.textContent = t(cfg.summaryTextKey);
    }

    function setActiveRoadmap(roadmapKey) {
      if (!ROADMAP_CONFIG[roadmapKey]) return;
      if (activeRoadmap !== roadmapKey) {
        activeRoadmap = roadmapKey;
        TOPICS = ROADMAP_CONFIG[activeRoadmap].topics;
        state = states[activeRoadmap];
        selectedTopicId = null;
        inlineQuizTopicId = null;
        activeFilter = "all";
        filterBtns.forEach(b => {
          b.classList.toggle("active", b.dataset.filter === "all");
        });
      }
      syncRoadmapChrome();
      updateProgressHUD();
      renderCards();
    }

    window.navigateTo = function (viewId, updateHash = true) {
      const target = VALID_VIEWS.includes(viewId) ? viewId : "home";
      const isLinuxView = target === "linux" || target.startsWith("linux-");
      if (isLinuxView) {
        document.body.dataset.theme = "linux";
      } else {
        delete document.body.dataset.theme;
      }
      syncThemeAccentRgb();

      if (target === "network-basic" || target === "linux-basic") {
        setActiveRoadmap(target);
      }
      const domViewId = target === "linux-basic" ? "view-network-basic" : `view-${target}`;
      viewPages.forEach(el => {
        el.classList.toggle("active", el.id === domViewId);
      });
      if (updateHash && window.location.hash !== `#${target}`) {
        window.location.hash = target;
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    };

    window.addEventListener("hashchange", () => {
      const hashView = window.location.hash.replace(/^#/, "");
      window.navigateTo(hashView || "home", false);
    });

    // Settings Dropdown & Language Switcher
    const settingsWidget = document.getElementById("settingsWidget");
    const settingsTrigger = document.getElementById("settingsTrigger");
    const exportBackupBtn = document.getElementById("exportBackupBtn");
    const importBackupBtn = document.getElementById("importBackupBtn");
    const importBackupInput = document.getElementById("importBackupInput");

    function buildBackupPayload() {
      const now = new Date();
      const exportedDate = now.toISOString().slice(0, 10);
      const summary = {};
      const completedTasks = {};
      const studyTimes = {};
      const notes = {};
      const quizzes = {};

      Object.keys(ROADMAP_CONFIG).forEach((roadmapKey) => {
        const cfg = ROADMAP_CONFIG[roadmapKey];
        const st = states[roadmapKey] || { done: [], notes: {}, studyTimes: {}, quizzes: {} };
        const topicMap = new Map(cfg.topics.map(item => [item.id, item]));

        const doneItems = [...new Set(st.done || [])]
          .filter(id => topicMap.has(id))
          .sort((a, b) => a - b)
          .map(id => {
            const topic = topicMap.get(id);
            return {
              id,
              titleFa: topic.faTitle,
              titleEn: topic.enTopic
            };
          });

        const timeItems = Object.entries(st.studyTimes || {})
          .map(([idStr, timeKey]) => ({ id: Number(idStr), timeKey }))
          .filter(({ id, timeKey }) => topicMap.has(id) && STUDY_TIME_MINUTES[timeKey])
          .sort((a, b) => a.id - b.id)
          .map(({ id, timeKey }) => {
            const topic = topicMap.get(id);
            const optFa = I18N.fa.studyTimeOptions.find(o => o.key === timeKey);
            const optEn = I18N.en.studyTimeOptions.find(o => o.key === timeKey);
            return {
              id,
              titleFa: topic.faTitle,
              titleEn: topic.enTopic,
              timeKey,
              labelFa: optFa ? optFa.label : timeKey,
              labelEn: optEn ? optEn.label : timeKey,
              minutes: STUDY_TIME_MINUTES[timeKey]
            };
          });

        const noteItems = Object.entries(st.notes || {})
          .map(([idStr, noteText]) => ({ id: Number(idStr), note: typeof noteText === "string" ? noteText : "" }))
          .filter(({ id, note }) => topicMap.has(id) && note.trim().length > 0)
          .sort((a, b) => a.id - b.id)
          .map(({ id, note }) => {
            const topic = topicMap.get(id);
            return {
              id,
              titleFa: topic.faTitle,
              titleEn: topic.enTopic,
              note
            };
          });

        const quizItems = Object.entries(st.quizzes || {})
          .map(([idStr, entry]) => ({ id: Number(idStr), entry }))
          .filter(({ id }) => topicMap.has(id))
          .sort((a, b) => a.id - b.id)
          .map(({ id, entry }) => {
            const topic = topicMap.get(id);
            const qStats = getTopicQuizStats(roadmapKey, id, entry);
            return {
              id,
              titleFa: topic.faTitle,
              titleEn: topic.enTopic,
              answeredCount: qStats.answeredCount,
              correctCount: qStats.correctCount,
              totalQuestions: qStats.total,
              bestScore: qStats.bestScore,
              attempts: qStats.attempts,
              currentIndex: qStats.entry.currentIndex,
              showSummary: qStats.entry.showSummary,
              answers: qStats.entry.answers,
              ...(qStats.entry.optionOrders ? { optionOrders: qStats.entry.optionOrders } : {})
            };
          })
          .filter(item => item.answeredCount > 0 || item.bestScore !== null || item.attempts > 0);

        const completedQuizItems = quizItems.filter(item => item.totalQuestions > 0 && item.answeredCount === item.totalQuestions);
        const totalMinutes = timeItems.reduce((acc, item) => acc + item.minutes, 0);

        summary[roadmapKey] = {
          completedCount: doneItems.length,
          totalTopics: cfg.topics.length,
          studyTimeEntriesCount: timeItems.length,
          totalStudyMinutes: totalMinutes,
          notesCount: noteItems.length,
          quizzesCompletedCount: completedQuizItems.length,
          quizzesAttemptedCount: quizItems.length
        };
        completedTasks[roadmapKey] = doneItems;
        studyTimes[roadmapKey] = timeItems;
        notes[roadmapKey] = noteItems;
        quizzes[roadmapKey] = quizItems;
      });

      return {
        meta: {
          app: "Learning Roadmap (Networking & Linux)",
          formatVersion: 2,
          exportedAt: now.toISOString(),
          exportedDate
        },
        settings: {
          language: currentLang
        },
        summary,
        completedTasks,
        studyTimes,
        notes,
        quizzes
      };
    }

    function exportBackup() {
      const payload = buildBackupPayload();
      const jsonText = JSON.stringify(payload, null, 2);
      const blob = new Blob([jsonText], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `roadmap-backup-${payload.meta.exportedDate}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      settingsWidget.classList.remove("open");
      settingsTrigger.setAttribute("aria-expanded", "false");
      showToast(t("toastExported"));
    }

    function importBackupData(data) {
      if (!data || typeof data !== "object") {
        throw new Error("Invalid backup object");
      }
      const hasKnownSection = Boolean(
        data.completedTasks || data.studyTimes || data.notes || data.quizzes || data.settings
      );
      if (!hasKnownSection) {
        throw new Error("No recognized backup sections");
      }

      Object.keys(quizSessionOrders).forEach(k => delete quizSessionOrders[k]);

      Object.keys(ROADMAP_CONFIG).forEach((roadmapKey) => {
        const cfg = ROADMAP_CONFIG[roadmapKey];
        const validIds = new Set(cfg.topics.map(item => item.id));
        const nextState = { done: [], notes: {}, studyTimes: {}, quizzes: {} };

        // 1. Completed tasks
        const rawDone = data.completedTasks && data.completedTasks[roadmapKey];
        if (Array.isArray(rawDone)) {
          const doneSet = new Set();
          rawDone.forEach(entry => {
            const id = typeof entry === "object" && entry !== null ? Number(entry.id) : Number(entry);
            if (validIds.has(id)) doneSet.add(id);
          });
          nextState.done = [...doneSet].sort((a, b) => a - b);
        }

        // 2. Study times
        const rawTimes = data.studyTimes && data.studyTimes[roadmapKey];
        if (Array.isArray(rawTimes)) {
          rawTimes.forEach(entry => {
            if (!entry || typeof entry !== "object") return;
            const id = Number(entry.id);
            const timeKey = entry.timeKey;
            if (validIds.has(id) && STUDY_TIME_MINUTES[timeKey]) {
              nextState.studyTimes[id] = timeKey;
            }
          });
        } else if (rawTimes && typeof rawTimes === "object") {
          Object.entries(rawTimes).forEach(([idStr, timeKey]) => {
            const id = Number(idStr);
            if (validIds.has(id) && STUDY_TIME_MINUTES[timeKey]) {
              nextState.studyTimes[id] = timeKey;
            }
          });
        }

        // 3. Notes
        const rawNotes = data.notes && data.notes[roadmapKey];
        if (Array.isArray(rawNotes)) {
          rawNotes.forEach(entry => {
            if (!entry || typeof entry !== "object") return;
            const id = Number(entry.id);
            const note = typeof entry.note === "string" ? entry.note : "";
            if (validIds.has(id) && note.trim().length > 0) {
              nextState.notes[id] = note;
            }
          });
        } else if (rawNotes && typeof rawNotes === "object") {
          Object.entries(rawNotes).forEach(([idStr, note]) => {
            const id = Number(idStr);
            if (validIds.has(id) && typeof note === "string" && note.trim().length > 0) {
              nextState.notes[id] = note;
            }
          });
        }

        // 4. Quizzes
        const rawQuizzes = data.quizzes && data.quizzes[roadmapKey];
        if (rawQuizzes) {
          nextState.quizzes = normalizeQuizzesMap(rawQuizzes, roadmapKey);
        }

        states[roadmapKey] = nextState;
        try {
          localStorage.setItem(cfg.storageKey, JSON.stringify(nextState));
        } catch (e) {}
      });

      state = states[activeRoadmap];

      if (data.settings && (data.settings.language === "fa" || data.settings.language === "en")) {
        window.setLanguage(data.settings.language);
      } else {
        updateProgressHUD();
        renderCards();
        closeSettingsMenu();
      }

      showToast(t("toastImported"));
    }

    function closeSettingsMenu() {
      settingsWidget.classList.remove("open");
      settingsTrigger.setAttribute("aria-expanded", "false");
    }

    exportBackupBtn.addEventListener("click", exportBackup);

    importBackupBtn.addEventListener("click", () => {
      importBackupInput.value = "";
      importBackupInput.click();
    });

    importBackupInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || ""));
          importBackupData(parsed);
        } catch (err) {
          showToast(t("toastImportError"));
        } finally {
          importBackupInput.value = "";
        }
      };
      reader.onerror = () => {
        showToast(t("toastImportError"));
        importBackupInput.value = "";
      };
      reader.readAsText(file, "utf-8");
    });

    settingsTrigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = settingsWidget.classList.toggle("open");
      settingsTrigger.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (e) => {
      if (!settingsWidget.contains(e.target)) {
        closeSettingsMenu();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeSettingsMenu();
      }
    });

    window.setLanguage = function (lang, skipRender = false) {
      currentLang = lang === "en" ? "en" : "fa";
      try {
        localStorage.setItem(LANG_STORAGE_KEY, currentLang);
      } catch (e) {}

      document.documentElement.lang = currentLang;
      document.documentElement.dir = currentLang === "en" ? "ltr" : "rtl";
      document.title = t("docTitle");

      i18nNodes.forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (I18N[currentLang][key] !== undefined) {
          el.textContent = I18N[currentLang][key];
        }
      });

      dirArrows.forEach(el => {
        el.textContent = currentLang === "en" ? "→" : "←";
      });

      langOptBtns.forEach(btn => {
        btn.classList.toggle("active", btn.dataset.lang === currentLang);
      });

      resetBtn.title = t("resetTooltip");

      if (!skipRender) {
        syncRoadmapChrome();
        updateProgressHUD();
        renderCards();
      }

      closeSettingsMenu();
    };

    // Initial render
    const initialView = window.location.hash.replace(/^#/, "");
    const willRenderOnNav = initialView === "network-basic" || initialView === "linux-basic";
    window.setLanguage(currentLang, willRenderOnNav);
    window.navigateTo(initialView || "home", false);
