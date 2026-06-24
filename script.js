document.addEventListener("DOMContentLoaded", () => {
    // Fungsi untuk mengambil 4 file JSON sekaligus
    async function loadData() {
        try {
            const [profileRes, eduRes, expRes, projRes] = await Promise.all([
                fetch('data/profile.json'),
                fetch('data/education.json'),
                fetch('data/experience.json'),
                fetch('data/projects.json')
            ]);

            const profile = await profileRes.json();
            const education = await eduRes.json();
            const experience = await expRes.json();
            const projects = await projRes.json();

            renderProfile(profile);
            renderEducation(education);
            renderExperience(experience);
            // renderProjects(projects); // Hapus tanda '//' di depan jika bagian project di index.html sudah siap
            
        } catch (error) {
            console.error("Gagal memuat data JSON. Pastikan kamu menggunakan Live Server!", error);
        }
    }

    // Fungsi menyuntikkan data Profil
    function renderProfile(data) {
        const elName = document.getElementById("profile-name");
        const elDesc = document.getElementById("profile-description");
        const elPic = document.getElementById("profile-pic");
        
        if (elName) elName.textContent = data.name;
        if (elDesc) elDesc.textContent = data.description;
        if (elPic) elPic.src = data.profileImage;

        const skillsGrid = document.getElementById("skills-grid");
        if (skillsGrid && data.skills) {
            skillsGrid.innerHTML = data.skills.map(skill => 
                `<div class="skill-tag"><i class="${skill.icon}"></i> ${skill.name}</div>`
            ).join('');
        }
    }

    // Fungsi menyuntikkan data Pendidikan
    function renderEducation(data) {
        const eduList = document.getElementById("education-list");
        if (!eduList) return;
        
        eduList.innerHTML = data.map(item => `
            <div class="education-item">
                <h3>${item.university}</h3>
                <p><strong>${item.major}</strong></p>
                <span>${item.year}</span>
                <p style="margin-top: 10px;">${item.description}</p>
            </div>
        `).join('');
    }

    // Fungsi menyuntikkan data Pengalaman
    function renderExperience(data) {
        const expList = document.getElementById("experience-list");
        if (!expList) return;
        
        expList.innerHTML = data.map(item => `
            <div class="experience-item">
                <h3>${item.company}</h3>
                <p><strong>${item.position}</strong></p>
                <span>${item.year}</span>
                <p style="margin-top: 10px;">${item.description}</p>
            </div>
        `).join('');
    }

    // Eksekusi efek scroll dan muat data
    loadData();

    // Intersection Observer untuk efek animasi muncul
    const sections = document.querySelectorAll('.section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => observer.observe(section));
});