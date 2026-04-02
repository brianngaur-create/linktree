/**
 * EDIT DATA ANDA DI SINI
 * Silakan ganti isi di bawah ini sesuai dengan profil Anda.
 */
const appData = {
    profile: {
        name: "KIDDON",
        bio: "FT AN FF BY KIDDON",
        avatar: "https://kommodo.ai/i/RjcwFEdYj9W1s7OTtjRa", // Ganti dengan URL foto Anda
        title: "Link Referral Saya"
    },
    links: [
        {
            title: "NOMOR WA 01",
            description: "KLIK DSINI",
            url: "https://wa.me//6283168530025",
            iconClass: "fa-solid fa-link",
            color: "bg-retro-primary",
            textColor: "text-white"
        },
        {
            title: "NOMOR WA 02",
            description: "KLIK DISINI",
            url: "https://wa.me//6285861737743",
            iconClass: "fa-solid fa-star",
            color: "bg-retro-secondary",
            textColor: "text-white"
        },
        {
            title: "GB 01",
            description: "KLIK DISINI",
            url: "https://chat.whatsapp.com/EYEArYq7xorL1a7j2jOalb?mode=gi_t gb1",
            iconClass: "fa-solid fa-bolt",
            color: "bg-retro-accent",
            textColor: "text-retro-dark"
        },
        {
            title: "GB 03",
            description: "KLIK DISINI",
            url: "https://chat.whatsapp.com/EDYS0q0SYqA2O7sZbp4TjR?mode=gi_t gb3",
            iconClass: "fa-solid fa-heart",
            color: "bg-white",
            textColor: "text-retro-dark"
        },
        title: "INFO FT CS KIDDON",
            description: "KLIK DISINI",
            url: "https://whatsapp.com/channel/0029Vb7j9V0DuMRorbNLqb0l",
            iconClass: "fa-solid fa-bolt",
            color: "bg-retro-primary",
            textColor: "text-white"
        {
        }
    ],
    socials: [
        { platform: "Instagram", url: "https://www.instagram.com/ftcskiddon?igsh=czE1dmc4ODU5czFq", iconClass: "fa-brands fa-instagram" },
        { platform: "TIKTOK", url: "https://www.tiktok.com/@kiddonslebew?_r=1&_t=ZS-95Axu2abLYi", iconClass: "fa-brands fa-tiktok" }
    ]
};

// ENGINE UTAMA - JANGAN DIUBAH KECUALI KAMU MENGERTI JS
document.title = appData.profile.title;
document.getElementById('profile-name').innerHTML = `${appData.profile.name} <i class="fa-solid fa-circle-check text-retro-primary text-[24px] ml-1"></i>`;
document.getElementById('profile-bio').innerHTML = `<i class="fa-solid fa-star text-retro-accent mr-1.5 animate-pulse"></i>${appData.profile.bio}`;
document.getElementById('profile-avatar').src = appData.profile.avatar;

const linksContainer = document.getElementById('links-container');
const socialsContainer = document.getElementById('socials-container');

// Render Icon Social Media
appData.socials.forEach(social => {
    const socialLnk = document.createElement('a');
    socialLnk.href = social.url;
    socialLnk.target = "_blank";
    socialLnk.rel = "noopener noreferrer";
    socialLnk.setAttribute('aria-label', `Kunjungi ${social.platform} saya`);
    socialLnk.className = "w-12 h-12 bg-white text-retro-dark retro-3d rounded-full hover:bg-gray-50 flex items-center justify-center group focus-visible:outline-none";
    socialLnk.innerHTML = `<i class="${social.iconClass} icon-animate text-xl"></i>`;
    socialsContainer.appendChild(socialLnk);
});

// Render Daftar Link
appData.links.forEach(link => {
    const mainBtn = document.createElement('a');
    mainBtn.href = link.url;
    mainBtn.target = "_blank";
    mainBtn.rel = "noopener noreferrer";
    mainBtn.className = `w-full min-h-[60px] p-[20px] ${link.color} ${link.textColor} retro-3d rounded-2xl flex items-center gap-4 no-underline group focus-visible:outline-none`;
    mainBtn.innerHTML = `
        <div class="w-12 h-12 bg-white text-retro-dark rounded-xl border-2 border-[#1A1A2E] shadow-[3px_3px_0px_#1A1A2E] group-hover:shadow-[4px_4px_0px_#1A1A2E] transition-shadow flex-shrink-0 flex items-center justify-center">
            <i class="${link.iconClass} icon-animate text-lg"></i>
        </div>
        <div class="flex flex-col text-left justify-center flex-grow">
            <span class="font-bold text-[18px] tracking-wide leading-tight">${link.title}</span>
            <span class="text-[14px] font-semibold mt-1 font-body leading-[1.4] opacity-90">${link.description}</span>
        </div>
    `;
    linksContainer.appendChild(mainBtn);
});

// Menghilangkan screen loading setelah halaman siap
window.addEventListener('load', () => {
    const loader = document.getElementById('page-loader');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            loader.style.visibility = 'hidden';
            setTimeout(() => loader.remove(), 500);
        }, 800);
    }
});